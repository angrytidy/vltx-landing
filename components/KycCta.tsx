// components/KycCta.tsx
"use client";
export function KycCta() {
    const link = process.env.NEXT_PUBLIC_KYC_LINK!;
    return (
        <a className="btn-primary inline-block mr-4" href={link} target="_blank" rel="noreferrer">
            Start / Continue KYC
        </a>
    );
}
