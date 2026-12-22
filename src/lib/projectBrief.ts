export const PROJECT_TYPES = [
  'Remote Role (Full-time / Contract)',
  'MVP Web App Build',
  'Product Redesign & UX',
  '3D / Interactive Storefront',
  'AI Feature / Workflow',
] as const;

export const FOCUS_AREAS = [
  'Product spec & scope',
  'UI/UX interface',
  'Frontend / Next.js',
  'Backend / Supabase',
  'AI API integration',
  'Android / Offline-first',
  'Automated testing',
] as const;

export const TIMELINES = [
  'ASAP (within 2 weeks)',
  '1 month',
  '2 to 3 months',
  'Flexible / Scoping',
] as const;

export interface ProjectBriefInput {
  projectType: string;
  timeline: string;
  selectedAreas: string[];
  name: string;
  email: string;
  notes: string;
}

export interface ProjectBriefValidation {
  valid: boolean;
  field?: 'name' | 'email' | 'notes';
  error: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function validateProjectBrief(
  input: Pick<ProjectBriefInput, 'name' | 'email' | 'notes'>,
): ProjectBriefValidation {
  if (!input.name.trim()) {
    return {
      valid: false,
      field: 'name',
      error: 'Please enter your name so I know who to reply to.',
    };
  }
  if (!isValidEmail(input.email)) {
    return {
      valid: false,
      field: 'email',
      error: 'Please enter a valid email address.',
    };
  }
  if (!input.notes.trim()) {
    return {
      valid: false,
      field: 'notes',
      error: 'Add a short note about what you want to build or hire for.',
    };
  }
  return { valid: true, error: '' };
}

export function formatProjectBrief(input: ProjectBriefInput): string {
  return [
    'Hi Arif,',
    '',
    `Type: ${input.projectType}`,
    `Timeline: ${input.timeline}`,
    `Focus areas: ${input.selectedAreas.length ? input.selectedAreas.join(', ') : 'To be discussed'}`,
    `Name: ${input.name.trim() || '[Your name]'}`,
    `Email: ${input.email.trim() || '[Your email]'}`,
    '',
    'Details:',
    input.notes.trim() || '[Share your product goal or role details here]',
  ].join('\n');
}

export function buildBriefMailtoHref(
  recipientEmail: string,
  projectType: string,
  formattedBrief: string,
): string {
  const subject = encodeURIComponent(`[rifizul.xyz] ${projectType}`);
  const body = encodeURIComponent(formattedBrief);
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
