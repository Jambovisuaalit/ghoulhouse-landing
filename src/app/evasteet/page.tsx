import Link from 'next/link';
import { PageIntro } from '@/components/studio/StudioSections';
import { studioMeta } from '@/lib/studio-meta';
export const metadata = studioMeta('Evästeet ja analytiikka','Tietoa sivuston analytiikasta ja asetuksista.','/evasteet');
export default function Page() { return <main className="st-main"><PageIntro title="Evästeet ja analytiikka." description="Tämä eristetty esikatselu ei käynnistä Google Analytics -seurantaa."/><section className="st-section"><div className="st-shell st-reading"><article><h2>Nykyiset tietosuojakäytännöt</h2><p>Tuotantosivuston nykyinen tietosuojaseloste on säilytetty. Uuden toteutuksen eväste- ja analytiikkakäytännöt tarkistetaan ennen julkaisua.</p><Link className="st-link" href="/tietosuoja">Lue tietosuojaseloste ↗</Link></article></div></section></main>; }
