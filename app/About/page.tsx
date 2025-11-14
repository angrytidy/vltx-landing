// app/About/page.tsx

export default function AboutPage() {
    return (
        <main className="min-h-[70vh] px-4 py-10 flex justify-center">
            <div className="w-full max-w-6xl space-y-10">
                {/* ───────────────── Hero / Top Summary ───────────────── */}
                <section className="card relative overflow-hidden">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_0%_0%,rgba(56,189,248,0.20),transparent),radial-gradient(80%_120%_at_100%_0%,rgba(79,70,229,0.18),transparent)]" />
                    <div className="relative space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h1 className="text-2xl md:text-3xl font-bold">About VAULTEX</h1>

                            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/40 bg-sky-500/10 px-3 py-1 text-[0.7rem] font-medium tracking-wide text-sky-300">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                Engineered for Safety · BSC · BEP-20
                            </div>
                        </div>

                        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
                            <div className="space-y-4 text-sm">
                                <p className="opacity-85">
                                    <span className="font-semibold text-sky-200">VAULTEX (VLTX)</span> is a
                                    compliance-aligned digital asset on Binance Smart Chain built for{" "}
                                    <span className="text-sky-300 font-medium">long-term credibility</span>:
                                    0% fees at launch, audit & KYC verification, predictable vesting, and
                                    liquidity locked for 14 months. We’ve removed opaque token mechanics and
                                    replaced them with simple, auditable rules investors can verify on-chain.
                                </p>
                                <p className="opacity-85">
                                    Our philosophy is straightforward: protect price discovery, reduce abuse
                                    vectors, and publish everything investors need to make informed decisions.
                                    VAULTEX emphasizes transparent unlock schedules, governance-ready controls,
                                    and public on-chain registries over hype.
                                </p>

                                {/* Trust badges */}
                                <div className="flex flex-wrap gap-2">
                                    <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[0.7rem] text-emerald-300">
                                        14-Month Liquidity Lock
                                    </div>
                                    <div className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-[0.7rem] text-indigo-300">
                                        Audit + Team KYC
                                    </div>
                                    <div className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-[0.7rem] text-sky-300">
                                        0% Fees at TGE
                                    </div>
                                    <div className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[0.7rem] text-amber-300">
                                        Governance-Ready
                                    </div>
                                </div>
                            </div>

                            {/* KPI snapshot */}
                            <div className="grid gap-3 sm:grid-cols-2">
                                <div className="rounded-xl bg-slate-950/75 border border-slate-800/80 p-4">
                                    <div className="text-[0.68rem] uppercase tracking-wide text-slate-400">Total Supply</div>
                                    <div className="mt-1 text-2xl font-semibold">1,000,000,000</div>
                                    <p className="mt-1 text-xs opacity-75">Fixed supply · 18 decimals</p>
                                </div>
                                <div className="rounded-xl bg-slate-950/75 border border-slate-800/80 p-4">
                                    <div className="text-[0.68rem] uppercase tracking-wide text-slate-400">Listing Price (TGE)</div>
                                    <div className="mt-1 text-2xl font-semibold">$0.026</div>
                                    <p className="mt-1 text-xs opacity-75">1 USDT = 38 VLTX at TGE</p>
                                </div>
                                <div className="rounded-xl bg-slate-950/75 border border-slate-800/80 p-4">
                                    <div className="text-[0.68rem] uppercase tracking-wide text-slate-400">Presale Price</div>
                                    <div className="mt-1 text-2xl font-semibold">$0.025</div>
                                    <p className="mt-1 text-xs opacity-75">1 USDT = 40 VLTX · ~5.26% advantage</p>
                                </div>
                                <div className="rounded-xl bg-slate-950/75 border border-slate-800/80 p-4">
                                    <div className="text-[0.68rem] uppercase tracking-wide text-slate-400">Liquidity Lock</div>
                                    <div className="mt-1 text-2xl font-semibold">14 Months</div>
                                    <p className="mt-1 text-xs opacity-75">GemPad Locker · On-chain proof</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ───────────────── Highlight Metrics ───────────────── */}
                <section className="grid gap-4 text-sm md:grid-cols-3">
                    <div className="card relative overflow-hidden">
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_90%_at_0%_0%,rgba(56,189,248,0.18),transparent)]" />
                        <div className="relative space-y-2">
                            <h2 className="text-base font-semibold">Compliance-Aligned Design</h2>
                            <p className="opacity-80">
                                KYC registry and optional whitelist mode. Large claims can be gated by
                                on-chain approval to meet AML expectations and improve CEX readiness.
                            </p>
                        </div>
                    </div>

                    <div className="card relative overflow-hidden">
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_90%_at_100%_0%,rgba(79,70,229,0.2),transparent)]" />
                        <div className="relative space-y-2">
                            <h2 className="text-base font-semibold">Predictable Token Flows</h2>
                            <p className="opacity-80">
                                Team (6m cliff → 24m linear), Advisors (3m cliff → 12m linear), Marketing
                                (30% at TGE → 70% monthly from Month 3). No stealth taxes or hidden mints.
                            </p>
                        </div>
                    </div>

                    <div className="card relative overflow-hidden">
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_90%_at_50%_0%,rgba(16,185,129,0.18),transparent)]" />
                        <div className="relative space-y-2">
                            <h2 className="text-base font-semibold">Security-First Engineering</h2>
                            <p className="opacity-80">
                                OpenZeppelin patterns, strict access control, guarded launch windows, and a
                                minimal feature surface to reduce failure modes.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ───────────────── Allocation Snapshot ───────────────── */}
                <section className="card relative overflow-hidden">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_120%_at_0%_100%,rgba(56,189,248,0.16),transparent)]" />
                    <div className="relative space-y-5">
                        <h2 className="text-lg font-semibold">Tokenomics Snapshot</h2>
                        <div className="grid gap-3 text-xs md:grid-cols-3">
                            <div className="rounded-xl bg-slate-950/80 border border-slate-800/80 p-3">
                                <div className="text-[0.68rem] uppercase tracking-wide text-slate-400">Locked Liquidity</div>
                                <div className="mt-1 text-lg font-semibold text-emerald-400">60%</div>
                                <p className="mt-1 opacity-75">Locked 14 months (GemPad Locker)</p>
                            </div>

                            <div className="rounded-xl bg-slate-950/80 border border-slate-800/80 p-3">
                                <div className="text-[0.68rem] uppercase tracking-wide text-slate-400">Marketing & Growth</div>
                                <div className="mt-1 text-lg font-semibold text-sky-300">33%</div>
                                <p className="mt-1 opacity-75">30% TGE, 70% monthly from Month 3</p>
                            </div>

                            <div className="rounded-xl bg-slate-950/80 border border-slate-800/80 p-3">
                                <div className="text-[0.68rem] uppercase tracking-wide text-slate-400">Core Team</div>
                                <div className="mt-1 text-lg font-semibold text-amber-300">7%</div>
                                <p className="mt-1 opacity-75">6-month cliff, 24-month linear vest</p>
                            </div>
                        </div>

                        <div className="rounded-xl border border-slate-800/70 bg-slate-950/60 p-4 text-xs">
                            <div className="grid gap-3 sm:grid-cols-3">
                                <div>
                                    <div className="text-[0.68rem] uppercase tracking-wide text-slate-400">Presale</div>
                                    <div className="mt-1 font-semibold">10–15% of supply</div>
                                    <p className="opacity-75 mt-1">
                                        1 USDT = 40 VLTX (presale) → listing 38 VLTX per USDT (+~5.26% floor)
                                    </p>
                                </div>
                                <div>
                                    <div className="text-[0.68rem] uppercase tracking-wide text-slate-400">Treasury & Ops</div>
                                    <div className="mt-1 font-semibold">Allocated from raise</div>
                                    <p className="opacity-75 mt-1">
                                        Post-TGE treasury supports listings, partnerships, and ops.
                                    </p>
                                </div>
                                <div>
                                    <div className="text-[0.68rem] uppercase tracking-wide text-slate-400">Governance-Ready</div>
                                    <div className="mt-1 font-semibold">Timelock / Multisig</div>
                                    <p className="opacity-75 mt-1">
                                        Fee cap ≤5% (if enabled later), on-chain events for all changes.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ───────────────── Safety Stack ───────────────── */}
                <section className="card relative overflow-hidden">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_140%_at_0%_100%,rgba(56,189,248,0.14),transparent)]" />
                    <div className="relative grid gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start text-sm">
                        <div className="space-y-2">
                            <h2 className="text-lg font-semibold">VAULTEX as a Safety-First Stack</h2>
                            <p className="opacity-80">
                                VAULTEX is layered like infrastructure: a hardened control plane, a deterministic
                                token-flow layer, and a growth layer that cannot override base guarantees. Marketing
                                cannot mint tokens, team wallets cannot bypass vesting, and investors can track
                                circulating supply in real time.
                            </p>
                        </div>

                        {/* vertical timeline */}
                        <div className="relative">
                            <div className="pointer-events-none absolute left-[11px] top-1 bottom-1 w-px bg-slate-700/70" />
                            <div className="space-y-5 pl-6">
                                <TimelineItem
                                    dotClass="bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]"
                                    title="Root · Control Plane"
                                    subtitle="Security, Ownership & KYC Layer"
                                    body="Core token, role-based access, pausable launch hooks, KYC registry, and liquidity-lock configuration define what the protocol can and cannot do."
                                />
                                <TimelineItem
                                    dotClass="bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]"
                                    title="Layer 1 · Token Flow"
                                    subtitle="Vesting Schedules & Liquidity Locks"
                                    body="Linear vesting for team/advisors/marketing and long-dated liquidity locks. Every unlocked token has a traceable source."
                                />
                                <TimelineItem
                                    dotClass="bg-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.9)]"
                                    title="Layer 2 · Transparency"
                                    subtitle="DApp, Analytics & Monitoring"
                                    body="The DApp surfaces vesting timelines, claim history, and supply projections so investors can inspect the system instead of trusting a PDF."
                                />
                                <TimelineItem
                                    dotClass="bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.9)]"
                                    title="Layer 3 · Growth"
                                    subtitle="Listings, Partnerships, Ecosystem"
                                    body="Launchpads, DEX/CEX listings, and partner programs live here. They consume lower-layer guarantees; they do not get bypass rights."
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* ───────────────── Audit & KYC strip ───────────────── */}
                <section className="rounded-2xl border border-slate-800/70 bg-slate-950/60 p-5">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h2 className="text-base font-semibold">Audit, KYC & Transparency</h2>
                            <p className="text-sm opacity-80">
                                We publish all contract addresses, ownership transfers (to multisig/timelock),
                                vesting vaults, and liquidity-lock proofs. Large claims can be gated by KYC to
                                support AML expectations and Tier-1 listings.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[0.7rem] text-emerald-300">
                                On-Chain Proofs
                            </span>
                            <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-[0.7rem] text-indigo-300">
                                Multisig / Timelock
                            </span>
                            <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-[0.7rem] text-sky-300">
                                Public Registry
                            </span>
                        </div>
                    </div>
                </section>

                {/* ───────────────── CTA Row ───────────────── */}
                <section className="card flex flex-col items-start gap-3 text-sm md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-base font-semibold">Review the Technical Details</h2>
                        <p className="opacity-80">
                            Contract layouts, vesting diagrams, and audit references are published as we
                            approach mainnet. Track updates and verify everything on-chain.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <a href="/docs" className="btn-primary inline-flex items-center gap-2 text-xs md:text-sm">
                            <span>Open Documentation</span>
                        </a>
                        <a href="/presale" className="btn-outline inline-flex items-center gap-2 text-xs md:text-sm">
                            <span>View Presale on GemPad</span>
                        </a>
                    </div>
                </section>
            </div>
        </main>
    );
}

/* ───────────────── Helper: timeline item ───────────────── */
function TimelineItem({
    dotClass,
    title,
    subtitle,
    body,
}: {
    dotClass: string;
    title: string;
    subtitle: string;
    body: string;
}) {
    return (
        <div className="relative">
            <div className={`absolute -left-[11px] top-1 h-3 w-3 rounded-full ${dotClass}`} />
            <div className="rounded-xl bg-slate-950/80 border border-slate-800/80 p-3">
                <div className="text-[0.68rem] uppercase tracking-wide text-slate-400">{title}</div>
                <div className="mt-1 text-sm font-semibold text-slate-100">{subtitle}</div>
                <p className="mt-1 text-xs opacity-80">{body}</p>
            </div>
        </div>
    );
}
