"use client";

import { useState } from "react";
import HeroSection from "@/components/HeroCanvas";
import { motion, AnimatePresence } from "framer-motion";
import {
    VestingChart3D,
    VESTING_SEGMENTS,
    type SegmentId,
} from "@/components/VestingChart3D";
import Link from "next/link";

const PinkSaleUrl = "";

const faqItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, delay: i * 0.06, ease: "easeOut" },
    }),
};

const answerVariants = {
    collapsed: { opacity: 0, height: 0 },
    expanded: { opacity: 1, height: "auto" },
};

const FAQ_ITEMS = [
    {
        q: "How does the VLTX presale work?",
        a: "VLTX launches on Binance Smart Chain via PinkSale. Contributions are made in BNB, and raised funds seed and lock liquidity. Tokens are distributed after the presale ends and liquidity is added.",
    },
    {
        q: "How does vesting work?",
        a: "Team and marketing allocations are locked in a dedicated Vesting Vault. Each role has its own cliff and linear unlock schedule. All claims are visible in real time in the VAULTEX dApp and on BscScan.",
    },
    {
        q: "Is the presale open to everyone?",
        a: "The first phase is whitelist-focused to stabilize early price discovery. Later phases and post-launch trading on DEXs are open to anyone with access to BSC, subject to local regulations.",
    },
    {
        q: "Are there any trading taxes or fees?",
        a: "At TGE, VLTX launches with 0% buy and sell fees. The contract can only enable modest fees within a strict cap, and any change would be clearly communicated to the community in advance.",
    },
    {
        q: "What protections are there against bots and rugs?",
        a: "Launch limits (max transaction size, max wallet, cooldowns, and anti-sniper blocks) help slow down bots during the first blocks after TGE. Liquidity locks and governance locks reduce rug risk.",
    },
    {
        q: "Where can I verify contracts and allocations?",
        a: "Core contracts (token, vesting vault, presale) are verified on BscScan. The VAULTEX dApp surfaces the same data in a clean UI, including contract addresses, vesting progress, and claimable balances.",
    },
];
const chartVariants = {
    hidden: { opacity: 0, y: 32, scale: 0.96 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.5, ease: "easeOut" },
    },
};
const legendItemVariants = {
    hidden: { opacity: 0, x: 16 },
    visible: (i: number) => ({
        opacity: 1,
        x: 0,
        transition: { delay: 0.06 * i, duration: 0.35 },
    }),
};
const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: 0.08 * i, duration: 0.4 },
    }),
};

const trustCardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, delay: i * 0.07, ease: "easeOut" },
    }),
};

const footerVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { delay: 0.25, duration: 0.35 },
    },
};

const footerTopVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
    },
};

const footerBottomVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
        opacity: 0.8,
        y: 0,
        transition: { duration: 0.45, delay: 0.1, ease: "easeOut" },
    },
};

const airdropHeaderVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: "easeOut" },
    },
};

const airdropHighlightVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.4, ease: "easeOut" },
    },
};

const airdropStepVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, delay: i * 0.08, ease: "easeOut" },
    }),
};

const roadmapCardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, delay: i * 0.07, ease: "easeOut" },
    }),
};

export function OverviewSection() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center">
                {/* Animated badge */}
                <div
                    className="
            inline-flex items-center gap-2
            rounded-full border border-sky-500/30 bg-sky-500/5
            px-4 py-1.5
            text-[11px] font-medium uppercase tracking-[0.25em]
            text-sky-300/90
            animate-pulse
          "
                >
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
                    <span>Secure · KYC · Anti-Bot</span>
                </div>

                {/* Main headline */}
                <h2 className="mt-4 text-7xl md:text-7xl font-semibold tracking-tight">
                    <span className="bg-gradient-to-r from-sky-400 via-blue-300 to-emerald-300 bg-clip-text text-transparent">
                        The next generation of digital asset security
                    </span>
                </h2>

            </div>

            {/* Body */}
            <div className="flex flex-col lg:flex-row gap-10 pt-16">
                <div className="w-full lg:w-1/2 text-center lg:text-left pt-6">
                    <p className="opacity-80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                        VAULTEX is a next-generation digital asset engineered to hard-code
                        trust, transparency, and sustainable long-term growth into
                        decentralized finance.
                    </p>
                    <p className="mt-2 opacity-80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                        With 0% fees at launch, deep liquidity locking, verifiable KYC and
                        audit protection, and advanced anti-bot defense, VAULTEX makes real
                        value something securely stored, transparently managed, and built to
                        last.
                    </p>

                    {/* CTAs */}
                    <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
                        {/* Primary CTA – Presale */}
                        <Link
                            href={PinkSaleUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="
    inline-flex items-center justify-center
    rounded-full px-7 py-2.5 text-sm font-semibold
    bg-gradient-to-r from-blue-500 to-sky-400
    text-white shadow-[0_0_25px_rgba(56,189,248,0.45)]
    hover:shadow-[0_0_40px_rgba(56,189,248,0.8)]
    hover:from-blue-400 hover:to-sky-300
    transition-all duration-200
    border border-white/10
  "
                        >
                            Open Presale on PinkSale
                        </Link>

                        {/* Secondary CTA – About */}
                        <Link
                            href="/about"
                            className="
                inline-flex items-center justify-center
                rounded-full px-7 py-2.5 text-sm font-semibold
                border border-slate-500/60
                text-slate-100/90
                bg-slate-900/40
                hover:bg-slate-800/70 hover:border-slate-300/70
                transition-all duration-200
              "
                        >
                            Learn more about VAULTEX
                        </Link>
                    </div>
                </div>

                <div className="w-full lg:w-1/2">
                    <HeroSection />
                </div>
            </div>
        </div>
    );
}

