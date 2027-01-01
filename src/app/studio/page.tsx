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
      <section className={styles.hero} aria-labelledby="studio-title">
        <p className={styles.eyebrow}>GhoulHouse Studio</p>
        <h1 id="studio-title">Hyvä työ pitää näkyä.</h1>
        <p className={styles.intro}>Visuaalista suunnittelua, verkkosivustoja ja sisältöjä yrityksille, jotka haluavat erottua selkeästi.</p>
        <a className={styles.cta} href="/#yhteys">Keskustellaan projektistasi</a>
      </section>
      <section className={styles.section} aria-labelledby="studio-services">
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
    </div>
  );
}
