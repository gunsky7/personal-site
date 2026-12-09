"use client";

import { useState } from "react";

export function CopyButton({
  value,
  copyLabel,
  copiedLabel,
}: {
  value: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; fallback is the mailto link right beside this button.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center rounded-pill border border-hairline bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-accent transition-colors hover:border-text-subtle hover:bg-surface-2"
      aria-live="polite"
    >
      {copied ? copiedLabel : copyLabel}
    </button>
  );
}