export function VideoSection() {
    return (
        <section id="video" className="card relative overflow-hidden space-y-7">
            {/* soft background glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_10%_0%,rgba(56,189,248,0.25),transparent_55%),radial-gradient(70%_100%_at_90%_100%,rgba(52,211,153,0.25),transparent_55%)]" />

            {/* Heading */}
            <motion.div
                className="relative group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-slate-950/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-sky-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]" />
                        Project Walkthrough
                    </div>

                    <h2 className="mt-3 relative text-2xl font-bold tracking-tight text-slate-50 transition-colors duration-300 group-hover:text-sky-100">
                        Watch How VAULTEX Works
                        <span
                            className="pointer-events-none absolute -bottom-1 left-0 h-[2px] w-0 
                            bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-500
                            transition-all duration-300 group-hover:w-full"
                        />
                    </h2>
                </div>

                <span className="text-xs uppercase tracking-[0.18em] text-slate-400 group-hover:text-sky-300 transition-colors">
                    Real product · Real flow · No hype
                </span>
            </motion.div>

            {/* Body */}
            <motion.div
                className="relative grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
            >
                {/* Video */}
                <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-black shadow-[0_20px_50px_rgba(15,23,42,0.8)]">
                    <div className="relative aspect-video">
                        <iframe
                            src="https://www.youtube.com/embed/30t03vQQtGI?rel=0&modestbranding=1"
                            title="VAULTEX Project Overview"
                            className="absolute inset-0 h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>

                {/* Description */}
                <div className="space-y-3 text-sm">
                    <p className="opacity-85">
                        This short walkthrough explains the core idea behind{" "}
                        <span className="font-semibold text-sky-300">VAULTEX</span>, how the platform
                        is structured, and how users interact with the ecosystem from day one.
                    </p>

                    <p className="opacity-80">
                        We focus on transparency, real utility, and a clean user flow — no confusing
                        mechanics, no artificial hype loops.
                    </p>

                    <p className="text-xs opacity-60">
                        All visuals and flows shown are from the real product. No mockups or
                        conceptual demos.
                    </p>
                </div>
            </motion.div>

            {/* CTA row */}
            <motion.div
                className="relative mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <div className="text-xs sm:text-sm opacity-75">
                    Prefer reading or exploring deeper? Continue with the docs or ecosystem overview.
                </div>

                <div className="flex flex-wrap gap-2 sm:justify-end">
                    <Link
                        href="/docs"
                        className="inline-flex items-center justify-center rounded-full px-6 py-2 text-xs sm:text-sm font-semibold
                        bg-gradient-to-r from-sky-500 to-emerald-400 text-slate-950
                        shadow-[0_0_24px_rgba(56,189,248,0.6)]
                        hover:from-sky-400 hover:to-emerald-300 hover:shadow-[0_0_34px_rgba(56,189,248,0.9)]
                        transition-all duration-200"
                    >
                        Explore Documentation
                    </Link>

                    <Link
                        href="/airdrop"
                        className="inline-flex items-center justify-center rounded-full px-6 py-2 text-xs sm:text-sm font-semibold
                        border border-slate-600/80 bg-slate-950/70 text-slate-100
                        hover:border-sky-400 hover:text-sky-200 hover:bg-slate-900
                        transition-all duration-200"
                    >
                        Join the Community
                    </Link>
                </div>
            </motion.div>
        </section>
    );
}
// export function AirdropSection() {
//     return (
//         <section id="airdrop" className="card relative overflow-hidden space-y-7">
//             {/* soft background glow */}
//             <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_10%_0%,rgba(56,189,248,0.25),transparent_55%),radial-gradient(70%_100%_at_90%_100%,rgba(52,211,153,0.25),transparent_55%)]" />

