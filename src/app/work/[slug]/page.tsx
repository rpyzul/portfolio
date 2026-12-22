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
  const title = `${project.name} Case Study | Arif Izzul`;
  return {
    title,
    description: project.summary,
    alternates: {
      canonical: project.caseStudyPath,
    },
    openGraph: {
      title,
      description: project.summary,
      url: `https://rifizul.xyz${project.caseStudyPath}`,
      type: 'article',
      images: [
        {
          url: project.imageSrc,
          width: 1024,
          height: 640,
          alt: project.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: project.summary,
      images: [project.imageSrc],
    },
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
  const domainLabel = project.liveUrl.replace(/^https?:\/\//, '');

  return (
    <div className="min-h-screen bg-[var(--color-void)] text-[var(--color-bone)] flex flex-col">
      <SiteHeader />

      <main id="main-content" className="w-full flex-1">
        <section className="px-6 sm:px-10 lg:px-14 pt-28 sm:pt-36 pb-16 sm:pb-24 editorial-guides">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                {project.index} / Case Study · {project.category} · {project.year}
              </p>
              <h1 className="font-display font-extrabold text-[clamp(3.2rem,7.2vw,6.2rem)] text-[var(--color-bone)]">
                {project.name}
                <span className="brass-dot">.</span>
              </h1>
              <p className="max-w-[640px] text-[19px] sm:text-[22px] leading-[1.45] text-[var(--color-bone)]/90">
                {project.headline}
              </p>
              <p className="max-w-[600px] text-[16px] leading-[1.65] text-[var(--color-ash)]">
                {project.summary}
              </p>
              <ul className="max-w-[600px] space-y-2 border-l border-[var(--color-brass)]/50 pl-4 text-[14px] sm:text-[15px] leading-[1.6] text-[var(--color-bone)]/85">
                {project.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brass"
                >
                  {project.liveLabel}
                </a>
                <Link href="/work" className="btn-outline">
                  All work
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="max-w-[520px] lg:ml-auto border border-[var(--color-control-border)] bg-[var(--color-surface)]">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--color-hairline)] bg-[var(--color-void)] px-3.5 py-2 font-mono-meta text-[10px] uppercase tracking-[0.1em] text-[var(--color-ash)]">
                  <span className="text-[var(--color-brass)]">Live snapshot</span>
                  <span>{domainLabel}</span>
                </div>
                <div className="p-3">
                  <div className="overflow-hidden border border-[var(--color-hairline)] aspect-[16/10] bg-[var(--color-void)]">
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      width={1024}
                      height={640}
                      fetchPriority="high"
                      className="w-full h-full object-cover object-top block"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <hr className="editorial-rule" />

        <section className="px-6 sm:px-10 lg:px-14 py-16 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            <div className="space-y-4 border-t border-[var(--color-hairline-strong)] pt-6">
              <h2 className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                01 / The problem
              </h2>
              <p className="text-[17px] sm:text-[18px] leading-[1.68] text-[var(--color-bone)]/90">
                {project.problem}
              </p>
            </div>
            <div className="space-y-4 border-t border-[var(--color-hairline-strong)] pt-6">
              <h2 className="font-mono-meta text-[12px] uppercase tracking-[0.16em] text-[var(--color-brass)]">
                02 / The solution
              </h2>
              <p className="text-[17px] sm:text-[18px] leading-[1.68] text-[var(--color-bone)]/90">
                {project.solution}
              </p>
            </div>
          </div>
        </section>

        <hr className="editorial-rule" />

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

        <section className="px-6 sm:px-10 lg:px-14 py-16 sm:py-24">
          <Link
            href={nextProject.caseStudyPath}
            className="group flex flex-col sm:flex-row sm:items-end justify-between gap-6 border border-[var(--color-control-border)] bg-[var(--color-surface)] p-8 sm:p-12 transition-colors hover:border-[var(--color-brass)]"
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
