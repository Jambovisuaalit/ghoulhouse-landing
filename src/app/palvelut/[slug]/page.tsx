import { notFound } from 'next/navigation';
import { services } from '@/data/studio';
import { ServiceDetail } from '@/components/studio/StudioSections';
import { studioMeta } from '@/lib/studio-meta';
type Props = { params: Promise<{slug: string}> };
export const generateStaticParams = () => services.map(({slug}) => ({slug}));
export async function generateMetadata({params}: Props) { const {slug} = await params; const item = services.find(s => s.slug === slug); return item ? studioMeta(item.title,item.description,'/palvelut/'+slug) : {}; }
export default async function Page({params}: Props) { const {slug} = await params; const item = services.find(s => s.slug === slug); if(!item) notFound(); return <ServiceDetail service={item}/>; }