//             {/* Heading */}
//             <motion.div
//                 className="relative group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true, amount: 0.4 }}
//                 variants={airdropHeaderVariants}
//             >
//                 <div>
//                     <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-slate-950/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-300">
//                         <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
//                         VLTX Community Airdrop
//                     </div>
//                     <h2 className="mt-3 relative text-2xl font-bold tracking-tight text-slate-50 transition-colors duration-300 group-hover:text-sky-100">
//                         Join the Early Community, Earn VLTX
//                         <span
//                             className="pointer-events-none absolute -bottom-1 left-0 h-[2px] w-0 
//                 bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-500
//                 transition-all duration-300 group-hover:w-full"
//                         />
//                     </h2>
//                 </div>

//                 <span className="text-xs uppercase tracking-[0.18em] text-slate-400 transition-colors duration-300 group-hover:text-sky-300">
//                     Powered by Galxe quests · Human-first, not bot-first
//                 </span>
//             </motion.div>

//             {/* Body grid */}
//             <motion.div
//                 className="relative grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start"
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true, amount: 0.35 }}
//             >
//                 {/* Left – explanation */}
//                 <motion.div variants={airdropHighlightVariants} className="space-y-3 text-sm">
//                     <p className="opacity-85">
//                         VLTX reserves{" "}
//                         <span className="font-semibold text-emerald-300">3% of total supply</span> to
//                         reward the first real community members who help us grow before and around the
//                         presale. No random bot farm, no fake volume — just verifiable humans.
//                     </p>
//                     <p className="opacity-80">
//                         Phase 1 is managed entirely via{" "}
//                         <span className="font-semibold">Galxe quests</span>: follow on X, join the
//                         official Telegram, and complete simple tasks. Eligible wallets will be
//                         snapshotted and included in the initial community airdrop plan.
//                     </p>
//                     <p className="text-xs opacity-60">
//                         Full details, snapshots, and distribution rules are documented in the VAULTEX
//                         docs and will be announced on all official channels before any tokens are
//                         sent.
//                     </p>
//                 </motion.div>

//                 {/* Right – mini stats / bullets */}
//                 <motion.div
//                     className="grid gap-3 text-xs sm:text-sm"
//                     initial="hidden"
//                     whileInView="visible"
//                     viewport={{ once: true, amount: 0.35 }}
//                 >
//                     <motion.div
//                         custom={0}
//                         variants={airdropStepVariants}
//                         className="rounded-xl border border-slate-800/80 bg-slate-950/85 p-4 shadow-[0_10px_30px_rgba(15,23,42,0.7)]"
//                     >
//                         <div className="text-[0.7rem] uppercase tracking-wide text-slate-400">
//                             What you do
//                         </div>
//                         <ul className="mt-1 space-y-1.5 opacity-85 list-disc list-inside">
//                             <li>Complete VLTX quests on Galxe</li>
//                             <li>Follow VAULTEX on X &amp; join Telegram</li>
//                             <li>Stay in the community through presale</li>
//                         </ul>
//                     </motion.div>

//                     <motion.div
//                         custom={1}
//                         variants={airdropStepVariants}
//                         className="rounded-xl border border-slate-800/80 bg-slate-950/85 p-4 shadow-[0_10px_30px_rgba(15,23,42,0.7)]"
//                     >
//                         <div className="text-[0.7rem] uppercase tracking-wide text-slate-400">
//                             What you get
//                         </div>
//                         <ul className="mt-1 space-y-1.5 opacity-85 list-disc list-inside">
//                             <li>Eligibility for the initial community airdrop</li>
//                             <li>Priority for future quests and rewards</li>
//                             <li>First-in exposure to the VAULTEX ecosystem</li>
//                         </ul>
//                     </motion.div>
//                 </motion.div>
//             </motion.div>

//             {/* CTA row */}
//             <motion.div
//                 className="relative mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true, amount: 0.4 }}
//                 variants={footerTopVariants}
//             >
//                 <div className="text-xs sm:text-sm opacity-75">
//                     Start with the VLTX Airdrop Hub and follow the steps there. Only interact with
//                     links from this website or our official X and Telegram.
//                 </div>

//                 <div className="flex flex-wrap gap-2 sm:justify-end">
//                     <Link
//                         href="/airdrop"
//                         className="inline-flex items-center justify-center rounded-full px-6 py-2 text-xs sm:text-sm font-semibold
//                        bg-gradient-to-r from-sky-500 to-emerald-400 text-slate-950
//                        shadow-[0_0_24px_rgba(56,189,248,0.6)]
//                        hover:from-sky-400 hover:to-emerald-300 hover:shadow-[0_0_34px_rgba(56,189,248,0.9)]
//                        transition-all duration-200"
//                     >
//                         Open Airdrop Hub
//                     </Link>

