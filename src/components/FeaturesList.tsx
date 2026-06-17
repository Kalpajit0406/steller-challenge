"use client";

import { ShieldCheck, Coins, RefreshCcw, FileText } from "lucide-react";

export default function FeaturesList() {
  const features = [
    {
      icon: <ShieldCheck className="h-6 w-6 text-indigo-400" />,
      title: "Freighter Wallet Connection",
      description:
        "Instantly and securely authenticate using the official Stellar Freighter browser extension. Zero private key exposure.",
    },
    {
      icon: <Coins className="h-6 w-6 text-violet-400" />,
      title: "Real-time XLM Balances",
      description:
        "Query account balances directly from the Stellar Horizon API. Features live-updating balances and quick refreshes.",
    },
    {
      icon: <RefreshCcw className="h-6 w-6 text-fuchsia-400" />,
      title: "Friendbot Funding Support",
      description:
        "New or inactive testnet account? Fund it instantly with 10,000 XLM directly from the Friendbot faucet built-in.",
    },
    {
      icon: <FileText className="h-6 w-6 text-cyan-400" />,
      title: "Detailed Receipt Logs",
      description:
        "Track transaction success or failure with rich receipts: ledger sequence, timestamps, hashes, and links to Stellar.Expert.",
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Why StellarPay Testnet?
          </h2>
          <p className="mt-4 text-slate-400">
            A developer-first playground built on the Stellar Network to test transactions and wallet interactions.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-5xl sm:mt-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/30 p-6 backdrop-blur-sm transition-all hover:translate-y-[-2px] hover:border-slate-700 hover:bg-slate-900/60"
              >
                {/* Visual hover border glow */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/0 to-violet-500/0 opacity-0 transition-opacity group-hover:from-indigo-500/5 group-hover:to-violet-500/5 group-hover:opacity-100" />
                
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/80 transition-colors group-hover:bg-indigo-950/40">
                  {feature.icon}
                </div>
                
                <h3 className="mt-4 text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
