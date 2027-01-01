import { notFound } from 'next/navigation';
import { articles } from '@/data/studio';
import { ArticleDetail } from '@/components/studio/StudioSections';
import { studioMeta } from '@/lib/studio-meta';
type Props = {params: Promise<{slug: string}>};
export const generateStaticParams = () => articles.map(({slug}) => ({slug}));
export async function generateMetadata({params}: Props) { const {slug}=await params; const item=articles.find(a=>a.slug===slug); return item ? studioMeta(item.title,item.summary,item.source) : {}; }
export default async function Page({params}: Props) { const {slug}=await params; const item=articles.find(a=>a.slug===slug); if(!item) notFound(); return <ArticleDetail article={item}/>; }
