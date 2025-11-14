"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";

const ClientConnect = dynamic(() => import("./ClientConnect"), { ssr: false });

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="px-4 pt-3 md:px-6">
      {/* Top row */}
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="VLTX" className="h-6 w-6" />
          <span className="font-semibold">VLTX</span>
        </Link>

        <div className="flex items-center gap-3">
          {/* Desktop links */}
          <div className="hidden items-center gap-3 md:flex">
            <Link href="/" className="link px-4">
              OverView
            </Link>
            <Link href="/vesting" className="link px-4">
              Vesting
            </Link>
            <Link href="/kyc" className="link px-4">
              KYC
            </Link>
            <Link href="/presale" className="link px-4">
              Presale
            </Link>
            <Link href="/about" className="link px-4">
              About
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 text-slate-200 hover:border-sky-400 md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              aria-hidden="true"
            >
              {open ? (
                // X icon
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                // Hamburger
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>

          {/* Connect button (always visible) */}
          <ClientConnect />
        </div>
      </div>

      {/* Mobile dropdown links */}
      <div
        className={`mt-3 space-y-1 md:hidden ${open ? "block" : "hidden"
          }`}
      >
        <Link
          href="/vesting"
          className="block rounded-lg px-3 py-2 text-sm link"
          onClick={() => setOpen(false)}
        >
          Vesting
        </Link>
        <Link
          href="/kyc"
          className="block rounded-lg px-3 py-2 text-sm link"
          onClick={() => setOpen(false)}
        >
          KYC
        </Link>
        <Link
          href="/presale"
          className="block rounded-lg px-3 py-2 text-sm link"
          onClick={() => setOpen(false)}
        >
          Presale
        </Link>
        <Link
          href="/about"
          className="block rounded-lg px-3 py-2 text-sm link"
          onClick={() => setOpen(false)}
        >
          About
        </Link>
      </div>
    </nav>
  );
}
