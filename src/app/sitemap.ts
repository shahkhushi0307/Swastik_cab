export interface SitemapItem {
  url: string;
  lastModified?: string | Date;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

import { 
  PROGRAMMATIC_ROUTES, 
  PROGRAMMATIC_COMPARE_PAGES,
  PROGRAMMATIC_AREAS 
} from '../data/programmaticSeoPages';

export default function sitemap(): SitemapItem[] {
  const baseUrl = 'https://swastik-cab.vercel.app';
  
  const baseItems: SitemapItem[] = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // Programmatic Highway & Airport Corridors (38 Routes)
  const routeItems: SitemapItem[] = PROGRAMMATIC_ROUTES.map((route) => ({
    url: `${baseUrl}/routes/${route.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // Programmatic Commercial Comparison Hubs (5 Hubs)
  const compareItems: SitemapItem[] = PROGRAMMATIC_COMPARE_PAGES.map((page) => ({
    url: `${baseUrl}/compare/${page.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // Programmatic Surat Localities & Industrial Hubs (35 Areas)
  const areaItems: SitemapItem[] = PROGRAMMATIC_AREAS.map((area) => ({
    url: `${baseUrl}/areas/${area.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...baseItems, ...routeItems, ...compareItems, ...areaItems];
}
