"use client";

import { useState } from "react";
import HeroSection from "@/components/HeroCanvas";
import {
    VestingChart3D,
    VESTING_SEGMENTS,
    type SegmentId,
} from "@/components/VestingChart3D";
import Link from "next/link";



export function OverviewSection() {
    return (
        <div className="space-y-2">
            <div>
                <h2 className="text-2xl font-bold mb-3 text-center">
                    What is VAULTEX?
                </h2>
            </div>

            <div className="flex flex-col lg:flex-row gap-10 pt-10">
                <div className="w-full lg:w-1/2 text-center pt-12">
                    <p className="opacity-80 max-w-xl mx-auto leading-relaxed">
                        VAULTEX is a next-generation digital asset designed to redefine
                        trust, transparency, and long-term growth in decentralized finance.
                    </p>
                    <p className="mt-2 opacity-80">
                        With 0% fees at launch, a 14-month liquidity lock
                        verifiable KYC & audit protection, VAULTEX stands for one thing above all
                        — real value, securely stored and transparently managed!
                    </p>

                    <div className="mt-16" >
                        <button>
                            <Link
                                href="/about"
                                className="
          inline-flex items-center justify-center
          rounded-full px-7 py-2.5 text-sm font-semibold
          bg-gradient-to-r from-blue-500 to-sky-400
          text-white shadow-[0_0_25px_rgba(56,189,248,0.45)]
          hover:shadow-[0_0_40px_rgba(56,189,248,0.75)]
          hover:from-blue-400 hover:to-sky-300
          transition-all duration-200
          border border-white/10
        "
                            >
                                Read More
                            </Link>
                        </button>

                    </div>
                </div>

                <div className="w-full lg:w-1/2">
                    <HeroSection />
                </div>
            </div>
        </div>
    );
}

export function WhySection() {
    return (
        <section className="grid gap-4 md:grid-cols-3">
            {/* KYC */}
            <div className="card">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl
                        bg-gradient-to-br from-blue-500/80 via-sky-400/80 to-cyan-300/80
                        shadow-[0_0_24px_rgba(56,189,248,0.45)]">
                    <svg
                        viewBox="0 0 24 24"
                        className="h-7 w-7 text-slate-950"
                        aria-hidden="true"
                    >
                        <path
                            d="M12 3.2 6.5 5.3v5.1c0 3.5 2.3 6.8 5.5 7.9 3.2-1.1 5.5-4.4 5.5-7.9V5.3L12 3.2z"
                            fill="currentColor"
                        />
                        <path
                            d="M12 8.2a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z"
                            fill="#0f172a"
                        />
                    </svg>
                </div>
                <h3 className="font-semibold mb-2">KYC-Gated Access</h3>
                <p className="opacity-80">
                    Only verified wallets can contribute. The presale runs in whitelist mode on
                    GemPad, synced to our on-chain KYC Registry.
                </p>
            </div>

            {/* Vesting */}
            <div className="card">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl
                        bg-gradient-to-br from-sky-500/80 via-blue-400/80 to-indigo-400/80
                        shadow-[0_0_24px_rgba(59,130,246,0.5)]">
                    <svg
                        viewBox="0 0 24 24"
                        className="h-7 w-7 text-slate-950"
                        aria-hidden="true"
                    >
                        <path
                            d="M4 17.5V10l4-3 4 3v7.5L8 21.5 4 17.5z"
                            fill="currentColor"
                        />
                        <path
                            d="M12 17.5V8l4-3 4 3v9.5L16 21.5l-4-4z"
                            fill="#0f172a"
                        />
                    </svg>
                </div>
                <h3 className="font-semibold mb-2">Transparent Vesting</h3>
                <p className="opacity-80">
                    Allocations, cliffs, and linear schedules are visible in the DApp. Claims
                    are on-chain and fully auditable.
                </p>
            </div>

            {/* Token Design */}
            <div className="card">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl
                        bg-gradient-to-br from-indigo-500/80 via-blue-500/80 to-sky-400/80
                        shadow-[0_0_24px_rgba(79,70,229,0.5)]">
                    <svg
                        viewBox="0 0 24 24"
                        className="h-7 w-7 text-slate-950"
                        aria-hidden="true"
                    >
                        <polygon
                            points="12 3 6 6 6 12 12 21 18 12 18 6 12 3"
                            fill="currentColor"
                        />
                        <circle cx="12" cy="11" r="2.4" fill="#0f172a" />
                    </svg>
                </div>
                <h3 className="font-semibold mb-2">Clean Token Design</h3>
                <p className="opacity-80">
                    No stealth taxes or opaque mechanics. VLTX is engineered for listings and
                    long-term integrations.
                </p>
            </div>
        </section>
    );
}

