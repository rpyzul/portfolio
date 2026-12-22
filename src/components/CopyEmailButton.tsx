'use client';

import { useEffect, useState } from 'react';
import { PROFILE } from '@/data/projects';

export function CopyEmailButton({ variant = 'outline' }: { variant?: 'outline' | 'brass' | 'ink' }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        const succeeded = document.execCommand('copy');
        if (succeeded) {
          setCopied(true);
        }
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  const className =
    variant === 'brass' ? 'btn-brass' : variant === 'ink' ? 'btn-ink' : 'btn-outline';

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={className}
      aria-live="polite"
    >
      {copied ? 'Email copied' : 'Copy email'}
    </button>
  );
}
