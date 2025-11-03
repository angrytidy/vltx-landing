// components/KycPanel.tsx
"use client";
import { useAccount, useReadContract } from "wagmi";
import { abis, addresses } from "@/lib/contracts";
import { KycCta } from "./KycCta";
import { useMounted } from "./useMounted";

const ZERO = "0x0000000000000000000000000000000000000000" as const;

export default function KycPanel() {
  const mounted = useMounted();
  const { address } = useAccount();

  // Always call the hook; disable it until we’re ready
  const canQuery = mounted && !!address;

  const { data, isLoading, refetch } = useReadContract({
    address: addresses.kyc as `0x${string}`,
    abi: abis.kyc,
    functionName: "isKYCApproved",
    args: [((address as `0x${string}`) ?? ZERO)],
    // 👇 prevents network calls & state while keeping hook order stable
    query: { enabled: canQuery },
  });

  const approved = Boolean(data);

  // Now render conditionally — AFTER all hooks have been called
  if (!mounted) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold">KYC Status</h2>
      </div>
    );
  }

  if (!address) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold">KYC Status</h2>
        <p>Connect wallet.</p>
      </div>
    );
  }

  return (
    <div className="card space-y-4">
      <h2 className="text-xl font-semibold">KYC Status</h2>
      <div className="text-lg">
        {isLoading ? "Checking..." : approved
          ? <span className="text-green-400">Verified</span>
          : <span className="text-red-400">Not Verified</span>}
      </div>
      {!approved && <KycCta />}
      <button className="btn-outline" onClick={() => refetch()}>Refresh</button>
    </div>
  );
}