export function TokenomicsSection() {
    const [active, setActive] = useState<SegmentId>("locked");
    const activeSeg =
        VESTING_SEGMENTS.find((s) => s.id === active) ?? VESTING_SEGMENTS[0];

    return (
        <section className="card space-y-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-2xl font-bold">Tokenomics</h2>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                    VAULTEX · VLTX
                </span>
            </div>

            {/* Core stats */}
            <div className="grid gap-4 text-sm md:grid-cols-4">
                <div className="rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4">
                    <div className="text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Ticker
                    </div>
                    <div className="mt-1 text-lg font-semibold text-sky-400">VLTX</div>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4">
                    <div className="text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Network
                    </div>
                    <div className="mt-1 text-lg font-semibold">BSC</div>
                    <div className="mt-1 inline-flex rounded-full bg-emerald-500/10 px-2 py-0.5 text-[0.65rem] font-medium text-emerald-400">
                        BEP-20
                    </div>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4">
                    <div className="text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Total Supply
                    </div>
                    <div className="mt-1 text-lg font-semibold text-sky-400">
                        1,000,000,000 VLTX
                    </div>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4">
                    <div className="text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Presale Platform
                    </div>
                    <div className="mt-1 text-lg font-semibold">GemPad</div>
                    <div className="mt-1 text-xs text-sky-400">Whitelist-only access</div>
                </div>
            </div>

            {/* Vesting highlights with 3D chart */}
            <div>
                <h3 className="mb-3 text-sm font-semibold text-slate-200">
                    Vesting Highlights
                </h3>

                <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] items-center">
                    {/* 3D pie (no ring) */}
                    <VestingChart3D active={active} onChangeActive={setActive} />

                    {/* legend cards */}
                    <div className="space-y-3 text-xs sm:text-sm">
                        {VESTING_SEGMENTS.map((seg) => {
                            const isActive = seg.id === active;
                            return (
                                <button
                                    key={seg.id}
                                    type="button"
                                    onClick={() => setActive(seg.id)}
                                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-all
                    ${isActive
                                            ? "border-sky-400/70 bg-slate-950/90 shadow-[0_0_25px_rgba(56,189,248,0.45)]"
                                            : "border-slate-800/90 bg-slate-950/70 hover:border-slate-700/90 hover:bg-slate-900/70"
                                        }`}
                                >
                                    <div className="flex items-start gap-2">
                                        <span
                                            className="mt-1 h-2.5 w-2.5 rounded-full"
                                            style={{ backgroundColor: seg.color }}
                                        />
                                        <div>
                                            <div className="text-[0.7rem] uppercase tracking-wide text-slate-400">
                                                {seg.label}
                                            </div>
                                            <p className="mt-0.5 text-[0.7rem] opacity-75">
                                                {seg.description}
                                            </p>
                                        </div>
                                    </div>
                                    <span
                                        className="text-sm font-semibold"
                                        style={{ color: seg.color }}
                                    >
                                        {seg.value}%
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            <p className="mt-1 text-xs opacity-60">
                Full allocation tables, vesting contracts, and wallet addresses are
                published on-chain and can be inspected directly in the VAULTEX DApp.
            </p>
        </section>
    );
}

export function RoadmapSection() {
    return (
        <section className="card space-y-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-2xl font-bold">Roadmap</h2>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                    Three phased launch plan
                </span>
            </div>

            <div className="grid gap-4 text-sm md:grid-cols-3">
                {/* Phase 1 */}
                <div className="relative rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4">
                    <div className="absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-sky-500 via-sky-400 to-cyan-300" />
                    <div className="mb-1 text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Phase 1
                    </div>
                    <div className="mb-2 text-base font-semibold text-sky-400">
                        Launch &amp; Presale
                    </div>
                    <ul className="space-y-1 list-disc list-inside opacity-80">
                        <li>Whitelist KYC live</li>
                        <li>GemPad presale</li>
                        <li>Audit &amp; listing prep</li>
                    </ul>
                </div>

                {/* Phase 2 */}
                <div className="relative rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4">
                    <div className="absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-300" />
                    <div className="mb-1 text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Phase 2
                    </div>
                    <div className="mb-2 text-base font-semibold text-sky-400">
                        Post-TGE Utility
                    </div>
                    <ul className="space-y-1 list-disc list-inside opacity-80">
                        <li>Vesting claims on mainnet</li>
                        <li>Partner integrations</li>
                        <li>Liquidity programs</li>
                    </ul>
                </div>

                {/* Phase 3 */}
                <div className="relative rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4">
                    <div className="absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-300" />
                    <div className="mb-1 text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Phase 3
                    </div>
                    <div className="mb-2 text-base font-semibold text-sky-400">
                        Growth
                    </div>
                    <ul className="space-y-1 list-disc list-inside opacity-80">
                        <li>Exchange listings</li>
                        <li>Rewards/quests module</li>
                        <li>Ecosystem grants</li>
                    </ul>
                </div>
            </div>
        </section>
    );
}

export function TrustSection() {
    return (
        <section className="card space-y-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-2xl font-bold">Compliance &amp; Trust</h2>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                    Security, transparency, and guardrails
                </span>
            </div>

            <div className="grid gap-4 text-sm md:grid-cols-3">
                {/* On-chain KYC */}
                <div className="rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4">
                    <div className="mb-3 flex items-center gap-3">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl
                            bg-gradient-to-br from-sky-500 via-blue-500 to-cyan-300
                            shadow-[0_0_18px_rgba(56,189,248,0.5)]">
                            <svg
                                viewBox="0 0 24 24"
                                className="h-6 w-6 text-slate-950"
                                aria-hidden="true"
                            >
                                <path
                                    d="M12 3 5 6v6c0 3.4 3 6.6 7 7.9 4-1.3 7-4.5 7-7.9V6l-7-3z"
                                    fill="currentColor"
                                />
                                <path
                                    d="M10.2 11.6 9 12.9l2.3 2.4 3.7-3.9-1.3-1.2-2.4 2.5-1.1-1.1z"
                                    fill="#020617"
                                />
                            </svg>
                        </div>
                        <div className="font-semibold">On-Chain KYC Registry</div>
                    </div>
                    <p className="opacity-80">
                        Wallets verified via our KYC partner are written to an on-chain
                        registry; only approved addresses can join the VAULTEX presale.
                    </p>
                </div>

                {/* Verifiable Vesting */}
                <div className="rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4">
                    <div className="mb-3 flex items-center gap-3">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl
                            bg-gradient-to-br from-indigo-500 via-sky-500 to-cyan-300
                            shadow-[0_0_18px_rgba(79,70,229,0.55)]">
                            <svg
                                viewBox="0 0 24 24"
                                className="h-6 w-6 text-slate-950"
                                aria-hidden="true"
                            >
                                <path
                                    d="M4 18V9l4-3 4 3v9l-4 3-4-3z"
                                    fill="currentColor"
                                />
                                <path
                                    d="M12 18V7l4-3 4 3v11l-4 3-4-3z"
                                    fill="#020617"
                                />
                            </svg>
                        </div>
                        <div className="font-semibold">Verifiable Vesting</div>
                    </div>
                    <p className="opacity-80">
                        Role-based schedules (Team / Advisors / Marketing) are enforced by
                        smart contracts. Claim history stays transparent and queryable
                        on-chain.
                    </p>
                </div>

                {/* Security Discipline */}
                <div className="rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4">
                    <div className="mb-3 flex items-center gap-3">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl
                            bg-gradient-to-br from-emerald-500 via-sky-500 to-cyan-300
                            shadow-[0_0_18px_rgba(16,185,129,0.55)]">
                            <svg
                                viewBox="0 0 24 24"
                                className="h-6 w-6 text-slate-950"
                                aria-hidden="true"
                            >
                                <path
                                    d="M12 2 5 5v6c0 4.1 3 7.8 7 9 4-1.2 7-4.9 7-9V5l-7-3z"
                                    fill="currentColor"
                                />
                                <path
                                    d="M9 11.5c0-1.7 1.3-3 3-3s3 1.3 3 3v1.5h-6V11.5zM9 14h6v2H9z"
                                    fill="#020617"
                                />
                            </svg>
                        </div>
                        <div className="font-semibold">Security Discipline</div>
                    </div>
                    <p className="opacity-80">
                        Built on OpenZeppelin standards with reentrancy guards, guarded
                        launch windows, and a conservative attack surface for long-term
                        resilience.
                    </p>
                </div>
            </div>
        </section>
    );
}

export function CTASection() {
    return (
        <section className="card relative overflow-hidden text-center">
            {/* soft glow background */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_0%,rgba(56,189,248,0.25),transparent)]" />

            {/* small token icon */}
            <div className="relative mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl
                      bg-gradient-to-br from-sky-500 via-blue-500 to-cyan-300
                      shadow-[0_0_28px_rgba(56,189,248,0.55)]">
                <svg viewBox="0 0 24 24" className="h-7 w-7 text-slate-950">
                    <polygon
                        points="12 3 5 7 5 17 12 21 19 17 19 7 12 3"
                        fill="currentColor"
                    />
                    <path
                        d="M12 9.2 9 11v3l3 1.8 3-1.8v-3l-3-1.8z"
                        fill="#020617"
                    />
                </svg>
            </div>

            <div className="relative">
                <h2 className="text-2xl md:text-3xl font-bold">Join the VLTX Presale</h2>
                <p className="opacity-80 mt-2 max-w-xl mx-auto">
                    Verify once, join with confidence. Vesting and claims stay visible in real time
                    through the VAULTEX DApp.
                </p>

                <div className="mt-6 flex justify-center gap-3">
                    <a
                        className="btn-primary inline-flex items-center gap-2"
                        href="/kyc"
                    >
                        {/* shield / check icon */}
                        <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            aria-hidden="true"
                        >
                            <path
                                d="M12 3 5 6v6c0 3.2 2.8 6.3 7 7.8 4.2-1.5 7-4.6 7-7.8V6l-7-3z"
                                fill="currentColor"
                            />
                            <path
                                d="M10.1 11.7 9 12.8l2.3 2.3 3.7-3.7-1.1-1.1-2.6 2.6-1.2-1.2z"
                                fill="#020617"
                            />
                        </svg>
                        <span>Start KYC</span>
                    </a>

                    <a
                        className="btn-outline inline-flex items-center gap-2"
                        href="/presale"
                    >
                        {/* external link icon */}
                        <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            aria-hidden="true"
                        >
                            <path
                                d="M14 3h7v7h-2V7.4l-6.3 6.3-1.4-1.4L17.6 6H14V3z"
                                fill="currentColor"
                            />
                            <path
                                d="M5 5h7v2H7v10h10v-5h2v7H5V5z"
                                fill="currentColor"
                            />
                        </svg>
                        <span>Open GemPad</span>
                    </a>
                </div>

                <p className="mt-3 text-xs opacity-60">
                    Whitelist-only access. Always double-check URLs before connecting your wallet.
                </p>
            </div>
        </section>
    );
}

export function FAQSection() {
    return (
        <section className="card space-y-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-2xl font-bold">FAQ</h2>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                    Common questions about the presale
                </span>
            </div>

            <div className="space-y-3 text-sm divide-y divide-slate-800/80">
                {/* Q1 */}
                <div className="pt-1 first:pt-0 flex gap-3">
                    <div className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full
                          bg-gradient-to-br from-sky-500 via-blue-500 to-cyan-300
                          text-slate-950 text-xs font-bold flex-shrink-0">
                        ?
                    </div>
                    <div>
                        <div className="font-semibold">Why is KYC required?</div>
                        <p className="opacity-80 mt-1">
                            KYC keeps VAULTEX aligned with launchpad policies and reduces
                            risk for both participants and partners. Only verified wallets
                            are allowed into the presale pool.
                        </p>
                    </div>
                </div>

                {/* Q2 */}
                <div className="pt-3 flex gap-3">
                    <div className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full
                          bg-gradient-to-br from-indigo-500 via-sky-500 to-cyan-300
                          text-slate-950 text-xs font-bold flex-shrink-0">
                        ?
                    </div>
                    <div>
                        <div className="font-semibold">How does vesting work?</div>
                        <p className="opacity-80 mt-1">
                            Each role (Team, Advisors, Marketing) has its own cliff and
                            linear release schedule. Your unlocked balance and claim history
                            are visible at all times inside the VAULTEX DApp.
                        </p>
                    </div>
                </div>

                {/* Q3 */}
                <div className="pt-3 flex gap-3">
                    <div className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full
                          bg-gradient-to-br from-emerald-500 via-sky-500 to-cyan-300
                          text-slate-950 text-xs font-bold flex-shrink-0">
                        ?
                    </div>
                    <div>
                        <div className="font-semibold">Can I join without KYC?</div>
                        <p className="opacity-80 mt-1">
                            No. The presale is fully whitelist-gated and synced to our
                            on-chain KYC registry. If your wallet is not verified, it cannot
                            contribute.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function FooterSection() {
    return (
        <footer className="card mt-10 text-sm">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                {/* Brand */}
                <div className="flex items-center gap-3">
                    <div
                        className="
              flex h-9 w-9 items-center justify-center rounded-2xl
              bg-gradient-to-br from-sky-500 via-blue-500 to-cyan-300
              shadow-[0_0_20px_rgba(56,189,248,0.55)]
            "
                    >
                        <svg viewBox="0 0 24 24" className="h-6 w-6 text-slate-950">
                            <polygon
                                points="12 3 5 7 5 17 12 21 19 17 19 7 12 3"
                                fill="currentColor"
                            />
                            <path
                                d="M12 9.2 9 11v3l3 1.8 3-1.8v-3l-3-1.8z"
                                fill="#020617"
                            />
                        </svg>
                    </div>
                    <div>
                        <div className="text-base font-semibold">VAULTEX</div>
                        <p className="text-xs opacity-70">
                            Compliance-first utility token on Binance Smart Chain.
                        </p>
                    </div>
                </div>

                {/* Nav links */}
                <nav className="flex flex-wrap gap-4 text-xs md:text-sm">
                    <a
                        href="#overview"
                        className="opacity-80 hover:opacity-100 hover:text-sky-400 transition-colors"
                    >
                        Overview
                    </a>
                    <a
                        href="#tokenomics"
                        className="opacity-80 hover:opacity-100 hover:text-sky-400 transition-colors"
                    >
                        Tokenomics
                    </a>
                    <a
                        href="#roadmap"
                        className="opacity-80 hover:opacity-100 hover:text-sky-400 transition-colors"
                    >
                        Roadmap
                    </a>
                    <a
                        href="/presale"
                        className="opacity-80 hover:opacity-100 hover:text-sky-400 transition-colors"
                    >
                        GemPad Presale
                    </a>
                    <a
                        href="/docs"
                        className="opacity-80 hover:opacity-100 hover:text-sky-400 transition-colors"
                    >
                        Docs
                    </a>
                </nav>
            </div>

            {/* Bottom line */}
            <div className="mt-5 flex flex-col gap-2 border-t border-slate-800/80 pt-4 md:flex-row md:items-center md:justify-between">
                <p className="text-[0.7rem] opacity-70">
                    © {new Date().getFullYear()} VAULTEX. All rights reserved.
                </p>
                <p className="text-[0.65rem] opacity-60 text-left md:text-right">
                    VAULTEX is a speculative digital asset. Nothing here is financial or investment advice.
                    Always do your own research and verify contract addresses before interacting.
                </p>
            </div>
        </footer>
    );
}
