import Image from "next/image";
import BookingNextStep from "@/components/BookingNextStep";
import { bookingConfig } from "@/commercial/booking";
import StudioInquiryForm from '@/components/StudioInquiryForm';
import BookingCTA from '@/components/BookingCTA';
import { monthlyPrice } from '@/commercial/catalog';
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
        <a className={styles.brand} href="/studio" aria-label="GhoulHouse Studio etusivu"><Image src="/brand/ghoulhouse-horizontal.svg" alt="" width={180} height={46} unoptimized/><span>Studio</span></a>
        <nav aria-label="Studio-navigaatio"><a href="#palvelut">Palvelut</a><a href="#prosessi">Prosessi</a><a href="#yhteys">Yhteys</a></nav>
      </header>
      <main id="studio-main" tabIndex={-1}>
      <section className={styles.hero} aria-labelledby="studio-title">
        <p className={styles.eyebrow}>GhoulHouse Studio</p>
        <h1 id="studio-title">Hyvä työ pitää näkyä.</h1>
        <p className={styles.intro}>Visuaalista suunnittelua, verkkosivustoja ja sisältöjä yrityksille, jotka haluavat erottua selkeästi.</p>
        <BookingCTA productCode="STUDIO_CORE" label="Keskustellaan projektistasi" />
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
        <p className={styles.price}>{monthlyPrice('STUDIO_CORE')} € / kk + ALV</p>
        <p>Vähintään 3 kuukautta. Kuukausittain etukäteen, 7 vrk netto. 8 sisältöä yhteensä kuukaudessa, enintään kaksi kanavaa, sisältösuunnitelma, kanavahallinta, yksi koottu korjauskierros ja kuukausiraportti. Kampanjasivu, jatkuva Google-yritysprofiilin hoito, mainosbudjetti ja erillinen kuvaus eivät sisälly. Ei tulostakuuta.</p>
        <BookingCTA productCode="STUDIO_CORE" label="Keskustellaan Studio Coresta" />
      </section>
      <section id="prosessi" className={styles.section} aria-labelledby="studio-process">
        <h2 id="studio-process">Ideasta toteutukseen.</h2>
        <ol className={styles.process}><li><strong>Kartoitus</strong><p>Määritämme tavoitteet ja tarpeet.</p></li><li><strong>Suunnittelu</strong><p>Sovimme sisällön, laajuuden ja aikataulun.</p></li><li><strong>Toteutus</strong><p>Viimeistelemme sovitun kokonaisuuden yhdessä.</p></li></ol>
      </section>
      <section id="yhteys" className={styles.contact} aria-labelledby="studio-contact">
        <h2 id="studio-contact">Tehdään työsi näkyväksi.</h2>
        <p>Ota yhteyttä ja kerro, mitä haluat toteuttaa.</p>
        {(preview || studioProductionReady()) ? (
          <><StudioInquiryForm lead={lead} status={status} preview={preview} /><BookingNextStep booking={bookingConfig(studioProductionReady())} receipt={status === "received" && lead === "received" ? "received" : status === "preview" && lead === "preview" ? "preview" : null}/></>
        ) : <a className={styles.cta} href="mailto:hello@ghoulhouse.fi">Ota yhteyttä sähköpostilla</a>}
      </section>
      </main>
      <div id="gh-consent-inflow" className="ghConsentSlot" />
      <footer className={styles.footer}><span>GhoulHouse Studio · Ghoulhouse Oy</span><a href="/tietosuoja">Tietosuoja</a><a href="/">GhoulHouse.fi</a></footer>
    </div>
  );
}
