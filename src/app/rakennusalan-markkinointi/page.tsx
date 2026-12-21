import type { Metadata } from 'next';
import Link from 'next/link';
import LeadForm from '@/components/LeadForm';
import { indexableRobots } from '@/lib/seo';
import styles from './page.module.css';

const title = 'Rakennusalan markkinointi | GhoulHouse Helsinki';
const description =
  'Markkinointia rakennus-, remontti-, LVI- ja sähköyrityksille. Some, verkkosivut ja Google-näkyvyys. Pyydä maksuton kartoitus GhoulHouselta.';
const whatsapp = 'https://wa.me/message/DJTG6ZBCZXXEF1';
const benefits =
  'Saat maksuttomassa kartoituksessa arvion nykytilanteestasi ja kolme konkreettista kehityskohdetta.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/rakennusalan-markkinointi' },
  robots: indexableRobots(),
  openGraph: { title, description, url: '/rakennusalan-markkinointi' },
};

const industries = [
  [
    '01',
    'Rakennusliikkeet',
    'Kerro, millaisiin hankkeisiin olet oikea tekijä.',
    'Uudisrakentaminen, korjausrakentaminen ja aliurakointi palvelevat erilaisia tilaajia. Tehdään selväksi, mitä toteutat, kenelle työskentelet ja millaista osaamista hankkeeseen tuot. Työn vaiheista ja luvallisista kohdekuvista rakennetaan sisältöä vahvistamiesi faktojen pohjalta.',
  ],
  [
    '02',
    'Remonttiyritykset',
    'Auta asiakasta hahmottamaan tuleva remontti.',
    'Remonttia suunnittelevaa kiinnostavat työn sisältö, eteneminen ja yhteistyön alku. Selkeät palvelukuvaukset ja omista kohteista tehdyt julkaisut avaavat tekemistäsi. Ennen–jälkeen-kuvia käytetään vain aidoista, samaa kohdetta kuvaavista aineistoista ja tarvittavilla julkaisuluvilla.',
  ],
  [
    '03',
    'LVI-yritykset',
    'Tee teknisestä työstä ymmärrettävää.',
    'LVI-asennusten arvo ei aina näy valokuvasta ulkopuoliselle. Kerrotaan, mitä tehtiin, mihin tarpeeseen työ vastasi ja mitä asiakkaan kannattaa tietää palvelusta. Sinä vahvistat tekniset tiedot, me autamme muotoilemaan ne luettavaksi sisällöksi.',
  ],
  [
    '04',
    'Sähköyritykset',
    'Palvelut ja osaaminen helposti löydettäviksi.',
    'Asiakkaan pitää tunnistaa nopeasti, tarjoatko juuri hänen tarvitsemaansa sähköalan palvelua. Jäsennämme vahvistamasi palvelut ja yritystiedot selkeiksi kuvauksiksi. Pätevyys-, turvallisuus- ja muut tekniset väitteet julkaistaan vain tarkistettujen tietojen perusteella.',
  ],
] as const;

const services = [
  {
    title: 'Ulkoistettu markkinointi',
    lead: 'Yhteinen suunta ja nimetty vastuuhenkilö.',
    body: 'Markkinointikumppanuus kokoaa sovitut toimenpiteet yhdeksi kokonaisuudeksi. Määritellään tavoitteet, sisällöt, kanavat, työnjako ja seuranta. Tiedät ennen aloitusta, mitä tehdään ja mitä aineistoa sinulta tarvitaan. Palvelun laajuus, hinta ja sopimuskausi vahvistetaan kirjallisesti.',
    href: '/markkinointikumppanuus',
    label: 'Tutustu markkinointikumppanuuteen',
  },
  {
    title: 'Somemarkkinointi',
    lead: 'Työmaakuvista sisältöä, jolla on tarkoitus.',
    body: 'Suunnittelemme julkaisuihin taustan: mitä kohteessa tehtiin, miksi työvaihe on tärkeä ja miten se liittyy asiakkaan tarpeeseen. Aiheita voivat olla työn eteneminen, valmiit kohteet, tekijät ja asiakkaiden kysymykset. Materiaalit, kanavat, sisältömäärät ja hyväksynnät sovitaan valitun palvelun mukaan.',
    href: '/some-sisallontuotanto',
    label: 'Tutustu somemarkkinointiin',
  },
  {
    title: 'Verkkosivut yrityksille',
    lead: 'Palvelusta yhteydenottoon.',
    body: 'Rakennamme sivuston palveluiden, todellisten työnäytteiden ja helposti löytyvän yhteydenoton ympärille. Palvelun olennaisten tietojen pitää löytyä pieneltäkin näytöltä. Jos nykyisessä sivustossa on toimivaa sisältöä, kaikkea ei tarvitse vaihtaa. Toteutuksen tarve ja laajuus arvioidaan lähtötilanteen perusteella.',
    href: '/verkkosivut-yritykselle',
    label: 'Tutustu verkkosivupalveluun',
  },
  {
    title: 'Google-näkyvyys ja paikallinen SEO',
    lead: 'Kerro, mitä teet ja missä.',
    body: 'Paikallinen hakukonenäkyvyys lähtee täsmällisistä palvelu- ja yritystiedoista. Jos teet esimerkiksi remontteja Helsingissä tai LVI-asennuksia Espoossa, todellinen toiminta-alue tuodaan esiin palvelun yhteydessä. Google-yritysprofiilin ja verkkosisältöjen kehittäminen rajataan nykytilanteesi mukaan. Tiettyä hakusijoitusta ei taata.',
    href: '/?service=seo#yhteys',
    label: 'Pyydä arvio Google-näkyvyydestä',
  },
] as const;