//                     <Link
//                         href="/docs#airdrop"
//                         className="inline-flex items-center justify-center rounded-full px-6 py-2 text-xs sm:text-sm font-semibold
//                        border border-slate-600/80 bg-slate-950/70 text-slate-100
//                        hover:border-sky-400 hover:text-sky-200 hover:bg-slate-900
//                        transition-all duration-200"
//                     >
//                         Read Airdrop Docs
//                     </Link>
//                 </div>
//             </motion.div>
//         </section>
//     );
// }
export function WhySection() {
    return (
        <section className="grid gap-4 md:grid-cols-3">
            {/* Anti-Bot */}
            <div className="card group transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.85)]">
                <div
                    className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl
                               bg-gradient-to-br from-cyan-400/90 via-sky-400/80 to-blue-500/90
                               shadow-[0_0_24px_rgba(56,189,248,0.6)]
                               transition-all duration-300 group-hover:scale-110
                               group-hover:shadow-[0_0_40px_rgba(56,189,248,0.9)]"
                >
                    {/* Shield + slash (anti-bot) */}
                    <svg
                        viewBox="0 0 24 24"
                        className="h-7 w-7 text-slate-950"
                        aria-hidden="true"
                    >
                        <path
                            d="M12 2.5 5 5.3v5.9c0 4.6 3.1 8.9 7 10.3 3.9-1.4 7-5.7 7-10.3V5.3L12 2.5z"
                            fill="currentColor"
                        />
                        <path
                            d="M9 15.5 15.5 9"
                            stroke="#0f172a"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                        />
                        <circle cx="10" cy="10" r="1.1" fill="#0f172a" />
                        <circle cx="14" cy="14" r="1.1" fill="#0f172a" />
                    </svg>
                </div>
                <h3 className="font-semibold mb-2">Aggressive Anti-Bot Defense</h3>
                <p className="opacity-80">
                    If you're here with a bot, don&apos;t bother. VAULTEX is tuned to block
                    predatory automation and keep trading fair for real users.
                </p>
            </div>

            {/* Vesting */}
            <div className="card group transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.85)]">
                <div
                    className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl
                               bg-gradient-to-br from-sky-400/90 via-blue-400/80 to-indigo-500/90
                               shadow-[0_0_24px_rgba(59,130,246,0.6)]
                               transition-all duration-300 group-hover:scale-110
                               group-hover:shadow-[0_0_40px_rgba(59,130,246,0.9)]"
                >
                    {/* Clock + bars (vesting / time unlock) */}
                    <svg
                        viewBox="0 0 24 24"
                        className="h-7 w-7 text-slate-950"
                        aria-hidden="true"
                    >
                        <circle cx="11" cy="10" r="4.2" fill="currentColor" />
                        <path
                            d="M11 8v2.2l1.8 1"
                            stroke="#0f172a"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <rect x="15" y="11.5" width="1.8" height="5" rx="0.7" fill="currentColor" />
                        <rect x="12.4" y="13" width="1.8" height="3.5" rx="0.7" fill="currentColor" />
                        <rect x="9.8" y="14" width="1.8" height="2.5" rx="0.7" fill="currentColor" />
                    </svg>
                </div>
                <h3 className="font-semibold mb-2">Transparent Vesting</h3>
                <p className="opacity-80">
                    Allocations, cliffs, and linear schedules are visible in the dApp, with every
                    claim executed on-chain and fully auditable.
                </p>
            </div>

            {/* Token Design */}
            <div className="card group transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.85)]">
                <div
                    className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl
                               bg-gradient-to-br from-indigo-500/90 via-violet-500/80 to-sky-400/90
                               shadow-[0_0_24px_rgba(79,70,229,0.6)]
                               transition-all duration-300 group-hover:scale-110
                               group-hover:shadow-[0_0_40px_rgba(79,70,229,0.9)]"
                >
                    {/* Token + network (tokenomics) */}
                    <svg
                        viewBox="0 0 24 24"
                        className="h-7 w-7 text-slate-950"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="12" r="5.2" fill="currentColor" />
                        <circle cx="12" cy="12" r="2.3" fill="#0f172a" />
                        <path
                            d="M7 7 9 9"
                            stroke="#0f172a"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                        />
                        <path
                            d="M15 9 17 7"
                            stroke="#0f172a"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                        />
                        <path
                            d="M9 15 7 17"
                            stroke="#0f172a"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                        />
                        <path
                            d="M15 15 17 17"
                            stroke="#0f172a"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>
                <h3 className="font-semibold mb-2">Clean, Listing-Ready Tokenomics</h3>
                <p className="opacity-80">
                    No stealth taxes, hidden rules, or opaque mechanics—VLTX is engineered for
                    CEX/DEX listings and long-term integrations.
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
        <section className="card mt-48 space-y-10">
            {/* Heading */}
            <motion.div
                className="group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <h2 className="relative text-2xl font-bold tracking-tight text-slate-50 transition-colors duration-300 group-hover:text-sky-100">
                    Tokenomics
                    <span
                        className="pointer-events-none absolute -bottom-1 left-0 h-[2px] w-0 
                       bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-500
                       transition-all duration-300 group-hover:w-full"
                    />
                </h2>
                <span className="text-xs uppercase tracking-[0.2em] text-slate-400 transition-colors duration-300 group-hover:text-sky-300">
                    VAULTEX · VLTX
                </span>
            </motion.div>

            {/* Core stats */}
            <motion.div
                className="grid gap-4 text-sm md:grid-cols-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                <motion.div
                    custom={0}
                    variants={cardVariants}
                    className="group rounded-xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 to-slate-950/90 p-4
                     shadow-[0_12px_40px_rgba(15,23,42,0.6)]
                     transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-[0_18px_55px_rgba(56,189,248,0.35)]"
                >
                    <div className="text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Ticker
                    </div>
                    <div className="mt-1 text-lg font-semibold text-sky-400">VLTX</div>
                </motion.div>

                <motion.div
                    custom={1}
                    variants={cardVariants}
                    className="group rounded-xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 to-slate-950/90 p-4
                     shadow-[0_12px_40px_rgba(15,23,42,0.6)]
                     transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-[0_18px_55px_rgba(56,189,248,0.35)]"
                >
                    <div className="text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Network
                    </div>
                    <div className="mt-1 text-lg font-semibold">BSC</div>
                    <div className="mt-1 inline-flex rounded-full bg-emerald-500/10 px-2 py-0.5 text-[0.65rem] font-medium text-emerald-400 group-hover:bg-emerald-500/20">
                        BEP-20
                    </div>
                </motion.div>

                <motion.div
                    custom={2}
                    variants={cardVariants}
                    className="group rounded-xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 to-slate-950/90 p-4
                     shadow-[0_12px_40px_rgba(15,23,42,0.6)]
                     transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-[0_18px_55px_rgba(56,189,248,0.35)]"
                >
                    <div className="text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Total Supply
                    </div>
                    <div className="mt-1 text-lg font-semibold text-sky-400">
                        1,000,000,000 VLTX
                    </div>
                </motion.div>

                <motion.div
                    custom={3}
                    variants={cardVariants}
                    className="group rounded-xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 to-slate-950/90 p-4
                     shadow-[0_12px_40px_rgba(15,23,42,0.6)]
                     transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-[0_18px_55px_rgba(56,189,248,0.35)]"
                >
                    <div className="text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Presale Platform
                    </div>
                    <div className="mt-1 text-lg font-semibold">PinkSale</div>
                    <div className="mt-1 text-xs text-sky-400 group-hover:text-sky-300">
                        Whitelist-only access
                    </div>
                </motion.div>
            </motion.div>

            {/* Vesting highlights with 3D chart */}
            <motion.div
                className="space-y-5"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
            >
                <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)]">
                    {/* 3D pie */}
                    <motion.div variants={chartVariants}>
                        <VestingChart3D active={active} onChangeActive={setActive} />
                    </motion.div>

                    {/* legend cards */}
                    <div className="space-y-3 px-0 text-xs sm:text-sm sm:px-4 lg:px-8">
                        {VESTING_SEGMENTS.map((seg, index) => {
                            const isActive = seg.id === active;
                            return (
                                <motion.button
                                    key={seg.id}
                                    type="button"
                                    custom={index}
                                    variants={legendItemVariants}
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
                                </motion.button>
                            );
                        })}
                    </div>
                </div>

                {/* footer text */}
                <motion.p
                    variants={footerVariants}
                    className="text-center mt-1 text-[0.7rem] text-slate-400 sm:text-xs"
                >
                    All allocations, vesting schedules, and designated wallets are
                    transparently published on-chain and can be verified at any time
                    inside the VAULTEX dApp.
                </motion.p>
            </motion.div>
        </section>
    );
}

