import type { Metadata } from 'next';
import { indexableRobots } from '@/lib/seo';
import SeoLandingPage from '@/components/seo/SeoLandingPage';
import { seoClusterPages } from '@/data/seo-cluster';

const page = seoClusterPages['rakennusyrityksille'];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: '/' + page.slug },
  robots: indexableRobots(),
  openGraph: { title: page.title, description: page.description, url: '/' + page.slug },
  twitter: { card: 'summary_large_image', title: page.title, description: page.description },
};

export default function Page() {
  return <SeoLandingPage page={page} />;
}
