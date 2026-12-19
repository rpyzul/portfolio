import { CopyEmailButton } from '@/components/CopyEmailButton';
import { HeroParallax } from '@/components/HeroParallax';
import { ProjectIndex } from '@/components/ProjectIndex';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { SiteHeader } from '@/components/SiteHeader';
import { SpatialBackdrop } from '@/components/SpatialBackdrop';
import { PRINCIPLES, PROFILE, PROJECTS, SOCIAL_LINKS } from '@/data/projects';

export default function HomePage() {
  const linkedinUrl = SOCIAL_LINKS.find((link) => link.label === 'LinkedIn')?.href ?? '#contact';

  return (
    <div className="relative min-h-screen bg-[var(--color-void-black)] text-[var(--color-bone-white)] flex flex-col overflow-x-clip">
      <SpatialBackdrop />

      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />

        <main className="w-full flex-1">
          <HeroParallax linkedinUrl={linkedinUrl} />

          <hr className="opx-divider" />

          {/* Interactive 3D Typographic Project Index */}
          <section
            id="work"
            aria-labelledby="work-heading"
            className="px-6 sm:px-12 lg:px-20 py-20 sm:py-28 lg:py-32 space-y-10 sm:space-y-14"
          >
            <RevealOnScroll className="flex flex-wrap items-baseline justify-between gap-4">
              <h2
                id="work-heading"
                className="text-[32px] sm:text-[46px] font-normal tracking-[-0.02em] leading-[1.15] text-[var(--color-bone-white)]"
              >
                Selected Work
              </h2>
              <p className="text-[14px] text-[var(--color-ash-gray)]">
                Hover or click any project to inspect
              </p>
            </RevealOnScroll>

            <ProjectIndex projects={PROJECTS} />
          </section>

          <hr className="opx-divider" />

          {/* How I Work */}
          <section
            id="approach"
            aria-labelledby="approach-heading"
            className="px-6 sm:px-12 lg:px-20 py-20 sm:py-28 lg:py-32 space-y-12 sm:space-y-16"
          >
            <RevealOnScroll>
              <h2
                id="approach-heading"
                className="text-[32px] sm:text-[46px] font-normal tracking-[-0.02em] leading-[1.15] text-[var(--color-bone-white)]"
              >
                How I Work
              </h2>
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
              {PRINCIPLES.map((item, idx) => (
                <RevealOnScroll
                  key={item.number}
                  delayMs={idx * 70}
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
                </RevealOnScroll>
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
          <RevealOnScroll className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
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
          </RevealOnScroll>
        </footer>
      </div>
    </div>
  );
}
