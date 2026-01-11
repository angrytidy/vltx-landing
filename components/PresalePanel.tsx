"use client";

import { useEffect, useMemo, useState } from "react";

// --------------------
// Helpers
// --------------------
function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function fmtNum(n: number, digits = 4) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  }).format(n);
}

function fmtInt(n: number) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n);
}

function parseOptionalNumberEnv(v: string | undefined) {
  if (!v) return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

function parseNumberEnv(v: string | undefined, fallback: number) {
  if (!v) return fallback;
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

/**
 * Time parsing that avoids “timezone surprise”.
 * - If string includes timezone (Z or +hh:mm or -hh:mm) => parse as-is.
 * - If timezone missing => treat as UTC by appending "Z".
 */
function parseIsoUtcSafe(iso?: string) {
  if (!iso) return undefined;
  const s = iso.trim();
  if (!s) return undefined;

  const hasTz =
    /Z$/i.test(s) || /[+-]\d{2}:\d{2}$/.test(s) || /[+-]\d{4}$/.test(s);

  const normalized = hasTz ? s : `${s}Z`; // treat as UTC if no timezone provided
  const t = new Date(normalized).getTime();
  return Number.isFinite(t) ? t : undefined;
}

function CountdownBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-700/60 bg-slate-900/40 px-3 py-2 text-center">
      <div className="text-xl font-mono font-semibold text-slate-50">{value}</div>
      <div className="mt-0.5 text-[11px] tracking-wide text-slate-400">{label}</div>
    </div>
  );
}

function InfoCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl border border-slate-700/60 bg-slate-900/40 p-4">
      <div className="text-xs uppercase tracking-wide text-slate-400">{label}</div>
      <div className="mt-2 text-2xl font-semibold text-slate-50">{value}</div>
      {sub ? <div className="mt-2 text-xs text-slate-400">{sub}</div> : null}
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div className="text-sm text-slate-300">{label}</div>
      <div className="text-sm font-semibold text-slate-100">{value}</div>
    </div>
  );
}

