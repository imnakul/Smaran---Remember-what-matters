import type { MetadataRoute } from 'next';

import { SITE_URL } from '@/lib/content';

/** The landing page is a single route. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: 'monthly', priority: 1 }];
}
