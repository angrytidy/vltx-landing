// app/security/page.tsx
import React from "react";

export default function SecurityPage() {
    return (
        <div className="min-h-screen bg-[#0B0E1F] text-slate-100 pt-12">
            <div className="mx-auto max-w-6xl px-4 lg:px-0 py-10 lg:py-14">
                <div className="rounded-2xl bg-gradient-to-br from-[#0D1224] to-[#0A0F1C] shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden border border-slate-700/40">

                    {/* Header */}
                    <div className="border-b border-slate-700/40 px-6 md:px-8 py-6 bg-gradient-to-r from-[#0D1224] to-[#0A0F1C]">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-400 to-green-400 flex items-center justify-center text-black font-bold text-lg shadow-lg">
                                S
                            </div>
                            <div>
                                <div className="text-[11px] uppercase tracking-widest text-blue-300">
                                    Vaultex Protocol
                                </div>
                                <h1 className="text-3xl font-semibold text-white mt-1">
                                    Security & Audits
                                </h1>
                            </div>
                        </div>
                    </div>

                    {/* Body */}
                    <article className="px-6 md:px-10 py-10 md:py-12 space-y-12 leading-relaxed">

                        {/* 1. Philosophy */}
                        <section className="space-y-4">
                            <h2 className="text-2xl font-semibold text-white">
                                Security Philosophy
                            </h2>
                            <p className="text-slate-300">
                                VAULTEX is designed under the assumption that markets, bots, and users behave adversarially. Security is treated as a
                                <span className="font-semibold text-blue-300"> first-order design constraint</span>, not a feature added after launch.
                            </p>
                            <p className="text-slate-300">
                                Rather than relying on trust or reputation, VAULTEX aims to minimize hidden risk through explicit permissions, transparent controls, and one-way governance locks.
                            </p>
                        </section>

                        {/* 2. Contract Architecture */}
                        <section className="space-y-6">
                            <h2 className="text-2xl font-semibold text-white">
                                Contract Architecture
                            </h2>
                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="rounded-xl border border-slate-700/40 bg-[#101526]/70 p-5 hover:scale-[1.02] transition-transform duration-200">
                                    <h3 className="text-sm font-semibold text-blue-400 mb-3">
                                        VLTX Token Contract
                                    </h3>
                                    <ul className="text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                                        <li>ERC-20 compatible implementation</li>
                                        <li>No rebasing, reflections, or hidden mint logic</li>
                                        <li>0 / 0 trading fees at TGE</li>
                                    </ul>
                                </div>

                                <div className="rounded-xl border border-slate-700/40 bg-[#101526]/70 p-5 hover:scale-[1.02] transition-transform duration-200">
                                    <h3 className="text-sm font-semibold text-blue-400 mb-3">
                                        VestingVault
                                    </h3>
                                    <ul className="text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                                        <li>On-chain vesting for team & marketing allocations</li>
                                        <li>Cliffs and linear unlock schedules</li>
                                        <li>No manual or off-chain distribution</li>
                                        <li>All allocations verifiable on-chain</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* 3. Owner Powers */}
                        <section className="space-y-6">
                            <h2 className="text-2xl font-semibold text-white">
                                Owner Powers & Governance Locks
                            </h2>
                            <p className="text-slate-300">
                                During early phases, limited owner permissions exist to support guarded launches and system hardening. These powers are
                                <span className="font-semibold text-blue-300"> explicit, visible, and designed to be lockable</span>.
                            </p>
                            <ul className="list-disc list-inside text-slate-300 space-y-2">
                                <li>Enable or relax launch-phase protection parameters</li>
                                <li>Configure vesting vaults according to published tokenomics</li>
                                <li>Activate irreversible governance locks</li>
                            </ul>
                            <p className="text-slate-300">
                                Once governance locks are activated, control moves permanently toward the protocol. Locked permissions
                                <span className="font-semibold text-blue-300"> cannot be re-enabled</span>.
                            </p>
                        </section>

                        {/* 4. Audits */}
                        <section className="space-y-6">
                            <h2 className="text-2xl font-semibold text-white">
                                Audits & Reviews
                            </h2>
                            <ul className="list-disc list-inside text-slate-300 space-y-2">
                                <li>Internal architecture and logic review completed</li>
                                <li>External audit planned prior to or shortly after launch</li>
                                <li>Any audit reports will be published publicly on this page</li>
                            </ul>
                            <p className="text-slate-300">
                                Security audits reduce risk but do not eliminate it. VAULTEX treats audits as one component of a broader security process, not a guarantee.
                            </p>
                        </section>

                    </article>
                </div>

                <div className="mt-6 text-xs text-slate-500 text-right">
                    Last updated <span className="font-mono text-slate-400">Jan 2026</span>
                </div>
            </div>
        </div>
    );
}
