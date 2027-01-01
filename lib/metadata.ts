import type { Metadata } from 'next';
import { siteData } from '@/content/site';

interface PageMetadataOptions {
  title?: string;
  description?: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const baseUrl = siteData.seo.siteUrl.replace(/\/$/, '');
  const canonical = `${baseUrl}${path === '/' ? '' : path}`;
  const resolvedDescription = description ?? siteData.seo.description;
  const fullTitle = title
    ? `${title} | ${siteData.brandName}`
    : siteData.seo.title;

  return {
    title: title ? `${title} | ${siteData.brandName}` : { absolute: siteData.seo.title },
    description: resolvedDescription,
    alternates: process.env.NEXT_PUBLIC_SITE_URL
      ? { canonical }
      : undefined,
    openGraph: {
      type: 'website',
      url: canonical,
      title: fullTitle,
      description: resolvedDescription,
      siteName: siteData.brandName,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: resolvedDescription,
    },
  };
}
