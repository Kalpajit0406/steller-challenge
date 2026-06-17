"use client";

import { useStellar } from "@/hooks/useStellar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesList from "@/components/FeaturesList";
import Dashboard from "@/components/Dashboard";
import Footer from "@/components/Footer";
import { AlertCircle, Download, ExternalLink } from "lucide-react";

export default function Home() {
  const {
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
    refreshBalance,
    fundAccount,
    sendPayment,
  } = useStellar();

  return (
    <div className="flex flex-col flex-1 min-h-screen">
      {/* 1. Header Navigation */}
      <Navbar
        address={address}
        isConnecting={isConnecting}
        isLoadingBalance={isLoadingBalance}
        balance={balance}
        connect={connect}
        disconnect={disconnect}
        refreshBalance={refreshBalance}
      />

      {/* 2. Main Workspace */}
      <main className="flex-1 flex flex-col">
        {/* Freighter Extension missing Banner */}
        {hasFreighter === false && (
          <div className="bg-red-500/10 border-b border-red-500/20 py-3 text-red-300">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-400 shrink-0" />
                <p className="text-sm font-medium">
                  Freighter Wallet is not detected. Install the browser extension to connect and sign transactions.
                </p>
              </div>
              <a
                href="https://www.freighter.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg bg-red-500 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-red-600 transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Install Freighter
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        )}

        {/* Dynamic Display (Dashboard vs Landing Page) */}
        {address ? (
          <Dashboard
            address={address}
            balance={balance}
            isAccountActive={isAccountActive}
            isLoadingBalance={isLoadingBalance}
            isFunding={isFunding}
            isSending={isSending}
            error={error}
            txResult={txResult}
            setError={setError}
            setTxResult={setTxResult}
            refreshBalance={refreshBalance}
            fundAccount={fundAccount}
            sendPayment={sendPayment}
          />
        ) : (
          <div className="flex flex-col flex-1">
            <HeroSection connect={connect} isConnecting={isConnecting} />
            <FeaturesList />
          </div>
        )}
      </main>

      {/* 3. Footer Section */}
      <Footer />
    </div>
  );
}
