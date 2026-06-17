"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Wallet,
  Coins,
  RefreshCw,
  Send,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Copy,
  Check,
  AlertTriangle,
  ArrowRight,
  Info
} from "lucide-react";
import { StrKey } from "@stellar/stellar-sdk";
import { TransactionResult } from "@/hooks/useStellar";

interface DashboardProps {
  address: string;
  balance: string | null;
  isAccountActive: boolean;
  isLoadingBalance: boolean;
  isFunding: boolean;
  isSending: boolean;
  error: string | null;
  txResult: TransactionResult | null;
  setError: (err: string | null) => void;
  setTxResult: (res: TransactionResult | null) => void;
  refreshBalance: () => void;
  fundAccount: () => void;
  sendPayment: (recipient: string, amount: string) => Promise<TransactionResult | undefined>;
}

export default function Dashboard({
  address,
  balance,
  isAccountActive,
  isLoadingBalance,
  isFunding,
  isSending,
  error,
  txResult,
  setError,
  setTxResult,
  refreshBalance,
  fundAccount,
  sendPayment,
}: DashboardProps) {
  // Input fields state
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [copied, setCopied] = useState(false);

  // Field validation states for real-time feedback
  const [recipientError, setRecipientError] = useState<string | null>(null);
  const [amountError, setAmountError] = useState<string | null>(null);

  // Handle address copy
  const handleCopyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Real-time recipient address validation
  const handleRecipientChange = (val: string) => {
    setRecipient(val);
    if (!val) {
      setRecipientError("Recipient address is required");
    } else if (!StrKey.isValidEd25519PublicKey(val)) {
      setRecipientError("Invalid Stellar public key format (must start with 'G' and be 56 characters)");
    } else if (val === address) {
      setRecipientError("Recipient cannot be your own address");
    } else {
      setRecipientError(null);
    }
  };

  // Real-time amount validation
  const handleAmountChange = (val: string) => {
    setAmount(val);
    const parsed = parseFloat(val);
    const rawBalance = parseFloat(balance?.replace(/,/g, "") || "0");

    if (!val) {
      setAmountError("Amount is required");
    } else if (isNaN(parsed) || parsed <= 0) {
      setAmountError("Amount must be greater than 0");
    } else if (parsed > rawBalance) {
      setAmountError(`Amount exceeds your balance of ${balance} XLM`);
    } else {
      setAmountError(null);
    }
  };

  // Submit payment
  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();

    // Final checks
    if (!recipient) {
      setRecipientError("Recipient address is required");
      return;
    }
    if (!amount) {
      setAmountError("Amount is required");
      return;
    }
    if (recipientError || amountError) return;

    const result = await sendPayment(recipient, amount);
    if (result?.success) {
      // Clear inputs upon success
      setRecipient("");
      setAmount("");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Testnet Connectivity Badge */}
      <div className="mb-6 flex items-center justify-between rounded-2xl border border-indigo-500/20 bg-indigo-950/20 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500"></span>
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
            Connected to Stellar Testnet
          </span>
        </div>
        <span className="text-xs text-slate-400 font-mono hidden sm:inline">
          Horizon: https://horizon-testnet.stellar.org
        </span>
      </div>

      {/* Account Inactivity Warning (Not Funded on Ledger) */}
      {!isAccountActive && (
        <div className="mb-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-amber-300">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-amber-400" />
            <div className="flex-1">
              <h4 className="font-semibold text-white">Stellar Account Inactive (Unfunded)</h4>
              <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                This account address is not registered on the Stellar Testnet ledger yet. To activate it, you must fund it with XLM.
                Click the button below to claim 10,000 free testnet XLM from the Friendbot faucet.
              </p>
              <button
                id="fund-account-friendbot-btn"
                onClick={fundAccount}
                disabled={isFunding}
                className="mt-3 flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-all hover:bg-amber-400 hover:scale-[1.01] active:scale-95 disabled:opacity-50 disabled:scale-100"
              >
                {isFunding ? (
                  <>
                    <RefreshCw className="h-3 w-3 animate-spin" />
                    <span>Funding Account...</span>
                  </>
                ) : (
                  <>
                    <Coins className="h-3.5 w-3.5" />
                    <span>Fund 10,000 XLM with Friendbot</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* General Error Alert */}
      {error && !txResult && (
        <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
          <div className="flex items-start gap-3">
            <XCircle className="h-5 w-5 shrink-0 mt-0.5 text-red-400" />
            <div className="flex-1">
              <h4 className="font-semibold text-white">Error Encountered</h4>
              <p className="mt-1 text-sm text-slate-300 leading-relaxed">{error}</p>
              <button
                onClick={() => setError(null)}
                className="mt-2 text-xs font-semibold underline text-red-400 hover:text-red-300"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* Left Column: Wallet & Balance Cards */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          
          {/* Wallet Card */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                <Wallet className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Wallet Information</h3>
                <p className="text-xs text-slate-400">Freighter Account Credentials</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <span className="text-xs font-medium text-slate-400">Public Address</span>
                <div className="mt-1 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 p-3">
                  <span className="font-mono text-xs text-indigo-200 select-all truncate max-w-[80%]">
                    {address}
                  </span>
                  <button
                    id="copy-address-btn"
                    onClick={handleCopyAddress}
                    className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-900 hover:text-white"
                    title="Copy Address"
                  >
                    {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-800 pt-4 text-sm">
                <span className="text-slate-400">Network Type</span>
                <span className="font-semibold text-indigo-300">Testnet (SDF)</span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Extension Link</span>
                <a
                  href="https://www.freighter.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                >
                  <span className="text-xs">Configure Freighter</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Balance Card */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-sm relative overflow-hidden">
            {/* Background color flash for aesthetics */}
            <div className="absolute right-0 top-0 -z-10 h-24 w-24 rounded-full bg-violet-600/5 blur-2xl" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
                  <Coins className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Stellar Balance</h3>
                  <p className="text-xs text-slate-400">Available Native Asset</p>
                </div>
              </div>

              {/* Refresh Balance button */}
              <button
                id="refresh-balance-btn"
                onClick={refreshBalance}
                disabled={isLoadingBalance}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/40 text-slate-400 transition-all hover:bg-slate-900 hover:text-white disabled:opacity-50"
                title="Refresh Balance"
              >
                <RefreshCw className={cn("h-4 w-4", isLoadingBalance && "animate-spin")} />
              </button>
            </div>

            <div className="mt-6">
              {isLoadingBalance && balance === null ? (
                <div className="h-10 w-32 animate-pulse rounded bg-slate-800" />
              ) : (
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold tracking-tight text-white">
                    {balance ?? "0.00"}
                  </span>
                  <span className="text-lg font-bold text-violet-400">XLM</span>
                </div>
              )}
              <p className="mt-2 text-xs text-slate-400 leading-normal">
                Standard base reserves apply. Balance queries pull from Horizon nodes.
              </p>
            </div>

            {/* Friendbot utility on Balance Card */}
            {isAccountActive && (
              <div className="mt-6 border-t border-slate-800 pt-4 flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Info className="h-3 w-3" /> Needs top-up?
                </span>
                <button
                  id="dashboard-topup-btn"
                  onClick={fundAccount}
                  disabled={isFunding}
                  className="flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 disabled:opacity-50"
                >
                  {isFunding ? "Adding funds..." : "Claim 10k XLM"}
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>

          {/* Transaction Receipt Card */}
          {txResult && (
            <div
              className={cn(
                "rounded-2xl border p-6 backdrop-blur-sm",
                txResult.success
                  ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-300"
                  : "border-red-500/20 bg-red-500/5 text-red-300"
              )}
            >
              <div className="flex items-start gap-3">
                {txResult.success ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-400 shrink-0 mt-0.5" />
                )}
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="font-semibold text-white">
                      Transaction {txResult.success ? "Successful" : "Failed"}
                    </h3>
                    <p className="text-xs text-slate-400">Stellar Testnet Receipt</p>
                  </div>

                  {txResult.success ? (
                    <div className="space-y-2.5 text-xs text-slate-300">
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                          Transaction Hash
                        </span>
                        <span className="font-mono break-all text-emerald-400 select-all">
                          {txResult.hash}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                            Ledger Number
                          </span>
                          <span className="font-semibold text-white">{txResult.ledger}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                            Timestamp
                          </span>
                          <span className="font-semibold text-white">
                            {txResult.timestamp ? new Date(txResult.timestamp).toLocaleTimeString() : "-"}
                          </span>
                        </div>
                      </div>

                      <div className="border-t border-emerald-500/10 pt-3 flex items-center justify-between">
                        <a
                          href={`https://stellar.expert/explorer/testnet/tx/${txResult.hash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold"
                        >
                          View in Stellar.Expert Explorer
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-slate-300">
                      <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1">
                        Reason/Error Message
                      </span>
                      <p className="font-mono text-red-400 bg-red-950/20 border border-red-500/10 rounded-lg p-2.5 break-words">
                        {txResult.error}
                      </p>
                    </div>
                  )}

                  <button
                    onClick={() => setTxResult(null)}
                    className="w-full text-center py-2 border border-slate-800 rounded-xl text-slate-300 hover:bg-slate-900 transition-colors text-xs font-semibold"
                  >
                    Clear Receipt
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Send Payment Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                <Send className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Send Payment</h3>
                <p className="text-xs text-slate-400">Transfer XLM native assets instantly</p>
              </div>
            </div>

            <form onSubmit={handleSubmitPayment} className="mt-8 space-y-6">
              {/* Recipient Input */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-300" htmlFor="recipient">
                  Recipient Stellar Address
                </label>
                <input
                  id="recipient"
                  name="recipient"
                  type="text"
                  placeholder="G..."
                  value={recipient}
                  onChange={(e) => handleRecipientChange(e.target.value)}
                  disabled={isSending}
                  className={cn(
                    "w-full rounded-xl border border-slate-800 bg-slate-950/50 p-3.5 font-mono text-xs text-slate-200 placeholder-slate-600 focus:border-indigo-500 focus:outline-none transition-colors",
                    recipientError && "border-red-500/50 focus:border-red-500"
                  )}
                />
                {recipientError && <p className="text-xs text-red-400">{recipientError}</p>}
                <p className="text-[11px] text-slate-500 font-sans leading-normal">
                  Enter the recipient's public key (e.g. starting with &quot;G&quot;). Double-check the address as blockchain payments are irreversible.
                </p>
              </div>

              {/* Amount Input */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-300" htmlFor="amount">
                  Amount (XLM)
                </label>
                <div className="relative">
                  <input
                    id="amount"
                    name="amount"
                    type="number"
                    step="any"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => handleAmountChange(e.target.value)}
                    disabled={isSending}
                    className={cn(
                      "w-full rounded-xl border border-slate-800 bg-slate-950/50 p-3.5 pr-14 font-mono text-sm text-slate-200 placeholder-slate-600 focus:border-indigo-500 focus:outline-none transition-colors",
                      amountError && "border-red-500/50 focus:border-red-500"
                    )}
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center pr-1 text-xs font-bold text-indigo-400 select-none">
                    XLM
                  </div>
                </div>
                {amountError && <p className="text-xs text-red-400">{amountError}</p>}
              </div>

              {/* Action Button */}
              <button
                id="send-payment-btn"
                type="submit"
                disabled={isSending || !!recipientError || !!amountError || !recipient || !amount || !isAccountActive}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 p-4 text-sm font-semibold text-white shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/25 active:scale-95 disabled:scale-100 disabled:opacity-50 transition-all"
              >
                {isSending ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Sending Transaction...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send XLM</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
