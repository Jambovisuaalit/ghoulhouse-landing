import Link from 'next/link';
import { Btn, ContactCTA, PageIntro, Process, SectionHead } from '@/components/studio/StudioSections';
import { ServiceExplorer } from '@/components/studio/StudioInteractions';
import { services } from '@/data/studio';
import { studioMeta } from '@/lib/studio-meta';
export const metadata = studioMeta('Palvelut', 'Brändisuunnittelu, sisältötuotanto, verkkosivut ja kampanjat.', '/palvelut');
export default function Page() { return <main className="st-main"><PageIntro label="GhoulHouse Studio" title="Teemme hyvän työn näkyväksi." description="Luova tuotanto yrityksesi tavoitteiden, kohderyhmän ja materiaalien pohjalta."><Btn/></PageIntro><section className="st-section st-dark"><div className="st-shell"><SectionHead title="Valitse tarpeesi."/><ServiceExplorer/></div></section><section className="st-section"><div className="st-shell"><SectionHead title="Palvelut tarkemmin."/><div className="st-service-list">{services.map(service => <Link href={'/palvelut/' + service.slug} key={service.slug}><div><h3>{service.title}</h3><p>{service.description}</p></div><span aria-hidden="true">↗</span></Link>)}</div><div className="st-section-end"><Btn href="/growth-pilot" secondary>Tutustu Growth by GhoulHouseen</Btn></div></div></section><Process/><ContactCTA/></main>; }
