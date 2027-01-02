import type { Metadata } from 'next';
import styles from '../growth.module.css';

export const metadata: Metadata = {
  title: 'Tietosuoja',
  description: 'Growth by GhoulHouse -sivuston ja kartoituspyyntöjen tietosuojakäsittely.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/tietosuoja' },
};

export default function Privacy() {
  return (
    <section className={`${styles.shell} ${styles.section}`}>
      <p className={styles.kicker}>Growth by GhoulHouse / Tietosuoja</p>
      <h1>Henkilötietojen käsittely.</h1>
      <div style={{ maxWidth: 800, marginTop: 32, lineHeight: 1.75 }}>
        <h2>Rekisterinpitäjä</h2>
        <p>GhoulHouse Oy, Y-tunnus 3651127-5, hello@ghoulhouse.fi.</p>
        <h2>Mihin tietoja käytetään</h2>
        <p>Kartoituspyynnössä annetut yhteystiedot ja yritystiedot käytetään pyyntöön vastaamiseen ja palvelun soveltuvuuden arviointiin.</p>
        <h2>Käsittelyperuste</h2>
        <p>Sopimusta edeltävät toimet ja rekisterinpitäjän oikeutettu etu asiakaspalvelussa. Markkinointiviestintään tarvitaan soveltuva oikeusperuste tai suostumus.</p>
        <h2>Säilytys ja luovutus</h2>
        <p>Tietoja säilytetään vain tarpeellisen ajan. Käsittelyssä voidaan käyttää GhoulHousen tunnistettua Vercel-, Supabase- ja ilmoitusinfrastruktuuria. Tietoja ei myydä.</p>
        <h2>Oikeutesi</h2>
        <p>Voit pyytää pääsyn, oikaisun, poiston tai käsittelyn rajoittamisen osoitteesta hello@ghoulhouse.fi. Reklamoinnista valitus voidaan tehdä tietosuojavaltuutetulle.</p>
      </div>
    </section>
  );
}
