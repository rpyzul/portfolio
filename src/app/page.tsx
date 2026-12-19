import Link from 'next/link';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { SiteHeader } from '@/components/SiteHeader';
import { PRINCIPLES, PROFILE, PROJECTS, SOCIAL_LINKS } from '@/data/projects';

export default function HomePage() {
  const [featured, ...secondaryProjects] = PROJECTS;
  const linkedinUrl = SOCIAL_LINKS.find((link) => link.label === 'LinkedIn')?.href ?? '#contact';

  return (
    <div className="min-h-screen bg-[var(--color-void-black)] text-[var(--color-bone-white)] flex flex-col">
      <SiteHeader />

      <main className="w-full flex-1">
        {/* Hero */}
        <section
          aria-labelledby="hero-heading"
          className="px-6 sm:px-12 lg:px-20 pt-14 sm:pt-24 lg:pt-32 pb-20 sm:pb-28 lg:pb-36"
        >
          <div className="max-w-[1160px] space-y-8 sm:space-y-10">
            <h1
              id="hero-heading"
              className="font-normal text-[var(--color-bone-white)] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(2.5rem, 6.8vw, 6.2rem)', lineHeight: 1.02 }}
            >
              I turn business problems into shipped products.
            </h1>

            <p className="max-w-[640px] text-[17px] sm:text-[18px] leading-[1.67] text-[var(--color-ash-gray)]">
              {PROFILE.role} based in {PROFILE.location}. {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href="#work" className="opx-pill">
                View projects
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="opx-pill-muted"
              >
                LinkedIn
              </a>
              <a href={`mailto:${PROFILE.email}`} className="opx-pill-muted">
                Email me
              </a>
            </div>
          </div>
        </section>

        <hr className="opx-divider" />

        {/* Selected Work */}
        <section
          id="work"
          aria-labelledby="work-heading"
          className="px-6 sm:px-12 lg:px-20 py-20 sm:py-28 lg:py-36 space-y-16 sm:space-y-24"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="work-heading"
              className="text-[32px] sm:text-[46px] font-normal tracking-[-0.02em] leading-[1.15] text-[var(--color-bone-white)]"
            >
              Selected Work
            </h2>
            <p className="text-[14px] text-[var(--color-ash-gray)]">
              {PROJECTS.length} live products ready to open
            </p>
          </div>

          {/* Featured Project: Pundia */}
          {featured && (
            <article className="space-y-6 sm:space-y-8">
              <a
                href={featured.caseStudyPath ?? featured.liveUrl}
                className="block w-full overflow-hidden bg-[var(--color-surface-black)]"
              >
                <img
                  src={featured.imageSrc}
                  alt={featured.imageAlt}
                  width={1440}
                  height={900}
                  fetchPriority="high"
                  className="w-full h-auto aspect-[16/10] object-cover object-top block transition-opacity duration-200 hover:opacity-90"
                />
              </a>

              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 lg:gap-12">
                <div className="space-y-3 max-w-[700px]">
                  <p className="text-[14px] text-[var(--color-ash-gray)]">
                    {featured.index} / {featured.category}
                  </p>
                  <h3 className="text-[28px] sm:text-[35px] font-normal tracking-[-0.02em] leading-[1.2] text-[var(--color-bone-white)]">
                    {featured.name}
                  </h3>
                  <p className="text-[17px] sm:text-[18px] leading-[1.67] text-[var(--color-ash-gray)]">
                    {featured.summary}
                  </p>
                  <ul className="space-y-1.5 pt-1 text-[16px] leading-[1.6] text-[var(--color-bone-white)]">
                    {featured.outcomes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0 lg:pt-7">
                  {featured.caseStudyPath && (
                    <Link href={featured.caseStudyPath} className="opx-pill">
                      View case study
                    </Link>
                  )}
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opx-pill-muted"
                  >
                    {featured.liveLabel}
                  </a>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-14 pt-4">
            {secondaryProjects.map((project) => (
              <article key={project.slug} className="space-y-5 flex flex-col">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full overflow-hidden bg-[var(--color-surface-black)]"
                >
                  <img
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    width={1440}
                    height={900}
                    loading="lazy"
                    className="w-full h-auto aspect-[16/10] object-cover object-top block transition-opacity duration-200 hover:opacity-90"
                  />
                </a>

                <div className="space-y-2.5 flex-1">
                  <p className="text-[14px] text-[var(--color-ash-gray)]">
                    {project.index} / {project.category}
                  </p>
                  <h3 className="text-[24px] sm:text-[26px] font-normal tracking-[-0.015em] leading-[1.3] text-[var(--color-bone-white)]">
                    {project.name}
                  </h3>
                  <p className="text-[16px] sm:text-[18px] leading-[1.67] text-[var(--color-ash-gray)]">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-1">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opx-pill"
                  >
                    {project.liveLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <hr className="opx-divider" />

        {/* How I Work */}
        <section
          id="approach"
          aria-labelledby="approach-heading"
          className="px-6 sm:px-12 lg:px-20 py-20 sm:py-28 lg:py-32 space-y-12 sm:space-y-16"
        >
          <h2
            id="approach-heading"
            className="text-[32px] sm:text-[46px] font-normal tracking-[-0.02em] leading-[1.15] text-[var(--color-bone-white)]"
          >
            How I Work
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="space-y-3 border-t border-[var(--color-charcoal-hairline)] pt-6"
              >
                <p className="text-[14px] text-[var(--color-ash-gray)]">
                  {item.number}
                </p>
                <h3 className="text-[22px] sm:text-[26px] font-normal tracking-[-0.015em] leading-[1.3] text-[var(--color-bone-white)]">
                  {item.title}
                </h3>
                <p className="text-[16px] sm:text-[18px] leading-[1.67] text-[var(--color-ash-gray)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <hr className="opx-divider" />

      {/* Footer 3-Column Contact & Network */}
      <footer
        id="contact"
        className="w-full px-6 sm:px-12 lg:px-20 py-16 sm:py-24 lg:py-28"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          <div className="space-y-4">
            <h2 className="text-[20px] font-normal text-[var(--color-bone-white)]">
              {PROFILE.name}
            </h2>
            <div className="space-y-1 text-[17px] sm:text-[18px] leading-[1.67] text-[var(--color-ash-gray)]">
              <p>{PROFILE.role}</p>
              <p>{PROFILE.location}</p>
              <p>{PROFILE.availability}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-[20px] font-normal text-[var(--color-bone-white)]">
              Enquiries
            </h2>
            <div className="space-y-4">
              <p className="text-[17px] sm:text-[18px] leading-[1.67] text-[var(--color-ash-gray)]">
                Let&apos;s build something useful together.
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="block text-[17px] sm:text-[18px] text-[var(--color-bone-white)] hover:text-[var(--color-ash-gray)] transition-colors duration-150 break-all"
              >
                {PROFILE.email}
              </a>
              <div className="pt-1">
                <CopyEmailButton />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-[20px] font-normal text-[var(--color-bone-white)]">
              Network
            </h2>
            <ul className="space-y-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center text-[17px] sm:text-[18px] text-[var(--color-ash-gray)] hover:text-[var(--color-bone-white)] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
