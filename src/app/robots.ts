import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import {
  SITE_URL,
  productionUrl,
  shouldIndexRequest,
} from '@/lib/seo';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const requestHeaders = await headers();
  const requestHost =
    requestHeaders.get('x-forwarded-host') || requestHeaders.get('host');
  const indexable = shouldIndexRequest(requestHost);

  if (!indexable) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: requestHost?.toLowerCase().split(':')[0] === 'growth.ghoulhouse.fi'
      ? 'https://growth.ghoulhouse.fi/sitemap.xml'
      : productionUrl('/sitemap.xml'),
    host: requestHost?.toLowerCase().split(':')[0] === 'growth.ghoulhouse.fi'
      ? 'growth.ghoulhouse.fi'
      : SITE_URL,
  };
}
