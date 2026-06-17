"use client";

import { cn } from "@/lib/utils";
import { ArrowRightLeft, LogOut, Wallet, CheckCircle, RefreshCw } from "lucide-react";

interface NavbarProps {
  address: string | null;
  isConnecting: boolean;
  isLoadingBalance: boolean;
  balance: string | null;
  connect: () => void;
  disconnect: () => void;
  refreshBalance: () => void;
}

export default function Navbar({
  address,
  isConnecting,
  isLoadingBalance,
  balance,
  connect,
  disconnect,
  refreshBalance,
}: NavbarProps) {
  // Shorten wallet address for display (e.g. GA4Y...XK2M)
  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/70 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo Brand */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/20">
              <ArrowRightLeft className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white sm:block">
              Stellar<span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Pay</span>
            </span>
          </div>

          {/* Testnet Badge & Wallet Controls */}
          <div className="flex items-center gap-3">
            {address && (
              <>
                {/* Connected Badge */}
                <div className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 sm:flex">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                  </span>
                  Stellar Testnet
                </div>

                {/* Quick Balance indicator */}
                <div className="hidden items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-1 text-xs font-semibold text-slate-300 md:flex">
                  <span>{balance !== null ? `${balance} XLM` : "..."}</span>
                  <button
                    id="nav-refresh-balance-btn"
                    onClick={refreshBalance}
                    disabled={isLoadingBalance}
                    className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-50"
                    title="Refresh Balance"
                  >
                    <RefreshCw className={cn("h-3.5 w-3.5", isLoadingBalance && "animate-spin")} />
                  </button>
                </div>
              </>
            )}

            {address ? (
              <div className="flex items-center gap-2">
                {/* Wallet Info Badge */}
                <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/40 px-3 py-1.5 text-sm font-medium text-slate-200">
                  <Wallet className="h-4 w-4 text-indigo-400" />
                  <span className="font-mono">{formatAddress(address)}</span>
                </div>

                {/* Disconnect button */}
                <button
                  id="disconnect-wallet-btn"
                  onClick={disconnect}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/40 text-slate-400 transition-all hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
                  title="Disconnect Wallet"
                >
                  <LogOut className="h-4.5 w-4.5" />
                </button>
              </div>
            ) : (
              /* Connect Button */
              <button
                id="connect-wallet-btn"
                onClick={connect}
                disabled={isConnecting}
                className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:scale-[1.02] hover:shadow-indigo-500/30 active:scale-95 disabled:scale-100 disabled:opacity-75"
              >
                {isConnecting ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Connecting...</span>
                  </>
                ) : (
                  <>
                    <Wallet className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    <span>Connect Freighter</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
