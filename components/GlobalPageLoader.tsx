"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const MIN_LOADING_TIME = 1500; // 1.5 seconds

export function GlobalPageLoader() {
    const pathname = usePathname();
    const [visible, setVisible] = useState(false);
    const [isFirstRender, setIsFirstRender] = useState(true);

    useEffect(() => {
        // Don't show loader on very first load
        if (isFirstRender) {
            setIsFirstRender(false);
            return;
        }

        // Each time the pathname changes, show loader for at least 1.5s
        setVisible(true);
        const timeout = setTimeout(() => {
            setVisible(false);
        }, MIN_LOADING_TIME);

        return () => clearTimeout(timeout);
    }, [pathname, isFirstRender]);

    if (!visible) return null;

    return (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur">
            <div className="relative flex h-16 w-16 items-center justify-center">
                <div className="absolute h-16 w-16 rounded-full border-2 border-sky-500/30 border-t-sky-400 animate-spin" />
                <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-sky-500 via-blue-500 to-cyan-300 shadow-[0_0_30px_rgba(56,189,248,0.8)]" />
            </div>
            <p className="mt-4 text-sm text-slate-200 opacity-80">
                Loading VAULTEX…
            </p>
        </div>
    );
}
