import type { Metadata } from 'next';
import Image from 'next/image';
import styles from './pilot.module.css';
import { growthPilot as gp } from '@/data/growth-pilot';
export const metadata: Metadata = {
 title: 'Growth Pilot – markkinointikumppanuus | GhoulHouse',
 description: 'Remonttiyrityksille: oma markkinointivastaava, 8 somejulkaisua/kk, Google-yritysprofiili ja kampanjasivu. 750 €/kk + ALV, vähintään 3 kk.',
 alternates: { canonical: '/growth-pilot' },
};
export default function GrowthPilot() {
 return <main data-growth-pilot="true" className={styles.page}>
  <header className={styles.header}><a href="/" aria-label="GhoulHouse – etusivu"><Image src="/ghoulhouse-logo.svg" alt="GhoulHouse" width={175} height={58} priority /></a><span>GROWTH PILOT / B2B</span></header>
  <section className={styles.hero}>
   <div><p className={styles.eyebrow}>REMONTTI- JA SANEERAUSYRITYKSILLE</p><h1>Hyvä työ<br/>pitää näkyä.</h1><p>Te keskitytte työmaihin. Me hoidamme sovitun markkinoinnin: sisältöjä, Google-yritysprofiilin ja kampanjasivun.</p></div>
   <div className={styles.offer}><p>MARKKINOINTIKUMPPANUUS</p><h2>{gp.monthlyPrice}<small> / kk + ALV</small></h2><p>{gp.minimumMonths} kk vähimmäiskausi · {gp.minimumPrice} + ALV yhteensä.</p><p>{gp.payment}</p><a className={styles.button} href="#kartoitus">{gp.ctaLabel} →</a><p className={styles.note}>Ei sitoumuksia. {gp.renewal}</p><p className={styles.note}><a href="/sopimusehdot/growth-pilot-v2">Kaupalliset ehdot V2</a></p></div>
  </section>
  <section className={styles.section}><h2>Mitä Growth Pilot sisältää?</h2><div className={styles.grid}>{gp.deliverables.map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div><p>{gp.extras}</p></section>
  <section className={styles.section} id="kartoitus"><h2>Maksuton markkinointikartoitus</h2><ol><li>Kerro yrityksestäsi ja tavoitteistasi.</li><li>Käymme läpi markkinointitarpeesi ilman sitoumuksia.</li><li>Saat kirjallisen tarjouksen ja sovimme asiakaskohtaiset ehdot ennen palvelun aloitusta.</li></ol><a className={styles.button} href={gp.contactHref}>{gp.ctaLabel} sähköpostitse →</a><p className={styles.note}>Yhteydenotto ei ole tilaus eikä käynnistä maksua.</p></section>
  <footer className={styles.footer}>GhoulHouse Oy · Y-tunnus 3651127-5 · <a href="mailto:hello@ghoulhouse.fi">hello@ghoulhouse.fi</a> · <a href="/tietosuoja">Tietosuoja</a> · <a href="/sopimusehdot/growth-pilot-v2">Kaupalliset ehdot V2</a><div id="gh-consent-inflow" className="ghInnerConsentSlot" /></footer>
  <div className={styles.sticky}><div><strong>{gp.monthlyPrice} / kk</strong><small>+ ALV · {gp.minimumMonths} kk min.</small></div><a className={styles.button} href="#kartoitus">Maksuton kartoitus →</a></div>
 </main>;
}
