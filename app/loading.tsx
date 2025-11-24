// app/loading.tsx
export default function Loading() {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur">
            {/* Glowing spinner + cube */}
            <div className="relative flex h-16 w-16 items-center justify-center">
                {/* Outer spinning ring */}
                <div className="absolute h-16 w-16 rounded-full border-2 border-sky-500/30 border-t-sky-400 animate-spin" />

                {/* Inner glowing cube (your logo vibe) */}
                <div
                    className="
            h-8 w-8 rounded-2xl
            bg-gradient-to-br from-sky-500 via-blue-500 to-cyan-300
            shadow-[0_0_30px_rgba(56,189,248,0.8)]
          "
                />
            </div>

            <p className="mt-4 text-sm text-slate-200 opacity-80">
                Loading VAULTEX…
            </p>
        </div>
    );
}
