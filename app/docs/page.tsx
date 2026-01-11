// app/about/page.tsx
import React from "react";

const sections = [
    { id: "intro", label: "1. Introduction to VAULTEX (VLTX)" },
    { id: "why-we-exist", label: "2. Why We Exist" },
    { id: "what-vltx-is", label: "3. What VLTX Is" },
    { id: "problems", label: "4. The Problems We Design For" },
    { id: "principles", label: "5. Core Design Principles" },
    { id: "who-for", label: "6. Who VLTX Is For" },
    { id: "lifecycle", label: "7. How VLTX Evolves Over Time" },
    { id: "stance", label: "8. What VAULTEX Stands For" },
    { id: "airdrop", label: "9. Airdrop & Community Rewards" },
    { id: "utility", label: "10. Token Utility & Economic Role" },
];


export default function AboutPage() {
    return (
        <div className="min-h-screen text-slate-100 pt-12">
            {/* Main docs layout */}
            <div className="mx-auto max-w-6xl px-4 lg:px-0 py-10 lg:py-14 flex gap-6 lg:gap-10">
                {/* Sidebar */}
                <aside className="hidden md:block w-64 shrink-0">
                    <div className="rounded-2xl bg-[#050811] border border-slate-800/80 px-6 py-6 sticky top-24">
                        <div className="text-[11px] font-semibold tracking-[0.2em] text-amber-400 uppercase mb-4">
                            Documentation
                        </div>
                        <nav className="space-y-2 text-sm">
                            {sections.map((s) => (
                                <a
                                    key={s.id}
                                    href={`#${s.id}`}
                                    className="group block rounded-md px-2 py-1.5 text-slate-300 hover:text-amber-300 hover:bg-slate-900/70 transition-colors"
                                >
                                    <span className="border-l border-slate-700/50 group-hover:border-amber-400 pl-2">
                                        {s.label}
                                    </span>
                                </a>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* Content */}
                <main className="flex-1">
                    {/* Section header card */}
                    <div className="rounded-2xl border border-slate-800/80 bg-[#050811] shadow-[0_18px_60px_rgba(0,0,0,0.7)] overflow-hidden">
                        {/* Top badge row */}
                        <div className="border-b border-slate-800/80 px-6 md:px-8 py-4 flex items-center justify-between gap-3 bg-gradient-to-r from-[#050811] to-[#050b18]">
                            <div className="flex items-center gap-3">
                                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center text-black font-semibold text-lg shadow-[0_0_20px_rgba(250,204,21,0.35)]">
                                    V
                                </div>
                                <div>
                                    <div className="text-[11px] uppercase tracking-[0.24em] text-amber-300">
                                        Vaultex Protocol
                                    </div>
                                    <div className="text-xs text-slate-400">
                                        Documentation · Token Economics &amp; Governance
                                    </div>
                                </div>
                            </div>

                            <button className="hidden sm:inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-[11px] text-slate-300 hover:border-amber-400 hover:text-amber-200 transition-colors">
                                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-800/90 text-[10px]">
                                    ⌘K
                                </span>
                                Search docs
                            </button>
                        </div>

                        {/* Body */}
                        <article className="px-6 md:px-10 py-8 md:py-10 leading-relaxed space-y-10">
                            {/* 1. Intro */}
                            <section id="intro" className="scroll-mt-28 space-y-6">
                                <p className="text-[11px] font-semibold tracking-[0.22em] text-amber-400 uppercase">
                                    1. Ark DeFAI → Vaultex Adaptation
                                </p>

                                <h1 className="text-3xl md:text-[2.1rem] font-semibold text-slate-50">
                                    Introduction to VAULTEX (VLTX)
                                </h1>

                                <p className="text-slate-300 italic">
                                    “When we try to tame chaos in markets, we discover the real
                                    problem isn’t code or charts. It’s incentives, fear, and
                                    trust.”
                                </p>

                                {/* Video Section */}
                                <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-black 
                shadow-[0_20px_50px_rgba(15,23,42,0.8)]
                -mx-4 sm:mx-0">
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

                                <p className="text-slate-300">
                                    For more than a decade, crypto has moved in cycles of euphoria
                                    and collapse. Tokens launch with no protection. Sniper bots
                                    farm human liquidity. Owners silently hold god-mode keys.
                                    Retail enters last and exits first.
                                </p>

                                <p className="text-slate-300">
                                    DeFi gave us permissionless money, but not{" "}
                                    <span className="font-semibold text-amber-300">
                                        permissionless fairness
                                    </span>
                                    .
                                </p>

                                <p className="text-slate-300">
                                    VAULTEX (VLTX) is our answer: a token engineered around one
                                    simple idea —{" "}
                                    <span className="font-semibold">
                                        protect the people who use it
                                    </span>
                                    .
                                </p>
                            </section>


                            {/* 2. Why We Exist */}
                            <section
                                id="why-we-exist"
                                className="scroll-mt-28 space-y-4"
                            >
                                <h2 className="text-2xl font-semibold text-slate-50">
                                    2. Why We Exist
                                </h2>
                                <p className="text-slate-300">
                                    We’re building VLTX because three things are broken:
                                </p>
                                <ul className="list-disc list-inside text-slate-300 space-y-2">
                                    <li>
                                        <span className="font-semibold">
                                            Launches are rigged against humans.
                                        </span>{" "}
                                        Sniper bots and MEV eat most early upside. Retail gets
                                        volatility, not opportunity.
                                    </li>
                                    <li>
                                        <span className="font-semibold">
                                            Security is always “later”.
                                        </span>{" "}
                                        Timelocks, multisigs, and vesting are patched on as an
                                        afterthought — or not at all.
                                    </li>
                                    <li>
                                        <span className="font-semibold">
                                            Trust is still off-chain.
                                        </span>{" "}
                                        You don’t know how a team will behave; you only hope. We
                                        want more of that promise enforced{" "}
                                        <span className="italic">by code</span>, not personality.
                                    </li>
                                </ul>
                                <p className="text-slate-300">
                                    VLTX is designed to launch with{" "}
                                    <span className="font-semibold">guardrails</span>, make owner
                                    powers <span className="font-semibold">transparent</span> and{" "}
                                    <span className="font-semibold">lockable</span>, and align
                                    long-term holders with clean, on-chain vesting.
                                </p>
                            </section>

                            {/* 3. What VLTX Is */}
                            <section id="what-vltx-is" className="scroll-mt-28 space-y-4">
                                <h2 className="text-2xl font-semibold text-slate-50">
                                    3. What VLTX Is
                                </h2>
                                <p className="text-slate-300">
                                    VLTX is the native token of the{" "}
                                    <span className="font-semibold">VAULTEX ecosystem</span> — a
                                    security-first DeFi stack focused on guarded launches,
                                    transparent tokenomics, and verifiable vesting.
                                </p>
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-4">
                                        <h3 className="text-sm font-semibold text-amber-300 mb-1">
                                            Token Layer
                                        </h3>
                                        <ul className="text-sm text-slate-300 space-y-1.5">
                                            <li>Standard ERC-20 compatible token.</li>
                                            <li>No hidden mints, rebases, or reflections.</li>
                                            <li>0 / 0 trading fee at TGE.</li>
                                        </ul>
                                    </div>
                                    <div className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-4">
                                        <h3 className="text-sm font-semibold text-amber-300 mb-1">
                                            Control Layer
                                        </h3>
                                        <ul className="text-sm text-slate-300 space-y-1.5">
                                            <li>
                                                Guarded launch: max-tx, max-wallet, cooldown, snipers.
                                            </li>
                                            <li>On-chain VestingVault for team &amp; marketing.</li>
                                            <li>Owner powers that can be permanently locked.</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            {/* 4. Problems */}
                            <section id="problems" className="scroll-mt-28 space-y-5">
                                <h2 className="text-2xl font-semibold text-slate-50">
                                    4. The Problems We Design For
                                </h2>

                                <div className="space-y-3">
                                    <h3 className="text-sm font-semibold text-slate-100">
                                        4.1 Predatory bots &amp; unfair launches
                                    </h3>
                                    <p className="text-slate-300">
                                        Most tokens are born into a mempool full of predators.
                                        Sniper bots buy and dump in the first few blocks; spam bots
                                        fake volume and volatility.
                                    </p>
                                    <p className="text-slate-300">
                                        VLTX uses temporary launch guards to cap transaction size,
                                        limit wallet size, enforce per-address cooldowns, and
                                        restrict early buys to EOAs during sniper blocks.
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="text-sm font-semibold text-slate-100">
                                        4.2 Centralized owner power
                                    </h3>
                                    <p className="text-slate-300">
                                        Before locks, most contracts are effectively centralized:
                                        owners can change fees, blacklist addresses, or pause
                                        trading indefinitely.
                                    </p>
                                    <p className="text-slate-300">
                                        VLTX makes these powers explicit and then provides one-way
                                        locks, so control can only move in one direction:{" "}
                                        <span className="font-semibold">toward the protocol</span>.
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="text-sm font-semibold text-slate-100">
                                        4.3 Messy, off-chain vesting
                                    </h3>
                                    <p className="text-slate-300">
                                        Manual vesting leads to early unlocks, forgotten promises,
                                        and lost trust. VAULTEX replaces spreadsheets with a
                                        dedicated VestingVault contract and on-chain schedules.
                                    </p>
                                </div>
                            </section>

                            {/* 5. Principles */}
                            <section id="principles" className="scroll-mt-28 space-y-4">
                                <h2 className="text-2xl font-semibold text-slate-50">
                                    5. Core Design Principles
                                </h2>
                                <ul className="list-disc list-inside text-slate-300 space-y-2">
                                    <li>
                                        <span className="font-semibold">
                                            Security first, not last.
                                        </span>{" "}
                                        We assume worst-case behavior from markets and bots.
                                    </li>
                                    <li>
                                        <span className="font-semibold">
                                            Human-friendly, bot-resistant.
                                        </span>{" "}
                                        Limits target abusive behavior, not normal users.
                                    </li>
                                    <li>
                                        <span className="font-semibold">Simple &gt; clever.</span>{" "}
                                        No rebasing or opaque mechanisms that investors can’t
                                        explain.
                                    </li>
                                    <li>
                                        <span className="font-semibold">One-way governance.</span>{" "}
                                        Critical powers can be locked forever through governance
                                        locks.
                                    </li>
                                    <li>
                                        <span className="font-semibold">
                                            Transparent tokenomics.
                                        </span>{" "}
                                        Every major allocation is handled on-chain in the vault.
                                    </li>
                                </ul>
                            </section>

                            {/* 6. Who For */}
                            <section id="who-for" className="scroll-mt-28 space-y-4">
                                <h2 className="text-2xl font-semibold text-slate-50">
                                    6. Who VLTX Is For
                                </h2>
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="rounded-xl border border-slate-800/80 bg-slate-950/80 p-4">
                                        <h3 className="text-sm font-semibold text-amber-300 mb-2">
                                            Builders
                                        </h3>
                                        <ul className="text-sm text-slate-300 space-y-1.5">
                                            <li>Teams that care about long-term trust.</li>
                                            <li>
                                                Projects needing guarded launch plus clean on-chain
                                                vesting.
                                            </li>
                                            <li>
                                                Builders who understand that strong rules attract better
                                                capital.
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="rounded-xl border border-slate-800/80 bg-slate-950/80 p-4">
                                        <h3 className="text-sm font-semibold text-amber-300 mb-2">
                                            Investors &amp; Community
                                        </h3>
                                        <ul className="text-sm text-slate-300 space-y-1.5">
                                            <li>
                                                Traders tired of surprise tax flips and stealth mints.
                                            </li>
                                            <li>
                                                Holders who want visible locks, vesting, and owner
                                                limits.
                                            </li>
                                            <li>
                                                Communities who prefer rules over hype-only governance.
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            {/* 7. Lifecycle */}
                            <section id="lifecycle" className="scroll-mt-28 space-y-4">
                                <h2 className="text-2xl font-semibold text-slate-50">
                                    7. How VLTX Evolves Over Time
                                </h2>
                                <ol className="list-decimal list-inside text-slate-300 space-y-2">
                                    <li>
                                        <span className="font-semibold">
                                            Phase 0 – Guarded Launch.
                                        </span>{" "}
                                        Trading enabled with launch limits and 0/0 fees.
                                    </li>
                                    <li>
                                        <span className="font-semibold">
                                            Phase 1 – Growth &amp; Alignment.
                                        </span>{" "}
                                        Liquidity deepens, vesting streams start unlocking, limits
                                        can be gradually relaxed.
                                    </li>
                                    <li>
                                        <span className="font-semibold">Phase 2 – Hardening.</span>{" "}
                                        Governance locks are activated; critical powers become
                                        immutable.
                                    </li>
                                    <li>
                                        <span className="font-semibold">Phase 3 – Ecosystem.</span>{" "}
                                        VLTX utility expands across tools, apps, and governance
                                        mechanisms.
                                    </li>
                                </ol>
                            </section>

                            {/* 8. Stance */}
                            <section id="stance" className="scroll-mt-28 space-y-3 pb-2">
                                <h2 className="text-2xl font-semibold text-slate-50">
                                    8. What VAULTEX Stands For
                                </h2>
                                <p className="text-slate-300">
                                    We’re not promising the perfect token. We are trying to build
                                    a <span className="font-semibold">predictable</span> one.
                                </p>
                                <p className="text-slate-300">
                                    VLTX is our commitment that risk will never be hidden in fine
                                    print, that power will move toward the contract, and that
                                    vesting and launch behavior will live on-chain, not only in
                                    marketing decks.
                                </p>
                                <p className="text-slate-300">
                                    In a market full of experiments, VAULTEX is our experiment in{" "}
                                    <span className="font-semibold">structured, honest chaos</span>{" "}
                                    — where speculation is allowed, but exploitation is not the
                                    business model.
                                </p>
                            </section>

                            {/* 9. Airdrop & Community Rewards */}
                            <section id="airdrop" className="scroll-mt-28 space-y-5 pb-4">
                                <h2 className="text-2xl font-semibold text-slate-50">
                                    9. Airdrop & Community Rewards
                                </h2>

                                <p className="text-slate-300">
                                    The VLTX airdrop is not a random giveaway. It is a{" "}
                                    <span className="font-semibold">
                                        structured community onboarding program
                                    </span>{" "}
                                    designed to reward real participants who help grow VAULTEX
                                    before and after the presale.
                                </p>

                                <div className="space-y-3">
                                    <h3 className="text-sm font-semibold text-slate-100">
                                        9.1 Allocation & Source of Funds
                                    </h3>
                                    <ul className="list-disc list-inside text-slate-300 space-y-1.5">
                                        <li>
                                            <span className="font-semibold">3% of total VLTX supply</span>{" "}
                                            is reserved for airdrops and community missions.
                                        </li>
                                        <li>
                                            This 3% comes entirely from the{" "}
                                            <span className="font-semibold">marketing allocation</span>{" "}
                                            — there is no extra minting and no change to the published
                                            max supply.
                                        </li>
                                        <li>
                                            Distribution is split across multiple phases to avoid
                                            one-time “farm and dump” behavior.
                                        </li>
                                    </ul>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="text-sm font-semibold text-slate-100">
                                        9.2 Phase 1 – Galxe-Based Community Airdrop
                                    </h3>
                                    <p className="text-slate-300">
                                        Phase 1 of the airdrop is managed via{" "}
                                        <span className="font-semibold">Galxe quests</span> rather
                                        than direct on-chain claims. This lets us verify that
                                        participants are:
                                    </p>
                                    <ul className="list-disc list-inside text-slate-300 space-y-1.5">
                                        <li>Following the official VAULTEX X (Twitter) account.</li>
                                        <li>Joined to the official Telegram community.</li>
                                        <li>
                                            Completing any extra tasks we publish (for example:
                                            engagement, AMAs, or partner quests).
                                        </li>
                                    </ul>
                                    <p className="text-slate-300">
                                        Participants earn eligibility and weighting through Galxe,
                                        and we use snapshots to determine who qualifies before the
                                        presale and TGE.
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="text-sm font-semibold text-slate-100">
                                        9.3 On-Chain Claiming & Vesting
                                    </h3>
                                    <p className="text-slate-300">
                                        Actual token transfers to airdrop recipients are planned to
                                        follow the same principles as the rest of VLTX tokenomics:
                                    </p>
                                    <ul className="list-disc list-inside text-slate-300 space-y-1.5">
                                        <li>
                                            Claims may be routed through a{" "}
                                            <span className="font-semibold">vesting vault</span> with
                                            cliffs or linear unlocks to reduce instant dump pressure.
                                        </li>
                                        <li>
                                            Distribution events will be announced in advance, with
                                            clear on-chain references and transaction links.
                                        </li>
                                        <li>
                                            All final rules for each airdrop wave (eligibility,
                                            allocation, unlock conditions) will be published on the
                                            website and official socials.
                                        </li>
                                    </ul>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="text-sm font-semibold text-slate-100">
                                        9.4 Design Goals
                                    </h3>
                                    <ul className="list-disc list-inside text-slate-300 space-y-1.5">
                                        <li>
                                            <span className="font-semibold">
                                                Reward real community members,
                                            </span>{" "}
                                            not bots or temporary airdrop farmers.
                                        </li>
                                        <li>
                                            Use airdrops as a{" "}
                                            <span className="font-semibold">
                                                trust-building and onboarding tool
                                            </span>
                                            , not as the main narrative for the token.
                                        </li>
                                        <li>
                                            Keep all rules{" "}
                                            <span className="font-semibold">
                                                transparent and reproducible
                                            </span>{" "}
                                            so participants can verify fairness.
                                        </li>
                                    </ul>
                                </div>

                                <p className="text-xs text-slate-500">
                                    Airdrop participation does not guarantee future value or
                                    profit. Community rewards are an optional, discretionary
                                    mechanism and may be adjusted to protect protocol security and
                                    long-term holders.
                                </p>
                            </section>

                            {/* 10. Token Utility & Economic Role */}
                            <section id="utility" className="scroll-mt-28 space-y-4 pb-6">
                                <h2 className="text-2xl font-semibold text-slate-50">
                                    10. Token Utility & Economic Role
                                </h2>

                                <p className="text-slate-300">
                                    VLTX is not designed as a passive asset. Its role is to{" "}
                                    <span className="font-semibold">
                                        coordinate behavior, enforce rules, and align incentives
                                    </span>{" "}
                                    across the VAULTEX ecosystem.
                                </p>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="rounded-xl border border-slate-800/80 bg-slate-950/80 p-4">
                                        <h3 className="text-sm font-semibold text-amber-300 mb-2">
                                            Protocol Coordination
                                        </h3>
                                        <ul className="text-sm text-slate-300 space-y-1.5">
                                            <li>Governance signaling for launch parameters and limits.</li>
                                            <li>Activation and permanent locking of owner powers.</li>
                                            <li>Alignment between builders, users, and long-term holders.</li>
                                        </ul>
                                    </div>

                                    <div className="rounded-xl border border-slate-800/80 bg-slate-950/80 p-4">
                                        <h3 className="text-sm font-semibold text-amber-300 mb-2">
                                            Ecosystem Utility (Planned)
                                        </h3>
                                        <ul className="text-sm text-slate-300 space-y-1.5">
                                            <li>Access control for VAULTEX tooling and modules.</li>
                                            <li>Governance participation across future protocol layers.</li>
                                            <li>Economic bonding for security-sensitive actions.</li>
                                        </ul>
                                    </div>
                                </div>

                                <p className="text-slate-300">
                                    As the ecosystem matures, VLTX utility may expand through governance-approved
                                    upgrades. Any changes to token mechanics, permissions, or usage will be
                                    announced transparently and enforced on-chain.
                                </p>

                                {/* <p className="text-xs text-slate-500">
                                    VLTX does not represent equity, ownership, or guaranteed financial returns.
                                    Participation in the protocol involves risk, and users are responsible for
                                    understanding the mechanics before interacting.
                                </p> */}
                            </section>

                        </article>
                    </div>

                    {/* Last updated */}
                    <div className="mt-4 text-xs text-slate-500">
                        Last updated{" "}
                        <span className="font-mono text-slate-400">Dec 2025</span>
                    </div>
                </main>
            </div>
        </div>
    );
}
