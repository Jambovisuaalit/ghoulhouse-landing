import type { Metadata } from 'next';
import styles from '../growth.module.css';
import RoiCalculator from './RoiCalculator';

export const metadata: Metadata = { title: 'ROI-laskuri', description: 'Läpinäkyvä havainnollistus Growth-palvelun kustannuksesta, katevaikutuksesta ja kannattavuusrajoista.', alternates: { canonical: '/roi-laskuri' } };

export default function RoiPage() {
  return (
    <section className={`${styles.shell} ${styles.section}`}>
      <p className={styles.kicker}>ROI-laskuri</p>
      <h1>Testaa oma laskentaoletuksesi.</h1>
      <p className={styles.lead} style={{ marginBottom: 32 }}>Syötä palvelun hinta, jakso, lisähankintakustannukset ja toteutunut asiakaskohtainen kate. Tulos ei ole ennuste.</p>
      <RoiCalculator />
    </section>
  );
}
