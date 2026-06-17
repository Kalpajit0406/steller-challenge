"use client";

import { ExternalLink, Globe, Smartphone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-900 bg-slate-950 py-12 text-slate-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          
          {/* Copyright/Info */}
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-slate-400">StellarPay Testnet</p>
            <p className="mt-1 text-xs text-slate-500">
              Stellar Journey to Mastery - Level 1 White Belt Challenge Project.
            </p>
          </div>

          {/* Social/Developer Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <a
              id="footer-link-stellar"
              href="https://stellar.org"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Globe className="h-4 w-4" />
              <span>Stellar</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            
            <a
              id="footer-link-freighter"
              href="https://www.freighter.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Smartphone className="h-4 w-4" />
              <span>Freighter</span>
              <ExternalLink className="h-3 w-3" />
            </a>

            <a
              id="footer-link-github"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>


        {/* Disclaimer / Warning */}
        <div className="mt-8 border-t border-slate-900 pt-6 text-center text-[10px] text-slate-600 leading-normal">
          Warning: This application runs exclusively on the Stellar Testnet. Do not send real/mainnet assets to any addresses generated or shown here. The developer is not responsible for any asset losses.
        </div>
      </div>
    </footer>
  );
}
