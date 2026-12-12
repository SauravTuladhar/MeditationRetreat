"use client";

import { useState } from "react";

export default function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API can be unavailable (older browser, insecure
      // context); failing silently here still leaves the value visible
      // and selectable in the surrounding text for manual copy.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="motion-safe-transition rounded-full border border-border px-3 py-1 text-xs font-medium text-ink hover:bg-primary/10"
      aria-label={`Copy ${label}`}
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}
