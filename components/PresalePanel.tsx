"use client";

import { useEffect, useState } from "react";

export default function PresalePanel() {
  const startIso = process.env.NEXT_PUBLIC_PRESALE_START_ISO || "";
  const url = process.env.NEXT_PUBLIC_PRESALE_URL || "#";

  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const hasStart = !!startIso;
  const start = hasStart ? new Date(startIso).getTime() : 0;

  const diff = Math.max(0, start - now);
  const s = Math.floor(diff / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;

  const isUpcoming = hasStart && now < start;
  const isLive = hasStart && now >= start;

  let statusLabel = "TBA";
  let statusClasses =
    "bg-slate-800/80 text-slate-100 border border-slate-700/70";

  if (isUpcoming) {
    statusLabel = "Upcoming";
    statusClasses =
      "bg-amber-500/10 text-amber-300 border border-amber-400/40";
  } else if (isLive) {
    statusLabel = "Live";
    statusClasses =
      "bg-emerald-500/10 text-emerald-300 border border-emerald-400/40";
  }

  return (
    <div className="card space-y-4">
      {/* Header + status */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">GemPad Presale</h2>
        <span
          className={
            "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wide " +
            statusClasses
          }
        >
          {statusLabel}
        </span>
      </div>

      {/* Countdown / live text */}
      {isUpcoming && (
        <div className="text-2xl font-mono">
          {d}d {h}h {m}m {ss.toString().padStart(2, "0")}s
        </div>
      )}
      {isLive && (
        <p className="text-sm text-emerald-200/80">
          Presale is live now on GemPad.
        </p>
      )}
      {!hasStart && !isLive && (
        <p className="text-sm opacity-70">
          Presale date will be announced soon.
        </p>
      )}

      {/* Button */}
      <a
        className="btn-primary inline-block"
        href={url}
        target="_blank"
        rel="noreferrer"
      >
        Open GemPad Presale
      </a>

      <p className="text-xs opacity-70">
        Replace the URL once the real presale is created and verified.
      </p>
    </div>
  );
}
