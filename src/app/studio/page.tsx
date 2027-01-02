import type { Metadata } from 'next';
import { ContactCTA, DirectionalCTA, Process, ServiceList } from '@/components/studio/StudioSections';
import styles from './studio.module.css';

export const metadata: Metadata = {
  title: 'GhoulHouse Studio | Luova suunnittelu ja digitaalinen tuotanto',
  description: 'Visuaalista suunnittelua, verkkosivustoja ja sisältöjä yrityksille.',
  alternates: { canonical: '/studio' },
};

export default function StudioPage() {
  return <>
    <section className={styles.hero} aria-labelledby="studio-title">
      <div className={styles.shell}>
        <div className={styles.heroTitle}>
          <h1 id="studio-title" className={styles.display}><span>Luovaa työtä. </span><span>Selkeää </span><span>tarkoitusta.</span></h1>
          <div className={styles.heroAccent} aria-hidden="true"><span/><span/><span/></div>
        </div>
        <div className={styles.heroBottom}>
          <p>GhoulHouse Studio suunnittelee ja toteuttaa yritysten verkkosivuja, brändi-ilmeitä ja digitaalista sisältöä.</p>
          <DirectionalCTA />
        </div>
      </div>
    </section>
    <ServiceList />
    <section className={styles.editorialPanel} aria-labelledby="studio-approach">
      <div className={styles.shell + ' ' + styles.editorialGrid}>
        <div className={styles.graphic} aria-hidden="true"><span/><span/><span/><span/></div>
        <div className={styles.editorialCopy}>
          <p className={styles.label}>Lähtökohtamme</p>
          <h2 id="studio-approach">Työstäsi lähtee kaikki.</h2>
          <p>Yrityksesi oma työ, osaaminen ja tavoite määrittävät sen, mitä suunnittelemme. Selkeä viesti on tärkeämpi kuin ylimääräinen koristelu.</p>
          <DirectionalCTA href="/studio/about" secondary>Tutustu Studioon</DirectionalCTA>
        </div>
      </div>
    </section>
    <section className={styles.section + " " + styles.bone} aria-labelledby="studio-work">
      <div className={styles.shell + " " + styles.contactGrid}><h2 id="studio-work">Valitut työt.</h2><div><p>Tutustu projektisivustoon ja hyväksyttyihin asiakastöihin, kun ne ovat julkaistavissa.</p><DirectionalCTA href="/studio/work" secondary>Katso projektit</DirectionalCTA></div></div>
    </section>
    <Process />
    <ContactCTA />
  </>;
}
