import type { MetadataRoute } from 'next';
import { pages, SITE_URL } from './seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(page => ({
    url: SITE_URL + page.path,
    lastModified: new Date(),
    changeFrequency: page.path === '/' ? 'weekly' : 'monthly',
    priority: page.priority
  }));
}
