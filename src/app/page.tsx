import Link from 'next/link';
import { CapabilitiesList } from '@/components/CapabilitiesList';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ScrollHero } from '@/components/ScrollHero';
import { ShowcaseCards } from '@/components/ShowcaseCards';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { PROFILE, PROJECTS, SYSTEM_PILLARS } from '@/data/projects';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--color-void)] text-[var(--color-bone)] flex flex-col">
      <SiteHeader />

      <main className="w-full flex-1">
        {/* 1. Sticky Scroll-Scrubbed Poster Hero + Featured Showcase Stage */}
        <ScrollHero />

        <hr className="editorial-rule" />

        {/* 2. THE BUILDER (Editorial Intro) */}
        <section
          aria-labelledby="builder-heading"
          className="px-6 sm:px-10 lg:px-14 py-20 sm:py-28 lg:py-32 editorial-guides"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                The builder
              </p>
              <p className="text-[14px] text-[var(--color-ash)]">
                Design, spec, and code under one roof.
              </p>
            </div>
            <div className="lg:col-span-8 space-y-7">
              <h2
                id="builder-heading"
                className="font-display font-bold text-[clamp(3rem,6.4vw,5.6rem)] text-[var(--color-bone)]"
              >
                Practical thinker &amp; maker<span className="brass-dot">.</span>
              </h2>
              <p className="max-w-[700px] text-[17px] sm:text-[19px] leading-[1.65] text-[var(--color-ash)]">
                {PROFILE.longBio}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/about" className="btn-outline">
                  Read background
                </Link>
                <Link href="/work" className="btn-brass">
                  Explore all 3 products
                </Link>
              </div>
            </div>
          </div>
        </section>

        <hr className="editorial-rule" />

        {/* 3. CAPABILITIES (Interactive Illuminated List) */}
        <section
          id="capabilities"
          aria-labelledby="capabilities-heading"
          className="px-6 sm:px-10 lg:px-14 py-20 sm:py-28 lg:py-32 space-y-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                Capabilities
              </p>
              <h2
                id="capabilities-heading"
                className="font-display font-bold text-[clamp(3rem,6.4vw,5.6rem)] text-[var(--color-bone)]"
              >
                What I build<span className="brass-dot">.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-[16px] leading-[1.6] text-[var(--color-ash)] lg:text-right">
              Five connected skills, one owner. Hover or tap any row to see what ships in each layer.
            </p>
          </div>

          <CapabilitiesList />
        </section>

        <hr className="editorial-rule" />

        {/* 4. ONE BUILDER, THE WHOLE SYSTEM */}
        <section
          aria-labelledby="system-heading"
          className="bg-[var(--color-surface)] px-6 sm:px-10 lg:px-14 py-20 sm:py-28 lg:py-32 space-y-14"
        >
          <div className="space-y-4">
            <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
              One builder, the whole system
            </p>
            <h2
              id="system-heading"
              className="font-display font-bold text-[clamp(3.2rem,7vw,6.2rem)] text-[var(--color-bone)]"
            >
              Product<span className="brass-dot">.</span> Interface<span className="brass-dot">.</span> System<span className="brass-dot">.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[var(--color-hairline-strong)]">
            {SYSTEM_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="flex flex-col justify-between gap-8 border-b md:border-b-0 md:border-r last:border-r-0 border-[var(--color-hairline-strong)] py-8 md:px-7 first:md:pl-0 last:md:pr-0"
              >
                <div className="space-y-4">
                  <p className="font-mono-meta text-[12px] tracking-[0.14em] text-[var(--color-brass)]">
                    {pillar.number}
                  </p>
                  <h3 className="font-display text-[44px] text-[var(--color-bone)]">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[var(--color-ash)]">
                    {pillar.body}
                  </p>
                </div>
                <Link
                  href={pillar.href}
                  className="inline-flex min-h-[40px] items-center font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--color-bone)] underline underline-offset-4 transition-colors hover:text-[var(--color-brass)]"
                >
                  {pillar.linkLabel}
                </Link>
              </div>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-[var(--color-hairline-strong)] bg-[var(--color-void)] p-6 sm:p-8">
            <p className="max-w-[600px] text-[16px] leading-[1.6] text-[var(--color-bone)]/90">
              See all three working together: Pundia combines voice-first UX, offline Android
              storage, Google Drive backup, and 143 automated checks in one shipped app.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/work/pundia" className="btn-brass">
                Read Pundia case study
              </Link>
              <Link href="/start" className="btn-outline">
                Start a project brief
              </Link>
            </div>
          </div>
        </section>

        <hr className="editorial-rule" />

        {/* 5. SELECTED WORK (Asymmetric Dimensional 3D Cards) */}
        <section
          id="work"
          aria-labelledby="work-heading"
          className="px-6 sm:px-10 lg:px-14 py-20 sm:py-28 lg:py-32 space-y-12"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                Selected work
              </p>
              <h2
                id="work-heading"
                className="font-display font-bold text-[clamp(3rem,6.4vw,5.6rem)] text-[var(--color-bone)]"
              >
                Shipped &amp; live<span className="brass-dot">.</span>
              </h2>
            </div>
            <Link href="/work" className="btn-outline self-start sm:self-auto">
              All case studies
            </Link>
          </div>

          <ShowcaseCards projects={PROJECTS} />
        </section>

        <hr className="editorial-rule" />

        {/* 6. FAQ */}
        <section
          aria-labelledby="faq-heading"
          className="px-6 sm:px-10 lg:px-14 py-20 sm:py-28 lg:py-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                FAQ
              </p>
              <h2
                id="faq-heading"
                className="font-display font-bold text-[clamp(2.8rem,5vw,4.4rem)] text-[var(--color-bone)]"
              >
                Good questions<span className="brass-dot">.</span>
              </h2>
              <p className="text-[15px] leading-[1.6] text-[var(--color-ash)]">
                Something else on your mind? Send a note directly or fill out the quick project brief.
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="block text-[15px] font-medium text-[var(--color-bone)] underline underline-offset-4 hover:text-[var(--color-brass)] break-all"
              >
                {PROFILE.email}
              </a>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </section>

        <hr className="editorial-rule" />

        {/* 7. Scatter-Image Cinematic CTA */}
        <section
          aria-labelledby="cta-heading"
          className="relative overflow-hidden bg-[var(--color-void)] px-6 sm:px-10 lg:px-14 py-28 sm:py-36 lg:py-44"
        >
          {/* Floating real project frames on desktop edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute left-8 top-12 w-[230px] -rotate-6 border border-[var(--color-hairline-strong)] opacity-55 shadow-2xl overflow-hidden"
          >
            <img
              src={PROJECTS[0].imageSrc}
              alt=""
              width={1024}
              height={640}
              loading="lazy"
              className="h-auto w-full aspect-[16/10] object-cover object-top"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute right-10 top-14 w-[240px] rotate-6 border border-[var(--color-hairline-strong)] opacity-55 shadow-2xl overflow-hidden"
          >
            <img
              src={PROJECTS[1].imageSrc}
              alt=""
              width={1024}
              height={640}
              loading="lazy"
              className="h-auto w-full aspect-[16/10] object-cover object-top"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute right-[16%] bottom-10 w-[210px] -rotate-3 border border-[var(--color-hairline-strong)] opacity-45 shadow-2xl overflow-hidden"
          >
            <img
              src={PROJECTS[2].imageSrc}
              alt=""
              width={1024}
              height={640}
              loading="lazy"
              className="h-auto w-full aspect-[16/10] object-cover object-top"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[780px] text-center space-y-8">
            <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
              Open to global remote &amp; select builds
            </p>
            <h2
              id="cta-heading"
              className="font-display font-extrabold text-[clamp(3.6rem,8vw,7.4rem)] text-[var(--color-bone)]"
            >
              Let&apos;s build something real<span className="brass-dot">.</span>
            </h2>
            <p className="mx-auto max-w-[500px] text-[16px] sm:text-[17px] leading-[1.6] text-[var(--color-ash)]">
              Hiring an AI Product Builder or scoping a focused MVP? Share your goal and I will
              reply with clear next steps.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/start" className="btn-brass">
                Start a project
              </Link>
              <Link href="/work" className="btn-outline">
                Browse all work
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
