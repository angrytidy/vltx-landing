// app/who-we-are/page.tsx
import React from "react";
import Image from "next/image";

import founder_photato from "../../public/WhatsApp Image 2025-12-03 at 2.28.01 AM.jpeg";
import manager_photato from "../../public/John.png";
import marketing_photato from "../../public/marketing.jpeg";

const founder = {
    name: "Dr. Yasish Emrith",
    role: "Founder & Lead Strategist",
    bio: "Global entrepreneur and financial strategist with 10+ years in structured finance, digital assets, and cross-border capital markets. Yasish defines the economic and security architecture behind VAULTEX.",
};

const others = [
    {
        id: "pm",
        name: "John Henry Ramos",
        role: "Delivery & Operations Lead",
        photo: manager_photato,
        bio: "Keeps delivery aligned across smart contracts, frontend, and partners — turning the VAULTEX roadmap into shipped, verifiable milestones.",
    },
    {
        id: "marketing",
        name: "Senator Sammy",
        role: "Growth & Community",
        photo: marketing_photato,
        bio: "Leads branding, campaigns, and partnerships to grow awareness and build a long-term holder community around VAULTEX.",
    },
];

export default function WhoWeArePage() {
    return (
        <div className="min-h-screen text-slate-100 pt-12">
            <div className="mx-auto max-w-6xl px-4 lg:px-0 py-10 lg:py-14">
                {/* Header */}
                <header className="mb-8">
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-amber-400 uppercase">
                        VAULTEX Team
                    </p>
                    <h1 className="mt-2 text-3xl md:text-[2.1rem] font-semibold text-slate-50">
                        Who We Are
                    </h1>
                    <p className="mt-3 max-w-2xl text-sm md:text-base text-slate-300">
                        VAULTEX is built by a focused team combining structured finance,
                        blockchain engineering, and Web3 growth. These are the people
                        responsible for delivering the protocol and protecting investor
                        trust.
                    </p>
                </header>

                {/* Founder row */}
                <section className="mb-8">
                    <article
                        className="
              group
              rounded-2xl border border-slate-800/80 bg-[#050811]
              shadow-[0_18px_60px_rgba(0,0,0,0.7)]
              overflow-hidden
              flex flex-col md:flex-row items-center md:items-stretch
              transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(0,0,0,0.85)]
            "
                    >
                        {/* Photo */}
                        <div className="w-full md:w-1/2 flex items-center justify-center bg-gradient-to-b from-slate-950 to-slate-900">
                            <div
                                className="
                  relative rounded-2xl overflow-hidden border border-slate-800/90
                  h-48 w-40 sm:h-60 sm:w-48 md:h-72 md:w-56
                  shadow-[0_0_35px_rgba(15,23,42,0.9)]
                  transition-transform duration-200 group-hover:scale-[1.03]
                "
                            >
                                <Image
                                    src={founder_photato}
                                    alt={founder.name}
                                    fill
                                    sizes="(min-width: 768px) 224px, 192px"
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Text */}
                        <div className="w-full md:w-1/2 px-6 md:px-8 py-7 md:py-9 space-y-4">
                            <div>
                                <div className="text-xs font-semibold tracking-[0.25em] text-amber-300 uppercase mb-2">
                                    Founder Profile
                                </div>
                                <h2 className="text-2xl font-semibold text-slate-50">
                                    {founder.name}
                                </h2>
                                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-amber-300">
                                    {founder.role}
                                </p>
                            </div>

                            <p className="text-sm text-slate-300 leading-relaxed">
                                {founder.bio}
                            </p>

                            <div className="border-l-2 border-amber-400/80 pl-3 bg-slate-950/40 rounded-r-xl py-2">
                                <p className="text-[11px] font-semibold tracking-[0.2em] text-amber-300 uppercase mb-1">
                                    Core Belief
                                </p>
                                <p className="text-xs text-slate-100 italic">
                                    “Decentralization means nothing without trust. VAULTEX is built
                                    to merge transparency, compliance, and scalability — a real
                                    vault for digital value.”
                                </p>
                            </div>

                            {/* Social links */}
                            <div className="pt-1">
                                <p className="mb-2 text-xs text-slate-400 uppercase tracking-[0.18em]">
                                    Connect with Yasish
                                </p>
                                <div className="flex items-center gap-2">
                                    {/* <a
                                        href="https://x.com/your_founder_handle"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-200 hover:border-sky-400 hover:text-sky-300 transition-colors"
                                        aria-label="Founder on X"
                                    >
                                        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                                            <path
                                                fill="currentColor"
                                                d="M18.9 3H21l-4.6 5.3L21.8 21h-4.3l-3.1-6.2L10.5 21H3.3l4.9-5.7L2.2 3H6.7l2.8 5.5L18.9 3zm-3 15.3h1.2L8.3 4.6H7L15.9 18.3z"
                                            />
                                        </svg>
                                    </a> */}
                                    <a
                                        href="https://www.linkedin.com/in/yasish-e-5814b01b3?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-200 hover:border-sky-400 hover:text-sky-300 transition-colors"
                                        aria-label="Founder on LinkedIn"
                                    >
                                        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                                            <path
                                                fill="currentColor"
                                                d="M4.98 3.5C4.98 4.6 4.1 5.5 3 5.5S1.02 4.6 1.02 3.5 1.9 1.5 3 1.5s1.98.9 1.98 2zM2 8h2v12H2zM8 8h1.9v1.4h.1C10.4 8.8 11.4 8 12.9 8 16 8 16.5 10 16.5 12.6V20H14v-6.4c0-1.5-.1-3.3-2-3.3-2 0-2.3 1.6-2.3 3.2V20H8z"
                                            />
                                        </svg>
                                    </a>
                                    {/* <a
                                        href="https://t.me/your_founder_telegram" // TODO
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-200 hover:border-sky-400 hover:text-sky-300 transition-colors"
                                        aria-label="Founder on Telegram"
                                    >
                                        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                                            <path
                                                d="M20.3 4.3L3.7 10.5c-.7.3-.7 1.3.1 1.5l4.1 1.3 1.6 5c.2.7 1.1.8 1.5.2l2.3-3.1 4.1 3c.6.4 1.4.1 1.6-.6l2.3-12c.2-.7-.5-1.3-1.3-1zM9.3 12.9l7-4.3-4.6 5.1-.5 2.5-.8-2.7-1.1-.6z"
                                                fill="currentColor"
                                            />
                                        </svg>
                                    </a> */}
                                </div>
                            </div>
                        </div>
                    </article>
                </section>

                {/* Second row: other team members */}
                <section>
                    <div className="grid gap-6 md:grid-cols-2">
                        {others.map((member) => (
                            <article
                                key={member.id}
                                className="
                  group
                  flex flex-col items-center text-center
                  rounded-2xl border border-slate-800/80 bg-[#050811]
                  px-5 py-6
                  shadow-[0_12px_40px_rgba(0,0,0,0.65)]
                  transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_16px_60px_rgba(0,0,0,0.85)]
                "
                            >
                                <div
                                    className="
                    relative mb-4 h-32 w-32 sm:h-36 sm:w-36 rounded-2xl overflow-hidden
                    border border-slate-800/80 bg-slate-900
                    transition-transform duration-200 group-hover:scale-[1.04]
                  "
                                >
                                    <Image
                                        src={member.photo}
                                        alt={member.name}
                                        fill
                                        sizes="144px"
                                        className={`object-cover ${member.id === "pm" ? "filter grayscale" : ""
                                            }`}
                                    />
                                </div>
                                <h2 className="text-base md:text-lg font-semibold text-slate-50">
                                    {member.name}
                                </h2>
                                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-amber-300">
                                    {member.role}
                                </p>
                                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                                    {member.bio}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                <div className="mt-6 text-xs text-slate-500">
                    {/* More roles and contributors will be added as the VAULTEX ecosystem
                    expands. */}
                </div>
            </div>
        </div>
    );
}