export function RoadmapSection() {
    return (
        <section className="card space-y-6">
            {/* Heading */}
            <motion.div
                className="group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <h2 className="relative text-2xl font-bold tracking-tight text-slate-50 transition-colors duration-300 group-hover:text-sky-100">
                    Roadmap
                    <span
                        className="pointer-events-none absolute -bottom-1 left-0 h-[2px] w-0 
                       bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-500
                       transition-all duration-300 group-hover:w-full"
                    />

                </h2>
                <span className="text-xs uppercase tracking-[0.18em] text-slate-400 transition-colors duration-300 group-hover:text-sky-300">
                    Fair launch · Anti-bot · Investor-first
                </span>
            </motion.div>

            {/* Phases */}
            <motion.div
                className="grid gap-4 text-sm md:grid-cols-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                {/* Phase 1 */}
                <motion.div
                    custom={0}
                    variants={roadmapCardVariants}
                    className="group relative rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4
                     shadow-[0_12px_40px_rgba(15,23,42,0.7)]
                     transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-[0_18px_55px_rgba(56,189,248,0.38)]"
                >
                    <div className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-sky-500 via-sky-400 to-cyan-300" />
                    <div className="mb-1 text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Phase 1
                    </div>
                    <div className="mb-2 text-base font-semibold text-sky-400">
                        Launch &amp; Fair Presale
                    </div>
                    <ul className="space-y-1 list-disc list-inside opacity-85">
                        <li>PinkSale presale &amp; liquidity setup</li>
                        <li>60% liquidity locked for long-term price protection</li>
                        <li>Strong anti-bot guards for a human-first launch</li>
                    </ul>
                </motion.div>

                {/* Phase 2 */}
                <motion.div
                    custom={1}
                    variants={roadmapCardVariants}
                    className="group relative rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4
                     shadow-[0_12px_40px_rgba(15,23,42,0.7)]
                     transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-[0_18px_55px_rgba(56,189,248,0.38)]"
                >
                    <div className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-300" />
                    <div className="mb-1 text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Phase 2
                    </div>
                    <div className="mb-2 text-base font-semibold text-sky-400">
                        Utility &amp; Long-Term Marketing
                    </div>
                    <ul className="space-y-1 list-disc list-inside opacity-85">
                        <li>Vesting claims live on mainnet (team &amp; marketing)</li>
                        <li>20% allocation reserved for long-term marketing &amp; growth</li>
                        <li>Ongoing content, KOLs, and community-driven campaigns</li>
                    </ul>
                </motion.div>

                {/* Phase 3 */}
                <motion.div
                    custom={2}
                    variants={roadmapCardVariants}
                    className="group relative rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4
                     shadow-[0_12px_40px_rgba(15,23,42,0.7)]
                     transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/70 hover:shadow-[0_18px_55px_rgba(52,211,153,0.4)]"
                >
                    <div className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-300" />
                    <div className="mb-1 text-[0.7rem] uppercase tracking-wide text-slate-400">
                        Phase 3
                    </div>
                    <div className="mb-2 text-base font-semibold text-sky-400">
                        Sustainable Growth
                    </div>
                    <ul className="space-y-1 list-disc list-inside opacity-85">
                        <li>DEX &amp; CEX listings with deeper liquidity</li>
                        <li>Rewards &amp; quests designed for real users, not bots</li>
                        <li>Ecosystem grants and partnerships for long-term holders</li>
                    </ul>
                </motion.div>
            </motion.div>
        </section>
    );
}

