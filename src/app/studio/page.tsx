import type { Metadata } from 'next';
import Image from 'next/image';
import StudioContactForm from './StudioContactForm';
import { isStudioLive, isStudioPreview, isStudioPricingReview } from '@/lib/studio-preview';
import styles from './studio.module.css';

export const metadata: Metadata = {
  title: 'GhoulHouse Studio | Brändit, verkkosivustot ja sisältö',
  description: 'Visuaalista suunnittelua, verkkosivustoja ja sisältöjä suomalaisille B2B-yrityksille.',
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: 'https://ghoulhouse.fi/studio' },
  openGraph: null,
  twitter: null,
  ...(isStudioPricingReview() ? { icons: { icon: [{ url: '/api/studio/master/favicon', type: 'image/svg+xml' }] } } : {}),
};

const services = [
  { title: 'Visuaalinen suunnittelu', description: 'Selkeä identiteetti ja johdonmukaiset brändimateriaalit. Toteutuksen sisältö ja laajuus sovitaan projektikohtaisesti.' },
  { title: 'Verkkosivustot', description: 'Responsiiviset verkkosivustot, joissa sisältö, saavutettavuus ja yhteydenottopolku tukevat samaa tavoitetta.' },
  { title: 'Sisällöntuotanto', description: 'Yrityksen viestiä tukevat visuaaliset ja digitaaliset sisällöt, suunnitelma ja johdonmukainen julkaisurytmi.' },
];

