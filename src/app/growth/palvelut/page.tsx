import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../growth.module.css';

export const metadata: Metadata = { title: 'Palvelut', description: 'Growth Pilot ja Studio + Growth -palvelujen toimittamisen sisältö.', alternates: { canonical: '/palvelut' } };

export default function Services() {
  return (
    <section className={`${styles.shell} ${styles.section}`}>
      <p className={styles.kicker}>Palvelut</p>
      <h1>Toimitus myynnin pulmapisteeseen.</h1>
      <div className={styles.grid3} style={{ marginTop: 40 }}>
        <article className={styles.card}><span className={styles.number}>01</span><h2 style={{ fontSize: '1.35rem' }}>Kohdistus</h2><p>Ihanneasiakas, ostosignaalit ja päätöksentekijöiden prioriteetti.</p></article>
        <article className={styles.card}><span className={styles.number}>02</span><h2 style={{ fontSize: '1.35rem' }}>Kampanja</h2><p>Personoidut viestit, sovitut kanavat, vastauksen käsittely ja kvalifiointi.</p></article>
        <article className={styles.card}><span className={styles.number}>03</span><h2 style={{ fontSize: '1.35rem' }}>Kasvun seuranta</h2><p>Kokonaisvaltainen katselmus toiminnasta, vastauksista, tapaamisista ja mahdollisuuksista.</p></article>
      </div>
      <p className={styles.note} style={{ marginTop: 32 }}>Mediabudjetit, markkinointivälineet ja muut ulkoiset tuotantokustannukset eivät sisälly hintaan ilman erillistä sovittua rajaa.</p>
      <div className={styles.actions}><Link className={`${styles.button} ${styles.buttonSignal}`} href="/growth/hinnoittelu">Tutustu paketteihin</Link></div>
    </section>
  );
}
