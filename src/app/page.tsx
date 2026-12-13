import Link from 'next/link';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { SiteHeader } from '@/components/SiteHeader';
import { PRINCIPLES, PROFILE, PROJECTS } from '@/data/projects';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6 py-10 sm:py-14 space-y-16">
        <section aria-labelledby="hero-heading" className="max-w-3xl space-y-5">
          <p className="font-mono text-xs sm:text-sm font-medium text-[var(--ink-muted)]">
            {PROFILE.role} | {PROFILE.location} | {PROFILE.availability}
          </p>

          <h1
            id="hero-heading"
            className="font-display font-semibold tracking-tight text-[var(--ink)]"
            style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.35rem)', lineHeight: 1.08 }}
          >
            I build practical AI products from spec to live production.
          </h1>

          <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
            Self-taught product builder shipping flagship offline-first fintech
            software on Android (Pundia) alongside production AI web apps with
            multi-step Gemini pipelines, PostgreSQL Row Level Security, SSRF
            defense, and golden eval suites.
          </p>

          <p className="text-sm text-[var(--ink-muted)]">
            Background: 3 years as a freelance UI/UX designer (2022-2025) and
            B2B retail supplies business owner before building production AI
            products.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#work"
              className="min-h-[44px] inline-flex items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors duration-150"
            >
              Inspect Live Work
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors duration-150"
            >
              GitHub ({PROFILE.githubHandle})
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors duration-150"
            >
              Email Me
            </a>
            <CopyEmailButton />
          </div>
        </section>

        <section id="work" aria-labelledby="work-heading" className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-3">
            <h2
              id="work-heading"
              className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]"
            >
              Selected Work
            </h2>
            <p className="font-mono text-xs text-[var(--ink-muted)]">
              3 shipped builds ready to inspect in 30 seconds
            </p>
          </div>

          <div className="space-y-6">
            {PROJECTS.map((project) => (
              <article
                key={project.slug}
                className={`rounded-[12px] bg-[var(--surface)] p-5 sm:p-7 space-y-5 ${
                  project.featured
                    ? 'border-2 border-[var(--accent)]'
                    : 'border border-[var(--border)]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                        {project.index}
                      </span>
                      {project.featured && (
                        <span className="rounded-[4px] bg-[var(--accent)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--accent-ink)]">
                          Flagship Product
                        </span>
                      )}
                      <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                        {project.name}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base font-medium text-[var(--ink)]">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.proofBadges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-[6px] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent-soft-ink)]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                  {project.summary}
                </p>

                {project.flagshipMetrics && (
                  <dl
                    aria-label={`${project.name} verified engineering metrics`}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-[8px] border border-[var(--border)] bg-[var(--surface-muted)] p-3.5"
                  >
                    {project.flagshipMetrics.map((metric) => (
                      <div key={metric.label} className="space-y-0.5">
                        <dt className="font-mono text-base sm:text-lg font-bold text-[var(--accent)] num-tabular">
                          {metric.value}
                        </dt>
                        <dd className="text-xs text-[var(--ink-muted)]">
                          {metric.label}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                <ul className="space-y-2 text-sm text-[var(--ink)]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[6px] border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-xs text-[var(--ink-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-[var(--border)]">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center rounded-[6px] bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors duration-150"
                  >
                    {project.liveLabel}
                  </a>

                  {project.caseStudyPath && (
                    <Link
                      href={project.caseStudyPath}
                      className="min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors duration-150"
                    >
                      Read Full Case Study
                    </Link>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors duration-150"
                    >
                      GitHub Code
                    </a>
                  )}

                  {project.decisionNoteUrl && (
                    <a
                      href={project.decisionNoteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:border-[var(--border-control)] transition-colors duration-150"
                    >
                      Decision Note
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="process"
          aria-labelledby="process-heading"
          className="space-y-6"
        >
          <div className="border-b border-[var(--border)] pb-3">
            <h2
              id="process-heading"
              className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]"
            >
              How I Build
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2"
              >
                <p className="font-mono text-xs font-medium text-[var(--accent)]">
                  {item.number}
                </p>
                <h3 className="text-base font-bold text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="rounded-[12px] border border-[var(--border-control)] bg-[var(--surface)] p-6 sm:p-8 space-y-4"
        >
          <h2
            id="contact-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]"
          >
            Open to remote AI Product Builder &amp; AI Solutions roles
          </h2>
          <p className="max-w-2xl text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            If your team needs someone who thinks through user workflows, builds
            and tests the AI pipeline safely, and sweats product UX details, feel
            free to reach out directly.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`mailto:${PROFILE.email}`}
              className="min-h-[44px] inline-flex items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors duration-150"
            >
              {PROFILE.email}
            </a>
            <CopyEmailButton />
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors duration-150"
            >
              github.com/{PROFILE.githubHandle}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-5">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
          <p>
            {PROFILE.name} | {PROFILE.role}
          </p>
          <p className="font-mono">
            Pundia | ReceiptLens | PageAudit AI
          </p>
        </div>
      </footer>
    </div>
  );
}
