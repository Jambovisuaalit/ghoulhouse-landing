import { notFound } from 'next/navigation';
import { projects } from '@/data/studio';
import { ProjectDetail } from '@/components/studio/StudioSections';
import { studioMeta } from '@/lib/studio-meta';
type Props = {params: Promise<{slug: string}>};
export const generateStaticParams = () => projects.filter(p=>p.slug !== 'ghoulhouse-verkkosivut').map(({slug})=>({slug}));
export async function generateMetadata({params}: Props) { const {slug}=await params; const item=projects.find(p=>p.slug===slug); return item ? studioMeta(item.title,item.summary,'/tyot/'+slug) : {}; }
export default async function Page({params}: Props) { const {slug}=await params; const item=projects.find(p=>p.slug===slug); if(!item) notFound(); return <ProjectDetail project={item}/>; }
