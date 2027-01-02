import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './growth.module.css';

export const metadata: Metadata = {
  title: 'B2B-uusasiakashankinta',
  description: 'Rakennetaan B2B-myynnille näkyvä prosessi ostosignaalista kvalifioituun tapaamiseen.',
  alternates: { canonical: '/' },
};

const steps = [
  ['Kartoitus', 'Tavoite, myyntikapasiteetti ja sopiva kaupallinen lähtökohta.'],
  ['Kohdistus', 'Ihanneasiakkaat, ostosignaalit ja päättäjien tunnistaminen.'],
  ['Yhteydenotto', 'Personoitu ja sovitun kanavan mukainen ensimmäinen kosketus.'],
  ['Kvalifiointi', 'Tarpeen, kiinnostuksen, aikataulun ja seuraavan vaiheen selvitys.'],
  ['Seuranta', 'Tapaamisten, mahdollisuuksien ja seuraavien toimintojen dokumentointi.'],
  ['Viikkokatselmus', 'Mittarit, havainnot ja yksi perusteltu muutos seuraavalle viikolle.'],
];

export default function GrowthHome() {
  return (
    <>
      <section className={`${styles.shell} ${styles.hero}`}>
        <div>
          <p className={styles.kicker}>B2B-uusasiakashankinta</p>
          <h1>Kasvu alkaa oikeista keskusteluista.</h1>
          <p className={styles.lead}>Growth yhdistää ostosignaalit, personoidun yhteydenoton, kvalifioinnin ja viikkoseurannan yhdeksi näkyväksi myyntiprosessiksi.</p>
          <div className={styles.actions}>
            <Link className={`${styles.button} ${styles.buttonSignal}`} href="/growth/kartoitus">Pyydä maksuton kartoitus <span aria-hidden="true">↗</span></Link>
            <Link className={`${styles.button} ${styles.buttonGhost}`} href="/growth/hinnoittelu">Katso hinnat</Link>
          </div>
        </div>
        <aside className={styles.proofBox} aria-label="Prosessin kuvaus">
          <p className={styles.kicker}>Ostosignaalista tapaamiseen</p>
          <ol>{['Ostosignaali', 'Kohdeyritys', 'Yhteydenotto', 'Kvalifiointi', 'Seuraava askel'].map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}</li>)}</ol>
        </aside>
      </section>

      <section className={`${styles.shell} ${styles.section}`}>
        <div className={styles.sectionHead}>
          <div><p className={styles.kicker}>Toimintamalli</p><h2>Kuusi vaihetta, yksi seurattava prosessi.</h2></div>
        </div>
        <div className={styles.grid3}>
          {steps.map(([title, copy], index) => (
            <article className={styles.card} key={title}>
              <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.shell} ${styles.section}`}>
        <p className={styles.kicker}>Mitattavuus</p>
        <h2>Toiminta ja tulos erotellaan.</h2>
        <p className={styles.lead}>Viikkoraportti näyttää, mitä tehtiin, mitä vastauksia syntyi, mitkä tapaamiset kvalifioitiin ja mikä seuraava muutos tehdään.</p>
        <div className={styles.actions}>
          <Link className={`${styles.button} ${styles.buttonSignal}`} href="/growth/raportointi">Tutustu raportointiin</Link>
          <Link className={`${styles.button} ${styles.buttonGhost}`} href="/growth/roi-laskuri">Laske ROI</Link>
        </div>
      </section>
    </>
  );
}
