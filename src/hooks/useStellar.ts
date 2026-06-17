"use client";

import { useState, useEffect, useCallback } from "react";
import { Horizon, TransactionBuilder, Asset, Operation, Networks, StrKey } from "@stellar/stellar-sdk";
import { isConnected, requestAccess, signTransaction } from "@stellar/freighter-api";

const HORIZON_URL = "https://horizon-testnet.stellar.org";

export interface TransactionResult {
  success: boolean;
  hash?: string;
  ledger?: number;
  timestamp?: string;
  error?: string;
}

export function useStellar() {
  const [hasFreighter, setHasFreighter] = useState<boolean | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [isAccountActive, setIsAccountActive] = useState<boolean>(true);
  
  // Loading states
  const [isConnecting, setIsConnecting] = useState(false);
  const [isLoadingBalance, setIsLoadingBalance] = useState(false);
  const [isFunding, setIsFunding] = useState(false);
  const [isSending, setIsSending] = useState(false);
  
  // Error & Transaction States
  const [error, setError] = useState<string | null>(null);
  const [txResult, setTxResult] = useState<TransactionResult | null>(null);

  // Initialize Horizon Server client
  const getHorizonServer = useCallback(() => {
    return new Horizon.Server(HORIZON_URL);
  }, []);

  // 1. Detect if Freighter is installed
  const checkFreighterInstallation = useCallback(async () => {
    try {
      const result = await isConnected();
      setHasFreighter(!!result?.isConnected);
      return !!result?.isConnected;
    } catch (e) {
      console.error("Error checking Freighter installation:", e);
      setHasFreighter(false);
      return false;
    }
  }, []);

  // 2. Fetch balance for connected address
  const fetchBalance = useCallback(async (walletAddress: string) => {
    if (!walletAddress) return;
    setIsLoadingBalance(true);
    setError(null);
    setIsAccountActive(true);

    try {
      const server = getHorizonServer();
      const accountInfo = await server.loadAccount(walletAddress);
      
      const nativeBal = accountInfo.balances.find((b) => b.asset_type === "native");
      if (nativeBal) {
        setBalance(Number(nativeBal.balance).toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 7,
        }));
      } else {
        setBalance("0.00");
      }
      setIsAccountActive(true);
    } catch (err: any) {
      console.error("Error loading account from Horizon:", err);
      // Horizon returns 404 if the account is not yet funded (inactive on ledger)
      if (err?.response?.status === 404) {
        setBalance("0.00");
        setIsAccountActive(false);
        setError("Account not active on Testnet. Click 'Fund with Friendbot' to activate it.");
      } else {
        setError("Failed to fetch balance. Horizon server may be temporarily down.");
      }
    } finally {
      setIsLoadingBalance(false);
    }
  }, [getHorizonServer]);

  // 3. Connect Wallet
  const connect = useCallback(async () => {
    setIsConnecting(true);
    setError(null);
    setTxResult(null);

    try {
      const installed = await checkFreighterInstallation();
      if (!installed) {
        throw new Error("Freighter wallet is not installed. Please install the extension.");
      }

      const accessResult = await requestAccess();
      if (accessResult?.error) {
        throw new Error(accessResult.error.message || accessResult.error || "Connection request rejected by user.");
      }

      if (!accessResult?.address) {
        throw new Error("No address returned from Freighter.");
      }

      const connectedAddress = accessResult.address;
      setAddress(connectedAddress);
      localStorage.setItem("stellarpay_wallet", connectedAddress);
      
      // Load balance immediately
      await fetchBalance(connectedAddress);
    } catch (err: any) {
      console.error("Connection failed:", err);
      setError(err?.message || "Freighter connection failed.");
    } finally {
      setIsConnecting(false);
    }
  }, [checkFreighterInstallation, fetchBalance]);

  // 4. Disconnect Wallet
  const disconnect = useCallback(() => {
    setAddress(null);
    setBalance(null);
    setIsAccountActive(true);
    setError(null);
    setTxResult(null);
    localStorage.removeItem("stellarpay_wallet");
  }, []);

  // 5. Fund Account using Friendbot
  const fundAccount = useCallback(async () => {
    if (!address) return;
    setIsFunding(true);
    setError(null);

    try {
      const friendbotUrl = `/api/friendbot?addr=${address}`;
      const response = await fetch(friendbotUrl);
      
      if (!response.ok) {
        throw new Error("Friendbot failed to fund this account. Please try again.");
      }

      // Success
      setIsAccountActive(true);
      setError(null);
      // Wait a moment for Horizon to process the ledger change
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await fetchBalance(address);
    } catch (err: any) {
      console.error("Friendbot funding error:", err);
      setError(err?.message || "Failed to fund account with Friendbot.");
    } finally {
      setIsFunding(false);
    }
  }, [address, fetchBalance]);

  // 6. Send Payment Transaction
  const sendPayment = useCallback(async (recipientAddress: string, amount: string) => {
    if (!address) {
      setError("Please connect your wallet first.");
      return;
    }

    if (!StrKey.isValidEd25519PublicKey(recipientAddress)) {
      setError("Invalid recipient Stellar address.");
      return;
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Payment amount must be greater than 0.");
      return;
    }

    // Verify balance
    const currentBalance = parseFloat(balance?.replace(/,/g, "") || "0");
    if (parsedAmount >= currentBalance) {
      setError(`Insufficient balance. You have ${balance} XLM, but tried to send ${amount} XLM (plus fees).`);
      return;
    }

    setIsSending(true);
    setError(null);
    setTxResult(null);

    try {
      const server = getHorizonServer();
      
      // Load source account sequence number
      const sourceAccount = await server.loadAccount(address);
      
      // Fetch current network base fee
      const baseFee = await server.fetchBaseFee();

      // Build transaction
      const transaction = new TransactionBuilder(sourceAccount, {
        fee: baseFee.toString(),
        networkPassphrase: Networks.TESTNET,
      })
        .addOperation(
          Operation.payment({
            destination: recipientAddress,
            asset: Asset.native(),
            amount: amount,
          })
        )
        .setTimeout(60) // 60 seconds timeout
        .build();

      // Get transaction XDR
      const xdr = transaction.toXDR();

      // Sign with Freighter
      const signResult = await signTransaction(xdr, {
        networkPassphrase: Networks.TESTNET,
        address: address,
      });

      if (signResult?.error) {
        throw new Error(
          typeof signResult.error === "object"
            ? signResult.error.message || "User rejected transaction signing."
            : signResult.error
        );
      }

      if (!signResult?.signedTxXdr) {
        throw new Error("Freighter failed to return a signed transaction XDR.");
      }

      // Reconstruct transaction from signed XDR
      const signedTransaction = TransactionBuilder.fromXDR(signResult.signedTxXdr, Networks.TESTNET);

      // Submit to Horizon
      const submitResponse = await server.submitTransaction(signedTransaction);

      if (submitResponse?.successful) {
        const result: TransactionResult = {
          success: true,
          hash: submitResponse.hash,
          ledger: submitResponse.ledger,
          timestamp: new Date().toISOString(),
        };
        setTxResult(result);
        
        // Refresh balance after transaction is completed
        await fetchBalance(address);
        return result;
      } else {
        throw new Error("Transaction execution failed on the ledger.");
      }
    } catch (err: any) {
      console.error("Transaction failed:", err);
      
      let errMsg = "Transaction failed.";
      
      // Parse detailed Horizon error codes (tx_failed, op_underfunded, etc.)
      if (err?.response?.data?.extras?.result_codes) {
        const codes = err.response.data.extras.result_codes;
        const opCodes = codes.operations ? ` (${codes.operations.join(", ")})` : "";
        errMsg = `Horizon Error: ${codes.transaction}${opCodes}`;
      } else {
        errMsg = err?.message || err?.toString() || "Transaction failed.";
      }
      
      const result: TransactionResult = {
        success: false,
        error: errMsg,
      };
      setTxResult(result);
      setError(errMsg);
      return result;
    } finally {
      setIsSending(false);
    }
  }, [address, balance, fetchBalance, getHorizonServer]);

  // Check Freighter and auto-connect on load if saved
  useEffect(() => {
    const initStellar = async () => {
      const installed = await checkFreighterInstallation();
      const savedWallet = localStorage.getItem("stellarpay_wallet");
      if (installed && savedWallet) {
        setAddress(savedWallet);
        await fetchBalance(savedWallet);
      }
    };
    initStellar();
  }, [checkFreighterInstallation, fetchBalance]);

  return {
    hasFreighter,
    address,
    balance,
    isAccountActive,
    isConnecting,
    isLoadingBalance,
    isFunding,
    isSending,
    error,
    txResult,
    setError,
    setTxResult,
    connect,
    disconnect,
    refreshBalance: () => address && fetchBalance(address),
    fundAccount,
    sendPayment,
  };
}
