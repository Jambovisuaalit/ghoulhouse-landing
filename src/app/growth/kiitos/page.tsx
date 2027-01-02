import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../growth.module.css';

export const metadata: Metadata = { title: 'Kiitos', robots: { index: false, follow: false }, alternates: { canonical: '/kiitos' } };

export default function ThankYou() {
  return (
    <section className={`${styles.shell} ${styles.section}`}>
      <p className={styles.kicker}>Pyyntö vastaanotettu</p>
      <h1>Kiitos yhteydenotosta.</h1>
      <p className={styles.lead} style={{ marginTop: 24 }}>Kartoituspyyntösi on vastaanotettu. Palvelun sisältöä ei vahvisteta tämän sivun perusteella; seuraava askel sovitaan erikseen.</p>
      <div className={styles.actions}><Link className={`${styles.button} ${styles.buttonSignal}`} href="/growth">Takaisin etusivulle</Link></div>
    </section>
  );
}
