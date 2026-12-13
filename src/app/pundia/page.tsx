import type { Metadata } from 'next';
import Link from 'next/link';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { SiteHeader } from '@/components/SiteHeader';
import { PROFILE } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Pundia Case Study | Arif Izzul',
  description:
    'Flagship offline-first Android bookkeeping and PundiAssist voice POS built for Indonesian small shop owners.',
};

const SNAPSHOT_ROWS = [
  { label: 'Product', value: 'Pundia (com.pundia.app)' },
  { label: 'Role', value: 'Founder & AI Product Builder' },
  { label: 'Website', value: 'https://pundia.my.id' },
  {
    label: 'Core Stack',
    value:
      'React 19, TypeScript, Tailwind CSS v4, Dexie (IndexedDB), Capacitor 9, Framer Motion 15, Vitest',
  },
  {
    label: 'Native Android Layer',
    value:
      '4 custom Java plugins (VoiceInputPlugin, GoogleDriveAuthPlugin, BiometricAuthPlugin, SystemBarThemePlugin)',
  },
  {
    label: 'Verification & CI/CD',
    value: '20 Vitest suites / 143 passing tests + GitHub Actions APK/AAB workflows',
  },
  {
    label: 'Stage',
    value: 'Private Beta (APK shared via WhatsApp; Google Play Store release planned)',
  },
  { label: 'Source Code', value: 'Private GitHub repository' },
];

const DECISIONS = [
  {
    title: 'Decision 1: PundiAssist (WhatsApp-Style Live Voice Entry via VoiceInputPlugin.java)',
    choice:
      'Engineered a custom Java plugin streaming Android SpeechRecognizer behind a floating diamond-mic PundiAssist button that supports both 1-tap launch and WhatsApp-style press-and-hold capture (slide left to cancel, slide up to lock hands-free, 5-bar RMS meter, and 1-tap preview review).',
    rationale:
      'Small shop owners already send WhatsApp voice notes every day while holding merchandise. Anchoring quick sales and expense logging to existing daily muscle memory avoids slow multi-screen typing during counter rush hours.',
    tradeoff:
      'Required strict touch-pointer shielding so synthetic browser mouse events or gesture conflicts never swallow taps or unexpectedly close bottom sheets.',
  },
  {
    title: 'Decision 2: Offline-First Storage (Dexie / IndexedDB + Capacitor 9) & Cross-OS Adapter',
    choice:
      'Persisted multi-pocket cash (Tunai, Bank, E-Wallet), inventory history, DP/Tempo installments, 6 Business Radars, and Closing Recap Journals locally via Dexie inside Capacitor 9, isolating all device capabilities behind src/utils/native.ts and clearing stale WebView service-worker caches on APK upgrade.',
    rationale:
      'Kiosks frequently face unstable mobile data. Local writes respond in milliseconds offline, eliminate APK upgrade cache glitches, and keep React/TypeScript business logic decoupled for future iOS and Windows expansion.',
    tradeoff:
      'Defers real-time multi-device team sync in favor of zero-latency offline durability and zero recurring backend storage cost.',
  },
  {
    title: 'Decision 3: User-Owned Google Drive OAuth Backup (drive.appdata)',
    choice:
      'Built custom GoogleDriveAuthPlugin.java using personal Google Drive v3 (drive.appdata), backed by production-verified Google OAuth branding, Release Keystore SHA-1 signing, Android App Links (assetlinks.json), pre-restore safety archives, and empty-data overwrite guards.',
    rationale:
      'Protects shop owners against lost or upgraded phones directly inside their own personal Google Drive without locking basic ledger safety behind paid SaaS subscriptions.',
    tradeoff:
      'Requires disciplined SHA-1 keystore configuration and native OAuth callback verification across APK builds.',
  },
  {
    title: 'Decision 4: 143 Automated Regression Gates & Accessibility for 30-55+ Shop Owners',
    choice:
      'Built 20 Vitest test files (143 passing tests) enforcing AST Rules-of-Hooks checks (appSafety.test.ts), automated copywriting gates banning raw technical/accounting jargon (HPP, Prive, IndexedDB, JSON, APK) and decorative UI emojis from merchant UI, rem-scaled Large Text Mode, and >= 44px touch targets.',
    rationale:
      'One cryptic white screen, raw accounting term, or tiny 10px label breaks trust for non-technical shop owners ages 30 to 55+. Automated gates catch regressions before packaging.',
    tradeoff:
      'Enforces strict wording rules across UI components that are checked automatically on every test run.',
  },
  {
    title: 'Decision 5: 5-Engine Interactive Conversion Website (pundia.my.id) & APK/AAB CI/CD',
    choice:
      'Built a standalone interactive showcase with 5 client-side engines (live cash & PundiAssist sandbox, owner vs buyer WhatsApp receipt comparator hiding store COGS/shipping, 4-preset switcher, local SVG QR generator, and onboarding flow), paired with offline device-bound Pro licensing (PD-XXXX-XXXX) and GitHub Actions APK/AAB build pipelines.',
    rationale:
      'Allows prospective merchants and evaluators to test real product workflows online before installing an Android APK while keeping signed release packaging reproducible without manual Android Studio builds.',
    tradeoff:
      'Maintains clear separation between admin/public static pages and core Android bundle assets so admin generators never leak into distribution APKs.',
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
            Flagship Case Study 01
          </p>
          <h1
            className="font-display font-semibold tracking-tight text-[var(--ink)]"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 2.85rem)', lineHeight: 1.12 }}
          >
            Pundia: Offline-First Android Bookkeeping &amp; Voice POS for Small Merchants
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Built end-to-end to help Indonesian micro and small shop owners
            (UMKM, ages 30 to 55+) record multi-pocket cash, stock cards, and
            customer credit (DP/Tempo) reliably offline, backed by 4 custom
            Android Java plugins and 143 automated regression tests.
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
            Small retail shop owners handle dozens of rapid transactions every
            day across wholesale/reseller pricing, supplier stock purchases,
            installment credit (DP/Tempo), and owner withdrawals. Conventional
            cloud POS tools stall when mobile data drops, confront shop owners
            with accounting jargon, or lock simple backups behind monthly SaaS
            fees.
          </p>
        </section>

        <section aria-labelledby="decisions-heading" className="space-y-4">
          <h2
            id="decisions-heading"
            className="font-display text-2xl font-semibold text-[var(--ink)]"
          >
            Key Product &amp; Engineering Decisions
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
              Every screen went through iterative QA across light/dark themes,
              Large Text scaling, and real mobile touch testing. Android APK
              builds were shared via WhatsApp with friends operating real UMKM
              shops, whose positive reception of workflow speed and PundiAssist
              drove practical UI refinements.
            </p>
          </div>

          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
              AI-Native Engineering Workflow
            </h2>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              Built incrementally in small, tested slices under permanent
              AGENTS.md rules covering merchant-friendly language, offline
              durability, and accessibility, coordinating parallel agents to
              evaluate options before editing code and running 143 automated checks.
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
            and preparing public Google Play Store publishing (Pundia.aab).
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
