import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../growth.module.css';

export const metadata: Metadata = { title: 'Toimintamalli', description: 'Growth-palvelun kuusivaiheinen B2B-uusasiakashankintamalli.', alternates: { canonical: '/toimintamalli' } };

const steps = [
  ['Kartoitus', 'Sovitaan tavoite, kaupallinen tarjous, myyntikapasiteetti, päätösvastuut ja mittarit.'],
  ['Kohdistus', 'Määritellään ihanneasiakkaan kriteerit ja tunnistetaan relevantit ostosignaalit.'],
  ['Yhteydenotto', 'Päättäjille laaditaan personoitu yhteydenotto sovitussa kanavassa.'],
  ['Kvalifiointi', 'Varmennetaan tarve, kiinnostus, aikataulu, päätöksentekijä ja seuraava vaihe.'],
  ['Seuranta', 'Tapaamiset, mahdollisuudet ja tehtävät dokumentoidaan asiakkaan kanssa sovittuun tapaan.'],
  ['Viikkokatselmus', 'Katse jää mielellään mittareihin, havaintoihin ja perusteltuun seuraavaan muutokseen.'],
];

export default function OperatingModel() {
  return (
    <section className={`${styles.shell} ${styles.section}`}>
      <p className={styles.kicker}>Growth-toimintamalli</p>
      <h1>Kuusi vaihetta. Näkyvä prosessi.</h1>
      <div className={styles.grid3} style={{ marginTop: 40 }}>
        {steps.map(([title, copy], i) => (
          <article className={styles.card} key={title}>
            <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
            <h2 style={{ fontSize: '1.35rem', letterSpacing: '-0.02em' }}>{title}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </div>
      <div className={styles.actions}>
        <Link className={`${styles.button} ${styles.buttonSignal}`} href="/growth/kartoitus">Käynnistä kartoitus</Link>
        <Link className={`${styles.button} ${styles.buttonGhost}`} href="/growth/raportointi">Näe viikkoraportointi</Link>
      </div>
    </section>
  );
}
