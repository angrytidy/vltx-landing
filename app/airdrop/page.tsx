"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const GALXE_X_QUEST =
    "https://app.galxe.com/quest/fv6aq5NR5my2tGvzHzG3tL/GCRQvtYT1U";
const GALXE_TG_QUEST =
    "https://app.galxe.com/quest/fv6aq5NR5my2tGvzHzG3tL/GCDwKtYvCb";

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            delay: 0.08 * i,
            ease: "easeOut",
        },
    }),
};

export default function AirdropPage() {
    return (
        <main className="relative min-h-screen overflow-hidden">
            {/* Background effects */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl" />
                <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-400/10 blur-3xl" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08)_0,_transparent_55%)]" />
            </div>

            <div className="relative container mx-auto py-16 px-6 space-y-16">
                {/* Hero */}
                <motion.section
                    className="grid gap-12 items-center"
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div custom={0} variants={fadeUp}>
                        <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/10 px-4 py-1 text-xs font-medium text-sky-200 mb-4 shadow-[0_0_25px_rgba(56,189,248,0.3)]">
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            </span>
                            VLTX Community Growth Program
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mb-4">
                            VLTX <span className="text-sky-300">Community Airdrop</span>
                        </h1>

                        <p className="opacity-85 items-center leading-relaxed mt-6 text-sm sm:text-base">
                            We’re allocating{" "}
                            <span className="font-semibold text-sky-300">
                                3% of the total VLTX supply
                            </span>{" "}
                            to reward real community members who help grow the VAULTEX ecosystem
                            before and after presale. To unlock the{" "}
                            <span className="font-semibold text-emerald-300">
                                highest airdrop rewards
                            </span>
                            , make sure you follow <span className="font-semibold">both</span> our
                            official X and Telegram channels and complete all quests using the{" "}
                            <span className="font-semibold text-sky-300">same wallet address</span>.
                            Doing only one reduces your reward tier — doing both boosts your share.
                        </p>

                        <div className="mt-14 flex flex-wrap gap-3">
                            {/* X quest */}
                            <Link
                                href={GALXE_X_QUEST}
                                target="_blank"
                                className="
      inline-flex items-center justify-center gap-2
      rounded-full px-7 py-2.5 text-sm font-semibold
      bg-gradient-to-r from-sky-500 via-blue-500 to-cyan-400
      text-slate-950
      shadow-[0_0_28px_rgba(56,189,248,0.55)]
      hover:from-sky-400 hover:via-blue-400 hover:to-cyan-300
      hover:shadow-[0_0_36px_rgba(56,189,248,0.8)]
      transition-all duration-200
    "
                            >
                                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-900/80">
                                    Step 1
                                </span>
                                <span>Follow VAULTEX on X</span>
                                <span className="text-xs opacity-80">↗</span>
                            </Link>

                            {/* Telegram quest */}
                            <Link
                                href={GALXE_TG_QUEST}
                                target="_blank"
                                className="
      inline-flex items-center justify-center gap-2
      rounded-full px-7 py-2.5 text-sm font-semibold
      bg-slate-900/80 border border-emerald-400/60
      text-emerald-100
      shadow-[0_0_22px_rgba(52,211,153,0.4)]
      hover:bg-slate-900 hover:border-emerald-300
      hover:shadow-[0_0_30px_rgba(52,211,153,0.7)]
      transition-all duration-200
    "
                            >
                                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300/90">
                                    Step 2
                                </span>
                                <span>Join the Telegram Community</span>
                                <span className="text-xs opacity-80">↗</span>
                            </Link>

                            {/* Docs / how it works */}
                            <Link
                                href="/about#airdrop"
                                className="
      inline-flex items-center justify-center gap-2
      rounded-full px-7 py-2.5 text-sm font-semibold
      border border-sky-500/40 bg-slate-950/70
      text-sky-100
      hover:border-sky-300 hover:bg-slate-900
      transition-all duration-200
    "
                            >
                                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                                    Details
                                </span>
                                <span>How the Airdrop Works</span>
                            </Link>
                        </div>


                        <p className="mt-4 text-xs opacity-60">
                            Only trust links from this website or our official X and Telegram.
                            We will never DM you first for an airdrop.
                        </p>
                    </motion.div>
                </motion.section>
                <motion.section>
                    <motion.div
                        custom={1}
                        variants={fadeUp}
                        className="relative"
                    >
                        <div className="relative overflow-hidden rounded-3xl border border-sky-500/30 bg-slate-900/70 p-5 shadow-[0_0_40px_rgba(56,189,248,0.35)]">
                            <div className="absolute -top-24 -right-16 h-52 w-52 rounded-full bg-sky-500/30 blur-3xl" />
                            <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-purple-500/20 blur-3xl" />

                            <div className="relative space-y-5">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">
                                            Airdrop at a glance
                                        </p>
                                        <p className="mt-1 text-sm opacity-70">
                                            Snapshot-based allocation, no new minting.
                                        </p>
                                    </div>
                                    <div className="relative h-14 w-14 rounded-2xl bg-slate-900/70 flex items-center justify-center border border-sky-500/40">
                                        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-sky-400 via-cyan-300 to-emerald-400 blur-[2px]" />
                                        <div className="absolute inset-1 rounded-2xl border border-sky-200/20" />
                                    </div>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm">
                                    <div className="rounded-2xl bg-slate-900/80 border border-sky-500/30 p-3">
                                        <p className="text-[0.7rem] uppercase tracking-wide text-sky-300/80 mb-1">
                                            Allocation
                                        </p>
                                        <p className="font-semibold text-sky-100">
                                            3% of Total Supply
                                        </p>
                                        <p className="mt-1 opacity-70">
                                            Distributed across multiple community-focused phases.
                                        </p>
                                    </div>
                                    <div className="rounded-2xl bg-slate-900/80 border border-emerald-400/30 p-3">
                                        <p className="text-[0.7rem] uppercase tracking-wide text-emerald-300/80 mb-1">
                                            Source
                                        </p>
                                        <p className="font-semibold text-emerald-100">
                                            From Marketing Pool
                                        </p>
                                        <p className="mt-1 opacity-70">
                                            No extra mint, no change to core tokenomics.
                                        </p>
                                    </div>
                                </div>

                                <div className="rounded-2xl bg-slate-900/80 border border-sky-500/20 p-3 text-xs sm:text-sm">
                                    <p className="font-semibold mb-1 text-sky-200">
                                        Anti-dump & Transparency
                                    </p>
                                    <p className="opacity-80">
                                        Final distribution will use vesting / unlock logic to reduce
                                        instant sell pressure. All allocations and claim rules will
                                        be announced publicly.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.section>
                {/* Stats / allocation */}
                <motion.section
                    className="grid gap-4 md:grid-cols-3"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <motion.div
                        custom={0}
                        variants={fadeUp}
                        className="card rounded-2xl border border-slate-700/80 bg-slate-900/70 p-4 shadow-lg shadow-black/40"
                    >
                        <h3 className="font-semibold mb-1 text-sky-200">
                            3% of Total Supply
                        </h3>
                        <p className="opacity-80 text-sm">
                            Reserved exclusively for airdrops, quests, and loyalty rewards
                            across multiple phases — not a one-time event.
                        </p>
                    </motion.div>
                    <motion.div
                        custom={1}
                        variants={fadeUp}
                        className="card rounded-2xl border border-slate-700/80 bg-slate-900/70 p-4 shadow-lg shadow-black/40"
                    >
                        <h3 className="font-semibold mb-1 text-sky-200">
                            Sourced from Marketing
                        </h3>
                        <p className="opacity-80 text-sm">
                            All airdrop tokens are carved from the marketing allocation so
                            max supply and safety design stay exactly as published.
                        </p>
                    </motion.div>
                    <motion.div
                        custom={2}
                        variants={fadeUp}
                        className="card rounded-2xl border border-slate-700/80 bg-slate-900/70 p-4 shadow-lg shadow-black/40"
                    >
                        <h3 className="font-semibold mb-1 text-sky-200">
                            Long-Term Focus
                        </h3>
                        <p className="opacity-80 text-sm">
                            Designed for real community builders, not bots — multiple
                            campaigns, missions, and loyalty drops over time.
                        </p>
                    </motion.div>
                </motion.section>

                {/* How it works */}
                {/* <motion.section
                    id="how-it-works"
                    className="card rounded-3xl border border-slate-700/80 bg-slate-900/70 p-6 md:p-8 shadow-xl shadow-black/40"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <motion.h2
                        custom={0}
                        variants={fadeUp}
                        className="text-lg md:text-xl font-semibold mb-4 flex items-center gap-2"
                    >
                        How Phase 1 Airdrop Works
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/20 text-[0.6rem] text-sky-300">
                            Galxe
                        </span>
                    </motion.h2>

                    <div className="grid gap-6 md:grid-cols-2">
                        <motion.ol
                            custom={1}
                            variants={fadeUp}
                            className="space-y-3 text-sm opacity-85"
                        >
                            <li>
                                <span className="font-semibold text-sky-300">1.</span> Go to
                                our official Galxe campaign.
                            </li>
                            <li>
                                <span className="font-semibold text-sky-300">2.</span> Complete
                                the quests: follow VAULTEX on X, join the Telegram, and any
                                extra tasks we add.
                            </li>
                            <li>
                                <span className="font-semibold text-sky-300">3.</span> Stay in
                                the community. We’ll snapshot eligible accounts after the
                                campaign ends.
                            </li>
                            <li>
                                <span className="font-semibold text-sky-300">4.</span> Final
                                airdrop distribution + any on-chain claim details will be
                                announced before presale / TGE.
                            </li>
                        </motion.ol>

                        <motion.div
                            custom={2}
                            variants={fadeUp}
                            className="text-sm opacity-75 space-y-3"
                        >
                            <p>
                                Phase 1 is all about{" "}
                                <span className="font-semibold">
                                    building a real, verifiable community
                                </span>{" "}
                                ahead of the presale — not chasing bots, fake volume or
                                low-quality traffic.
                            </p>
                            <p>
                                Future phases may include direct on-chain claiming through the
                                VLTX dApp, partner launchpad campaigns, and long-term loyalty
                                drops for holders who stay with the ecosystem.
                            </p>
                            <p className="text-xs opacity-60">
                                Airdrops do not guarantee profit. Always DYOR and only interact
                                with links shared on our official channels.
                            </p>
                        </motion.div>
                    </div>
                </motion.section> */}

                {/* Join now + timeline section */}
                <motion.section
                    className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-start"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    {/* Join current campaign */}
                    <motion.div
                        custom={0}
                        variants={fadeUp}
                        className="card rounded-3xl border border-slate-700/80 bg-slate-900/70 p-6 md:p-7 shadow-xl shadow-black/40"
                    >
                        <h2 className="text-lg md:text-xl font-semibold mb-3">
                            Join the Current Campaign
                        </h2>
                        <p className="text-sm opacity-80 mb-4">
                            Complete at least these two core quests on Galxe to secure your
                            spot in the early community airdrop. Extra tasks may give you
                            higher priority or allocation in future phases.
                        </p>

                        <div className="space-y-3">
                            <Link
                                href={GALXE_X_QUEST}
                                target="_blank"
                                className="group w-full inline-flex items-center justify-between rounded-2xl border border-sky-500/40 bg-slate-900/80 px-4 py-3 text-sm font-semibold text-sky-100 transition hover:border-sky-300 hover:bg-slate-900"
                            >
                                <span className="flex items-center gap-2">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/20 text-xs">
                                        1
                                    </span>
                                    Quest: Follow VAULTEX on X
                                </span>
                                <span className="text-xs opacity-70 group-hover:translate-x-0.5 transition">
                                    Open on Galxe ↗
                                </span>
                            </Link>

                            <Link
                                href={GALXE_TG_QUEST}
                                target="_blank"
                                className="group w-full inline-flex items-center justify-between rounded-2xl border border-emerald-400/40 bg-slate-900/80 px-4 py-3 text-sm font-semibold text-emerald-100 transition hover:border-emerald-300 hover:bg-slate-900"
                            >
                                <span className="flex items-center gap-2">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-xs">
                                        2
                                    </span>
                                    Quest: Join the Telegram Community
                                </span>
                                <span className="text-xs opacity-70 group-hover:translate-x-0.5 transition">
                                    Open on Galxe ↗
                                </span>
                            </Link>
                        </div>

                        <p className="mt-4 text-xs opacity-60">
                            Do not leave the X account or Telegram group after completing the
                            quests. We will remove ineligible wallets/accounts during
                            snapshot if they no longer follow requirements.
                        </p>
                    </motion.div>

                    {/* Timeline / phases */}
                    <motion.div
                        custom={1}
                        variants={fadeUp}
                        className="card rounded-3xl border border-slate-700/80 bg-slate-900/70 p-6 md:p-7 shadow-xl shadow-black/40"
                    >
                        <h3 className="font-semibold mb-3 text-base md:text-lg">
                            Campaign Timeline
                        </h3>
                        <ul className="space-y-3 text-sm opacity-80">
                            <li>
                                • <span className="font-semibold">Phase 1:</span> Galxe quests
                                (X, Telegram, early community). Snapshot + distribution plan
                                announced before presale.
                            </li>
                            <li>
                                • <span className="font-semibold">Phase 2:</span> Post-launch
                                missions, partner quests, and ecosystem engagement rewards.
                            </li>
                            <li>
                                • <span className="font-semibold">Phase 3:</span> Ongoing
                                loyalty drops and community incentives for holders and active
                                participants.
                            </li>
                        </ul>
                        <p className="mt-4 text-xs opacity-60">
                            All official dates, snapshots and distribution details will be
                            announced on X and Telegram. Always verify links and never sign
                            unknown transactions or connect to unofficial websites.
                        </p>
                    </motion.div>
                </motion.section>
            </div>
        </main>
    );
}
