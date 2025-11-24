import "./globals.css";
import type { Metadata } from "next";
import WalletProvider from "@/components/WalletProvider";
import Nav from "@/components/Nav";
import { FooterSection } from "@/components/HeroSection";
import { GlobalPageLoader } from "@/components/GlobalPageLoader";

export const metadata: Metadata = { title: process.env.NEXT_PUBLIC_APP_NAME || "VLTX", description: "Lean DApp + Marketing Site" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <WalletProvider>
          <Nav />
          <main className="container">
            {children}
          </main>
          <FooterSection />
          <GlobalPageLoader />
        </WalletProvider>
      </body>
    </html>
  );
}