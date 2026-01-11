"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  useAccount,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { abis, addresses } from "@/lib/contracts";
import { formatEther } from "viem";

type VestingSchedule = readonly [
  bigint, // total
  bigint, // released
  bigint, // start
  bigint, // cliff
  bigint, // duration
  boolean, // revocable
  boolean // revoked
];

function formatDate(ts?: bigint) {
  if (!ts || ts === 0n) return "-";
  const d = new Date(Number(ts) * 1000);
  return d.toLocaleDateString();
}

function formatNumber(value: bigint) {
  const num = Number(formatEther(value));
  if (Number.isNaN(num)) return "0";
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 4,
  }).format(num);
}

export default function VestingPanel() {
  const { address } = useAccount();
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>();

  // --- 1) Read vesting schedule ---
  const {
    data: scheduleRaw,
    isPending: isSchedulePending,
    error: scheduleError,
    refetch: refetchSchedule,
  } = useReadContract({
    address: addresses.vault as `0x${string}`,
    abi: abis.vault,
    functionName: "scheduleOf",
    args: [address || "0x0000000000000000000000000000000000000000"],
    query: {
      enabled: !!address,
      refetchOnWindowFocus: false,
      refetchInterval: 0,
    },
  }) as {
    data?: VestingSchedule;
    isPending: boolean;
    error: unknown;
    refetch: () => Promise<unknown>;
  };

  // --- 2) Read claimable amount ---
  const {
    data: claimableRaw,
    isPending: isClaimablePending,
    error: claimableError,
    refetch: refetchClaimable,
  } = useReadContract({
    address: addresses.vault as `0x${string}`,
    abi: abis.vault,
    functionName: "claimable",
    args: [address || "0x0000000000000000000000000000000000000000"],
    query: {
      enabled: !!address,
      refetchOnWindowFocus: false,
      refetchInterval: 0,
    },
  }) as {
    data?: bigint;
    isPending: boolean;
    error: unknown;
    refetch: () => Promise<unknown>;
  };

  // --- 3) Claim transaction handling ---
  const {
    writeContractAsync,
    isPending: isSubmitting,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
  } = useWaitForTransactionReceipt({
    hash: txHash,
    confirmations: 1,
  });

  // When tx is confirmed, refetch on-chain data so UI updates
  useEffect(() => {
    if (!isConfirmed) return;
    (async () => {
      await Promise.all([refetchSchedule(), refetchClaimable()]);
    })();
  }, [isConfirmed, refetchSchedule, refetchClaimable]);

  // --- 4) Normalize schedule data ---
  const schedule = scheduleRaw;
  const total = schedule?.[0] ?? 0n;
  const released = schedule?.[1] ?? 0n;
  const start = schedule?.[2] ?? 0n;
  const cliff = schedule?.[3] ?? 0n;
  const duration = schedule?.[4] ?? 0n;
  const revocable = schedule?.[5] ?? false;
  const revoked = schedule?.[6] ?? false;

  const claimable = claimableRaw ?? 0n;
  const hasSchedule = !!schedule && total > 0n;
  const now = BigInt(Math.floor(Date.now() / 1000));
  const end = cliff + duration;

  const vestedSoFar = useMemo(
    () => released + claimable,
    [released, claimable],
  );

  const progressPct =
    total > 0n ? Number((vestedSoFar * 10000n) / total) / 100 : 0;

  const isBeforeCliff = hasSchedule && now < cliff;
  const isFullyVested = hasSchedule && vestedSoFar >= total && total > 0n;

  const isLoading = isSchedulePending || isClaimablePending;
  const hasReadError = Boolean(scheduleError) || Boolean(claimableError);
  const showErrorBanner = Boolean(address) && hasReadError;

  const onClaim = async () => {
    if (!address || claimable === 0n || revoked || isSubmitting || isConfirming)
      return;
    try {
      const hash = await writeContractAsync({
        address: addresses.vault as `0x${string}`,
        abi: abis.vault,
        functionName: "release",
        args: [address],
      });
      setTxHash(hash);
    } catch (err) {
      console.error("Claim failed:", err);
    }
  };

  const isClaimDisabled =
    !address ||
    claimable === 0n ||
    revoked ||
    hasReadError ||
    isSubmitting ||
    isConfirming;

  const claimButtonLabel = revoked
    ? "Revoked"
    : isSubmitting || isConfirming
      ? "Claiming..."
      : claimable === 0n
        ? "Nothing to claim"
        : "Claim";

  return (
    <section className="card space-y-6 relative overflow-hidden">
      {/* subtle gradient background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/5 via-sky-500/5 to-purple-500/5" />

      <div className="relative space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
              Vesting
              <span className="rounded-full bg-emerald-500/10 px-2 py-[2px] text-[11px] font-medium text-emerald-300 border border-emerald-500/30">
                Team & Marketing
              </span>
            </h2>
            <p className="text-xs md:text-sm opacity-75 mt-1">
              Track your VLTX allocation, vesting progress, and claimable
              tokens in real time.
            </p>
          </div>

          {/* <div className="flex flex-col items-end gap-1 text-xs">
            <span className="inline-flex items-center rounded-full bg-blue-500/10 px-2 py-1 text-[11px] font-medium text-blue-300 border border-blue-500/30">
              BSC Testnet · VestingVault
            </span>
            {address && (
              <span className="font-mono opacity-60 truncate max-w-[200px] text-right">
                {address}
              </span>
            )}
          </div> */}
        </div>

        {/* States: not connected / loading / no schedule */}
        {!address && (
          <div className="rounded-xl bg-black/30 px-4 py-3 text-sm">
            <p className="opacity-80">
              Connect your wallet on{" "}
              <span className="font-mono">BSC Testnet</span> to view your
              vesting schedule and claim VLTX.
            </p>
          </div>
        )}

        {address && isLoading && (
          <div className="rounded-xl bg-black/30 px-4 py-3 text-sm animate-pulse">
            <p className="opacity-80">Loading vesting data…</p>
          </div>
        )}

        {address && !isLoading && !hasSchedule && !showErrorBanner && (
          <div className="rounded-xl bg-black/30 px-4 py-3 text-sm">
            <p className="opacity-80">
              No vesting schedule was found for this wallet. If you expect an
              allocation (team or marketing), please confirm the wallet
              address with the project team.
            </p>
          </div>
        )}

        {/* Error banner */}
        {showErrorBanner && (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-100">
            <div className="font-semibold mb-1">
              Unable to load on-chain data
            </div>
            <p className="opacity-80">
              There was a problem reading your vesting information from the
              blockchain. Make sure you&apos;re connected to{" "}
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
                      {formatNumber(total)}{" "}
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
                      {formatNumber(released)}{" "}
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
                  <div className="h-2 rounded-full bg-black/50 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-400 transition-all duration-500"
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
              <div className="rounded-xl bg-black/30 p-4 space-y-3 text-sm border border-white/5">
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
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-4 border-t border-white/10 mt-2">
              <div>
                <div className="opacity-70 text-xs uppercase tracking-wide">
                  Claimable now
                </div>
                <div className="text-xl md:text-2xl font-semibold">
                  {formatNumber(claimable)}{" "}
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
                disabled={isClaimDisabled}
                onClick={onClaim}
                className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed min-w-[140px]"
              >
                {claimButtonLabel}
              </button>
            </div>
          </>
        )}

        <p className="text-xs opacity-70 leading-relaxed pt-1">
          Vesting is defined only for wallets assigned a{" "}
          <span className="font-semibold">Marketing</span> or{" "}
          <span className="font-semibold">Team</span> role in the VestingVault.
        </p>
      </div>
    </section>
  );
}
