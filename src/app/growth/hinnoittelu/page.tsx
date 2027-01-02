import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../growth.module.css';

export const metadata: Metadata = { title: 'Hinnoittelu', description: 'Growth Pilot ja Studio + Growth -palvelujen hinnat.', alternates: { canonical: '/hinnoittelu' } };

export default function Pricing() {
  return (
    <section className={`${styles.shell} ${styles.section}`}>
      <p className={styles.kicker}>Hinnoittelu</p>
      <h1>Selkeä kuukausitoimitus.</h1>
      <div className={styles.priceGrid} style={{ marginTop: 40 }}>
        <article className={styles.priceCard}>
          <p className={styles.kicker}>Growth Pilot</p>
          <p className={styles.price}>1 500 €</p>
          <p className={styles.vat}>kuukaudessa, ilman arvonlisäveroa</p>
          <ul><li>Kuuden vaiheen toimintamallin pilotointi</li><li>Ihanneasiakkaiden ja ostosignaalien rajaus</li><li>Personoidut yhteydenotot ja kvalifiointi</li><li>Viikkoraportointi</li></ul>
          <Link className={`${styles.button} ${styles.buttonSignal}`} href="/growth/kartoitus">Pyydä kartoitus</Link>
        </article>
        <article className={`${styles.priceCard} ${styles.priceCardFeatured}`}>
          <p className={styles.kicker}>Studio + Growth</p>
          <p className={styles.price}>2 490 €</p>
          <p className={styles.vat}>kuukaudessa, ilman arvonlisäveroa</p>
          <ul><li>Growth Pilot -toimitussisältö</li><li>Studio-tuotannon yhteensovitus</li><li>Yhteinen viesti- ja tapaamisprosessi</li><li>Laajempi viikkokatselmus</li></ul>
          <Link className={`${styles.button} ${styles.buttonSignal}`} href="/growth/kartoitus">Pyydä kartoitus</Link>
        </article>
      </div>
      <p className={styles.note} style={{ marginTop: 24 }}>Sopimuskausi, toimitusscope ja mahdolliset lisäkustannukset vahvistetaan kirjallisesti ennen aloitusta. Sivustolla ei anneta tapaamis- tai tulos­takuuta.</p>
    </section>
  );
}
