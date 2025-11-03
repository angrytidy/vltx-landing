"use client";

import "@rainbow-me/rainbowkit/styles.css";
import React, { useMemo, useEffect, useState, type ReactNode } from "react";
import { RainbowKitProvider, darkTheme } from "@rainbow-me/rainbowkit";
import { WagmiProvider, http, createConfig, createStorage } from "wagmi";
import { injected } from "wagmi/connectors";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { envChain } from "@/lib/chains";
import { bsc, bscTestnet } from "wagmi/chains";

function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

export default function WalletProvider({ children }: { children: ReactNode }) {
  const mounted = useMounted();
  const chain = envChain();

  // RPCs
  const rpcSelected = process.env.NEXT_PUBLIC_RPC_URL!;
  const rpcMain = process.env.NEXT_PUBLIC_BSC_RPC ?? "https://bsc-dataseed.binance.org";
  const rpcTest = process.env.NEXT_PUBLIC_RPC_URL ?? "https://data-seed-prebsc-1-s1.binance.org:8545/";

  const config = useMemo(
    () =>
      createConfig({
        chains: [chain], // single active chain at runtime
        connectors: [injected({ shimDisconnect: true })], // MetaMask/Rabby/etc.
        // Provide both IDs so TS (56 | 97) is satisfied
        transports: {
          [bsc.id]: http(rpcMain),
          [bscTestnet.id]: http(rpcTest),
        },
        ssr: true,
        storage: createStorage({
          storage: typeof window !== "undefined" ? window.localStorage : undefined,
        }),
      }),
    [chain, rpcMain, rpcTest]
  );

  const qc = useMemo(() => new QueryClient(), []);

  if (!mounted) return null; // no SSR crashes

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={qc}>
        <RainbowKitProvider theme={darkTheme({ accentColor: "#2e6fff" })}>
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
