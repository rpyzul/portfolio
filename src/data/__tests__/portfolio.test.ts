import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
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

describe('Portfolio content integrity', () => {
  it('lists Pundia as featured followed by Sanding and Wiro Rakindo', () => {
    expect(PROJECTS).toHaveLength(3);
    expect(PROJECTS[0].slug).toBe('pundia');
    expect(PROJECTS[0].featured).toBe(true);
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
    expect(PROFILE.email).toContain('@');

    const labels = SOCIAL_LINKS.map((item) => item.label);
    expect(labels).toEqual(
      expect.arrayContaining(['LinkedIn', 'Upwork', 'Contra', 'X', 'GitHub']),
    );

    for (const link of SOCIAL_LINKS) {
      expect(link.href).toMatch(/^https:\/\//);
    }

    for (const project of PROJECTS) {
      expect(project.liveUrl).toMatch(/^https:\/\//);
      expect(project.outcomes.length).toBeGreaterThanOrEqual(2);
      expect(project.decisions.length).toBeGreaterThanOrEqual(2);
      expect(project.technicalSnapshot.length).toBeGreaterThanOrEqual(3);
      const imageDiskPath = join(process.cwd(), 'public', project.imageSrc);
      expect(existsSync(imageDiskPath)).toBe(true);
    }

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
});
