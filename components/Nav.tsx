"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const ClientConnect = dynamic(() => import("./ClientConnect"), { ssr: false });

// TODO: update these to your real links
const TWITTER_URL = "https://x.com/Vaultex__";
const TELEGRAM_URL = "https://t.me/vaultex11";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Only show wallet connect on staking page
  const showWallet = pathname.startsWith("/vesting");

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
          {/* Desktop nav links */}
          <div className="hidden items-center gap-3 md:flex">
            <Link href="/" className="link px-4">
              OverView
            </Link>
            <Link href="/airdrop" className="link px-4">
              Airdrop
            </Link>
            <Link href="/security" className="link px-4">
              Security
            </Link>
            <Link href="/vesting" className="link px-4">
              Vesting
            </Link>

            {/* About + dropdown */}
            {/* About + dropdown */}
            <div className="relative group">
              {/* Top-level About button */}
              <button
                type="button"
                className="link px-4 inline-flex items-center gap-1"
              >
                About
                <svg
                  className="h-3 w-3"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    d="M5.5 7.5L10 12l4.5-4.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Dropdown menu */}
              <div
                className="
      absolute right-0 top-full z-20 w-40
      rounded-xl border border-slate-700/70 bg-slate-900/95
      shadow-lg shadow-black/40
      opacity-0 translate-y-1
      transition-all duration-150
      group-hover:opacity-100 group-hover:translate-y-0 text-center
    "
              >
                <Link
                  href="/about"
                  className="block px-3 py-2 text-sm text-slate-100 hover:bg-slate-800/80 rounded-t-xl"
                >
                  <div className="font-medium">Who we are</div>

                </Link>
                <Link
                  href="/docs" // change to your real docs URL
                  className="block px-3 py-2 text-sm text-slate-100 hover:bg-slate-800/80 rounded-b-xl"
                >
                  <div className="font-medium">Documentation</div>
                </Link>
              </div>
            </div>

          </div>


          {/* Social icons */}
          <div className="hidden md:flex items-center gap-2 text-slate-300">
            <a
              href="https://x.com/Vaultex__" // change to your real handle
              target="_blank"
              rel="noreferrer"
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/60
                                   hover:border-sky-400 hover:bg-sky-500/10 hover:text-sky-400 transition-colors"
              aria-label="VAULTEX on X"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M18.9 3H21l-4.6 5.3L21.8 21h-4.3l-3.1-6.2L10.5 21H3.3l4.9-5.7L2.2 3H6.7l2.8 5.5L18.9 3zm-3 15.3h1.2L8.3 4.6H7L15.9 18.3z"
                />
              </svg>
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/60 hover:border-sky-400 hover:text-sky-300 transition-colors"
              aria-label="Telegram"
            >
              {/* Telegram icon */}
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M20.3 4.3L3.7 10.5c-.7.3-.7 1.3.1 1.5l4.1 1.3 1.6 5c.2.7 1.1.8 1.5.2l2.3-3.1 4.1 3c.6.4 1.4.1 1.6-.6l2.3-12c.2-.7-.5-1.3-1.3-1zM9.3 12.9l7-4.3-4.6 5.1-.5 2.5-.8-2.7-1.1-.6z"
                  fill="currentColor"
                />
              </svg>
            </a>
            <a
              href="https://discord.gg/GheT5vxK" // change to your real invite
              target="_blank"
              rel="noreferrer"
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/60
                                   hover:border-sky-400 hover:bg-sky-500/10 hover:text-sky-400 transition-colors"
              aria-label="VAULTEX on Discord"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M19.9 4.1A18 18 0 0 0 15.8 3l-.2.3c2 .5 3 1.2 3.9 2.1-1.7-.9-3.3-1.5-5-1.7A15.8 15.8 0 0 0 12 3c-1.7 0-3.4.2-5 .7-1 .2-2 .7-3 1.3.9-.9 2-1.6 4-2.1L7.8 3a18 18 0 0 0-4.1 1.1C1.7 7 1 10 1.2 13c0 .1.2.3.4.5 1 1 2.1 1.7 3.3 2.1l.7-1.3c-.4-.2-.8-.4-1.1-.7l.3-.2c2.2 1 4.4 1.5 6.7 1.5s4.5-.5 6.7-1.5l.3.2c-.3.3-.7.5-1.1.7l.7 1.3a9.2 9.2 0 0 0 3.3-2.1c.2-.2.3-.4.4-.5.3-3.2-.4-6.1-2.2-8.9zM9.3 13.6c-.8 0-1.5-.7-1.5-1.6 0-.8.7-1.5 1.5-1.5.9 0 1.5.7 1.5 1.5 0 .9-.6 1.6-1.5 1.6zm5.4 0c-.8 0-1.5-.7-1.5-1.6 0-.8.7-1.5 1.5-1.5.9 0 1.5.7 1.5 1.5 0 .9-.6 1.6-1.5 1.6z"
                />
              </svg>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 text-slate-200 hover:border-sky-400 md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>

          {/* Connect button – staking page only */}
          {showWallet && <ClientConnect />}
        </div>
      </div>

      {/* Mobile dropdown links */}
      {/* Mobile dropdown links */}
      <div className={`mt-3 space-y-1 md:hidden ${open ? "block" : "hidden"}`}>
        {/* Main links */}
        <Link
          href="/"
          className="block rounded-lg px-3 py-2 text-sm link"
          onClick={() => setOpen(false)}
        >
          Overview
        </Link>

        <Link
          href="/airdrop"
          className="block rounded-lg px-3 py-2 text-sm link"
          onClick={() => setOpen(false)}
        >
          Airdrop
        </Link>
        <Link
          href="/security"
          className="block rounded-lg px-3 py-2 text-sm link"
          onClick={() => setOpen(false)}
        >
          Security
        </Link>
        <Link
          href="/vesting"
          className="block rounded-lg px-3 py-2 text-sm link"
          onClick={() => setOpen(false)}
        >
          Vesting
        </Link>

        {/* About section */}
        <div className="mt-2 rounded-lg border border-slate-700/60 bg-slate-900/60">
          <div className="px-3 py-2 text-xs font-semibold uppercase text-slate-400">
            About
          </div>

          <Link
            href="/about"
            className="block px-3 py-2 text-sm link"
            onClick={() => setOpen(false)}
          >
            Who we are
          </Link>

          <Link
            href="/docs"
            className="block px-3 py-2 text-sm link"
            onClick={() => setOpen(false)}
          >
            Documentation
          </Link>
        </div>

        {/* Wallet connect (vesting only) */}
        {showWallet && (
          <div className="pt-2 px-3">
            <ClientConnect />
          </div>
        )}

        {/* Mobile social links */}
        <div className="flex items-center gap-2 px-3 pt-3 pb-2">
          <a
            href={TWITTER_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/60
                 hover:border-sky-400 hover:text-sky-300 transition-colors"
            aria-label="X"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <path
                d="M6 5l5.5 6.6L6.3 19h1.8l4.3-5 3.5 5H18l-5.2-6.9L17.5 5H15.7l-4 4.7L8.6 5H6z"
                fill="currentColor"
              />
            </svg>
          </a>

          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/60
                 hover:border-sky-400 hover:text-sky-300 transition-colors"
            aria-label="Telegram"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <path
                d="M20.3 4.3L3.7 10.5c-.7.3-.7 1.3.1 1.5l4.1 1.3 1.6 5c.2.7 1.1.8 1.5.2l2.3-3.1 4.1 3c.6.4 1.4.1 1.6-.6l2.3-12c.2-.7-.5-1.3-1.3-1zM9.3 12.9l7-4.3-4.6 5.1-.5 2.5-.8-2.7-1.1-.6z"
                fill="currentColor"
              />
            </svg>
          </a>

          <a
            href="https://discord.gg/GheT5vxK"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/60
                 hover:border-sky-400 hover:text-sky-300 transition-colors"
            aria-label="Discord"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <path
                fill="currentColor"
                d="M19.9 4.1A18 18 0 0 0 15.8 3l-.2.3c2 .5 3 1.2 3.9 2.1-1.7-.9-3.3-1.5-5-1.7A15.8 15.8 0 0 0 12 3c-1.7 0-3.4.2-5 .7-1 .2-2 .7-3 1.3.9-.9 2-1.6 4-2.1L7.8 3a18 18 0 0 0-4.1 1.1C1.7 7 1 10 1.2 13c0 .1.2.3.4.5 1 1 2.1 1.7 3.3 2.1l.7-1.3c-.4-.2-.8-.4-1.1-.7l.3-.2c2.2 1 4.4 1.5 6.7 1.5s4.5-.5 6.7-1.5l.3.2c-.3.3-.7.5-1.1.7l.7 1.3a9.2 9.2 0 0 0 3.3-2.1c.2-.2.3-.4.4-.5.3-3.2-.4-6.1-2.2-8.9z"
              />
            </svg>
          </a>
        </div>
      </div>

    </nav>
  );
}