export function TrustSection() {
    return (
        <section className="card space-y-6">
            {/* Heading */}
            <motion.div
                className="group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <h2 className="relative text-2xl font-bold tracking-tight text-slate-50 transition-colors duration-300 group-hover:text-sky-100">
                    Compliance &amp; Trust
                    <span
                        className="pointer-events-none absolute -bottom-1 left-0 h-[2px] w-0 
                       bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-500
                       transition-all duration-300 group-hover:w-full"
                    />
                </h2>
                <span className="text-xs uppercase tracking-[0.18em] text-slate-400 transition-colors duration-300 group-hover:text-sky-300">
                    Security, transparency, and fair launch
                </span>
            </motion.div>

            {/* Pillars */}
            <motion.div
                className="grid gap-4 text-sm md:grid-cols-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                {/* Transparent Vesting */}
                <motion.div
                    custom={0}
                    variants={trustCardVariants}
                    className="group rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4
                     shadow-[0_12px_40px_rgba(15,23,42,0.7)]
                     transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-[0_18px_55px_rgba(56,189,248,0.38)]"
                >
                    <div className="mb-3 flex items-center gap-3">
                        <div
                            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl
                         bg-gradient-to-br from-indigo-500 via-sky-500 to-cyan-300
                         shadow-[0_0_18px_rgba(79,70,229,0.55)]"
                        >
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
                        <div className="font-semibold">Transparent Vesting</div>
                    </div>
                    <p className="opacity-80">
                        Team and marketing allocations are locked in a dedicated vesting
                        vault. All schedules, cliffs, and claim events are enforced by smart
                        contracts and can be verified directly on-chain.
                    </p>
                </motion.div>

                {/* Locked Liquidity & Marketing Focus */}
                <motion.div
                    custom={1}
                    variants={trustCardVariants}
                    className="group rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4
                     shadow-[0_12px_40px_rgba(15,23,42,0.7)]
                     transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/70 hover:shadow-[0_18px_55px_rgba(52,211,153,0.4)]"
                >
                    <div className="mb-3 flex items-center gap-3">
                        <div
                            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl
                         bg-gradient-to-br from-emerald-500 via-sky-500 to-cyan-300
                         shadow-[0_0_18px_rgba(16,185,129,0.55)]"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="h-6 w-6 text-slate-950"
                                aria-hidden="true"
                            >
                                <path
                                    d="M4 10.5 12 4l8 6.5-8 7-8-7z"
                                    fill="currentColor"
                                />
                                <path
                                    d="M8 10.5 12 7l4 3.5-4 3.5-4-3.5z"
                                    fill="#020617"
                                />
                            </svg>
                        </div>
                        <div className="font-semibold">Locked Liquidity &amp; Marketing</div>
                    </div>
                    <p className="opacity-80">
                        Around 60% of supply is reserved for liquidity and locked to protect
                        price discovery, while 40% is dedicated to long-term marketing and
                        ecosystem growth—no hidden taxes or surprise reallocations.
                    </p>
                </motion.div>

                {/* Rug-Resistant Design */}
                <motion.div
                    custom={2}
                    variants={trustCardVariants}
                    className="group rounded-xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-slate-800/80 p-4
                     shadow-[0_12px_40px_rgba(15,23,42,0.7)]
                     transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-[0_18px_55px_rgba(56,189,248,0.38)]"
                >
                    <div className="mb-3 flex items-center gap-3">
                        <div
                            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl
                         bg-gradient-to-br from-sky-500 via-blue-500 to-cyan-300
                         shadow-[0_0_18px_rgba(56,189,248,0.5)]"
                        >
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
                        <div className="font-semibold">Rug-Resistant Design</div>
                    </div>
                    <p className="opacity-80">
                        Built on audited OpenZeppelin standards with guarded launch limits,
                        anti-bot protections, and one-way governance locks. Once limits and
                        fees are locked, control shifts toward long-term holders—not a
                        central operator.
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
}

export function CTASection() {
    return (
        <section className="card relative overflow-hidden text-center">
            {/* soft glow background */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_0%,rgba(56,189,248,0.25),transparent)]" />

            {/* small token icon */}
            <div
                className="relative mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl
                   bg-gradient-to-br from-sky-500 via-blue-500 to-cyan-300
                   shadow-[0_0_28px_rgba(56,189,248,0.55)]"
            >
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
                    Take part in a fair, bot-protected launch. Liquidity locks and vesting
                    schedules are fully transparent and can be tracked in real time
                    through the VAULTEX dApp.
                </p>

                <div className="mt-6 flex justify-center gap-3">
                    <a
                        className="btn-primary inline-flex items-center gap-2"
                        href="/presale"
                    >
                        {/* rocket / launch icon */}
                        <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            aria-hidden="true"
                        >
                            <path
                                d="M12 2 7 7l2 2-3 3-2 6 6-2 3-3 2 2 5-5C18.5 6 15.3 2.8 12 2z"
                                fill="currentColor"
                            />
                            <path
                                d="M9 18 6 19l1-3 6-6 2 2-6 6z"
                                fill="#020617"
                            />
                        </svg>
                        <span>Open PinkSale Presale</span>
                    </a>

                    <a
                        className="btn-outline inline-flex items-center gap-2"
                        href="/about"
                    >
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
                        <span>Docs</span>
                    </a>
                </div>

                <p className="mt-3 text-xs opacity-60">
                    Presale is hosted on PinkSale. Always double-check URLs and contract
                    addresses before connecting your wallet.
                </p>
            </div>
        </section>
    );
}

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="card space-y-6">
            {/* Heading */}
            <motion.div
                className="group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            >
                <h2 className="relative text-2xl font-bold tracking-tight text-slate-50 transition-colors duration-300 group-hover:text-sky-100">
                    FAQ
                    <span
                        className="pointer-events-none absolute -bottom-1 left-0 h-[2px] w-0 
                       bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-500
                       transition-all duration-300 group-hover:w-full"
                    />
                </h2>
                <span className="text-xs uppercase tracking-[0.18em] text-slate-400 transition-colors duration-300 group-hover:text-sky-300">
                    Common questions about the presale
                </span>
            </motion.div>

            {/* Items */}
            <motion.div
                className="space-y-3 text-sm divide-y divide-slate-800/80"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
            >
                {FAQ_ITEMS.map((item, i) => {
                    const isOpen = openIndex === i;

                    return (
                        <motion.div
                            key={item.q}
                            custom={i}
                            variants={faqItemVariants}
                            className="pt-3 first:pt-0"
                        >
                            <button
                                type="button"
                                onClick={() => setOpenIndex(isOpen ? null : i)}
                                className="flex w-full items-start gap-3 text-left group"
                            >
                                <div
                                    className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full
                             bg-gradient-to-br from-sky-500 via-blue-500 to-cyan-300
                             text-slate-950 text-xs font-bold flex-shrink-0
                             group-hover:scale-105 transition-transform"
                                >
                                    ?
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="font-semibold">{item.q}</div>
                                        <span
                                            className={`mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full border border-slate-700/70 text-[10px] transition-transform ${isOpen ? "rotate-90" : ""
                                                }`}
                                        >
                                            ▸
                                        </span>
                                    </div>
                                </div>
                            </button>

                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        key="content"
                                        initial="collapsed"
                                        animate="expanded"
                                        exit="collapsed"
                                        variants={answerVariants}
                                        transition={{ duration: 0.25, ease: "easeOut" }}
                                        className="pl-10 pr-1"
                                    >
                                        <p className="opacity-80 mt-2">{item.a}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    );
                })}
            </motion.div>
        </section>
    );
}

