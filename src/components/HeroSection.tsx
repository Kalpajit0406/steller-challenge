"use client";

import { ArrowRight, Wallet, Rocket } from "lucide-react";

interface HeroSectionProps {
  connect: () => void;
  isConnecting: boolean;
}

export default function HeroSection({ connect, isConnecting }: HeroSectionProps) {
  return (
    <div className="relative overflow-hidden py-20 sm:py-32">
      {/* Decorative background glows */}
      <div className="absolute top-0 left-1/4 -z-10 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="absolute bottom-10 right-1/4 -z-10 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Journey badge */}
        <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-300 uppercase animate-pulse">
          <Rocket className="h-3.5 w-3.5" />
          Journey to Mastery • White Belt
        </div>

        {/* Hero Title */}
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.15]">
          Manage & Send XLM Instantly on the{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
            Stellar Testnet
          </span>
        </h1>

        {/* Hero Description */}
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 leading-relaxed">
          StellarPay Testnet is a production-grade decentralized payment portal.
          Connect your Freighter wallet, monitor your Testnet balance, and experience lightning-fast transactions in seconds.
        </p>

        {/* Call to Action buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            id="hero-connect-btn"
            onClick={connect}
            disabled={isConnecting}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3.5 text-base font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all hover:scale-[1.02] hover:shadow-indigo-500/35 active:scale-95 disabled:scale-100 disabled:opacity-70"
          >
            <Wallet className="h-5 w-5" />
            {isConnecting ? "Connecting Wallet..." : "Connect Freighter Wallet"}
          </button>
          
          <a
            href="https://www.freighter.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/40 px-6 py-3.5 text-base font-semibold text-slate-300 transition-all hover:border-slate-700 hover:bg-slate-900/80 hover:text-white"
          >
            Get Freighter Extension
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
