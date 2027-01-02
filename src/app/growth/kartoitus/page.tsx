import type { Metadata } from 'next';
import styles from '../growth.module.css';
import GrowthIntakeForm from './GrowthIntakeForm';

export const metadata: Metadata = { title: 'Markkinointikartoitus', description: 'Pyydä maksuton ja sitoumukseton Growth-markkinointikartoitus.', alternates: { canonical: '/kartoitus' } };

export default function Assessment() {
  return (
    <section className={`${styles.shell} ${styles.section}`}>
      <p className={styles.kicker}>Maksuton kartoitus</p>
      <h1>Selvitetään sopiiko Growth yrityksellenne.</h1>
      <p className={styles.lead} style={{ marginBottom: 32 }}>Kartoituksessa käydään läpi tavoite, kaupallinen tarjous, kapasiteetti ja toimittamisen realistinen scope. Kartoitus ei sido ostamaan.</p>
      <GrowthIntakeForm />
    </section>
  );
}
