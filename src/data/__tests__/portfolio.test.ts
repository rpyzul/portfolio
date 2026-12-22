import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { generateMetadata, generateStaticParams } from '@/app/work/[slug]/page';
import {
  CAPABILITIES,
  FAQS,
  PRINCIPLES,
  PROFILE,
  PROJECTS,
  SOCIAL_LINKS,
  SYSTEM_PILLARS,
  TIMELINE,
} from '@/data/projects';

function collectSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stats = statSync(fullPath);
    if (stats.isDirectory()) {
      if (entry === '__tests__') continue;
      results.push(...collectSourceFiles(fullPath));
    } else if (entry.endsWith('.ts') || entry.endsWith('.tsx')) {
      results.push(fullPath);
    }
  }
  return results;
}

describe('Portfolio content integrity', () => {
  it('lists Pundia as featured followed by Sanding and Wiro Rakindo', () => {
    expect(PROJECTS).toHaveLength(3);
    expect(PROJECTS[0].slug).toBe('pundia');
    expect(PROJECTS[0].featured).toBe(true);
    expect(PROJECTS[0].liveUrl).toBe('https://pundia.my.id');
    expect(PROJECTS[0].caseStudyPath).toBe('/work/pundia');
    expect(PROJECTS[1].slug).toBe('sanding');
    expect(PROJECTS[1].liveUrl).toBe('https://sanding.web.id');
    expect(PROJECTS[1].caseStudyPath).toBe('/work/sanding');
    expect(PROJECTS[2].slug).toBe('wiro-rakindo');
    expect(PROJECTS[2].liveUrl).toBe('https://wirorakindo.com');
    expect(PROJECTS[2].caseStudyPath).toBe('/work/wiro-rakindo');
  });

  it('has valid public URLs, social links, local images, and zero slop tokens', () => {
    expect(PROFILE.name).toBe('Arif Izzul');
    expect(PROFILE.email).toBe('arifizzulmujahid@gmail.com');

    const labels = SOCIAL_LINKS.map((item) => item.label);
    expect(labels).toEqual(
      expect.arrayContaining(['LinkedIn', 'Upwork', 'Contra', 'X', 'GitHub']),
    );

    for (const link of SOCIAL_LINKS) {
      expect(link.href).toMatch(/^https:\/\//);
    }

    const projectSlugs = new Set(PROJECTS.map((project) => project.slug));
    for (const project of PROJECTS) {
      expect(project.liveUrl).toMatch(/^https:\/\//);
      expect(project.outcomes.length).toBeGreaterThanOrEqual(2);
      expect(project.decisions.length).toBeGreaterThanOrEqual(2);
      expect(project.technicalSnapshot.length).toBeGreaterThanOrEqual(3);
      const imageDiskPath = join(process.cwd(), 'public', project.imageSrc);
      expect(existsSync(imageDiskPath)).toBe(true);
    }

    expect(CAPABILITIES).toHaveLength(5);
    for (const cap of CAPABILITIES) {
      expect(projectSlugs.has(cap.relatedSlug)).toBe(true);
      expect(cap.deliverables.trim().length).toBeGreaterThan(0);
    }

    expect(SYSTEM_PILLARS).toHaveLength(3);
    for (const pillar of SYSTEM_PILLARS) {
      expect(['/about', '/work', '/start']).toContain(pillar.href);
    }

    expect(PRINCIPLES.length).toBeGreaterThanOrEqual(4);
    expect(TIMELINE.length).toBeGreaterThanOrEqual(3);
    expect(FAQS.length).toBeGreaterThanOrEqual(5);

    const serialized = JSON.stringify({
      PROFILE,
      SOCIAL_LINKS,
      PROJECTS,
      PRINCIPLES,
      CAPABILITIES,
      SYSTEM_PILLARS,
      FAQS,
      TIMELINE,
    });
    expect(serialized).not.toContain('—');
    expect(serialized).not.toContain('TODO');
    expect(serialized).not.toContain('example.com');
  });

  it('generates static params and canonical OpenGraph metadata for every case study', async () => {
    const params = generateStaticParams();
    expect(params).toEqual([
      { slug: 'pundia' },
      { slug: 'sanding' },
      { slug: 'wiro-rakindo' },
    ]);

    for (const project of PROJECTS) {
      const meta = await generateMetadata({ params: Promise.resolve({ slug: project.slug }) });
      expect(meta.title).toBe(`${project.name} Case Study | Arif Izzul`);
      expect(meta.description).toBe(project.summary);
      expect(meta.alternates?.canonical).toBe(project.caseStudyPath);
      expect(meta.openGraph?.url).toBe(`https://rifizul.xyz${project.caseStudyPath}`);
    }

    const missing = await generateMetadata({ params: Promise.resolve({ slug: 'missing' }) });
    expect(missing.title).toBe('Project not found | Arif Izzul');
  });

  it('keeps source files free of em dashes, legacy CSS tokens, unsafe external links, and banned copy', () => {
    const files = collectSourceFiles(join(process.cwd(), 'src'));
    expect(files.length).toBeGreaterThan(10);

    for (const filePath of files) {
      const content = readFileSync(filePath, 'utf8');
      expect(content, `${filePath} contains forbidden em dash`).not.toContain('—');
      expect(content, `${filePath} references deleted token --color-void-black`).not.toContain(
        '--color-void-black',
      );
      expect(content, `${filePath} references deleted token --color-bone-white`).not.toContain(
        '--color-bone-white',
      );
      expect(content, `${filePath} references deleted token --color-ash-gray`).not.toContain(
        '--color-ash-gray',
      );
      expect(content, `${filePath} references deleted class opx-pill`).not.toContain('opx-pill');
      expect(content, `${filePath} contains generic filler copy`).not.toContain(
        'build something real',
      );

      const blankMatches = content.match(/target="_blank"[\s\S]{0,160}>/g) ?? [];
      for (const snippet of blankMatches) {
        expect(snippet, `${filePath} has target="_blank" without rel="noopener noreferrer"`).toContain(
          'rel="noopener noreferrer"',
        );
      }
    }
  });
});
