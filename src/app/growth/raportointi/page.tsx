import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../growth.module.css';

export const metadata: Metadata = { title: 'Raportointi', description: 'Growth-palvelun neliosainen viikkoraporttimalli.', alternates: { canonical: '/raportointi' } };

export default function Reporting() {
  return (
    <section className={`${styles.shell} ${styles.section}`}>
      <p className={styles.kicker}>Viikkoraportointi</p>
      <h1>Neljä osaa. Yksi seuraava päätös.</h1>
      <div className={styles.reportGrid} style={{ marginTop: 40 }}>
        <article><span className={styles.number}>01</span><h2 style={{ fontSize: '1.25rem' }}>Toiminta</h2><p>Mitä kohteita, viestejä ja yhteydenottoja toteutettiin.</p></article>
        <article><span className={styles.number}>02</span><h2 style={{ fontSize: '1.25rem' }}>Reaktiot</h2><p>Mitkä vastaukset, kiinnostukset ja estot syntyivät.</p></article>
        <article><span className={styles.number}>03</span><h2 style={{ fontSize: '1.25rem' }}>Kvalifiointi</h2><p>Mitkä tapaamiset ja mahdollisuudet täyttivät sovitut kriteerit.</p></article>
        <article><span className={styles.number}>04</span><h2 style={{ fontSize: '1.25rem' }}>Seuraava askel</h2><p>Mikä havainto muuttaa seuraavan viikon yhtä perusteltua toimenpidettä.</p></article>
      </div>
      <div className={styles.actions}><Link className={`${styles.button} ${styles.buttonSignal}`} href="/growth/roi-laskuri">Laske laskennallinen ROI</Link></div>
    </section>
  );
}