const steps = [
  [
    'Käydään läpi nykytilanne.',
    'Kerro palveluistasi, asiakkaistasi ja toiminta-alueestasi. Tarkastelemme, miten ne näkyvät nykyisessä markkinoinnissasi ja mitä olisi tärkeintä selkeyttää.',
  ],
  [
    'Sovitaan realistinen kokonaisuus.',
    'Rajataan palvelu, toimitukset ja työnjako. Saat kirjallisen tarjouksen ennen aloitusta. Samalla sovitaan materiaalit, hyväksynnät ja aikataulu.',
  ],
  [
    'Toteutetaan sovitut sisällöt.',
    'GhoulHouse suunnittelee ja tuottaa sovitut markkinointisisällöt. Sinä vahvistat yritystäsi ja töitäsi koskevat tiedot sekä tarvittavat julkaisuluvat.',
  ],
  [
    'Tarkastellaan tekemistä ja havaintoja.',
    'Seuranta määräytyy valitun palvelun mukaan. Markkinointikumppanuuteen kuuluvat kuukausiraportti ja 30 minuutin seurantapalaveri. Havaintojen perusteella sovitaan kehityskohteista ilman perusteettomia tuloslupauksia.',
  ],
] as const;

const faqs = [
  [
    'Mitä rakennusalan markkinointi maksaa?',
    'Hinta riippuu siitä, tarvitsetko yksittäisen toteutuksen vai jatkuvaa tekemistä. Sisällöntuotanto, verkkosivut ja markkinointikumppanuus ovat eri kokonaisuuksia. Saat palvelun sisällön ja hinnan kirjallisesti ennen aloitusta.',
  ],
  [
    'Pitääkö minulla olla valmiit työmaakuvat?',
    'Olemassa oleva, julkaisukelpoinen materiaali on hyvä lähtökohta. Kartoituksessa selvitetään, mitä aineistoa sinulla on ja mitä toteutukseen tarvitaan. Kuvauskäynnit eivät sisälly palveluun automaattisesti.',
  ],
  [
    'Voinko ulkoistaa vain somen?',
    'Kyllä. Voit aloittaa rajatusta somemarkkinoinnin palvelusta ilman verkkosivuprojektia tai laajempaa markkinointikumppanuutta. Sisällöt, kanavat ja toimitusten laajuus sovitaan erikseen.',
  ],
  [
    'Sisältyykö maksettu mainonta palveluun?',
    'Ei automaattisesti. Mainonnan hallinnasta ja mediabudjetista sovitaan erikseen. Orgaaninen sisällöntuotanto ja maksettu mainonta eivät ole sama toimitus.',
  ],
  [
    'Takaatteko tietyn määrän tarjouspyyntöjä?',
    'Emme takaa tiettyä tarjouspyyntömäärää, hakusijoitusta tai myyntitulosta. Saat kirjallisesti sovitut toimenpiteet ja palveluun kuuluvan seurannan. Markkinointikumppanuudessa tekemistä ja havaintoja käydään läpi kuukausiraportissa ja seurantapalaverissa.',
  ],
  [
    'Onko maksuton kartoitus sitova?',
    'Ei. Kartoituksessa selvitetään yrityksesi nykytilanne ja sopiva seuraava askel. Mahdollisesta toteutuksesta päätetään erikseen kirjallisen tarjouksen perusteella.',
  ],
] as const;

