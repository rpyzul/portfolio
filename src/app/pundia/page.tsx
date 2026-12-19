import type { Metadata } from 'next';
import Link from 'next/link';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { SiteHeader } from '@/components/SiteHeader';
import { PROFILE, SOCIAL_LINKS } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Pundia Case Study | Arif Izzul',
  description:
    'Offline-first Android bookkeeping and voice-assisted POS built for small shop owners in Indonesia.',
};

const HIGHLIGHTS = [
  {
    title: 'Voice entry made for busy counters',
    body: 'Shop owners already send WhatsApp voice notes every day. PundiAssist borrows that exact press-and-hold gesture so logging sales or expenses takes seconds instead of tapping through forms.',
  },
  {
    title: 'Works completely offline first',
    body: 'Small kiosks deal with unstable mobile data. Every sale, stock change, and customer credit entry saves instantly on the phone without waiting for a server.',
  },
  {
    title: 'User-owned Google Drive backup',
    body: 'When a phone is lost or upgraded, owners restore their data directly from their own Google Drive account without paying for a mandatory cloud subscription.',
  },
  {
    title: 'Clear language and safe releases',
    body: 'Built for owners ages 30 to 55+ with plain everyday wording and comfortable text sizes. 143 automated checks guard critical screens and copy before every Android build.',
  },
];

const TECHNICAL_SNAPSHOT = [
  { label: 'Platform', value: 'Android (Capacitor 9) + Web Showcase (pundia.my.id)' },
  { label: 'Core Stack', value: 'React 19, TypeScript, Tailwind CSS v4, Dexie / IndexedDB' },
  { label: 'Native Layer', value: '4 custom Java plugins (voice, Drive OAuth, biometrics, system UI)' },
  { label: 'Testing & CI', value: '143/143 Vitest tests across 20 suites + GitHub Actions APK/AAB builds' },
  { label: 'Stage', value: 'Private beta tested with real shop owners via WhatsApp' },
];

export default function PundiaCaseStudyPage() {
  const linkedinUrl = SOCIAL_LINKS.find((link) => link.label === 'LinkedIn')?.href ?? '/#contact';

  return (
    <div className="min-h-screen bg-[var(--color-void-black)] text-[var(--color-bone-white)] flex flex-col">
      <SiteHeader />

      <main className="w-full flex-1">
        <section className="px-6 sm:px-12 lg:px-20 pt-10 sm:pt-16 pb-16 sm:pb-24 space-y-10">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" className="opx-pill-muted">
              Back to projects
            </Link>
            <a
              href="https://pundia.my.id"
              target="_blank"
              rel="noopener noreferrer"
              className="opx-pill"
            >
              Visit pundia.my.id
            </a>
          </div>

          <header className="max-w-[980px] space-y-5">
            <p className="text-[14px] text-[var(--color-ash-gray)]">
              01 / Case Study
            </p>
            <h1
              className="font-normal tracking-[-0.03em] text-[var(--color-bone-white)]"
              style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.6rem)', lineHeight: 1.05 }}
            >
              Pundia: bookkeeping built for how small shops actually work.
            </h1>
            <p className="max-w-[680px] text-[17px] sm:text-[18px] leading-[1.67] text-[var(--color-ash-gray)]">
              Running a B2B retail supply business showed me why many small shop owners quit
              accounting apps within a week: too many accounting terms, slow typing during rush
              hours, and unreliable internet. Pundia solves those three friction points first.
            </p>
          </header>

          <div className="w-full max-w-[920px] overflow-hidden border border-[var(--color-charcoal-hairline)] bg-[var(--color-surface-black)]">
            <img
              src="/images/pundia.png"
              alt="Pundia website showing voice entry card, mobile cash ledger, and WhatsApp receipt preview"
              width={1024}
              height={640}
              fetchPriority="high"
              className="w-full h-auto aspect-[16/10] object-cover object-top block"
            />
          </div>
        </section>

        <hr className="opx-divider" />

        <section className="px-6 sm:px-12 lg:px-20 py-16 sm:py-24 space-y-12">
          <h2 className="text-[30px] sm:text-[42px] font-normal tracking-[-0.02em] leading-[1.15]">
            Key Product Decisions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.title}
                className="space-y-3 border-t border-[var(--color-charcoal-hairline)] pt-6"
              >
                <p className="text-[14px] text-[var(--color-ash-gray)]">
                  0{idx + 1}
                </p>
                <h3 className="text-[22px] sm:text-[26px] font-normal tracking-[-0.015em] leading-[1.3]">
                  {item.title}
                </h3>
                <p className="text-[16px] sm:text-[18px] leading-[1.67] text-[var(--color-ash-gray)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className="opx-divider" />

        <section className="px-6 sm:px-12 lg:px-20 py-16 sm:py-24 space-y-8">
          <h2 className="text-[28px] sm:text-[35px] font-normal tracking-[-0.02em] leading-[1.2]">
            Technical Snapshot
          </h2>
          <dl className="divide-y divide-[var(--color-charcoal-hairline)] border-t border-b border-[var(--color-charcoal-hairline)]">
            {TECHNICAL_SNAPSHOT.map((row) => (
              <div
                key={row.label}
                className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 sm:gap-6"
              >
                <dt className="text-[15px] text-[var(--color-ash-gray)]">
                  {row.label}
                </dt>
                <dd className="text-[16px] sm:text-[17px] text-[var(--color-bone-white)]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <hr className="opx-divider" />

      <footer className="px-6 sm:px-12 lg:px-20 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-[20px] text-[var(--color-bone-white)]">
              Want to talk about Pundia or a remote role?
            </p>
            <p className="text-[16px] text-[var(--color-ash-gray)]">
              {PROFILE.email}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="opx-pill"
            >
              LinkedIn
            </a>
            <CopyEmailButton />
          </div>
        </div>
      </footer>
    </div>
  );
}
