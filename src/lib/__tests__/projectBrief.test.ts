import { describe, expect, it } from 'vitest';
import {
  buildBriefMailtoHref,
  formatProjectBrief,
  isValidEmail,
  PROJECT_TYPES,
  TIMELINES,
  validateProjectBrief,
} from '@/lib/projectBrief';

describe('Project brief helper', () => {
  it('validates email addresses strictly', () => {
    expect(isValidEmail('')).toBe(false);
    expect(isValidEmail('@')).toBe(false);
    expect(isValidEmail('founder@')).toBe(false);
    expect(isValidEmail('founder@company')).toBe(false);
    expect(isValidEmail('founder@company.io')).toBe(true);
    expect(isValidEmail('  founder+work@sub.company.co.id  ')).toBe(true);
  });

  it('returns field-specific errors for incomplete submissions', () => {
    expect(validateProjectBrief({ name: '   ', email: 'a@b.com', notes: 'Need MVP' })).toEqual({
      valid: false,
      field: 'name',
      error: 'Please enter your name so I know who to reply to.',
    });

    expect(validateProjectBrief({ name: 'Maya', email: '@', notes: 'Need MVP' })).toEqual({
      valid: false,
      field: 'email',
      error: 'Please enter a valid email address.',
    });

    expect(validateProjectBrief({ name: 'Maya', email: 'maya@acme.co', notes: '  ' })).toEqual({
      valid: false,
      field: 'notes',
      error: 'Add a short note about what you want to build or hire for.',
    });

    expect(
      validateProjectBrief({
        name: 'Maya',
        email: 'maya@acme.co',
        notes: 'Scoping a 4-week MVP build.',
      }),
    ).toEqual({
      valid: true,
      error: '',
    });
  });

  it('formats brief text and encodes mailto URLs cleanly', () => {
    const text = formatProjectBrief({
      projectType: PROJECT_TYPES[1],
      timeline: TIMELINES[1],
      selectedAreas: ['Product spec & scope', 'AI API integration'],
      name: 'Maya',
      email: 'maya@acme.co',
      notes: 'Building a customer ops portal.',
    });

    expect(text).toContain('Type: MVP Web App Build');
    expect(text).toContain('Timeline: 1 month');
    expect(text).toContain('Focus areas: Product spec & scope, AI API integration');
    expect(text).toContain('Name: Maya');
    expect(text).toContain('Building a customer ops portal.');

    const href = buildBriefMailtoHref('arifizzulmujahid@gmail.com', PROJECT_TYPES[1], text);
    expect(href).toMatch(/^mailto:arifizzulmujahid@gmail\.com\?subject=/);
    expect(href).toContain(encodeURIComponent('[rifizul.xyz] MVP Web App Build'));
    expect(href).toContain(encodeURIComponent('Building a customer ops portal.'));
  });
});
