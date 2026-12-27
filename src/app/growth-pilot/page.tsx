import type { Metadata } from 'next';
import styles from './pilot.module.css';

export const metadata: Metadata = {
  title: 'Growth Pilot – markkinointikumppanuus | GhoulHouse',
  description: 'Remonttiyrityksille: 8 sisältöä kuukaudessa, Google-yritysprofiilin hoito ja raportointi. 750 € + ALV/kk.',
  alternates: { canonical: '/growth-pilot' },
};
const checkout = 'https://buy.stripe.com/fZuaEXci0dPx1a56yTenS00';
const deliverables = [
  ['01','8 sisältöä kuukaudessa','Suunnittelu, tekstit ja visuaalinen toteutus omista työmaakuvistanne.'],
  ['02','Enintään kaksi kanavaa','Julkaisujen ajastus tai julkaiseminen sovituissa kanavissa.'],
  ['03','Google-yritysprofiili','Yritystietojen ylläpito ja näkyvyyden kehittäminen.'],
  ['04','Kuukausiraportti','Yhteenveto toimituksista ja näkyvyyden kehityksestä.'],
];
export default function GrowthPilot() {
 return <main data-growth-pilot="true" className={styles.page}>
  <header className={styles.header}><a href="/" aria-label="GhoulHouse – etusivu"><img src="/ghoulhouse-logo.svg" alt="GhoulHouse" width="175" height="58" /></a><span>GROWTH PILOT / B2B</span></header>
  <section className={styles.hero}>
   <div><p className={styles.eyebrow}>REMONTTI- JA SANEERAUSYRITYKSILLE</p><h1>Hyvä työ<br/>pitää näkyä.</h1><p>Te keskitytte työmaihin. Me hoidamme sisällöt, julkaisut ja Google-yritysprofiilin.</p></div>
   <div className={styles.offer}><p>MARKKINOINTIKUMPPANUUS</p><h2>750 €<small> / kk + ALV</small></h2><p>3 kk vähimmäiskausi · 2 250 € + ALV yhteensä. Kuukausiveloitus etukäteen.</p><a className={styles.button} href={checkout}>Siirry tilaukseen →</a><p className={styles.note}><a style={{color:"inherit",textDecoration:"underline"}} href="/sopimusehdot">Tutustu sopimusehtoihin</a></p><p className={styles.note}>Yritysasiakkaille. Turvallinen maksu Stripessä. Vähimmäiskauden jälkeen sopimus jatkuu toistaiseksi, 1 kk kirjallinen irtisanomisaika.</p></div>
  </section>
  <section className={styles.section}><h2>Mitä saat joka kuukausi?</h2><div className={styles.grid}>{deliverables.map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div><p>8 sisältöä yhteensä, ei kanavaa kohden. Kuvauspalvelut, verkkosivut ja maksettu mainonta eivät sisälly hintaan.</p></section>
  <section className={styles.section}><h2>Näin aloitetaan</h2><ol><li>Tilaa palvelu ja maksa ensimmäinen kuukausi.</li><li>Toimita yritystiedot, käyttöoikeudet ja työmaakuvat.</li><li>Hyväksy sisällöt. Me hoidamme julkaisut ja raportoinnin.</li></ol><p>Palvelu ei sisällä myynti- tai liidimäärätakuuta.</p><a className={styles.button} href={checkout}>Siirry tilaukseen →</a><p className={styles.note}><a style={{color:"inherit",textDecoration:"underline"}} href="/sopimusehdot">Tutustu sopimusehtoihin</a></p></section>
  <footer className={styles.footer}>GhoulHouse Oy · Y-tunnus 3651127-5 · <a href="mailto:hello@ghoulhouse.fi">hello@ghoulhouse.fi</a> · <a href="/tietosuoja">Tietosuoja</a> · <a href="/sopimusehdot">Sopimusehdot</a><div id="gh-consent-inflow" className="ghInnerConsentSlot" /></footer>
  <div className={styles.sticky}><div><strong>750 € / kk</strong><small>+ ALV · 3 kk min.</small></div><a className={styles.button} href={checkout}>Tilaa →</a></div>
 </main>;
}
