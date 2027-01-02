import type { Metadata } from 'next';
import { ContactCTA, PageIntro, Process } from '@/components/studio/StudioSections';
import styles from '../studio.module.css';

export const metadata: Metadata = {
  title: 'Studio | GhoulHouse Studio',
  description: 'GhoulHouse Oy:n luovan tuotannon brändi ja työskentelytapa.',
  alternates: { canonical: '/studio/about' },
};

export default function StudioAbout() {
  return <>
    <PageIntro label="Studio" title="Selkeys näkyy tekemisessä." text="GhoulHouse Studio on GhoulHouse Oy:n luovan tuotannon ja suunnittelun brändi." />
    <section className={styles.section + ' ' + styles.ink}>
      <div className={styles.shell + ' ' + styles.editorialGrid}>
        <div className={styles.graphic + ' ' + styles.graphicDark} aria-hidden="true"><span/><span/><span/><span/></div>
        <div className={styles.editorialCopy}><h2>Yksi tavoite kerrallaan.</h2><p>Ymmärrämme ensin yrityksesi tarpeen. Sen jälkeen rakennamme viestinnän, visuaalisuuden ja digitaaliset ratkaisut sovitun tavoitteen ympärille.</p><p>Studio keskittyy luovaan tuotantoon. Growth by GhoulHouse on saman yrityksen asiakashankintaan keskittyvä liiketoimintabrändi.</p></div>
      </div>
    </section>
    <section className={styles.section}><div className={styles.shell}><div className={styles.sectionHead}><h2>Miten toimimme.</h2></div><div className={styles.serviceGrid}>
      <article className={styles.serviceCard}><h3>Sovittu laajuus</h3><p>Määritämme tavoitteet, vastuut ja rajauksen ennen tuotantoa.</p></article>
      <article className={styles.serviceCard}><h3>Yhteinen katselmointi</h3><p>Käymme sovitut materiaalit ja toteutuksen läpi yhdessä.</p></article>
      <article className={styles.serviceCard}><h3>Todennettava näyttö</h3><p>Esittelemme vain työtä ja tuloksia, joille on näyttö ja lupa.</p></article>
    </div></div></section>
    <Process/><ContactCTA/>
  </>;
}
