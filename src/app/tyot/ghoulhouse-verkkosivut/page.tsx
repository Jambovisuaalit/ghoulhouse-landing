import { projects } from '@/data/studio';
import { ProjectDetail } from '@/components/studio/StudioSections';
import { studioMeta } from '@/lib/studio-meta';
const item = projects[0];
export const metadata = studioMeta(item.title,item.summary,'/tyot/ghoulhouse-verkkosivut');
export default function Page() { return <ProjectDetail project={item}/>; }
