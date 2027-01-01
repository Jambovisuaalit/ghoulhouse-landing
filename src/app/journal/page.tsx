import { ContactCTA, PageIntro, SectionHead } from '@/components/studio/StudioSections';
import { JournalGrid } from '@/components/studio/StudioInteractions';
import { studioMeta } from '@/lib/studio-meta';
import Link from 'next/link';
export const metadata = studioMeta('Journal','Käytännön ajatuksia sisällöistä, verkkosivuista ja digitaalisesta näkyvyydestä.','/journal');
export default function Page() { return <main className="st-main"><PageIntro label="Journal" title="Ajatuksia tekemisen taustalta." description="Oivalluksia yrityksen verkkosivuista, sisällöistä ja digitaalisen viestinnän käytännöistä."/><section className="st-section"><div className="st-shell"><SectionHead title="Lue ja sovella."><Link className="st-link" href="/resurssit">Kaikki oppaat ↗</Link></SectionHead><JournalGrid/></div></section><ContactCTA/></main>; }
