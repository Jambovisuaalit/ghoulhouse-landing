import type { Metadata } from 'next';
import styles from './studio.module.css';

export const metadata: Metadata = {
  title: 'GhoulHouse Studio',
  description: 'Visuaalista suunnittelua, verkkosivustoja ja sisältöjä yrityksille.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/studio' },
  openGraph: null,
  twitter: null,
};

const services = [
  { title: 'Visuaalinen suunnittelu', description: 'Selkeä visuaalinen identiteetti ja johdonmukaiset brändimateriaalit.' },
  { title: 'Verkkosivustot', description: 'Responsiiviset verkkosivustot, joissa sisältö ja käyttökokemus tukevat yhteydenottoja.' },
  { title: 'Sisällöntuotanto', description: 'Yrityksen viestiä tukevat visuaaliset ja digitaaliset sisällöt.' },
];

export default function StudioPage() {
  return (
    <div className={styles.studio}>
      <a className={styles.skip} href="#studio-main">Siirry pääsisältöön</a>
      <header className={styles.header}>
        <a className={styles.brand} href="/studio">GhoulHouse Studio</a>
        <nav aria-label="Studio-navigaatio"><a href="#palvelut">Palvelut</a><a href="#prosessi">Prosessi</a><a href="#yhteys">Yhteys</a></nav>
      </header>
      <main id="studio-main" tabIndex={-1}>
      <section className={styles.hero} aria-labelledby="studio-title">
        <p className={styles.eyebrow}>GhoulHouse Studio</p>
        <h1 id="studio-title">Hyvä työ pitää näkyä.</h1>
        <p className={styles.intro}>Visuaalista suunnittelua, verkkosivustoja ja sisältöjä yrityksille, jotka haluavat erottua selkeästi.</p>
        <a className={styles.cta} href="#yhteys">Keskustellaan projektistasi</a>
      </section>
      <section id="palvelut" className={styles.section} aria-labelledby="studio-services">
        <h2 id="studio-services">Mitä teemme.</h2>
        <div className={styles.services}>
          {services.map((service, index) => (
            <article key={service.title} className={styles.service}>
              <span className={styles.eyebrow}>{String(index + 1).padStart(2, '0')}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="prosessi" className={styles.section} aria-labelledby="studio-process">
        <h2 id="studio-process">Ideasta toteutukseen.</h2>
        <ol className={styles.process}><li><strong>Kartoitus</strong><p>Määritämme tavoitteet ja tarpeet.</p></li><li><strong>Suunnittelu</strong><p>Sovimme sisällön, laajuuden ja aikataulun.</p></li><li><strong>Toteutus</strong><p>Viimeistelemme sovitun kokonaisuuden yhdessä.</p></li></ol>
      </section>
      <section id="yhteys" className={styles.contact} aria-labelledby="studio-contact">
        <h2 id="studio-contact">Tehdään työsi näkyväksi.</h2>
        <p>Ota yhteyttä ja kerro, mitä haluat toteuttaa.</p>
        <a className={styles.cta} href="/#yhteys">Avaa yhteydenottolomake</a>
      </section>
      </main>
      <div id="gh-consent-inflow" className="ghConsentSlot" />
      <footer className={styles.footer}><span>GhoulHouse Studio · Ghoulhouse Oy</span><a href="/tietosuoja">Tietosuoja</a><a href="/">GhoulHouse.fi</a></footer>
    </div>
  );
}
