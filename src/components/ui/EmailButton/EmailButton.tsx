import { useState } from "react";

export default function EmailButton({ email }: { email: string }) {
    const [copied, setCopied] = useState(false);

    return (
        <div className="flex flex-wrap items-center gap-3 md:gap-4">
            <span className="break-all rounded-xl border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-[#1a1a1a] px-4 md:px-5 py-3 text-base md:text-xl font-medium text-black dark:text-white">
                {email}
            </span>

            <button
                onClick={() => {
                    navigator.clipboard.writeText(email);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                }}
                className="rounded-xl bg-black text-white hover:bg-black/80 dark:bg-[#f0f0f0] dark:text-black dark:hover:bg-white px-6 py-3 text-base md:text-lg cursor-pointer transition active:scale-95"
            >
                {copied ? "Copied!" : "Copy"}
            </button>
        </div>
    );
}
