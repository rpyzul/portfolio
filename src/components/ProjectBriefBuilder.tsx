'use client';

import type { FormEvent } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PROFILE } from '@/data/projects';
import {
  buildBriefMailtoHref,
  FOCUS_AREAS,
  formatProjectBrief,
  PROJECT_TYPES,
  TIMELINES,
  validateProjectBrief,
} from '@/lib/projectBrief';

export function ProjectBriefBuilder() {
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [selectedAreas, setSelectedAreas] = useState<string[]>([
    'Product spec & scope',
    'UI/UX interface',
  ]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [errorField, setErrorField] = useState<'name' | 'email' | 'notes' | undefined>();
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draftRestored, setDraftRestored] = useState(false);

  const summaryRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const notesInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem('arif-brief-draft');
      if (!raw) return;
      const draft = JSON.parse(raw) as {
        projectType?: string;
        timeline?: string;
        selectedAreas?: string[];
        name?: string;
        email?: string;
        notes?: string;
      };
      if (draft.projectType && PROJECT_TYPES.includes(draft.projectType as (typeof PROJECT_TYPES)[number])) {
        setProjectType(draft.projectType);
      }
      if (draft.timeline && TIMELINES.includes(draft.timeline as (typeof TIMELINES)[number])) {
        setTimeline(draft.timeline);
      }
      if (Array.isArray(draft.selectedAreas)) {
        setSelectedAreas(draft.selectedAreas.filter((area) => FOCUS_AREAS.includes(area as (typeof FOCUS_AREAS)[number])));
      }
      if (typeof draft.name === 'string') setName(draft.name);
      if (typeof draft.email === 'string') setEmail(draft.email);
      if (typeof draft.notes === 'string') setNotes(draft.notes);
      setDraftRestored(true);
    } catch {
      // Ignore unreadable drafts; the form still works without saved state.
    }
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        'arif-brief-draft',
        JSON.stringify({ projectType, timeline, selectedAreas, name, email, notes }),
      );
    } catch {
      // Storage may be unavailable in private mode; keep the form usable.
    }
  }, [projectType, timeline, selectedAreas, name, email, notes]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  function toggleArea(area: string) {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area],
    );
  }

  const formattedBrief = useMemo(
    () =>
      formatProjectBrief({
        projectType,
        timeline,
        selectedAreas,
        name,
        email,
        notes,
      }),
    [projectType, timeline, selectedAreas, name, email, notes],
  );

  const mailtoHref = useMemo(
    () => buildBriefMailtoHref(PROFILE.email, projectType, formattedBrief),
    [projectType, formattedBrief],
  );

  function scheduleCopyReset() {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2200);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const validation = validateProjectBrief({ name, email, notes });
    if (!validation.valid) {
      setError(validation.error);
      setErrorField(validation.field);
      if (validation.field === 'name') nameInputRef.current?.focus();
      if (validation.field === 'email') emailInputRef.current?.focus();
      if (validation.field === 'notes') notesInputRef.current?.focus();
      return;
    }

    setError('');
    setErrorField(undefined);
    setSubmitted(true);

    if (window.innerWidth < 1024 && summaryRef.current) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      summaryRef.current.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      scheduleCopyReset();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formattedBrief;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        const succeeded = document.execCommand('copy');
        if (succeeded) {
          setCopied(true);
          scheduleCopyReset();
        }
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
      <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-12">
        <fieldset className="space-y-4">
          <legend className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
            01 / Project type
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
                  className={`min-h-[44px] border px-4 py-2 text-left text-[14px] transition-[background-color,border-color,color,scale] duration-150 ease-[var(--ease-out)] active:scale-[0.98] ${
                    active
                      ? 'border-[var(--color-brass)] bg-[var(--color-brass)] text-[var(--color-void)] font-medium'
                      : 'border-[var(--color-control-border)] bg-transparent text-[var(--color-bone)] hover:border-[var(--color-bone)]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-4 border-t border-[var(--color-hairline)] pt-10">
          <legend className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
            02 / Focus areas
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
                  className={`min-h-[44px] border px-4 py-2 text-left text-[14px] transition-[background-color,border-color,color,scale] duration-150 ease-[var(--ease-out)] active:scale-[0.98] ${
                    active
                      ? 'border-[var(--color-bone)] bg-[var(--color-bone)] text-[var(--color-void)] font-medium'
                      : 'border-[var(--color-control-border)] bg-transparent text-[var(--color-ash)] hover:border-[var(--color-bone)] hover:text-[var(--color-bone)]'
                  }`}
                >
                  {area}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-4 border-t border-[var(--color-hairline)] pt-10">
          <legend className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
            03 / Timeline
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
                  className={`min-h-[48px] border px-4 text-left text-[14px] transition-[background-color,border-color,color,scale] duration-150 ease-[var(--ease-out)] active:scale-[0.98] ${
                    active
                      ? 'border-[var(--color-brass)] bg-[var(--color-brass)] text-[var(--color-void)] font-medium'
                      : 'border-[var(--color-control-border)] bg-transparent text-[var(--color-bone)] hover:border-[var(--color-bone)]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>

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
                ref={nameInputRef}
                id="brief-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={errorField === 'name'}
                aria-describedby={errorField === 'name' ? 'brief-form-error' : undefined}
                placeholder="Your name"
                className="min-h-[48px] w-full border border-[var(--color-control-border)] bg-[var(--color-surface)] px-4 text-[15px] text-[var(--color-bone)] placeholder:text-[var(--color-placeholder)]"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="brief-email" className="block text-[14px] text-[var(--color-bone)]">
                Email address
              </label>
              <input
                ref={emailInputRef}
                id="brief-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={errorField === 'email'}
                aria-describedby={errorField === 'email' ? 'brief-form-error' : undefined}
                placeholder="you@company.com"
                className="min-h-[48px] w-full border border-[var(--color-control-border)] bg-[var(--color-surface)] px-4 text-[15px] text-[var(--color-bone)] placeholder:text-[var(--color-placeholder)]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="brief-notes" className="block text-[14px] text-[var(--color-bone)]">
              Short note about the product or role
            </label>
            <textarea
              ref={notesInputRef}
              id="brief-notes"
              rows={5}
              required
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              aria-invalid={errorField === 'notes'}
              aria-describedby={errorField === 'notes' ? 'brief-form-error' : undefined}
              placeholder="What problem are you solving, or what role are you hiring for?"
              className="w-full border border-[var(--color-control-border)] bg-[var(--color-surface)] p-4 text-[15px] leading-[1.6] text-[var(--color-bone)] placeholder:text-[var(--color-placeholder)]"
            />
          </div>

          {error ? (
            <p
              id="brief-form-error"
              role="alert"
              className="border border-[var(--color-brass)] bg-[var(--color-brass)]/10 px-4 py-3 text-[14px] text-[var(--color-brass)]"
            >
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button type="submit" className="btn-brass">
              Prepare brief
            </button>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="btn-outline"
            >
              {copied ? 'Brief copied' : 'Copy text'}
            </button>
          </div>
        </div>
      </form>

      <aside
        ref={summaryRef}
        className="lg:col-span-5 lg:sticky lg:top-28 scroll-mt-24 space-y-6 border border-[var(--color-control-border)] bg-[var(--color-surface)] p-6 sm:p-8"
      >
        <div className="flex items-baseline justify-between border-b border-[var(--color-hairline)] pb-4">
          <h2 className="font-display text-[36px] text-[var(--color-bone)]">
            Your brief
          </h2>
          <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--color-brass)]">
            Summary
          </span>
        </div>

        <p aria-live="polite" className="sr-only">
          {draftRestored ? 'Draft restored. ' : ''}
          Type: {projectType}. Timeline: {timeline}.
        </p>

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
              <button
                type="button"
                onClick={handleCopyBrief}
                aria-live="polite"
                className="btn-outline"
              >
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
