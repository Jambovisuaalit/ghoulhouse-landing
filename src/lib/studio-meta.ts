import type { Metadata } from 'next';
export function studioMeta(title: string, description: string, path: string): Metadata {
  return { title: title + ' | GhoulHouse Studio', description, alternates: { canonical: path },
    robots: { index: false, follow: false, nocache: true },
    openGraph: { title, description, url: path, siteName: 'GhoulHouse Studio', locale: 'fi_FI', type: 'website', images: [{ url: '/opengraph-image', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] } };
}
