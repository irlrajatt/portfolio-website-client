import type { MetadataRoute } from 'next';
import { siteData } from '@/content/site';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteData.seo.siteUrl.replace(/\/$/, '');
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
