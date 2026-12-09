import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { indexableRobots } from '@/lib/seo';
import styles from './page.module.css';

const title = 'Somehallinta rakennusalalle – joulukuun kampanja | GhoulHouse';
const description = 'Some rakennus- ja remonttiyritykselle: Instagram, Facebook, sovittu viestien hoito ja palvelun myyntisivu. 750 € / kk + ALV. Varaa maksuton kartoitus.';
const inquiryHref = `mailto:${siteConfig.company.contactEmail}?subject=${encodeURIComponent('Joulukuun kampanja – kartoituspyyntö')}&body=${encodeURIComponent('Hei, haluaisin sopia kartoituksen.\nYritys: \nPalvelu ja toiminta-alue: \nPuhelin: \nSopiva yhteydenottoaika: ')}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/joulukampanja' },
  robots: indexableRobots(),
  openGraph: { title, description, url: '/joulukampanja' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function DecemberCampaign() {
  return (
    <main className={styles.campaign}>
      <section className={styles.hero} aria-labelledby="campaign-title">
        <p className={styles.eyebrow}>JOULUKUUN 2026 KAMPANJA · RAKENNUS- JA REMONTTIYRITYKSILLE</p>
        <h1 id="campaign-title">Some rakennusliikkeelle. Työnjälkesi näkyviin.</h1>
        <p className={styles.lead}>Työmaakuvat jäävät helposti puhelimeen, kun päivät kuluvat remonteissa. Anna yrityksesi some Hannan hoitoon: omista kuvista julkaisut Instagramiin ja Facebookiin sekä selkeä reitti yhteydenottoon.</p>
        <p className={styles.price} data-analytics-section="pricing">750 € / kk <span>+ ALV</span></p>
        <a className={styles.cta} href="#kartoitus">Varaa maksuton kartoitus <span aria-hidden="true">↗</span></a>
        <p className={styles.note}>Julkaisumäärä, viestien palveluajat ja sopimuskausi sovitaan kirjallisessa tarjouksessa ennen aloitusta.</p>
      </section>

      <section className={styles.section} aria-labelledby="included-title">
        <p className={styles.eyebrow}>SOMEHALLINTA RAKENNUSALALLE</p>
        <h2 id="included-title">Mitä kuukausihintaan kuuluu?</h2>
        <div className={styles.grid}>
          <article><h3>Instagram ja Facebook</h3><p>Hanna suunnittelee sisällöt, kirjoittaa tekstit ja julkaisee ne yrityksesi kanavissa. Somejulkaisut työmaakuvista kertovat, mitä tehtiin, miksi ja miltä lopputulos näyttää.</p></article>
          <article><h3>Myyntisivu palvelullesi</h3><p>Jami rakentaa yhdelle palvelullesi myyntisivun. Julkaisuista asiakas pääsee tutustumaan palveluun ja voi ottaa yhteyttä WhatsApp-painikkeella.</p></article>
          <article><h3>Viestit oikealle henkilölle</h3><p>Hanna hoitaa kommentit, yksityisviestit ja WhatsApp-yhteydenotot sovituilla ohjeilla ja palveluajoilla. Tarjouspyynnöt hän välittää nimeämällesi henkilölle.</p></article>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="content-title">
        <p className={styles.eyebrow}>TYÖMAAKUVISTA SOMEA</p>
        <h2 id="content-title">Sosiaalinen media remonttiyritykselle – omasta arjesta.</h2>
        <p>Somesisällöntuotanto ei vaadi jatkuvaa myyntipuhetta. Näytetään asiakkaalle työn vaiheet, huolelliset yksityiskohdat ja tekijät työn takana.</p>
        <ul>
          <li>Työmaan eteneminen: mitä kohteessa tehdään ja miksi.</li>
          <li>Valmiit remontit ja aidot ennen–jälkeen-kuvat samasta kohteesta.</li>
          <li>Tekijöiden esittelyt ja vastaukset asiakkaiden tavallisiin kysymyksiin.</li>
          <li>Palvelut, toiminta-alue ja selkeä kehotus ottaa yhteyttä.</li>
        </ul>
        <p>Asiakaskohteiden kuvia ja tietoja julkaistaan vain sovituilla käyttöoikeuksilla ja tarvittavilla luvilla. Tarkistat työn faktat ja hyväksyt sisällöt ennen julkaisua.</p>
      </section>

      <section className={styles.section} aria-labelledby="owner-title">
        <h2 id="owner-title">Oma somevastaava rakennusyritykselle.</h2>
        <p>Hanna Nyholm on GhoulHousen perustaja ja yhteyshenkilösi. Hänen kanssaan sovit, miltä yrityksesi kuulostaa somessa, mitä palveluita nostetaan esiin ja mihin kysymyksiin hän voi vastata puolestasi.</p>
        <p>Ulkoistettu somemarkkinointi rakennusalalle tarkoittaa sovittua työnjakoa, ei uutta iltatyötä. Sinulta tarvitaan kuvat, kohteiden olennaiset tiedot ja hyväksynnät.</p>
      </section>

      <section className={styles.section} aria-labelledby="process-title">
        <h2 id="process-title">Näin yhteistyö alkaa</h2>
        <ol>
          <li><strong>Varaa kartoitus.</strong> Kerro palveluistasi, toiminta-alueestasi ja siitä, kenelle haluat tarjouspyynnöt.</li>
          <li><strong>Hyväksy kirjallinen tarjous.</strong> Sovimme julkaisumäärän, viestien palveluajat, sopimuskauden, laskutuksen ja aloituspäivän.</li>
          <li><strong>Toimita kuvat ja kanavien käyttöoikeudet.</strong> Hanna tekee sisältösuunnitelman ja Jami valmistelee myyntisivun hyväksyttäväksesi. Käyttöoikeudet annetaan kanavien omilla työkaluilla, ei salasanoja sähköpostitse.</li>
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="faq-title">
        <h2 id="faq-title">Kysymyksiä somepalvelusta</h2>
        <div className={styles.faq}>
          <details><summary>Sisältyykö Facebook-mainonta remonttifirmalle kampanjaan?</summary><p>Kampanjan sisältö on kuvattu yllä. Maksettu Facebook-mainonta ja mediabudjetti eivät sisälly kuvattuun pakettiin; mahdollisesta mainonnasta sovitaan erikseen. Facebook-markkinointi rakennusyritykselle alkaa selkeästä palveluviestistä ja yhteydenottoreitistä. Näkyvyys ei yksin takaa tarjouspyyntöjä.</p></details>
          <details><summary>Onko tämä sama palvelu kuin SOME 12?</summary><p>Ei. SOME 12 on erillinen 490 € + ALV / 30 päivän sisältöpaketti, jossa on 12 alkuperäistä sisältöä Instagramiin ja Facebookiin. Tämä 750 € / kk + ALV -kampanja sisältää lisäksi palvelun myyntisivun ja sovitun viestien hoidon. Kampanjan julkaisumäärä ja sopimuskausi vahvistetaan tarjouksessa.</p><Link href="/some-12">Tutustu SOME 12 -pakettiin</Link></details>
          <details><summary>Sopiiko palvelu pienelle remonttiyritykselle?</summary><p>Palvelu suunnitellaan yrityksesi töiden, toiminta-alueen ja käytettävissä olevan materiaalin mukaan. Kartoituksessa selviää, sopiiko laajempi somehallinta vai rajatumpi sisältöpaketti tarpeeseesi.</p></details>
        </div>
      </section>

      <section className={styles.section} id="kartoitus" aria-labelledby="contact-title">
        <p className={styles.eyebrow}>MAKSUTON KARTOITUS</p>
        <h2 id="contact-title">Tehdään työnjälkesi näkyväksi.</h2>
        <p>Kerro yrityksestäsi, palveluistasi ja toiminta-alueestasi. Sovitaan seuraavaksi kartoitusaika ja tarpeeseesi sopiva kokonaisuus.</p>
        <a className={styles.cta} href={inquiryHref}>Pyydä kartoitusaikaa sähköpostitse <span aria-hidden="true">↗</span></a>
        <p className={styles.note}>Painike avaa sähköpostiohjelmasi. Voit myös kirjoittaa suoraan: <a href={`mailto:${siteConfig.company.contactEmail}`}>{siteConfig.company.contactEmail}</a>. Yhteydenotto ei sido tilaukseen.</p>
        <Link className={styles.textLink} href="/rakennusyrityksille">Lue lisää rakennusyrityksen somepalvelusta →</Link>
      </section>
    </main>
  );
}