export function FooterSection() {
    const year = new Date().getFullYear();

    return (
        <footer className="card mt-10 text-sm px-48">
            {/* Top row */}
            <motion.div
                className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={footerTopVariants}
            >
                {/* Brand */}
                <div className="flex items-center gap-3">
                    <div
                        className="
              flex h-9 w-9 items-center justify-center rounded-2xl
              bg-gradient-to-br from-sky-500 via-blue-500 to-cyan-300
              shadow-[0_0_20px_rgba(56,189,248,0.55)]
              transition-transform duration-300 hover:-translate-y-0.5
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
                        <div className="text-base font-semibold tracking-tight">
                            VAULTEX
                        </div>
                        <p className="text-xs opacity-70">
                            Security-first, investor-friendly utility token on Binance Smart
                            Chain.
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
                        href="/vesting"
                        className="opacity-80 hover:opacity-100 hover:text-sky-400 transition-colors"
                    >
                        Vesting
                    </a>
                    <a
                        href="/airdrop"
                        className="opacity-80 hover:opacity-100 hover:text-sky-400 transition-colors"
                    >
                        Airdrop
                    </a>
                    <a
                        href="/presale"
                        className="opacity-80 hover:opacity-100 hover:text-sky-400 transition-colors"
                    >
                        PinkSale Presale
                    </a>
                    {/* <a
                        href="/dapp"
                        className="opacity-80 hover:opacity-100 hover:text-sky-400 transition-colors"
                    >
                        VAULTEX dApp
                    </a> */}
                    <a
                        href="/docs"
                        className="opacity-80 hover:opacity-100 hover:text-sky-400 transition-colors"
                    >
                        Docs
                    </a>
                </nav>
            </motion.div>

            {/* Social links */}
            <motion.div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <p className="text-[0.7rem] uppercase tracking-[0.25em] opacity-60">
                    Join the community
                </p>
                <div className="flex items-center gap-3">
                    {/* X */}
                    <a
                        href="https://x.com/Vaultex__"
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

                    {/* Telegram */}
                    <a
                        href="https://t.me/vaultex" // change to your real link
                        target="_blank"
                        rel="noreferrer"
                        className="group flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/60
                                   hover:border-sky-400 hover:bg-sky-500/10 hover:text-sky-400 transition-colors"
                        aria-label="VAULTEX on Telegram"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            aria-hidden="true"
                        >
                            <path
                                fill="currentColor"
                                d="M21.5 4.2 3.9 11.1c-1.2.5-1.2 1.3-.2 1.6l4.3 1.3 1.6 5c.2.4.1.5.5.5s.5-.2.7-.4l2.3-2.3 4.3 3.2c.8.4 1.3.2 1.5-.7l2.6-12.4c.3-1.2-.5-1.7-1.5-1.3zM9 12.9l8.7-5.4c.4-.3.7 0 .4.2l-7.4 6.7-.4 3.3-1.3-4.8z"
                            />
                        </svg>
                    </a>

                    {/* Discord */}
                    <a
                        href="https://discord.gg/vaultex" // change to your real invite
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
            </motion.div>

            {/* Bottom line */}
            <motion.div
                className="mt-5 flex flex-col gap-2 border-t border-slate-800/80 pt-4 md:flex-row md:items-center md:justify-between"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={footerBottomVariants}
            >
                <p className="text-[0.7rem] opacity-70">
                    © {year} VAULTEX. All rights reserved.
                </p>
                <p className="text-[0.65rem] opacity-60 text-left md:text-right max-w-xl">
                    VAULTEX is a speculative digital asset and carries risk. Nothing on
                    this site is financial, legal, or tax advice. Always do your own
                    research, never invest more than you can afford to lose, and verify
                    contract addresses and URLs before connecting your wallet.
                </p>
            </motion.div>
        </footer>
    );
}

