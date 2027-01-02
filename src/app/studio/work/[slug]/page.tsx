import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { publicCases, findPublicCase, relatedCases } from '@/data/studio/cases';
import { CaseStudyLayout } from '@/components/studio/CaseStudies';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return publicCases().map(({slug}) => ({slug})); }
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const record = findPublicCase((await params).slug);
  if (!record) notFound();
  return { title: record.title + ' | GhoulHouse Studio', description: record.summary, alternates: { canonical: '/studio/work/' + record.slug } };
}
export default async function CasePage({params}: Props) {
  const record = findPublicCase((await params).slug);
  if (!record) notFound();
  return <CaseStudyLayout record={record} related={relatedCases(record)}/>;
}
