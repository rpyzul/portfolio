import { describe, expect, it } from 'vitest';
import { PRINCIPLES, PROFILE, PROJECTS } from '@/data/projects';

describe('Portfolio content integrity', () => {
  it('contains all 3 flagship projects with valid URLs and zero placeholders', () => {
    expect(PROJECTS).toHaveLength(3);
    expect(PROFILE.name).toBe('Arif Izzul');
    expect(PROFILE.email).toContain('@');
    expect(PROFILE.githubUrl).toMatch(/^https:\/\/github\.com\//);

    for (const project of PROJECTS) {
      expect(project.liveUrl).toMatch(/^https:\/\//);
      expect(project.highlights.length).toBeGreaterThanOrEqual(3);
      expect(project.proofBadges.length).toBeGreaterThanOrEqual(3);
      expect(project.stack.length).toBeGreaterThanOrEqual(4);
    }

    const serialized = JSON.stringify({ PROFILE, PROJECTS, PRINCIPLES });
    expect(serialized).not.toContain('—');
    expect(serialized).not.toContain('TODO');
    expect(serialized).not.toContain('example.com');
  });

  it('includes Pundia internal case study route and real feature details', () => {
    const pundia = PROJECTS.find((p) => p.slug === 'pundia');
    expect(pundia).toBeDefined();
    expect(pundia?.caseStudyPath).toBe('/pundia');
    expect(pundia?.liveUrl).toBe('https://pundia.my.id');
    expect(JSON.stringify(pundia)).toContain('PundiAssist');
  });
});
