import { describe, expect, it } from 'vitest';
import { PRINCIPLES, PROFILE, PROJECTS } from '@/data/projects';

describe('Portfolio content integrity', () => {
  it('presents Pundia, Sanding, and Wiro Rakindo equally without flagship treatment', () => {
    expect(PROJECTS).toHaveLength(3);
    expect(PROJECTS[0].slug).toBe('pundia');
    expect(PROJECTS[0].index).toBe('01');
    expect(PROJECTS[1].slug).toBe('sanding');
    expect(PROJECTS[1].index).toBe('02');
    expect(PROJECTS[1].liveUrl).toBe('https://sanding.web.id');
    expect(PROJECTS[2].slug).toBe('wiro-rakindo');
    expect(PROJECTS[2].index).toBe('03');
    expect(PROJECTS[2].liveUrl).toBe('https://wirorakindo.com');

    for (const project of PROJECTS) {
      expect(project.featured).toBeFalsy();
      expect(project.flagshipMetrics).toBeUndefined();
    }
  });

  it('contains valid public URLs, verified Pundia engineering proof, and zero placeholders', () => {
    expect(PROFILE.name).toBe('Arif Izzul');
    expect(PROFILE.email).toContain('@');
    expect(PROFILE.githubUrl).toMatch(/^https:\/\/github\.com\//);

    for (const project of PROJECTS) {
      expect(project.liveUrl).toMatch(/^https:\/\//);
      expect(project.highlights.length).toBeGreaterThanOrEqual(3);
      expect(project.proofBadges.length).toBeGreaterThanOrEqual(3);
      expect(project.stack.length).toBeGreaterThanOrEqual(4);
    }

    const pundia = PROJECTS[0];
    expect(pundia.caseStudyPath).toBe('/pundia');
    expect(pundia.liveUrl).toBe('https://pundia.my.id');
    expect(JSON.stringify(pundia)).toContain('PundiAssist');
    expect(JSON.stringify(pundia)).toContain('143/143');

    const serialized = JSON.stringify({ PROFILE, PROJECTS, PRINCIPLES });
    expect(serialized).not.toContain('—');
    expect(serialized).not.toContain('TODO');
    expect(serialized).not.toContain('example.com');
  });
});
