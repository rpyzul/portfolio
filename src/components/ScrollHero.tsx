import Link from 'next/link';
import { ParallaxLayer } from '@/components/MotionPrimitives';
import { PROFILE, PROJECTS } from '@/data/projects';

export function ScrollHero() {
  return (
    <section
      aria-label="Introduction"
      className="relative bg-[var(--color-void)] editorial-guides px-6 sm:px-10 lg:px-14 pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 lg:pb-20 overflow-x-clip"
    >
      <div className="flex flex-col justify-between gap-12 lg:gap-16">
        {/* Main Editorial Hero Content with instant frame-1 curtain choreography */}
        <ParallaxLayer offset={-18}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8 space-y-6">
              <p className="hero-settle-1 font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                {PROFILE.name} · {PROFILE.role}
              </p>
              <h1
                className="font-display font-extrabold text-[var(--color-bone)]"
                style={{ fontSize: 'clamp(3.6rem, 9.2vw, 8.4rem)', lineHeight: 0.85 }}
              >
                <span className="block hero-curtain-1">
                  Real problems
                  <span className="brass-dot">.</span>
                </span>
                <span className="block hero-curtain-2">
                  Shipped fast
                  <span className="brass-dot">.</span>
                </span>
              </h1>
            </div>

            <div className="hero-settle-2 lg:col-span-4 space-y-6 lg:pb-2">
              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[var(--color-ash)]">
                I turn business bottlenecks into working web, Android, and 3D products. Built end to
                end with AI workflows and tested by real people.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a href="#work" className="btn-brass">
                  See 3 live builds
                </a>
                <Link href="/start" className="btn-outline">
                  Start a brief
                </Link>
              </div>
            </div>
          </div>
        </ParallaxLayer>

        {/* Immediate 3-Project Quick-Jump Bar with self-drawing architectural rule */}
        <div>
          <div aria-hidden="true" className="hero-rule-draw h-[1px] w-full bg-[var(--color-hairline-strong)]" />
          <div className="hero-settle-2 grid grid-cols-1 sm:grid-cols-3 border-b border-[var(--color-hairline-strong)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-hairline-strong)]">
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={project.caseStudyPath}
                className="group flex items-center justify-between gap-4 py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0 transition-colors hover:text-[var(--color-brass)] active:scale-[0.99]"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-meta text-[12px] tracking-[0.12em] text-[var(--color-brass)]">
                    {project.index}
                  </span>
                  <div>
                    <p className="font-display text-[28px] leading-none text-[var(--color-bone)] group-hover:text-[var(--color-brass)] transition-colors">
                      {project.name}
                    </p>
                    <p className="mt-1 font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[var(--color-ash)]">
                      {project.filterGroup}
                    </p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="font-mono-meta text-[12px] uppercase tracking-[0.1em] text-[var(--color-ash)] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--color-brass)]"
                >
                  Inspect
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="hero-settle-2 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono-meta uppercase tracking-[0.14em] text-[var(--color-ash)]">
          <span>3 shipped products live</span>
          <span>{PROFILE.location} · {PROFILE.availability}</span>
        </div>
      </div>
    </section>
  );
}
