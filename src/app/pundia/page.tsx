import type { Metadata } from 'next';
import Link from 'next/link';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { SiteHeader } from '@/components/SiteHeader';
import { PROFILE } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Pundia Case Study | Arif Izzul',
  description:
    'Offline-first Android bookkeeping and voice-assisted POS built for small shop owners.',
};

const SNAPSHOT_ROWS = [
  { label: 'Product', value: 'Pundia' },
  { label: 'Role', value: 'Founder & AI Product Builder' },
  { label: 'Website', value: 'https://pundia.my.id' },
  {
    label: 'Stack',
    value: 'React, TypeScript, Tailwind CSS, Dexie (IndexedDB), Capacitor, Google Drive OAuth',
  },
  {
    label: 'Stage',
    value: 'Private Beta (APK shared via WhatsApp; Google Play Store release planned)',
  },
  { label: 'Source Code', value: 'Private GitHub repository' },
];

const DECISIONS = [
  {
    title: 'Decision 1: PundiAssist (WhatsApp-Style Press-and-Hold Voice Entry)',
    choice:
      'Added a press-and-hold mic shortcut modeled directly on WhatsApp voice notes to record quick stock sales and store expenses.',
    rationale:
      'Small merchants already send WhatsApp voice notes every day while holding merchandise. Anchoring entry to existing muscle memory avoids slow multi-screen typing during counter rush hours.',
    tradeoff:
      'Requires clear visual review controls after transcription and graceful fallback to manual inputs in loud environments.',
  },
  {
    title: 'Decision 2: Offline-First Local Storage (Dexie / IndexedDB + Capacitor)',
    choice:
      'Persisted cash, inventory, and customer credit (tempo) records locally on Android inside a Capacitor wrapper backed by Dexie.',
    rationale:
      'Shop kiosks frequently face unstable mobile data. Local writes respond in milliseconds offline while keeping one unified React and TypeScript codebase.',
    tradeoff:
      'Defers real-time multi-device team sync in favor of rock-solid offline reliability and zero server storage fees for shop owners.',
  },
  {
    title: 'Decision 3: User-Owned Cloud Backup via Google Drive OAuth',
    choice:
      'Connected personal Google Drive OAuth so merchants back up and restore ledger data directly in their own Google Drive.',
    rationale:
      'Protects shop owners against lost or upgraded phones without locking essential ledger safety behind monthly SaaS subscriptions.',
    tradeoff:
      'Requires extra care around OAuth callback flows inside Android WebView compared to simple local file exports.',
  },
  {
    title: 'Decision 4: Interactive Conversion Website (pundia.my.id)',
    choice:
      'Built an interactive landing page alongside the Android app so merchants and reviewers can explore workflows online before installing the APK.',
    rationale:
      'Lowers adoption friction when sharing beta builds via WhatsApp and demonstrates product clarity upfront.',
    tradeoff:
      'Maintains two cohesive surfaces (marketing site + Android app) as features evolve.',
  },
];

export default function PundiaCaseStudyPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="min-h-[44px] inline-flex items-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors duration-150"
          >
            Back to Portfolio
          </Link>

          <a
            href="https://pundia.my.id"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center rounded-[6px] bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors duration-150"
          >
            Visit pundia.my.id
          </a>
        </div>

        <header className="space-y-3 border-b border-[var(--border)] pb-6">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            Case Study 03
          </p>
          <h1
            className="font-display font-semibold tracking-tight text-[var(--ink)]"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 2.85rem)', lineHeight: 1.12 }}
          >
            Pundia: Offline-First Android Bookkeeping &amp; Voice POS for Small Merchants
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Built end-to-end to help Indonesian micro and small shop owners
            (UMKM) record cash sales, stock changes, and customer credit (tempo)
            quickly without depending on stable shop internet.
          </p>
        </header>

        <section aria-labelledby="snapshot-heading" className="space-y-3">
          <h2 id="snapshot-heading" className="text-lg font-bold text-[var(--ink)]">
            Product Snapshot
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 text-sm">
            {SNAPSHOT_ROWS.map((row) => (
              <div key={row.label} className="space-y-0.5">
                <dt className="font-mono text-xs text-[var(--ink-muted)]">
                  {row.label}
                </dt>
                <dd className="font-medium text-[var(--ink)] break-words">
                  {row.value.startsWith('https://') ? (
                    <a
                      href={row.value}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent)]"
                    >
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="problem-heading" className="space-y-3">
          <h2
            id="problem-heading"
            className="font-display text-2xl font-semibold text-[var(--ink)]"
          >
            The Problem
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            Retail shop owners run dozens of rapid, cash-heavy transactions per
            day while tracking stock and pay-later customer balances (tempo).
            Conventional cloud POS tools break down in real shop conditions when
            mobile data drops, force slow multi-field typing during customer
            queues, or charge recurring fees just to back up basic ledger data.
          </p>
        </section>

        <section aria-labelledby="decisions-heading" className="space-y-4">
          <h2
            id="decisions-heading"
            className="font-display text-2xl font-semibold text-[var(--ink)]"
          >
            Key Product &amp; Architecture Decisions
          </h2>
          <div className="space-y-4">
            {DECISIONS.map((item) => (
              <article
                key={item.title}
                className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5"
              >
                <h3 className="text-base sm:text-lg font-bold text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--ink)]">
                  <span className="font-semibold">Choice:</span> {item.choice}
                </p>
                <p className="text-sm text-[var(--ink-muted)]">
                  <span className="font-semibold text-[var(--ink)]">Why:</span>{' '}
                  {item.rationale}
                </p>
                <p className="text-sm text-[var(--ink-muted)]">
                  <span className="font-semibold text-[var(--ink)]">
                    Trade-off:
                  </span>{' '}
                  {item.tradeoff}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="validation-heading"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5">
            <h2
              id="validation-heading"
              className="font-display text-xl font-semibold text-[var(--ink)]"
            >
              Real-World Validation
            </h2>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              Every interface screen went through iterative manual testing to
              confirm responsive layout, offline durability, and clear empty/error
              states. Android APK builds were shared directly via WhatsApp with
              friends running real UMKM shops, whose positive response to
              PundiAssist and workflow speed yielded concrete refinement feedback.
            </p>
          </div>

          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
              AI-Native Engineering Workflow
            </h2>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              Built incrementally in small, immediately tested increments. Used
              AI systematically to break complex requirements down, evaluate
              architectural options before editing code, and coordinate parallel
              sub-tasks under strict workspace standards (AGENTS.md).
            </p>
          </div>
        </section>

        <section
          aria-labelledby="status-heading"
          className="rounded-[10px] border border-[var(--border-control)] bg-[var(--surface)] p-5 sm:p-6 space-y-4"
        >
          <h2
            id="status-heading"
            className="font-display text-xl font-semibold text-[var(--ink)]"
          >
            Current Status &amp; Next Milestones
          </h2>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            Pundia is currently in active Private Beta with direct APK
            distribution over WhatsApp while incorporating UMKM tester feedback
            and preparing public Google Play Store publishing.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`mailto:${PROFILE.email}`}
              className="min-h-[44px] inline-flex items-center justify-center rounded-[6px] bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors duration-150"
            >
              Ask About Pundia
            </a>
            <CopyEmailButton />
            <Link
              href="/"
              className="min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors duration-150"
            >
              View Other Projects
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
