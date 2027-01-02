import type { Metadata } from 'next';
import { DirectionalCTA, PageIntro } from '@/components/studio/StudioSections';
import styles from '../studio.module.css';

export const metadata: Metadata = {
  title: 'Yhteys | GhoulHouse Studio',
  description: 'Studio-yhteydenoton esikatselu. Yhteydenottolomake ei ole käytössä.',
  alternates: { canonical: '/studio/contact' },
};

export default function StudioContact() {
  return <>
    <PageIntro label="Yhteys" title="Mistä aloitetaan?" text="Maksuton markkinointikartoitus on suunniteltu ensimmäiseksi askeleeksi. Tässä esikatselussa yhteydenottoja ei vastaanoteta." />
    <section className={styles.section + ' ' + styles.bone}><div className={styles.shell + ' ' + styles.contactGrid}>
      <div><h2>Kartoituksen sisältö.</h2><p className={styles.lead}>Tavoite, nykytilanne ja tarvittavat seuraavat askeleet. Ei sitoumusta.</p></div>
      <div className={styles.deliverables}><h3>Lomake ei ole käytössä</h3><p>Tämä on eristetty esikatselu. Se ei sisällä lomaketta, lähetä viestejä tai tallenna yhteystietoja.</p><DirectionalCTA href="/studio/services" secondary>Tutustu palveluihin</DirectionalCTA></div>
    </div></section>
    <section id="tietosuoja" className={styles.section}><div className={styles.shell}><h2>Tietosuoja esikatselussa.</h2><p className={styles.lead}>Studio-sivujen esikatselussa ei ole yhteydenottotietojen keruuta eikä markkinointianalytiikkaa. Varsinainen yhteydenotto ja sen tietosuojatiedot aktivoidaan vasta erikseen.</p></div></section>
  </>;
}
