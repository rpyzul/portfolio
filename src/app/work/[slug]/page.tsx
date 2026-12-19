import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { PROJECTS } from '@/data/projects';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) return { title: 'Project not found | Arif Izzul' };
  return {
    title: `${project.name} Case Study | Arif Izzul`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIdx = PROJECTS.findIndex((item) => item.slug === slug);
  if (currentIdx === -1) notFound();

  const project = PROJECTS[currentIdx];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen bg-[var(--color-void)] text-[var(--color-bone)] flex flex-col">
      <SiteHeader />

      <main className="w-full flex-1">
        {/* Hero */}
        <section className="px-6 sm:px-10 lg:px-14 pt-28 sm:pt-36 pb-16 sm:pb-24 space-y-10 editorial-guides">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/work" className="btn-outline">
              All work
            </Link>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brass"
            >
              {project.liveLabel}
            </a>
          </div>

          <header className="max-w-[1040px] space-y-5">
            <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
              {project.index} / Case Study · {project.category} · {project.year}
            </p>
            <h1 className="font-display font-extrabold text-[clamp(3.2rem,7.8vw,6.8rem)] text-[var(--color-bone)]">
              {project.name}
              <span className="brass-dot">.</span>
            </h1>
            <p className="max-w-[740px] text-[20px] sm:text-[24px] leading-[1.4] text-[var(--color-bone)]/90">
              {project.headline}
            </p>
            <p className="max-w-[680px] text-[16px] sm:text-[17px] leading-[1.65] text-[var(--color-ash)]">
              {project.summary}
            </p>
          </header>

          <div className="overflow-hidden border border-[var(--color-hairline-strong)] bg-[var(--color-surface)]">
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              width={1024}
              height={640}
              fetchPriority="high"
              className="w-full h-auto aspect-[16/9] object-cover object-top block"
            />
          </div>
        </section>

        <hr className="editorial-rule" />

        {/* Problem & Solution */}
        <section className="px-6 sm:px-10 lg:px-14 py-16 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            <div className="space-y-4 border-t border-[var(--color-hairline-strong)] pt-6">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                01 / The problem
              </p>
              <p className="text-[17px] sm:text-[18px] leading-[1.68] text-[var(--color-bone)]/90">
                {project.problem}
              </p>
            </div>
            <div className="space-y-4 border-t border-[var(--color-hairline-strong)] pt-6">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                02 / The solution
              </p>
              <p className="text-[17px] sm:text-[18px] leading-[1.68] text-[var(--color-bone)]/90">
                {project.solution}
              </p>
            </div>
          </div>
        </section>

        <hr className="editorial-rule" />

        {/* Key Product Decisions */}
        <section className="bg-[var(--color-surface)] px-6 sm:px-10 lg:px-14 py-16 sm:py-24 space-y-12">
          <h2 className="font-display font-bold text-[clamp(2.8rem,5.4vw,4.8rem)] text-[var(--color-bone)]">
            Key product decisions<span className="brass-dot">.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
            {project.decisions.map((decision, idx) => (
              <div
                key={decision.title}
                className="space-y-3 border-t border-[var(--color-hairline-strong)] pt-6"
              >
                <p className="font-mono-meta text-[12px] tracking-[0.12em] text-[var(--color-brass)]">
                  0{idx + 1}
                </p>
                <h3 className="font-display text-[36px] text-[var(--color-bone)]">
                  {decision.title}
                </h3>
                <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[var(--color-ash)]">
                  {decision.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className="editorial-rule" />

        {/* Technical Snapshot */}
        <section className="px-6 sm:px-10 lg:px-14 py-16 sm:py-24 space-y-8">
          <h2 className="font-display font-bold text-[clamp(2.5rem,4.8vw,4rem)] text-[var(--color-bone)]">
            Technical snapshot<span className="brass-dot">.</span>
          </h2>
          <dl className="divide-y divide-[var(--color-hairline)] border-t border-b border-[var(--color-hairline)]">
            {project.technicalSnapshot.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 sm:grid-cols-[240px_1fr] gap-2 sm:gap-6 py-5"
              >
                <dt className="font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--color-ash)]">
                  {row.label}
                </dt>
                <dd className="text-[16px] sm:text-[17px] text-[var(--color-bone)]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <hr className="editorial-rule" />

        {/* Next Project Banner */}
        <section className="px-6 sm:px-10 lg:px-14 py-16 sm:py-24">
          <Link
            href={nextProject.caseStudyPath}
            className="group flex flex-col sm:flex-row sm:items-end justify-between gap-6 border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] p-8 sm:p-12 transition-colors hover:border-[var(--color-brass)]"
          >
            <div className="space-y-2">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                Next case study / {nextProject.index}
              </p>
              <p className="font-display font-extrabold text-[clamp(2.8rem,6vw,5.4rem)] text-[var(--color-bone)] group-hover:text-[var(--color-brass)] transition-colors">
                {nextProject.name}
                <span className="brass-dot">.</span>
              </p>
            </div>
            <span className="btn-outline self-start sm:self-auto">
              Inspect project
            </span>
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