// --------------------
// Main Component (INFO ONLY)
// --------------------
export default function PresalePanel() {
  // ====== ENV ======
  const presaleUrl = process.env.NEXT_PUBLIC_PRESALE_URL || "#";

  const projectName = process.env.NEXT_PUBLIC_PROJECT_NAME || "VAULTEX";
  const tokenSymbol = process.env.NEXT_PUBLIC_TOKEN_SYMBOL || "VLTX";
  const raiseSymbol = process.env.NEXT_PUBLIC_RAISE_SYMBOL || "BNB";

  // Timing (UTC-safe)
  const startTs = parseIsoUtcSafe(process.env.NEXT_PUBLIC_PRESALE_START_ISO);
  const endTs = parseIsoUtcSafe(process.env.NEXT_PUBLIC_PRESALE_END_ISO);

  // Caps + current raise
  const softCap = parseOptionalNumberEnv(process.env.NEXT_PUBLIC_PRESALE_SOFTCAP);
  const hardCap = parseOptionalNumberEnv(process.env.NEXT_PUBLIC_PRESALE_HARDCAP);
  const raised = parseNumberEnv(process.env.NEXT_PUBLIC_PRESALE_RAISED, 0);
  const contributors = parseOptionalNumberEnv(process.env.NEXT_PUBLIC_PRESALE_CONTRIBUTORS);

  // Limits + rates (these are the exact ones you want to show)
  const minBuy = parseOptionalNumberEnv(process.env.NEXT_PUBLIC_PRESALE_MIN_BUY); // 0.1
  const maxBuy = parseOptionalNumberEnv(process.env.NEXT_PUBLIC_PRESALE_MAX_BUY); // 5
  const presaleRate = parseOptionalNumberEnv(process.env.NEXT_PUBLIC_PRESALE_RATE); // 11400
  const listingRate = parseOptionalNumberEnv(process.env.NEXT_PUBLIC_LISTING_RATE); // 10300

  // Optional extras
  const liquidityPct = parseOptionalNumberEnv(process.env.NEXT_PUBLIC_LP_PERCENT);
  const lockDays = parseOptionalNumberEnv(process.env.NEXT_PUBLIC_LP_LOCK_DAYS);

  // Optional links
  const website = process.env.NEXT_PUBLIC_PROJECT_WEBSITE || "";
  const twitter = process.env.NEXT_PUBLIC_PROJECT_TWITTER || "";
  const telegram = process.env.NEXT_PUBLIC_PROJECT_TELEGRAM || "";
  const docs = process.env.NEXT_PUBLIC_PROJECT_DOCS || "";

  // ====== Time (server-synced) ======
  const [clientNow, setClientNow] = useState(Date.now());
  const [serverOffsetMs, setServerOffsetMs] = useState(0); // serverNow - clientNow

  // tick client clock
  useEffect(() => {
    const id = setInterval(() => setClientNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // fetch server time once + every 60s (fixes device clock issues)
  useEffect(() => {
    let cancelled = false;

    async function syncServerTime() {
      try {
        const t0 = Date.now();
        const r = await fetch("/api/now", { cache: "no-store" });
        const j = (await r.json()) as { now: number };
        const t1 = Date.now();

        // Estimate network midpoint to reduce jitter
        const mid = Math.floor((t0 + t1) / 2);
        const offset = j.now - mid;

        if (!cancelled) setServerOffsetMs(offset);
      } catch {
        // If endpoint not present, offset stays 0 (fallback to client clock)
      }
    }

    syncServerTime();
    const id = setInterval(syncServerTime, 60_000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const now = clientNow + serverOffsetMs;

  // ====== Status ======
  const hasStart = !!startTs;
  const hasEnd = !!endTs;

  const isUpcoming = hasStart && now < (startTs as number);
  const isLive = hasStart && now >= (startTs as number) && (!hasEnd || now < (endTs as number));
  const isEnded = hasEnd && now >= (endTs as number);

  const status = useMemo(() => {
    if (!hasStart) {
      return {
        label: "TBA",
        classes: "bg-slate-800/70 text-slate-100 border border-slate-700/70",
        subtitle: "Presale date will be announced soon.",
      };
    }
    if (isUpcoming) {
      return {
        label: "Upcoming",
        classes: "bg-amber-500/10 text-amber-300 border border-amber-400/40",
        subtitle: "Sale starts soon on PinkSale.",
      };
    }
    if (isLive) {
      return {
        label: "Live",
        classes: "bg-emerald-500/10 text-emerald-300 border border-emerald-400/40",
        subtitle: "Presale is live on PinkSale.",
      };
    }
    if (isEnded) {
      return {
        label: "Ended",
        classes: "bg-rose-500/10 text-rose-300 border border-rose-400/40",
        subtitle: "This presale has ended.",
      };
    }
    return {
      label: "Active",
      classes: "bg-emerald-500/10 text-emerald-300 border border-emerald-400/40",
      subtitle: "Presale status is active.",
    };
  }, [hasStart, isUpcoming, isLive, isEnded]);

  // Countdown target: start if upcoming, else end if live & end exists
  const targetTs = isUpcoming ? (startTs as number) : isLive && hasEnd ? (endTs as number) : 0;
  const diff = targetTs ? Math.max(0, targetTs - now) : 0;

  const totalSec = Math.floor(diff / 1000);
  const dd = Math.floor(totalSec / 86400);
  const hh = Math.floor((totalSec % 86400) / 3600);
  const mm = Math.floor((totalSec % 3600) / 60);
  const ss = totalSec % 60;

  const showCountdown = isUpcoming || (isLive && hasEnd);
  const countdownLabel = isUpcoming ? "Sale starts in" : "Sale ends in";

  // Progress
  const progress = hardCap && hardCap > 0 ? clamp(raised / hardCap, 0, 1) : 0;

  return (
    <div className="card overflow-hidden">
      {/* Header/Banner */}
      <div className="relative">
        <div className="h-44 w-full bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,.40),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_80%,rgba(168,85,247,.25),transparent_50%)]" />

        <div className="absolute left-5 top-5 flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl border border-slate-700/60 bg-slate-900/50 shadow-[0_0_30px_rgba(59,130,246,.15)]" />
          <div>
            <div className="text-lg font-semibold text-slate-50">{projectName}</div>
            <div className="text-xs text-slate-300">
              {tokenSymbol} • BNB Chain • Presale Status
            </div>
          </div>
        </div>

        <div className="absolute right-5 top-5 flex items-center gap-2">
          <span
            className={
              "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wide " +
              status.classes
            }
          >
            {status.label}
          </span>

          {presaleUrl && presaleUrl !== "#" ? (
            <a
              href={presaleUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-700/60 bg-slate-900/50 px-3 py-2 text-xs font-semibold text-slate-100 hover:bg-slate-900/70"
            >
              Open on PinkSale →
            </a>
          ) : null}
        </div>

        <div className="absolute bottom-4 left-5 right-5 text-sm text-slate-200/90">
          {status.subtitle}
        </div>
      </div>

      {/* Body */}
      <div className="p-5 space-y-4">
        {/* Links (optional) */}
        {(website || twitter || telegram || docs) && (
          <div className="flex flex-wrap gap-2">
            {website && (
              <a className="rounded-lg border border-slate-700/60 bg-slate-900/40 px-3 py-2 text-xs text-slate-200 hover:bg-slate-900/60" href={website} target="_blank" rel="noreferrer">
                Website
              </a>
            )}
            {twitter && (
              <a className="rounded-lg border border-slate-700/60 bg-slate-900/40 px-3 py-2 text-xs text-slate-200 hover:bg-slate-900/60" href={twitter} target="_blank" rel="noreferrer">
                X (Twitter)
              </a>
            )}
            {telegram && (
              <a className="rounded-lg border border-slate-700/60 bg-slate-900/40 px-3 py-2 text-xs text-slate-200 hover:bg-slate-900/60" href={telegram} target="_blank" rel="noreferrer">
                Telegram
              </a>
            )}
            {docs && (
              <a className="rounded-lg border border-slate-700/60 bg-slate-900/40 px-3 py-2 text-xs text-slate-200 hover:bg-slate-900/60" href={docs} target="_blank" rel="noreferrer">
                Docs
              </a>
            )}
          </div>
        )}

        {/* Countdown (info only) */}
        {showCountdown && (
          <div className="rounded-xl border border-slate-700/60 bg-slate-900/40 p-4">
            <div className="mb-2 text-sm font-semibold text-slate-50 text-center">
              {countdownLabel}
            </div>
            <div className="grid grid-cols-4 gap-2 max-w-md mx-auto">
              <CountdownBox label="DAY" value={String(dd).padStart(2, "0")} />
              <CountdownBox label="HR" value={String(hh).padStart(2, "0")} />
              <CountdownBox label="MIN" value={String(mm).padStart(2, "0")} />
              <CountdownBox label="SEC" value={String(ss).padStart(2, "0")} />
            </div>
          </div>
        )}

        {/* KPI cards */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <InfoCard
            label="Total Raised"
            value={`${fmtNum(raised, 4)} ${raiseSymbol}`}
            sub={hardCap ? `Hard cap: ${fmtNum(hardCap, 0)} ${raiseSymbol}` : "Hard cap: TBA"}
          />
          <InfoCard
            label="Progress"
            value={hardCap ? `${fmtNum(progress * 100, 2)}%` : "—"}
            sub={hardCap ? `${fmtNum(raised, 4)} / ${fmtNum(hardCap, 0)} ${raiseSymbol}` : "Set hard cap to enable progress"}
          />
          <InfoCard
            label="Contributors"
            value={contributors != null ? fmtInt(contributors) : "—"}
            sub={softCap ? `Soft cap: ${fmtNum(softCap, 0)} ${raiseSymbol}` : "Soft cap: TBA"}
          />
        </div>

        {/* Progress bar */}
        <div className="rounded-xl border border-slate-700/60 bg-slate-900/40 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-300">{fmtNum(raised, 4)} {raiseSymbol}</span>
            <span className="text-slate-300">{hardCap ? `${fmtNum(hardCap, 0)} ${raiseSymbol}` : "TBA"}</span>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800/70">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-500"
              style={{ width: `${hardCap ? progress * 100 : 0}%` }}
            />
          </div>

          <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
            <span>{hardCap ? `${fmtNum(progress * 100, 2)}% filled` : "Progress unavailable"}</span>
            {softCap ? <span>Soft cap: {fmtNum(softCap, 0)} {raiseSymbol}</span> : <span />}
          </div>
        </div>

        {/* Exact presale fields (match your format) */}
        <div className="divide-y divide-slate-700/50 rounded-xl border border-slate-700/60 bg-slate-900/40 px-4">
          <StatRow label="Minimum Buy" value={minBuy != null ? `${fmtNum(minBuy, 1)} ${raiseSymbol}` : "TBA"} />
          <StatRow label="Maximum Buy" value={maxBuy != null ? `${fmtNum(maxBuy, 0)} ${raiseSymbol}` : "TBA"} />
          <StatRow label="Presale Rate" value={presaleRate != null ? `${fmtInt(presaleRate)} ${tokenSymbol}` : "TBA"} />
          <StatRow label="Listing Rate" value={listingRate != null ? `${fmtInt(listingRate)} ${tokenSymbol}` : "TBA"} />

          <StatRow label="Liquidity" value={liquidityPct != null ? `${fmtNum(liquidityPct, 0)}%` : "Locked"} />
          <StatRow label="Liquidity Lock (days)" value={lockDays != null ? `${fmtInt(lockDays)}` : "TBA"} />

          <StatRow label="Start Time" value={startTs ? new Date(startTs).toLocaleString() : "TBA"} />
          <StatRow label="End Time" value={endTs ? new Date(endTs).toLocaleString() : "TBA"} />
        </div>

        <div className="rounded-xl border border-slate-700/60 bg-slate-950/40 p-3 text-xs text-slate-400">
          This page shows presale information and current status only. To participate, open the official PinkSale presale.
        </div>
      </div>
    </div>
  );
}
