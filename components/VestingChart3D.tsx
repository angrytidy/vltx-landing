"use client";

import { MouseEvent, useRef } from "react";

export type SegmentId =
    | "locked"
    | "marketing"
    | "team"
    | "airdrop"
    | "ecosystem";

export const VESTING_SEGMENTS: {
    id: SegmentId;
    label: string;
    value: number;
    color: string;
    description: string;
}[] = [
        {
            id: "locked",
            label: "Locked Liquidity",
            value: 60,
            color: "#22c55e",
            description: "60% locked for 14 months to protect price discovery.",
        },
        {
            id: "marketing",
            label: "Marketing",
            value: 20,
            color: "#6366f1",
            description:
                "3-month cliff, then 18-month linear unlock for campaigns and partnerships.",
        },
        {
            id: "team",
            label: "Team",
            value: 7,
            color: "#facc15",
            description:
                "Vested allocation to align incentives with long-term delivery.",
        },
        {
            id: "airdrop",
            label: "Community Airdrop",
            value: 3,
            color: "#ec4899",
            description:
                "Quests, early supporters, and launch campaigns to reward the community.",
        },
        {
            id: "ecosystem",
            label: "Ecosystem & Partnerships",
            value: 10,
            color: "#06b6d4",
            description:
                "Listings, strategic partners, and ecosystem growth incentives.",
        },
    ];

export function VestingChart3D({
    active,
    onChangeActive,
}: {
    active: SegmentId;
    onChangeActive: (id: SegmentId) => void;
}) {
    const circleRef = useRef<HTMLDivElement | null>(null);

    const activeSeg =
        VESTING_SEGMENTS.find((s) => s.id === active) ?? VESTING_SEGMENTS[0];

    // CLICK → ANGLE → SEGMENT
    const handleClick = (e: MouseEvent<HTMLDivElement>) => {
        if (!circleRef.current) return;

        const rect = circleRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;


        const dx = e.clientX - cx;
        const dy = e.clientY - cy;

        let angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
        angleDeg = (angleDeg + 360) % 360;

        // conic-gradient 0° is at TOP, clockwise
        const gradientAngle = (angleDeg + 90) % 360;
        const pct = (gradientAngle / 360) * 100;

        let cumulative = 0;
        for (const seg of VESTING_SEGMENTS) {
            cumulative += seg.value;
            if (pct <= cumulative) {
                onChangeActive(seg.id);
                break;
            }
        }
    };

    return (
        <div className="relative mx-auto flex h-80 w-full max-w-lg items-center justify-center">
            {/* small circular smoke just around the chart */}
            <div
                className="
          pointer-events-none absolute h-64 w-64 rounded-full
          bg-[radial-gradient(circle_at_0%_0%,rgba(99,102,241,0.35),transparent_55%),radial-gradient(circle_at_100%_10%,rgba(34,197,94,0.35),transparent_60%),radial-gradient(circle_at_50%_110%,rgba(250,204,21,0.28),transparent_70%)]
          blur-3xl opacity-80
        "
            />

            {/* under-shadow to fake depth */}
            <div className="pointer-events-none absolute h-52 w-52 rounded-full bg-slate-900/95 blur-3xl translate-y-7" />

            {/* === donut === */}
            <div className="relative h-64 w-64 group">
                <div
                    ref={circleRef}
                    onClick={handleClick}
                    className="
            relative h-full w-full cursor-pointer rounded-full
            bg-[conic-gradient(#22c55e_0deg_216deg,#6366f1_216deg_288deg,#facc15_288deg_313.2deg,#ec4899_313.2deg_324deg,#06b6d4_324deg_360deg)]
            shadow-[0_22px_55px_rgba(15,23,42,0.95)]
            border border-slate-800/40
            transition-transform duration-400 ease-out
            group-hover:-translate-y-1 group-hover:scale-[1.04]
          "
                >
                    {/* rim highlight + lower shading */}
                    <div
                        className="pointer-events-none absolute inset-[3%] rounded-full"
                        style={{
                            background:
                                "radial-gradient(circle at 30% 0%, rgba(255,255,255,0.18) 0, transparent 55%), radial-gradient(circle at 50% 120%, rgba(15,23,42,0.9) 0, transparent 60%)",
                        }}
                    />

                    {/* inner cutout to make it a ring */}
                    <div className="pointer-events-none absolute inset-[22%] rounded-full bg-slate-950/95 border border-slate-900/80 shadow-[0_0_35px_rgba(15,23,42,0.9)]" />

                    {/* active segment glow */}
                    <div
                        className="pointer-events-none absolute inset-[6%] rounded-full mix-blend-screen opacity-80"
                        style={{
                            background: `radial-gradient(circle at 50% 34%, ${activeSeg.color}55 0, transparent 60%)`,
                        }}
                    />

                    {/* center label */}
                    <div className="pointer-events-none absolute inset-[22%] flex flex-col items-center justify-center text-center">
                        <span className="text-[0.6rem] uppercase tracking-[0.15em] text-slate-100/80">
                            {activeSeg.label.toUpperCase()}
                        </span>
                        <span className="mt-1 text-2xl font-semibold text-sky-50">
                            {activeSeg.value}%
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