function AssessmentLink() {
  return (
    <a className={styles.cta} href="#yhteys">
      Pyydä maksuton kartoitus <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function ConstructionMarketing() {
  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="construction-title">
        <div className={styles.shell}>
          <p className={styles.eyebrow}>GHOULHOUSE / RAKENNUSALAN MARKKINOINTI</p>
          <div className={styles.heroGrid}>
            <div>
              <h1 id="construction-title">
                Rakennusalan markkinointi – tee työnjälkesi näkyväksi.
              </h1>
              <p className={styles.lead}>
                Sinä rakennat, remontoit ja asennat. Me autamme kertomaan työstäsi niin, että
                asiakas ymmärtää, mitä tarjoat ja miten sinuun saa yhteyden.
              </p>
              <p>
                GhoulHouse suunnittelee markkinointia rakennusliikkeille, remonttiyrityksille sekä
                LVI- ja sähköalan yrityksille. Muutamme aidot työmaakuvat ja yrityksesi tiedot
                selkeiksi sisällöiksi, palvelukuvauksiksi ja yhteydenottoon ohjaaviksi
                verkkosivuiksi.
              </p>
              <p className={styles.promise}>{benefits}</p>
              <div className={styles.actions}>
                <AssessmentLink />
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  Keskustele WhatsAppissa ↗
                </a>
              </div>
              <p className={styles.note}>Kartoitus ei sido tilaukseen.</p>
            </div>
            <aside className={styles.heroPanel} aria-label="Yhteistyön periaate">
              <span>01 / SINUN TYÖSI</span>
              <strong>
                Aidot kuvat.
                <br />
                Vahvistetut faktat.
              </strong>
              <span>02 / MEIDÄN TEHTÄVÄMME</span>
              <strong>
                Selkeä viesti.
                <br />
                Sovittu toteutus.
              </strong>
              <a href="#palvelut">Valitse tarvitsemasi palvelu ↓</a>
            </aside>
          </div>
          <nav className={styles.jumpLinks} aria-label="Sivun sisältö">
            <a href="#toimialat">Kenelle</a>
            <a href="#palvelut">Palvelut</a>
            <a href="#yhteistyo">Näin toimimme</a>
            <a href="#kysymykset">Usein kysyttyä</a>
          </nav>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="need-title">
        <div className={`${styles.shell} ${styles.twoCol}`}>
          <div>
            <p className={styles.eyebrow}>LÄHTÖKOHTA</p>
            <h2 id="need-title">Hyvä työnjälki tarvitsee rinnalleen selkeän viestin.</h2>
          </div>
          <div>
            <p>
              Valmis remontti kertoo osaamisestasi paljon. Kuva yksin ei kuitenkaan aina kerro, mitä
              kohteessa tehtiin, millaiseen tarpeeseen palvelusi sopii tai millä alueella
              työskentelet.
            </p>
            <p>
              Rakennusalan markkinoinnissa nämä tiedot tuodaan yhteen. Asiakkaan pitää löytää
              palvelusi, nähdä uskottavaa näyttöä työstäsi ja ymmärtää seuraava askel ilman
              arvailua.
            </p>
            <p>
              Helsingissä toimiva GhoulHouse auttaa jäsentämään osaamisesi asiakkaalle
              ymmärrettäväksi. Voit ulkoistaa sovitun kokonaisuuden tai aloittaa somesta,
              verkkosivuista tai Google-näkyvyyden kehittämisestä.
            </p>
            <AssessmentLink />
          </div>
        </div>
      </section>

      <section id="toimialat" className={styles.section} aria-labelledby="industry-title">
        <div className={styles.shell}>
          <p className={styles.eyebrow}>01 / TOIMIALAT</p>
          <h2 id="industry-title">Markkinointia oman alasi ja asiakkaidesi ehdoilla.</h2>
          <div className={styles.cards}>
            {industries.map(([n, title, lead, body]) => (
              <article key={n} className={styles.card}>
                <span className={styles.eyebrow}>
                  {n} / {title}
                </span>
                <h3>{lead}</h3>
                <p>{body}</p>
                <a href="#yhteys">Kerro yrityksesi palveluista →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="palvelut"
        className={`${styles.section} ${styles.dark}`}
        aria-labelledby="services-title"
      >
        <div className={styles.shell}>
          <p className={styles.eyebrow}>02 / PALVELUT</p>
          <h2 id="services-title">Valitse tarvitsemasi markkinointipalvelu.</h2>
          <div className={styles.cards}>
            {services.map((service) => (
              <article key={service.title} className={styles.card}>
                <h3>{service.title}</h3>
                <p className={styles.serviceLead}>{service.lead}</p>
                <p>{service.body}</p>
                <Link href={service.href}>{service.label} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="yhteistyo" className={styles.section} aria-labelledby="work-title">
        <div className={styles.shell}>
          <p className={styles.eyebrow}>03 / YHTEISTYÖ</p>
          <h2 id="work-title">Sinulta työn faktat. Meiltä sisältöjen suunnittelu.</h2>
          <div className={styles.twoCol}>
            <div>
              <p>
                Markkinoinnin ulkoistaminen ei poista yrityksesi asiantuntemuksen merkitystä. Sinä
                tunnet työn ja asiakkaasi. Me autamme kertomaan siitä selkeästi.
              </p>
              <p>
                Tarvitsemme sovitun aineiston, olennaiset kohde- ja palvelutiedot sekä sisältöjen
                hyväksynnän. Ennen julkaisua varmistetaan kuvien käyttöoikeudet ja se, mitä
                asiakkaista tai kohteista saa kertoa. Kuvauskäynneistä ja muusta lisätuotannosta
                sovitaan erikseen.
              </p>
            </div>
            <aside className={styles.example}>
              <p className={styles.eyebrow}>HAVAINNOLLISTAVA ESIMERKKI / EI ASIAKASREFERENSSI</p>
              <p>
                Sinulla on kuva remontin työvaiheesta. Sen ympärille voidaan rakentaa julkaisu, joka
                avaa työn tarkoituksen, kertoo palvelustasi ja ohjaa kysymään lisää. Tekninen kuvaus
                perustuu antamiisi ja tarkistamiisi tietoihin.
              </p>
            </aside>
          </div>
          <h3 className={styles.processTitle}>Näin yhteistyö alkaa.</h3>
          <ol className={styles.steps}>
            {steps.map(([title, body], index) => (
              <li key={title}>
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <AssessmentLink />
        </div>
      </section>

      <section className={`${styles.section} ${styles.bone}`} aria-labelledby="proof-title">
        <div className={`${styles.shell} ${styles.twoCol}`}>
          <div>
            <p className={styles.eyebrow}>04 / OMA TYÖNÄYTE</p>
            <h2 id="proof-title">Tutustu työhömme ennen päätöstä.</h2>
          </div>
          <div>
            <p>
              GhoulHousen oma verkkosivusto havainnollistaa palveluiden jäsentämistä,
              sisältörakennetta ja yhteydenoton toteutusta.
            </p>
            <p>
              Kyseessä on oma työnäytteemme, ei asiakasreferenssi tai todiste asiakkaalle tuotetusta
              liikevaihdosta. Asiakastöitä ja palautteita julkaistaan vain varmennettujen tietojen
              ja tarvittavien lupien perusteella.
            </p>
            <Link className={styles.textLink} href="/tyot/ghoulhouse-verkkosivut">
              Katso oma verkkosivutoteutuksemme →
            </Link>
          </div>
        </div>
      </section>

      <section id="kysymykset" className={styles.section} aria-labelledby="faq-title">
        <div className={`${styles.shell} ${styles.twoCol}`}>
          <div>
            <p className={styles.eyebrow}>05 / KYSYMYKSET</p>
            <h2 id="faq-title">Usein kysyttyä rakennusalan markkinoinnista.</h2>
            <AssessmentLink />
          </div>
          <div className={styles.faq}>
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="yhteys"
        className={`${styles.section} ${styles.contact}`}
        aria-labelledby="contact-title"
      >
        <div className={`${styles.shell} ${styles.twoCol}`}>
          <div>
            <p className={styles.eyebrow}>06 / MAKSUTON KARTOITUS</p>
            <h2 id="contact-title">Mistä yrityksesi markkinoinnissa kannattaa aloittaa?</h2>
            <p>
              Kerro, mitä palveluita tarjoat, millä alueella työskentelet ja missä kaipaat apua.
            </p>
            <p className={styles.promise}>{benefits}</p>
            <p>Kartoitus ei sido tilaukseen.</p>
            <a
              className={styles.textLink}
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Keskustele WhatsAppissa ↗
            </a>
            <p>
              <a href="mailto:hello@ghoulhouse.fi">hello@ghoulhouse.fi</a>
              <br />
              <a href="tel:+358458767881">045 876 7881</a>
            </p>
            <p className={styles.note}>Ghoulhouse Oy · Helsinki · Y-tunnus 3651127-5</p>
          </div>
          <LeadForm mode="proposal" inquiryContext="construction-marketing" />
        </div>
      </section>
    </main>
  );
}
