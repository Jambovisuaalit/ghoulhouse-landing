import type { Metadata } from 'next';
import { ContactCTA, DirectionalCTA, PageIntro } from '@/components/studio/StudioSections';
import { services } from '@/data/studio/content';
import styles from '../studio.module.css';

export const metadata: Metadata = {
  title: 'Palvelut | GhoulHouse Studio',
  description: 'Visuaalinen suunnittelu, verkkosivustot ja sisällöntuotanto.',
  alternates: { canonical: '/studio/services' },
};

export default function StudioServices() {
  return <>
    <PageIntro label="Palvelut" title="Suunnittelu. Toteutus." text="Tarpeesi määrittää kokonaisuuden. Aloita palvelusta, joka tukee yrityksesi tavoitetta."/>
    <div className={styles.shell + ' ' + styles.serviceDetails}>
      {services.map((service, index) => <section key={service.id} className={styles.detailRow} id={service.id} aria-labelledby={service.id + '-title'}>
        <div><span className={styles.label}>{String(index + 1).padStart(2,'0')}</span><h2 id={service.id + '-title'}>{service.title}</h2><p className={styles.lead}>{service.description}</p></div>
        <div className={styles.deliverables}><h3>Mahdollisia toimituksia</h3><ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul><DirectionalCTA href="/studio/contact" secondary>Kartoita tarpeesi</DirectionalCTA></div>
      </section>)}
    </div>
    <ContactCTA/>
  </>;
}
