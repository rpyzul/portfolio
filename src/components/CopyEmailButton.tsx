'use client';

import { useState } from 'react';
import { PROFILE } from '@/data/projects';

export function CopyEmailButton({ className = '' }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be blocked in restricted contexts
    }
  }

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      className={`min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors duration-150 ${className}`}
    >
      {copied ? 'Email Copied' : 'Copy Email'}
    </button>
  );
}
