'use client';

import { useState } from 'react';
import { PROFILE } from '@/data/projects';

export function CopyEmailButton() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2200);
    } catch {
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 2200);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="opx-pill-muted"
      aria-live="polite"
    >
      {status === 'copied'
        ? 'Email copied'
        : status === 'error'
          ? 'Copy manually'
          : 'Copy email'}
    </button>
  );
}
