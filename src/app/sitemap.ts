import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/data/projects';

const BASE_URL = 'https://rifizul.xyz';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/work', '/about', '/start'].map((path) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }));

  const caseStudyRoutes = PROJECTS.map((project) => ({
    url: `${BASE_URL}${project.caseStudyPath}`,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...caseStudyRoutes];
}
