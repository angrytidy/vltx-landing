
"use client";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { abis, addresses } from "@/lib/contracts";
import { formatEther } from "viem";
function formatDate(ts?: bigint) { if (!ts) return "-"; const d = new Date(Number(ts) * 1000); return d.toLocaleDateString(); }
export default function VestingPanel() {
  const { address } = useAccount();
  const sched = useReadContract({
    address: addresses.vault as `0x${string}`,
    abi: abis.vault, functionName: "schedules",
    args: [address || "0x0000000000000000000000000000000000000000"]
  });
  const releasable = useReadContract({
    address: addresses.vault as `0x${string}`,
    abi: abis.vault, functionName: "releasable",
    args: [address || "0x0000000000000000000000000000000000000000"]
  });
  const { writeContract, isPending } = useWriteContract();
  const total = sched.data ? sched.data[0] as bigint : 0n;
  const released = sched.data ? sched.data[1] as bigint : 0n;
  const start = sched.data ? sched.data[2] as bigint : 0n;
  const cliff = sched.data ? sched.data[3] as bigint : 0n;
  const duration = sched.data ? sched.data[4] as bigint : 0n;
  const claimable = releasable.data ? releasable.data as bigint : 0n;
  const onClaim = async () => {
    if (!address) return;
    await writeContract({ address: addresses.vault as `0x${string}`, abi: abis.vault, functionName: "release", args: [address] });
  };
  return (
    <div className="card space-y-4">
      <h2 className="text-xl font-semibold">Your Vesting</h2>
      {!address && <p>Connect wallet to see your allocation.</p>}
      {address && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className="opacity-70 text-sm">Total Allocated</div>
            <div className="text-2xl font-semibold">{formatEther(total)} tokens</div>
            <div className="opacity-70 text-sm">Released</div>
            <div className="text-lg">{formatEther(released)} tokens</div>
          </div>
          <div className="space-y-2">
            <div className="opacity-70 text-sm">Cliff</div>
            <div>{formatDate(cliff)}</div>
            <div className="opacity-70 text-sm">End (start + duration)</div>
            <div>{formatDate(start + duration)}</div>
          </div>
        </div>
      )}
      <div className="flex items-center justify-between gap-4 pt-2">
        <div>
          <div className="opacity-70 text-sm">Claimable now</div>
          <div className="text-xl font-semibold">{formatEther(claimable)} tokens</div>
        </div>
        <button disabled={!address || claimable == 0n || isPending} onClick={onClaim} className="btn-primary disabled:opacity-40">
          {isPending ? "Claiming..." : "Claim"}
        </button>
      </div>
      <p className="text-xs opacity-70">Tip: ensure the vault holds enough tokens; otherwise claim will revert.</p>
    </div>
  );
}
