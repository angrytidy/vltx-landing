// app/api/webhooks/kyc/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createPublicClient, http, createWalletClient, getAddress } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { bscTestnet } from "viem/chains";
import abi from "@/abis/KYCRegistry.json";

const RPC_URL = process.env.RPC_URL!;
const KYC_ADDRESS = process.env.KYC_ADDRESS as `0x${string}`;
const RELAYER_PK = process.env.RELAYER_PK!; // store in server env only
const PROVIDER_SECRET = process.env.KYC_WEBHOOK_SECRET!;

const publicClient = createPublicClient({ chain: bscTestnet, transport: http(RPC_URL) });
const account = privateKeyToAccount(RELAYER_PK as `0x${string}`);
const walletClient = createWalletClient({ account, chain: bscTestnet, transport: http(RPC_URL) });

export async function POST(req: NextRequest) {
    const raw = await req.text();
    const sig = req.headers.get("x-kyc-signature") || "";
    // TODO: verify 'sig' against PROVIDER_SECRET per your provider docs
    const body = JSON.parse(raw);

    const wallet = getAddress(body.walletAddress);                // normalize checksum
    const status = (body.status || "").toLowerCase();
    const meta = body.caseId ? `prov:${body.caseId}` : "prov";

    if (status !== "approved") return NextResponse.json({ ok: true });

    // on-chain write
    const data = await walletClient.writeContract({
        address: KYC_ADDRESS,
        abi,
        functionName: "setKYC",
        args: [wallet, true, meta],
    });

    // (optional) also persist locally for CSV export
    // e.g., write to KV/DB; pseudocode:
    // await kv.sadd("kyc:approved", wallet);

    return NextResponse.json({ ok: true, tx: data });
}
