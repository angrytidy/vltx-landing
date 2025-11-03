
import { defineChain } from "viem";
export const bsc = defineChain({ id:56, name:"BNB Smart Chain", nativeCurrency:{name:"BNB",symbol:"BNB",decimals:18},
  rpcUrls:{ default:{ http:["https://bsc-dataseed1.bnbchain.org"] } },
  blockExplorers:{ default:{ name:"BscScan", url:"https://bscscan.com" } } });
export const bscTestnet = defineChain({ id:97, name:"BSC Testnet", nativeCurrency:{name:"tBNB",symbol:"tBNB",decimals:18},
  rpcUrls:{ default:{ http:["https://data-seed-prebsc-1-s1.binance.org:8545/"] } },
  blockExplorers:{ default:{ name:"BscScan", url:"https://testnet.bscscan.com" } } });
export function envChain(){ const id = Number(process.env.NEXT_PUBLIC_CHAIN_ID||97); return id===56? bsc : bscTestnet; }