export default async function StudioPage({ searchParams }: { searchParams: Promise<{ lead?: string }> }) {
  const { lead } = await searchParams;
  const preview = isStudioPreview();
  const live = isStudioLive();
  const pricingReview = isStudioPricingReview();
  return (
    <div className={styles.studio} data-studio-preview={preview ? 'true' : undefined}>
      <a className={styles.skip} href="#studio-main">Siirry pääsisältöön</a>
      <header className={styles.header}>
        <a className={styles.brand} href="/studio" aria-label="GhoulHouse Studio – etusivu">
          {preview ? <Image className={styles.masterLogo} src="/api/studio/master/horizontal" alt="" width={523} height={134} priority unoptimized/> : <span>GhoulHouse</span>}
          <span className={styles.brandStudio}>Studio</span>
        </a>
        <nav aria-label="Studio-navigaatio"><a href="#palvelut">Palvelut</a><a href="#tyot">Työt</a><a href="#studio-core">Studio Core</a><a href="#yhteys">Yhteys</a></nav>
      </header>
      {preview && <p className={styles.previewNotice}>Yksityinen esikatselu / Ei tilausta, kontaktointia tai tietojen tallennusta.</p>}
      <main id="studio-main" tabIndex={-1}>
      <section className={styles.hero} aria-labelledby="studio-title">
        <div>
          <p className={styles.eyebrow}>GhoulHouse Studio / Luova kumppani</p>
          <h1 id="studio-title">Hyvä työ pitää näkyä.</h1>
          <p className={styles.intro}>Brändit, verkkosivustot ja sisältö, jotka tekevät yrityksesi osaamisesta ymmärrettävää ja yhteydenotosta helppoa.</p>
          <a className={styles.cta} href="#yhteys">Keskustellaan projektistasi <span aria-hidden="true">↗</span></a>
        </div>
        <div className={styles.editorialArt} aria-hidden="true">
          <div className={styles.artLabel}>GH / STUDIO<br/>01 — 03</div>
          <div className={styles.artGrid}><div/><div/><div/><div/></div>
          <div className={styles.artSignature}>SUUNTA.<br/>SISÄLTÖ.<br/>TOIMITUS.</div>
        </div>
      </section>
      <section id="palvelut" className={styles.section} aria-labelledby="studio-services">
        <p className={styles.eyebrow}>01 / Palvelut</p>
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
      <section id="tyot" className={styles.work} aria-labelledby="studio-work">
        <div>
          <p className={styles.eyebrow}>02 / Työt ja konseptit</p>
          <h2 id="studio-work">Työn laatu ratkaisee.</h2>
        </div>
        <div>
          <p>Suunnittelemme ja toteutamme verkkosivustoja, brändi-ilmeitä ja asiakkaan yhteydenottopolkuja. Julkaisemme tunnistettavia asiakastöitä vain erillisellä luvalla.</p>
          <a className={styles.textLink} href="#prosessi">Tutustu toimintamalliimme <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section id="studio-core" className={styles.package} aria-labelledby="studio-package">
        <div>
          <p className={styles.eyebrow}>03 / Kuukausipalvelu</p>
          <h2 id="studio-package">Studio Core.</h2>
          <p>Johdonmukainen sisältöprosessi yritykselle, jolla on tarve näkyä säännöllisesti.</p>
          {pricingReview && <div className={styles.price}><strong>990 €</strong><span>/ kk + alv</span><p>Vähintään 3 kk, 2 970 € + alv. Kuukausittain etukäteen, 7 vrk netto.</p><small>Katselmusluonnos – ei tilattavissa ennen hyväksyttyä katalogia ja toimitusvalmiutta.</small></div>}
          {!pricingReview && <p>Pyydä sisältö- ja hinnoitteluehdotus kartoituksessa.</p>}
          <a className={styles.cta} href="#yhteys">Kartoitetaan tarve <span aria-hidden="true">↗</span></a>
        </div>
        <div>
          <h3>Sisältää</h3>
          <ul className={styles.scope}>
            <li>8 sisältöjulkaisua kuukaudessa</li>
            <li>Enintään kaksi sovittua kanavaa</li>
            <li>Sisältösuunnitelma, tekstit ja visuaalinen toteutus</li>
            <li>Hyväksyttyjen sisältöjen ajastus ja julkaisu</li>
            <li>Yksi koottu korjauskierros ja kuukausiraportti</li>
          </ul>
          <p className={styles.exclusions}>Kampanjasivu, Google-yritysprofiilin hallinta, media- tai mainosbudjetti, erillinen kuvaus ja lisäpalvelut eivät sisälly. Ei tulostakuuta. Sisältö ja aineistot sovitaan kirjallisesti ennen aloitusta.</p>
        </div>
      </section>
      <section id="prosessi" className={styles.section} aria-labelledby="studio-process">
        <p className={styles.eyebrow}>04 / Toimintamalli</p>
        <h2 id="studio-process">Ideasta toteutukseen.</h2>
        <ol className={styles.process}><li><strong>Kartoitus</strong><p>Määritämme tavoitteet ja tarpeet.</p></li><li><strong>Suunnittelu</strong><p>Sovimme sisällön, laajuuden ja aikataulun.</p></li><li><strong>Toteutus</strong><p>Viimeistelemme sovitun kokonaisuuden yhdessä ja hyväksytämme sen ennen julkaisua.</p></li></ol>
      </section>
      <section id="yhteys" className={styles.contact} aria-labelledby="studio-contact">
        <div>
          <p className={styles.eyebrow}>05 / Yhteys</p>
          <h2 id="studio-contact">Tehdään työsi näkyväksi.</h2>
          <p>Kerro lyhyesti, mitä haluat toteuttaa ja mikä on tärkein tavoitteesi.</p>
          {preview && <p className={styles.previewText}>Testitila: voit kokeilla yhteydenottopolkua käyttämällä vain synteettisiä tietoja. Emme lähetä tai tallenna tietoja tähän esikatseluun.</p>}
        </div>
        <div>
          {lead && !(preview && lead === 'preview') && <p role="alert" className={styles.status}>Vastaanottoa ei vahvistettu tässä näkymässä. Tarkista tiedot tai yritä myöhemmin.</p>}
          {preview && lead === 'preview' && <p role="status" className={styles.status}>Esikatselutila. Oikeaa yhteydenottopyyntöä ei lähetetä eikä tallenneta.</p>}
          {preview || live ? <StudioContactForm preview={preview}/> : <a className={styles.cta} href="mailto:hello@ghoulhouse.fi">Ota yhteyttä sähköpostilla</a>}
        </div>
      </section>
      </main>
      <div id="gh-consent-inflow" className="ghConsentSlot" />
      <footer className={styles.footer}><span>GhoulHouse Studio / GhoulHouse Oy</span><span>3651127-5</span><a href="/tietosuoja">Tietosuoja</a><a href="/">GhoulHouse.fi</a></footer>
    </div>
  );
}
