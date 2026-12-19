'use client';

import type { FormEvent } from 'react';
import { useMemo, useState } from 'react';
import { PROFILE } from '@/data/projects';

const PROJECT_TYPES = [
  'Remote Role (Full-time / Contract)',
  'MVP Web App Build',
  'Product Redesign & UX',
  '3D / Interactive Storefront',
  'AI Feature / Workflow',
] as const;

const FOCUS_AREAS = [
  'Product spec & scope',
  'UI/UX interface',
  'Frontend / Next.js',
  'Backend / Supabase',
  'AI API integration',
  'Android / Offline-first',
  'Automated testing',
] as const;

const TIMELINES = [
  'ASAP (within 2 weeks)',
  '1 month',
  '2 to 3 months',
  'Flexible / Exploring',
] as const;

export function ProjectBriefBuilder() {
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [selectedAreas, setSelectedAreas] = useState<string[]>(['Product spec & scope', 'UI/UX interface']);
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  function toggleArea(area: string) {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area],
    );
  }

  const formattedBrief = useMemo(() => {
    const lines = [
      `Hi Arif,`,
      ``,
      `Type: ${projectType}`,
      `Timeline: ${timeline}`,
      `Focus areas: ${selectedAreas.length ? selectedAreas.join(', ') : 'To be discussed'}`,
      `Name: ${name.trim() || '[Your name]'}`,
      `Email: ${email.trim() || '[Your email]'}`,
      ``,
      `Details:`,
      notes.trim() || '[Share your product goal or role details here]',
    ];
    return lines.join('\n');
  }, [projectType, timeline, selectedAreas, name, email, notes]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`[rifizul.xyz] ${projectType}`);
    const body = encodeURIComponent(formattedBrief);
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }, [projectType, formattedBrief]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name so I know who to reply to.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!notes.trim()) {
      setError('Add a short note about what you want to build or hire for.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formattedBrief;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
      {/* Left Interactive Form */}
      <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-12">
        {/* 01 Type */}
        <fieldset className="space-y-4">
          <legend className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
            01 / What are we working on?
          </legend>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {PROJECT_TYPES.map((option) => {
              const active = projectType === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setProjectType(option)}
                  aria-pressed={active}
                  className={`min-h-[44px] border px-4 py-2 text-left text-[14px] transition-colors ${
                    active
                      ? 'border-[var(--color-brass)] bg-[var(--color-brass)] text-[var(--color-void)] font-medium'
                      : 'border-[var(--color-hairline-strong)] bg-transparent text-[var(--color-bone)] hover:border-[var(--color-bone)]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 02 Focus areas */}
        <fieldset className="space-y-4 border-t border-[var(--color-hairline)] pt-10">
          <legend className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
            02 / Select focus areas
          </legend>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {FOCUS_AREAS.map((area) => {
              const active = selectedAreas.includes(area);
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => toggleArea(area)}
                  aria-pressed={active}
                  className={`min-h-[44px] border px-4 py-2 text-[14px] transition-colors ${
                    active
                      ? 'border-[var(--color-bone)] bg-[var(--color-bone)] text-[var(--color-void)] font-medium'
                      : 'border-[var(--color-hairline-strong)] bg-transparent text-[var(--color-ash)] hover:border-[var(--color-bone)] hover:text-[var(--color-bone)]'
                  }`}
                >
                  {area}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 03 Timeline */}
        <fieldset className="space-y-4 border-t border-[var(--color-hairline)] pt-10">
          <legend className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
            03 / Target timeline
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            {TIMELINES.map((option) => {
              const active = timeline === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTimeline(option)}
                  aria-pressed={active}
                  className={`min-h-[48px] border px-4 text-left text-[14px] transition-colors ${
                    active
                      ? 'border-[var(--color-brass)] bg-[var(--color-brass)] text-[var(--color-void)] font-medium'
                      : 'border-[var(--color-hairline-strong)] bg-transparent text-[var(--color-bone)] hover:border-[var(--color-bone)]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 04 Details */}
        <div className="space-y-5 border-t border-[var(--color-hairline)] pt-10">
          <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
            04 / Your details
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="brief-name" className="block text-[14px] text-[var(--color-bone)]">
                Your name
              </label>
              <input
                id="brief-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your Name"
                className="min-h-[48px] w-full border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] px-4 text-[15px] text-[var(--color-bone)] placeholder:text-[var(--color-ash)]/60"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="brief-email" className="block text-[14px] text-[var(--color-bone)]">
                Email address
              </label>
              <input
                id="brief-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com"
                className="min-h-[48px] w-full border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] px-4 text-[15px] text-[var(--color-bone)] placeholder:text-[var(--color-ash)]/60"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="brief-notes" className="block text-[14px] text-[var(--color-bone)]">
              Short note about the product or role
            </label>
            <textarea
              id="brief-notes"
              rows={5}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="What problem are you solving, or what role are you hiring for?"
              className="w-full border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] p-4 text-[15px] leading-[1.6] text-[var(--color-bone)] placeholder:text-[var(--color-ash)]/60"
            />
          </div>

          {error ? (
            <p role="alert" className="border border-[var(--color-brass)] bg-[var(--color-brass)]/10 px-4 py-3 text-[14px] text-[var(--color-brass)]">
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button type="submit" className="btn-brass">
              Prepare brief to send
            </button>
            <button type="button" onClick={handleCopyBrief} className="btn-outline">
              {copied ? 'Brief copied' : 'Copy brief text'}
            </button>
          </div>
        </div>
      </form>

      {/* Right Sticky Live Summary Sidebar */}
      <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] p-6 sm:p-8">
        <div className="flex items-baseline justify-between border-b border-[var(--color-hairline)] pb-4">
          <h2 className="font-display text-[36px] text-[var(--color-bone)]">
            Your brief<span className="brass-dot">.</span>
          </h2>
          <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--color-brass)]">
            Live summary
          </span>
        </div>

        <dl className="space-y-4 text-[14px]">
          <div className="space-y-1">
            <dt className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--color-ash)]">
              Type
            </dt>
            <dd className="text-[var(--color-bone)]">{projectType}</dd>
          </div>
          <div className="space-y-1">
            <dt className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--color-ash)]">
              Focus
            </dt>
            <dd className="text-[var(--color-bone)]">
              {selectedAreas.length ? selectedAreas.join(', ') : 'None selected yet'}
            </dd>
          </div>
          <div className="space-y-1">
            <dt className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--color-ash)]">
              Timeline
            </dt>
            <dd className="text-[var(--color-bone)]">{timeline}</dd>
          </div>
        </dl>

        {submitted ? (
          <div className="space-y-4 border-t border-[var(--color-brass)] pt-5">
            <p className="font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--color-brass)]">
              Brief ready
            </p>
            <p className="text-[14px] leading-[1.6] text-[var(--color-bone)]/90">
              Your brief is formatted. Open your email client with everything pre-filled, or copy
              the text and send it via LinkedIn, Upwork, or Contra.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={mailtoHref} className="btn-brass">
                Open in email app
              </a>
              <button type="button" onClick={handleCopyBrief} className="btn-outline">
                {copied ? 'Copied' : 'Copy text'}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3 border-t border-[var(--color-hairline)] pt-5 text-[14px] leading-[1.6] text-[var(--color-ash)]">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--color-bone)]">
              What happens next
            </p>
            <p>01. You send the brief via email or copy it into a DM.</p>
            <p>02. I reply with honest scope thoughts and a short plan.</p>
            <p>03. We align on MVP or role fit over async notes or a short call.</p>
          </div>
        )}
      </aside>
    </div>
  );
}
