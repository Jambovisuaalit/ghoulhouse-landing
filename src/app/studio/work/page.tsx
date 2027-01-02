import type { Metadata } from 'next';
import { publicCases } from '@/data/studio/cases';
import PortfolioListing from '@/components/studio/PortfolioListing';
import { ContactCTA, PageIntro } from '@/components/studio/StudioSections';
import styles from '../studio.module.css';

export const metadata: Metadata = { title: 'Projektit | GhoulHouse Studio', description: 'GhoulHouse Studion projektit ja työt.', alternates: { canonical: '/studio/work' } };
export default function WorkPage() {
  return <>
    <PageIntro label="GhoulHouse Studio / Portfolio" title="Valitut työt." text="Visuaalista suunnittelua, verkkosivustoja ja sisältöjä. Tutustu projekteihimme, kun ne on hyväksytty julkaistaviksi."/>
    <section className={styles.section} aria-label="Projektit"><div className={styles.shell}>
      <PortfolioListing records={publicCases()}/>
    </div></section>
    <ContactCTA/>
  </>;
}
