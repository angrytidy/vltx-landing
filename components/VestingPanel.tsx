"use client";

import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { abis, addresses } from "@/lib/contracts";
import { formatEther } from "viem";

type VestingSchedule = readonly [
  bigint,  // total
  bigint,  // released
  bigint,  // start
  bigint,  // cliff
  bigint,  // duration
  boolean, // revocable
  boolean  // revoked
];

function formatDate(ts?: bigint) {
  if (!ts || ts === 0n) return "-";
  const d = new Date(Number(ts) * 1000);
  return d.toLocaleDateString();
}

export default function VestingPanel() {
  const { address } = useAccount();

  console.log("VestingPanel address:", addresses.vault as `0x${string}`);
  // --- 1) Read vesting schedule ---
  const {
    data: scheduleRaw,
    isPending: isSchedulePending,
    error: scheduleError,
  } = useReadContract({
    address: addresses.vault as `0x${string}`,
    abi: abis.vault,
    functionName: "scheduleOf",
    args: [address || "0x0000000000000000000000000000000000000000"],
    query: { enabled: !!address },
  }) as {
    data?: VestingSchedule;
    isPending: boolean;
    error: unknown;
  };

  // --- 2) Read claimable amount ---
  const {
    data: claimableRaw,
    isPending: isClaimablePending,
    error: claimableError,
  } = useReadContract({
    address: addresses.vault as `0x${string}`,
    abi: abis.vault,
    functionName: "claimable",
    args: [address || "0x0000000000000000000000000000000000000000"],
    query: { enabled: !!address },
  }) as {
    data?: bigint;
    isPending: boolean;
    error: unknown;
  };

  const { writeContract, isPending: isClaiming } = useWriteContract();

  // --- 3) Normalize schedule data ---
  const schedule = scheduleRaw;
  const total = schedule?.[0] ?? 0n;
  const released = schedule?.[1] ?? 0n;
  const start = schedule?.[2] ?? 0n;
  const cliff = schedule?.[3] ?? 0n;
  const duration = schedule?.[4] ?? 0n;
  const revocable = schedule?.[5] ?? false;
  const revoked = schedule?.[6] ?? false;
  console.log("schedule:", schedule)
  const claimable = claimableRaw ?? 0n;
  const hasSchedule = !!schedule && total > 0n;
  const now = BigInt(Math.floor(Date.now() / 1000));
  const end = cliff + duration;

  const vestedSoFar = released + claimable;
  const progressPct =
    total > 0n ? Number((vestedSoFar * 10000n) / total) / 100 : 0;

  const isBeforeCliff = hasSchedule && now < cliff;
  const isFullyVested = hasSchedule && vestedSoFar >= total && total > 0n;

  const isLoading = isSchedulePending || isClaimablePending;

  // --- 4) Error flags (explicit booleans so TS is happy) ---
  const hasReadError =
    Boolean(scheduleError) || Boolean(claimableError);
  const showErrorBanner = Boolean(address) && hasReadError;

  const onClaim = async () => {
    if (!address || claimable === 0n || revoked) return;
    await writeContract({
      address: addresses.vault as `0x${string}`,
      abi: abis.vault,
      functionName: "release",
      args: [address],
    });
  };

  return (
    <section className="card space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-semibold">Vesting</h2>
          <p className="text-xs md:text-sm opacity-75">
            Track your VLTX allocation, vesting progress, and claimable tokens.
          </p>
        </div>

        <div className="flex flex-col items-end gap-1 text-xs">
          <span className="inline-flex items-center rounded-full bg-blue-500/10 px-2 py-1 text-[11px] font-medium text-blue-300 border border-blue-500/30">
            BSC Testnet · VestingVault
          </span>
          {address && (
            <span className="font-mono opacity-60 truncate max-w-[180px] text-right">
              {address}
            </span>
          )}
        </div>
      </div>

      {/* States: not connected / loading / no schedule */}
      {!address && (
        <div className="rounded-xl bg-black/20 px-4 py-3 text-sm">
          <p className="opacity-80">
            Connect your wallet on{" "}
            <span className="font-mono">BSC Testnet</span> to view your vesting
            schedule and claim VLTX.
          </p>
        </div>
      )}

      {address && isLoading && (
        <div className="rounded-xl bg-black/20 px-4 py-3 text-sm">
          <p className="opacity-80">Loading vesting data…</p>
        </div>
      )}

      {address && !isLoading && !hasSchedule && !showErrorBanner && (
        <div className="rounded-xl bg-black/20 px-4 py-3 text-sm">
          <p className="opacity-80">
            No vesting schedule was found for this wallet. If you expect an
            allocation (team or marketing), please confirm the
            address with the project team.
          </p>
        </div>
      )}

      {/* Error banner */}
      {showErrorBanner && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/5 px-4 py-3 text-xs text-red-200">
          <div className="font-semibold mb-1">
            Unable to load on-chain data
          </div>
          <p className="opacity-80">
            There was a problem reading your vesting information from the
            blockchain. Make sure you’re connected to{" "}
            <span className="font-mono">BSC Testnet</span> and try again.
          </p>
        </div>
      )}

      {/* Main vesting content */}
      {address && hasSchedule && !showErrorBanner && (
        <>
          {/* Top stats & progress */}
          <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)] items-start">
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="opacity-70 text-xs uppercase tracking-wide">
                    Total Allocated
                  </div>
                  <div className="text-2xl md:text-3xl font-semibold">
                    {formatEther(total)}{" "}
                    <span className="text-sm font-normal opacity-70">
                      VLTX
                    </span>
                  </div>
                </div>

                <div>
                  <div className="opacity-70 text-xs uppercase tracking-wide">
                    Already Released
                  </div>
                  <div className="text-lg md:text-xl">
                    {formatEther(released)}{" "}
                    <span className="text-sm font-normal opacity-70">
                      VLTX
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs opacity-75">
                  <span>Vesting progress</span>
                  <span>{progressPct.toFixed(2)}%</span>
                </div>
                <div className="h-2 rounded-full bg-black/40 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-sky-400"
                    style={{ width: `${Math.min(progressPct, 100)}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                  {revoked ? (
                    <span className="inline-flex items-center rounded-full bg-red-500/10 px-2 py-1 text-red-300 border border-red-500/40">
                      Schedule revoked
                    </span>
                  ) : isFullyVested ? (
                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-1 text-emerald-300 border border-emerald-500/40">
                      Fully vested
                    </span>
                  ) : isBeforeCliff ? (
                    <span className="inline-flex items-center rounded-full bg-yellow-500/10 px-2 py-1 text-yellow-200 border border-yellow-500/40">
                      Cliff not reached yet
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-blue-500/10 px-2 py-1 text-blue-200 border border-blue-500/40">
                      Vesting in progress
                    </span>
                  )}

                  {revocable && !revoked && (
                    <span className="inline-flex items-center rounded-full bg-white/5 px-2 py-1 border border-white/10 opacity-70">
                      Revocable by admin
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Schedule details */}
            <div className="rounded-xl bg-black/20 p-4 space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="opacity-70 text-xs uppercase tracking-wide">
                    Cliff
                  </div>
                  <div>{formatDate(cliff)}</div>
                </div>
                <div>
                  <div className="opacity-70 text-xs uppercase tracking-wide">
                    Start
                  </div>
                  <div>{formatDate(start)}</div>
                </div>
                <div>
                  <div className="opacity-70 text-xs uppercase tracking-wide">
                    Duration
                  </div>
                  <div>{duration.toString()} seconds</div>
                </div>
                <div>
                  <div className="opacity-70 text-xs uppercase tracking-wide">
                    End (approx.)
                  </div>
                  <div>{formatDate(end)}</div>
                </div>
              </div>

              <p className="text-xs opacity-70 pt-1">
                Your tokens unlock linearly after the cliff until the end of
                the duration. You can claim any unlocked amount at any time.
              </p>
            </div>
          </div>

          {/* Claim row */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-4 border-t border-white/5 mt-2">
            <div>
              <div className="opacity-70 text-xs uppercase tracking-wide">
                Claimable now
              </div>
              <div className="text-xl md:text-2xl font-semibold">
                {formatEther(claimable)}{" "}
                <span className="text-sm font-normal opacity-70">
                  VLTX
                </span>
              </div>
              {isBeforeCliff && (
                <p className="text-xs opacity-70 mt-1">
                  Claimable amount will be{" "}
                  <span className="font-semibold">0</span> until the cliff
                  date is reached.
                </p>
              )}
            </div>

            <button
              disabled={
                !address ||
                claimable === 0n ||
                isClaiming ||
                revoked ||
                hasReadError
              }
              onClick={onClaim}
              className="btn-primary disabled:opacity-40 min-w-[120px]"
            >
              {revoked
                ? "Revoked"
                : isClaiming
                  ? "Claiming..."
                  : claimable === 0n
                    ? "Nothing to claim"
                    : "Claim"}
            </button>
          </div>
        </>
      )}

      <p className="text-xs opacity-70 leading-relaxed">
        This is defined for only Marketing and Team role.
      </p>
    </section>
  );
}
