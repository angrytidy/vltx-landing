
"use client";
import { useEffect, useState } from "react";
export default function PresalePanel() {
  const startIso = process.env.NEXT_PUBLIC_PRESALE_START_ISO || "";
  const url = process.env.NEXT_PUBLIC_PRESALE_URL || "#";
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const start = startIso ? new Date(startIso).getTime() : 0;
  const diff = Math.max(0, start - now);
  const s = Math.floor(diff / 1000), d = Math.floor(s / 86400), h = Math.floor((s % 86400)/3600), m = Math.floor((s % 3600)/60), ss = s % 60;
  return (
    <div className="card space-y-4">
      <h2 className="text-xl font-semibold">GemPad Presale</h2>
      <div className="text-2xl font-mono">{d}d {h}h {m}m {ss}s</div>
      <a className="btn-primary inline-block" href={url} target="_blank" rel="noreferrer">Open GemPad</a>
      <p className="text-sm opacity-70">Replace the URL once the real presale is created.</p>
    </div>
  );
}
