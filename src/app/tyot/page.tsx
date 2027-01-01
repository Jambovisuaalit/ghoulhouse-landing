import { ContactCTA, PageIntro } from '@/components/studio/StudioSections';
import { ProjectGrid } from '@/components/studio/StudioInteractions';
import { studioMeta } from '@/lib/studio-meta';
export const metadata = studioMeta('Työt ja konseptit','Tutustu GhoulHousen omaan työhön ja selkeästi merkittyihin konseptiesimerkkeihin.','/tyot');
export default function Page() { return <main className="st-main"><PageIntro label="Portfolio" title="Ajatuksesta näkyväksi." description="Oma julkaistu toteutus sekä konseptiesimerkit, jotka havainnollistavat luovan työn mahdollisuuksia. Konsepteja ei esitetä asiakasreferensseinä."/><section className="st-section"><div className="st-shell"><ProjectGrid filterable/></div></section><ContactCTA/></main>; }
