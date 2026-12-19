import Link from 'next/link';
import { CapabilitiesList } from '@/components/CapabilitiesList';
import { FaqAccordion } from '@/components/FaqAccordion';
import { LayeredSection } from '@/components/LayeredDeck';
import { EditorialRule, MotionReveal, ParallaxLayer } from '@/components/MotionPrimitives';
import { ScrollHero } from '@/components/ScrollHero';
import { ShowcaseCards } from '@/components/ShowcaseCards';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { PROFILE, PROJECTS, SYSTEM_PILLARS } from '@/data/projects';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--color-void)] text-[var(--color-bone)] flex flex-col overflow-x-clip">
      <SiteHeader />

      <main className="w-full flex-1">
        {/* Layer 1: Full-Viewport 3D Dimensional Hero */}
        <LayeredSection
          index={1}
          isFirst
          surface="void"
          className="w-full"
        >
          <ScrollHero />
        </LayeredSection>

        {/* Layer 2: Selected Work */}
        <LayeredSection
          id="work"
          ariaLabelledBy="work-heading"
          index={2}
          surface="charcoal"
          watermark="01"
          className="px-6 sm:px-10 lg:px-14 py-16 sm:py-24 lg:py-28 space-y-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <MotionReveal variant="mask" className="space-y-2.5">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                01 / Selected work
              </p>
              <h2
                id="work-heading"
                className="font-display font-bold text-[clamp(2.8rem,5.4vw,4.8rem)] text-[var(--color-bone)]"
              >
                Shipped &amp; live<span className="brass-dot">.</span>
              </h2>
            </MotionReveal>
            <MotionReveal variant="right" delayMs={100}>
              <Link href="/work" className="btn-outline self-start sm:self-auto">
                Compare all details
              </Link>
            </MotionReveal>
          </div>

          <EditorialRule />

          <ShowcaseCards projects={PROJECTS} />
        </LayeredSection>

        {/* Layer 3: Capabilities */}
        <LayeredSection
          id="capabilities"
          ariaLabelledBy="capabilities-heading"
          index={3}
          surface="obsidian"
          watermark="02"
          className="px-6 sm:px-10 lg:px-14 py-16 sm:py-24 lg:py-28 space-y-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <MotionReveal variant="mask" className="lg:col-span-7 space-y-2.5">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                02 / Capabilities
              </p>
              <h2
                id="capabilities-heading"
                className="font-display font-bold text-[clamp(2.8rem,5.4vw,4.8rem)] text-[var(--color-bone)]"
              >
                What I build<span className="brass-dot">.</span>
              </h2>
            </MotionReveal>
            <MotionReveal variant="lift" delayMs={110} className="lg:col-span-5">
              <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[var(--color-ash)] lg:text-right">
                Five connected skills, one owner. Hover or tap any row to inspect deliverables.
              </p>
            </MotionReveal>
          </div>

          <CapabilitiesList />
        </LayeredSection>

        {/* Layer 4: One Builder, The Whole System */}
        <LayeredSection
          id="system"
          ariaLabelledBy="system-heading"
          index={4}
          surface="slate"
          watermark="03"
          className="px-6 sm:px-10 lg:px-14 py-20 sm:py-28 lg:py-32 space-y-12"
        >
          <MotionReveal variant="mask" className="space-y-3">
            <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
              03 / One builder, the whole system
            </p>
            <h2
              id="system-heading"
              className="font-display font-bold text-[clamp(3rem,6.2vw,5.4rem)] text-[var(--color-bone)]"
            >
              Product<span className="brass-dot">.</span> Interface<span className="brass-dot">.</span> System<span className="brass-dot">.</span>
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[var(--color-hairline-strong)]">
            {SYSTEM_PILLARS.map((pillar, idx) => (
              <MotionReveal
                key={pillar.number}
                variant="lift"
                delayMs={idx * 90}
                className="h-full"
              >
                <div className="pillar-card group flex h-full flex-col justify-between gap-7 border-b md:border-b-0 md:border-r last:border-r-0 border-[var(--color-hairline-strong)] py-8 px-2 md:px-7 first:md:pl-2 last:md:pr-2">
                  <div className="space-y-3.5">
                    <p className="font-mono-meta text-[12px] tracking-[0.14em] text-[var(--color-brass)] transition-transform duration-200 group-hover:translate-x-1">
                      {pillar.number}
                    </p>
                    <h3 className="font-display text-[42px] text-[var(--color-bone)] transition-colors duration-200 group-hover:text-[var(--color-brass)]">
                      {pillar.title}
                    </h3>
                    <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[var(--color-ash)] transition-colors duration-200 group-hover:text-[var(--color-bone)]/85">
                      {pillar.body}
                    </p>
                  </div>
                  <Link
                    href={pillar.href}
                    className="editorial-link inline-flex min-h-[40px] w-fit items-center gap-1.5 font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--color-bone)] transition-colors hover:text-[var(--color-brass)]"
                  >
                    <span>{pillar.linkLabel}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </MotionReveal>
            ))}
          </div>
        </LayeredSection>

        {/* Layer 5: The Builder */}
        <LayeredSection
          id="builder"
          ariaLabelledBy="builder-heading"
          index={5}
          surface="void"
          watermark="04"
          className="px-6 sm:px-10 lg:px-14 py-20 sm:py-28 lg:py-32 editorial-guides"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <ParallaxLayer offset={-16} className="lg:col-span-4 space-y-2">
              <MotionReveal variant="left" className="space-y-2">
                <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                  04 / The builder
                </p>
                <p className="text-[14px] text-[var(--color-ash)]">
                  UI/UX (2022-2025) + B2B retail + AI workflows.
                </p>
              </MotionReveal>
            </ParallaxLayer>
            <ParallaxLayer offset={16} className="lg:col-span-8 space-y-6">
              <MotionReveal variant="mask">
                <h2
                  id="builder-heading"
                  className="font-display font-bold text-[clamp(2.8rem,5.4vw,4.8rem)] text-[var(--color-bone)]"
                >
                  Practical thinker &amp; maker<span className="brass-dot">.</span>
                </h2>
              </MotionReveal>
              <MotionReveal variant="lift" delayMs={80}>
                <p className="max-w-[700px] text-[17px] sm:text-[18px] leading-[1.65] text-[var(--color-ash)]">
                  {PROFILE.longBio}
                </p>
              </MotionReveal>
              <MotionReveal variant="lift" delayMs={150}>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link href="/about" className="btn-outline">
                    Read full timeline
                  </Link>
                  <Link href="/work/pundia" className="btn-brass">
                    Inspect flagship Pundia
                  </Link>
                </div>
              </MotionReveal>
            </ParallaxLayer>
          </div>
        </LayeredSection>

        {/* Layer 6: FAQ */}
        <LayeredSection
          id="faq"
          ariaLabelledBy="faq-heading"
          index={6}
          surface="charcoal"
          watermark="05"
          className="px-6 sm:px-10 lg:px-14 py-20 sm:py-28 lg:py-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <MotionReveal variant="left" className="lg:col-span-4 space-y-5">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                05 / FAQ
              </p>
              <h2
                id="faq-heading"
                className="font-display font-bold text-[clamp(2.6rem,4.6vw,4rem)] text-[var(--color-bone)]"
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
            </MotionReveal>

            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </LayeredSection>

        {/* Layer 7: Clean Focused CTA */}
        <LayeredSection
          ariaLabelledBy="cta-heading"
          index={7}
          surface="slate"
          className="px-6 sm:px-10 lg:px-14 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-[780px] text-center space-y-7">
            <MotionReveal variant="lift">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                Open to global remote &amp; select builds
              </p>
            </MotionReveal>
            <MotionReveal variant="mask" delayMs={70}>
              <h2
                id="cta-heading"
                className="font-display font-extrabold text-[clamp(3.2rem,7.2vw,6.2rem)] text-[var(--color-bone)]"
              >
                Let&apos;s build something real<span className="brass-dot">.</span>
              </h2>
            </MotionReveal>
            <MotionReveal variant="lift" delayMs={130}>
              <p className="mx-auto max-w-[500px] text-[16px] leading-[1.6] text-[var(--color-ash)]">
                Hiring an AI Product Builder or scoping a focused MVP? Share your goal and I will
                reply with clear next steps.
              </p>
            </MotionReveal>
            <MotionReveal variant="scale" delayMs={190}>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link href="/start" className="btn-brass">
                  Start a project
                </Link>
                <Link href="/work" className="btn-outline">
                  Browse all work
                </Link>
              </div>
            </MotionReveal>
          </div>
        </LayeredSection>
      </main>

      <SiteFooter />
    </div>
  );
}
