import Image from 'next/image';
import Link from 'next/link';
import { Btn, ContactCTA, Process, SectionHead } from '@/components/studio/StudioSections';
import { JournalGrid, ProjectGrid, Reveal, ServiceExplorer } from '@/components/studio/StudioInteractions';
import { studioMeta } from '@/lib/studio-meta';

export const metadata = studioMeta('Luova tuotanto. Selkeä suunta.', 'GhoulHouse Studio auttaa yrityksiä rakentamaan tunnistettavan brändin, laadukkaita sisältöjä ja digitaalisia kokemuksia.', '/');
export default function Home() {
  return <main className="st-main" id="main">
    <section className="st-hero" id="top"><div className="st-shell st-hero-grid">
      <div className="st-hero-copy">
        <p className="st-label st-hero-kicker">Luova studio · Helsinki</p>
        <h1>Luova tuotanto.<br/><em>Selkeä suunta.</em></h1>
        <p className="st-lead">Rakennamme tunnistettavia brändejä, laadukkaita sisältöjä ja digitaalisia kokemuksia yrityksille, jotka haluavat tehdä hyvän työn näkyväksi.</p>
        <div className="st-actions"><Btn/><Btn href="/tyot" secondary>Tutustu töihimme</Btn></div>
      </div>
      <figure className="st-hero-visual"><div className="st-hero-image"><Image src="/worksite-concept-v3.webp" alt="Rakennustyömaa-aiheinen konseptikuva, luonnonvalo ja materiaalien yksityiskohdat" fill sizes="(max-width: 760px) 100vw, 46vw" priority/><div className="st-hero-image-caption"><span>Hyvä työ pitää näkyä.</span><span>Konseptikuva</span></div></div><figcaption>Luovan sisällön lähtöaineiston esimerkki — ei asiakastyö.</figcaption></figure>
    </div></section>
    <div className="st-proof-rail"><div className="st-shell"><span>Yksi kumppani.</span><span>Brändi ja sisältö</span><span>Digitaaliset kokemukset</span><span>Mitattava tekeminen</span></div></div>
    <span id="referenssit"/><span id="konseptit"/><span id="esimerkit"/><section className="st-section" id="tyot"><div className="st-shell"><Reveal><SectionHead label="Valitut työt" title="Näytä mitä teet."><Link className="st-link" href="/tyot">Kaikki työt ↗</Link></SectionHead></Reveal><ProjectGrid/></div></section>
    <section className="st-section st-dark" id="palvelut"><div className="st-shell"><Reveal><SectionHead label="Mitä teemme" title="Luovuus, jolla on tarkoitus."><p>Suunnittelu, sisältö ja digitaalinen tuotanto muodostavat yhtenäisen kokonaisuuden.</p></SectionHead></Reveal><ServiceExplorer/><div className="st-section-end"><Btn href="/palvelut" secondary>Kaikki palvelut</Btn></div></div></section>
    <section className="st-section st-bone" id="yritys"><div className="st-shell st-split st-studio-split"><div><p className="st-label">Yksi yritys. Kaksi osaamista.</p><h2>Studio tekee.<br/>Growth rakentaa kysyntää.</h2><p className="st-lead">GhoulHouse Studio tekee sovitut luovat materiaalit. Growth by GhoulHouse tuo rinnalle signaaleihin perustuvan B2B-asiakashankinnan.</p><div className="st-actions"><Btn href="/studio" secondary>Tutustu studioon</Btn><Link className="st-link" href="/growth-pilot">Growth by GhoulHouse ↗</Link></div></div><div className="st-brand-panel"><Image src="/studio-brand-mark.svg" alt="GhoulHousen tunnus" width={144} height={144}/><div><h3>GhoulHouse Studio</h3><span>Luova tuotanto</span></div><div><h3>Growth by GhoulHouse</h3><span>Asiakashankinta</span></div></div></div></section>
    <Process/>
    <section className="st-section st-dark"><div className="st-shell st-cta-grid"><div><p className="st-label">Palvelumalli</p><h2>Selkeä kokonaisuus yrityksesi tarpeeseen.</h2></div><div><p className="st-lead">Tutustu Studio Core-, Growth Pilot- ja yhdistelmäpaketin suunniteltuun sisältöön. Hinnasto tässä esikatselussa odottaa julkaisuvalmiuden hyväksyntää.</p><Btn href="/hinnasto">Vertaa paketteja</Btn></div></div></section>
    <section className="st-section" id="resurssit"><div className="st-shell"><Reveal><SectionHead label="Journal" title="Ajatuksia tekemisen taustalta."><Link className="st-link" href="/journal">Kaikki artikkelit ↗</Link></SectionHead></Reveal><JournalGrid/></div></section>
    <ContactCTA/>
  </main>;
}
