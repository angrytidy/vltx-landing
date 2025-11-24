"use client";

import { useEffect, useState } from "react";

export function ScrollToTopButton() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            // show after 300px scroll
            setVisible(window.scrollY > 300);
        };

        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleClick = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (!visible) return null;

    return (
        <button
            onClick={handleClick}
            aria-label="Scroll to top"
            className="
        fixed bottom-6 right-6 z-50
        flex h-11 w-11 items-center justify-center
        rounded-full bg-brand-600 text-white
        shadow-lg shadow-brand-600/40
        hover:bg-brand-500 hover:-translate-y-0.5
        transition transform
      "
        >
            {/* Up arrow icon */}
            <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                aria-hidden="true"
            >
                <path
                    fill="currentColor"
                    d="M5 15.5 6.5 17 12 11.5 17.5 17 19 15.5 12 8.5 5 15.5Z"
                />
            </svg>
        </button>
    );
}
