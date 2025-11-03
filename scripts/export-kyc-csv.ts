// scripts/export-kyc-csv.ts
import { createPublicClient, http, parseAbiItem } from "viem";
import { bscTestnet } from "viem/chains";

const RPC_URL = process.env.RPC_URL!;
const KYC_ADDRESS = process.env.KYC_ADDRESS as `0x${string}`;

const KYC_SET = parseAbiItem("event KYCSet(address indexed user, bool status, string meta)");
const KYC_BATCH = parseAbiItem("event KYCBatchSet(uint256 count, bool status, string meta)");

const client = createPublicClient({ chain: bscTestnet, transport: http(RPC_URL) });

async function main() {
    const fromBlock = 0n; // set your deploy block for faster logs
    const toBlock = "latest";

    const logs = await client.getLogs({ address: KYC_ADDRESS, events: [KYC_SET], fromBlock, toBlock });
    const approved = new Set<string>();

    for (const l of logs) {
        const { user, status } = l.args as any;
        if (status) approved.add(user);
        else approved.delete(user);
    }

    // If you frequently use KYCBatchSet, also fetch batch logs and keep an off-chain store.
    // Here we’ll just output the set:
    const arr = Array.from(approved);
    const csv = arr.map(a => a).join("\n");
    require("fs").writeFileSync("approved_wallets.csv", csv);
    console.log(`Exported ${arr.length} wallets -> approved_wallets.csv`);
}

main().catch(e => { console.error(e); process.exit(1); });
