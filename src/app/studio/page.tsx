import type { Metadata } from 'next';
import styles from './studio.module.css';
import { cookies } from 'next/headers';
import { studioReceiptStatus, studioProductionReady, STUDIO_RECEIPT_COOKIE } from '@/lib/studio-receipt';

export const metadata: Metadata = {
  title: 'GhoulHouse Studio',
  description: 'Visuaalista suunnittelua, verkkosivustoja ja sisältöjä yrityksille.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/studio' },
  openGraph: { title: 'GhoulHouse Studio', description: 'Visuaalista suunnittelua, verkkosivustoja ja sisältöjä yrityksille.', url: 'https://ghoulhouse.fi/studio', siteName: 'GhoulHouse', locale: 'fi_FI', type: 'website', images: [{ url: 'https://ghoulhouse.fi/studio/opengraph-image', width: 1200, height: 630, alt: 'GhoulHouse Studio — Hyvä työ pitää näkyä.' }] },
  twitter: { card: 'summary_large_image', title: 'GhoulHouse Studio', images: ['https://ghoulhouse.fi/studio/opengraph-image'] },
};

const services = [
  { title: 'Visuaalinen suunnittelu', description: 'Selkeä visuaalinen identiteetti ja johdonmukaiset brändimateriaalit.' },
  { title: 'Verkkosivustot', description: 'Responsiiviset verkkosivustot, joissa sisältö ja käyttökokemus tukevat yhteydenottoja.' },
  { title: 'Sisällöntuotanto', description: 'Yrityksen viestiä tukevat visuaaliset ja digitaaliset sisällöt.' },
];

export default async function StudioPage({ searchParams }: { searchParams: Promise<{ lead?: string }> }) {
  const { lead } = await searchParams;
  const status = studioReceiptStatus((await cookies()).get(STUDIO_RECEIPT_COOKIE)?.value);
  const preview = process.env.VERCEL_ENV !== 'production';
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
      <section className={styles.section} aria-labelledby="studio-core-title">
        <p className={styles.eyebrow}>Studio / Palvelukokonaisuus</p>
        <h2 id="studio-core-title">Studio Core</h2>
        <p className={styles.price}>990 € / kk + ALV</p>
        <p>Vähintään 3 kuukautta. Tarkka toimitussisältö, vastuut ja aikataulu vahvistetaan kirjallisesti ennen aloitusta. Ei tulostakuuta.</p>
        <a className={styles.cta} href="#yhteys">Keskustellaan Studio Coresta</a>
      </section>
      <section id="prosessi" className={styles.section} aria-labelledby="studio-process">
        <h2 id="studio-process">Ideasta toteutukseen.</h2>
        <ol className={styles.process}><li><strong>Kartoitus</strong><p>Määritämme tavoitteet ja tarpeet.</p></li><li><strong>Suunnittelu</strong><p>Sovimme sisällön, laajuuden ja aikataulun.</p></li><li><strong>Toteutus</strong><p>Viimeistelemme sovitun kokonaisuuden yhdessä.</p></li></ol>
      </section>
      <section id="yhteys" className={styles.contact} aria-labelledby="studio-contact">
        <h2 id="studio-contact">Tehdään työsi näkyväksi.</h2>
        <p>Ota yhteyttä ja kerro, mitä haluat toteuttaa.</p>
        {(preview || studioProductionReady()) ? (
          <form action="/api/studio/leads" method="post" className={styles.form}>
            {status === 'received' && lead === 'received' && <p role="status" className={styles.status}>Kiitos! Yhteydenottopyyntösi vastaanotto on vahvistettu. Tämä ei ole kalenterivaraus.</p>}
            {status === 'preview' && lead === 'preview' && <p role="status" className={styles.status}>Testitila: tietoja ei lähetetty eikä tallennettu OS:ään. Ei oikeaa yhteydenottopyyntöä.</p>}
            {lead === 'received' && status !== 'received' && <p role="status" className={styles.status}>Vastaanottoa ei voida vahvistaa tällä sivulla. Linkki ei ole todiste lähetyksestä.</p>}
            {preview && <p className={styles.status}>Eristetty Preview. Käytä vain keksittyjä testitietoja. Lomaketta ei toimiteta tuotantoon. Vastaanoton testitila säilyy enintään 10 minuuttia väliaikaisessa HttpOnly-evästeessä, ei lomakkeen sisältöä.</p>}
            {lead && !['received', 'preview'].includes(lead) && <p role="alert" className={styles.status}>Lähetys ei onnistunut. Tarkista tiedot tai yritä myöhemmin.</p>}
            <label htmlFor="studio-service">Mistä olet kiinnostunut? *</label>
            <select id="studio-service" name="service" required defaultValue=""><option value="" disabled>Valitse palvelu</option><option value="websites">Verkkosivustot</option><option value="social">Visuaalinen suunnittelu ja sisällöt</option><option value="seo">Verkkosivujen näkyvyys / SEO</option></select>
            <label htmlFor="studio-company">Yritys *</label>
            <input id="studio-company" name="company" required maxLength={120} autoComplete="organization"/>
            <label htmlFor="studio-name">Nimi *</label>
            <input id="studio-name" name="name" required maxLength={120} autoComplete="name"/>
            <label htmlFor="studio-email">Sähköposti *</label>
            <input id="studio-email" name="email" type="email" required maxLength={254} autoComplete="email"/>
            <label htmlFor="studio-profile">Verkkosivu (valinnainen; SEO-arviossa pakollinen)</label>
            <input id="studio-profile" name="profile" maxLength={300} autoComplete="url"/>
            <label htmlFor="studio-message">Kerro projektistasi (valinnainen)</label>
            <textarea id="studio-message" name="message" rows={5} maxLength={1200}/>
            <div className={styles.trap} aria-hidden="true"><label htmlFor="studio-fax">Jätä tyhjäksi</label><input id="studio-fax" name="fax" tabIndex={-1} autoComplete="off"/></div>
            <p>Tähdellä merkityt kentät ovat pakollisia. Käsittelemme tiedot yhteydenottopyyntösi hoitamiseksi. <a href="/tietosuoja">Tietosuoja</a>.</p>
            <button type="submit" className={styles.cta}>Lähetä yhteydenottopyyntö</button>
          </form>
        ) : <a className={styles.cta} href="mailto:hello@ghoulhouse.fi">Ota yhteyttä sähköpostilla</a>}
      </section>
      </main>
      <div id="gh-consent-inflow" className="ghConsentSlot" />
      <footer className={styles.footer}><span>GhoulHouse Studio · Ghoulhouse Oy</span><a href="/tietosuoja">Tietosuoja</a><a href="/">GhoulHouse.fi</a></footer>
    </div>
  );
}
