"use client";

import React, { useState } from "react";
import { SITE } from "@/src/config/site";
import { trackIntent } from "@/lib/trackIntent";

export function CopyableEmail({
  tone = "default",
  compact = false,
  className = "",
}: {
  tone?: "default" | "dark";
  compact?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    trackIntent("copy_email", { tone });
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains clickable.
    }
  };

  const linkColor =
    tone === "dark"
      ? "text-zinc-200 hover:text-[#FF6B00]"
      : "text-[var(--text-primary)] hover:text-[#FF6B00]";

  const btnStyle =
    tone === "dark"
      ? "border-white/15 bg-white/5 text-zinc-300 hover:border-[#FF6B00] hover:text-white"
      : "border-[var(--divider-line)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[#FF6B00] hover:text-[var(--text-primary)]";

  return (
    <span className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <a
        href={`mailto:${SITE.email}`}
        onClick={() => trackIntent("click_email", { tone })}
        className={`font-medium transition-colors break-all ${
          compact ? "text-xs" : "text-[13px]"
        } ${linkColor}`}
      >
        {SITE.email}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        title="Copy email address"
        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${btnStyle}`}
      >
        {copied ? (
          <>
            <svg
              className="h-3 w-3 text-[#00B64F]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <polyline
                points="20 6 9 17 4 12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[#00B64F]">Copied</span>
          </>
        ) : (
          <>
            <svg
              className="h-3 w-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <span>Copy</span>
          </>
        )}
      </button>
    </span>
  );
}
