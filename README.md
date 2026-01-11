
# VLTX Lean DApp Starter (Next.js + wagmi + RainbowKit + Tailwind)
**What you get**
- Marketing landing + 3 tabs: **Vesting**, **KYC**, **Presale**
- Env‑driven chain & contract addresses (easy testnet→mainnet flip)
- Minimal Tailwind UI; no heavy components
## Quickstart
```bash
pnpm i   # or npm i / yarn
cp .env.example .env.local
pnpm dev
```
Set these in `.env.local`:
```
NEXT_PUBLIC_CHAIN_ID=97
NEXT_PUBLIC_RPC_URL=...               # your RPC
NEXT_PUBLIC_WALLETCONNECT_ID=...      # https://cloud.walletconnect.com
NEXT_PUBLIC_TOKEN_ADDRESS=0x...
NEXT_PUBLIC_VAULT_ADDRESS=0x...
NEXT_PUBLIC_KYC_ADDRESS=0x...
NEXT_PUBLIC_PRESALE_URL=...
NEXT_PUBLIC_PRESALE_START_ISO=2025-12-31T00:00:00Z
```
## Adjust ABIs
Replace files in `abis/` with your compiled ABIs. The components expect:
- **VestingVault**: `schedules(address)`, `releasable(address)`, `release(address to)` *(adjust if signature differs)*
- **KYCRegistry**: `isKYC(address) -> bool` *(rename in ABI if your view is `kyc(address)`) *
## Notes
- Make sure the vault holds enough tokens before claiming.
- Presale tab is a countdown + external link. Swap in the real PinkSale URL when ready.
- To add a **Rewards** tab later, create `app/rewards/page.tsx` and a component in `components/`.
