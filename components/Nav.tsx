// components/Nav.tsx
import Link from "next/link";
import dynamic from "next/dynamic";
const ClientConnect = dynamic(() => import("./ClientConnect"), { ssr: false });

export default function Nav() {
  return (
    <nav className="flex items-center justify-between px-6 pt-3">
      <Link href="/" className="flex items-center gap-2">
        <img src="/logo.svg" alt="VLTX" className="h-6 w-6" />
        <span className="font-semibold">VLTX</span>
      </Link>
      <div className="flex items-center gap-3 px-12">
        <Link href="/vesting" className="link px-6">Vesting</Link>
        <Link href="/kyc" className="link px-6">KYC</Link>
        <Link href="/presale" className="link px-6">Presale</Link>
        <Link href="/about" className="link px-6">About</Link>
        <ClientConnect />
      </div>
    </nav>
  );
}
