import type { Metadata } from 'next';
import LeadForm from '@/components/LeadForm';
import { indexableRobots } from '@/lib/seo';
import styles from './page.module.css';

const title = 'Ulkoistettu markkinointi yritykselle – 750 €/kk | GhoulHouse';
const description =
  'Ulkoista markkinointi GhoulHouselle: oma markkinointivastaava, some ja Google-näkyvyyden kehittäminen. Joulukuun kampanja 750 €/kk + alv, 3 kk.';
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/markkinointikumppanuus' },
  robots: indexableRobots(),
  openGraph: { title, description, url: '/markkinointikumppanuus' },
};

// Offer and contact copy preserved from the current static production source.
// The shared Next form replaces the unavailable legacy /api/lead backend.
export default function MarketingPartnership() {
  return (
    <main id="main" className={styles.page}>
      <section className="clean-hero campaign-hero">
        <div className="wrap clean-hero-inner">
          <div>
            <div className="eyebrow">Joulukuun kampanja · 8.–31.12.2026</div>
            <h1>Ulkoistettu markkinointi. Keskity omaan työhösi.</h1>
            <p className="hero-copy">
              Saat oman markkinointivastaavan, jatkuvat sisällöt ja Google-näkyvyyden kehittämistä.
            </p>
            <div className="hero-actions">
              <a className="btn" href="#yhteys">
                Pyydä maksuton kartoitus
                <svg
                  className="ui-icon"
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </a>
            </div>
            <p className="hero-note">Ei sopimusvelvoitetta kartoituksessa.</p>
          </div>
          <div className="offer-panel">
            <span className="eyebrow">Markkinointikumppanuus</span>
            <strong>
              750 €<small> / kk + alv</small>
            </strong>
            <p>3 kuukautta · 2 250 € + alv</p>
            <div className="offer-divider"></div>
            <ul>
              <li>
                <svg
                  className="ui-icon"
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
                Oma markkinointivastaava
              </li>
              <li>
                <svg
                  className="ui-icon"
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
                90 päivän suunnitelma
              </li>
              <li>
                <svg
                  className="ui-icon"
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
                Säännöllinen sisällöntuotanto
              </li>
              <li>
                <svg
                  className="ui-icon"
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
                Kuukausittainen raportointi
              </li>
            </ul>
            <a href="#paketti" className="text-link">
              Katso tarkka palvelusisältö{' '}
              <svg
                className="ui-icon"
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section className="section package-section" id="paketti">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Palvelusisältö</div>
              <h2>Mitä markkinointikumppanuuteen kuuluu?</h2>
            </div>
            <p>
              Kolmen kuukauden määräaikainen kokonaisuus. Sopimuksen toimitukset ja aloitus
              vahvistetaan kirjallisesti.
            </p>
          </div>
          <div className="package-grid">
            <article>
              <svg
                className="feature-icon"
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="5" y="5" width="14" height="16" rx="2" />
                <rect x="9" y="3" width="6" height="4" rx="1" />
                <path d="M9 12h6M9 16h6" />
              </svg>
              <h3>Suunnitelma</h3>
              <p>
                Oma markkinointivastaava, 90 päivän suunnitelma ja kuukausittainen sisältökalenteri.
              </p>
            </article>
            <article>
              <svg
                className="feature-icon"
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5Z" />
                <path d="M8 10h8M8 14h5" />
              </svg>
              <h3>Sisällöntuotanto</h3>
              <p>
                8 alkuperäistä sisältökokonaisuutta kuukaudessa, enintään kaksi somekanavaa ja yksi
                korjauskierros per sisältö.
              </p>
            </article>
            <article>
              <svg
                className="feature-icon"
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
              <h3>Google-näkyvyys</h3>
              <p>Google-yritysprofiilin aloitusoptimointi ja kaksi päivitystä kuukaudessa.</p>
            </article>
            <article>
              <svg
                className="feature-icon"
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 3v18h18M7 16l5-5 4 4 5-7" />
              </svg>
              <h3>Seuranta ja kehitys</h3>
              <p>
                Asiakaspolun kartoitus, kehitysehdotukset, kuukausiraportti ja 30 minuutin
                seurantapalaveri.
              </p>
            </article>
          </div>
          <p className="package-note">
            Myyntisivu yhdelle palvelulle, WhatsApp-yhteydenotto ja sovittujen yhteydenottojen
            käsittely voidaan sisällyttää kirjallisesti vahvistettuun kokonaisuuteen. Laajemmat
            verkkosivustot, kuvauskäynnit ja maksettu mainonta sovitaan erikseen. Sopimus ei jatku
            automaattisesti. Tiettyä hakusijoitusta tai liidimäärää ei taata.
          </p>
        </div>
      </section>
      <section id="toimintamalli" className="section process-section">
        <div className="wrap">
          <div className="eyebrow">Yhteistyö</div>
          <h2>Näin yhteistyö etenee.</h2>
          <div className="process-grid">
            <article>
              <svg
                className="feature-icon"
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
              <span className="step-index">01</span>
              <h3>Kartoitus</h3>
              <p>Selvitämme tavoitteet ja nykytilanteen.</p>
            </article>
            <article>
              <svg
                className="feature-icon"
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="5" y="5" width="14" height="16" rx="2" />
                <rect x="9" y="3" width="6" height="4" rx="1" />
                <path d="M9 12h6M9 16h6" />
              </svg>
              <span className="step-index">02</span>
              <h3>Suunnitelma</h3>
              <p>Sovimme palvelut, kanavat ja toimitukset.</p>
            </article>
            <article>
              <svg
                className="feature-icon"
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />
              </svg>
              <span className="step-index">03</span>
              <h3>Toteutus</h3>
              <p>Hoidamme sovitut markkinointitoimenpiteet.</p>
            </article>
            <article>
              <svg
                className="feature-icon"
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 3v18h18M7 16l5-5 4 4 5-7" />
              </svg>
              <span className="step-index">04</span>
              <h3>Seuranta</h3>
              <p>Raportoimme tulokset ja sovimme jatkosta.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section faq-section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Tietoa yhteistyöstä</div>
            <h2>Usein kysyttyä.</h2>
          </div>
          <div className="faq">
            <details>
              <summary>Kenelle palvelu sopii?</summary>
              <p>
                Erityisesti rakennus-, remontointi-, LVI-, sähkö- ja muille paikallisille
                palveluyrityksille.
              </p>
            </details>
            <details>
              <summary>Tarvitseeko minun tuottaa itse sisältöä?</summary>
              <p>
                Toimitat meille yrityksesi aidot kuvat ja tiedot. Suunnittelemme, kirjoitamme ja
                viimeistelemme sovitut julkaisut.
              </p>
            </details>
            <details>
              <summary>Sisältyvätkö verkkosivut tai mainosbudjetti hintaan?</summary>
              <p>
                Kampanjassa voidaan sopia yhdelle palvelulle myyntisivu, WhatsApp-yhteydenotto ja
                yhteydenottojen välitys. Laajemmat verkkosivustot, kuvauskäynnit, mainonnan hallinta
                ja mainosbudjetit sovitaan erikseen. Tarkka toimitussisältö vahvistetaan
                kirjallisessa tarjouksessa.
              </p>
            </details>
            <details>
              <summary>Onko maksuton kartoitus sitova?</summary>
              <p>Ei. Kartoituksessa selvitetään, onko yhteistyö tarkoituksenmukaista.</p>
            </details>
            <details>
              <summary>Taataanko tietty määrä tarjouspyyntöjä?</summary>
              <p>
                Ei. Sovitut markkinointitoimenpiteet toteutetaan ja kehitystä seurataan, mutta
                tiettyä myyntitulosta ei taata.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section id="yhteys" className="section contact-section">
        <div className="wrap split contact-grid">
          <div>
            <div className="eyebrow">Yhteydenotto</div>
            <h2>Selvitetään, mitä yrityksesi tarvitsee.</h2>
            <p className="lead-copy">
              Maksuton kartoitus antaa arvion nykytilanteesta ja kolme konkreettista
              kehityskohdetta. Ei sopimusvelvoitetta.
            </p>
            <div className="direct-contact">
              <a
                className="btn alt whatsapp-inline"
                href="https://wa.me/message/DJTG6ZBCZXXEF1"
                target="_blank"
                rel="noopener noreferrer"
                data-whatsapp="contact"
              >
                <svg
                  className="ui-icon"
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5Z" />
                  <path d="M8 10h8M8 14h5" />
                </svg>
                <span>Keskustele WhatsAppissa</span>
              </a>
              <div className="contact-details">
                <a href="tel:+358458767881">
                  <svg
                    className="ui-icon"
                    aria-hidden="true"
                    focusable="false"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2A17.9 17.9 0 0 1 12 19.1a18 18 0 0 1-5.5-5.6A17.9 17.9 0 0 1 3.2 5.7 2 2 0 0 1 5.2 3.5h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 2l-1.3 1.3a14 14 0 0 0 4.7 4.7l1.3-1.3a2 2 0 0 1 2-.6l3 .5a2 2 0 0 1 2.2 2.1Z" />
                  </svg>
                  045 876 7881
                </a>
                <a href="mailto:hello@ghoulhouse.fi">
                  <svg
                    className="ui-icon"
                    aria-hidden="true"
                    focusable="false"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  hello@ghoulhouse.fi
                </a>
              </div>
            </div>
          </div>
          <LeadForm mode="proposal" inquiryContext="marketing-partnership" />
        </div>
      </section>
    </main>
  );
}
