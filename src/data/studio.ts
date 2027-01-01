/** Studio preview. Commercial product definitions are candidate-only, not a live catalogue. */
export const assessmentLabel = 'Varaa maksuton markkinointikartoitus';
export const studioNavigation = [
  { href: '/palvelut', label: 'Palvelut' },
  { href: '/tyot', label: 'Työt' },
  { href: '/studio', label: 'Studio' },
  { href: '/hinnasto', label: 'Hinnasto' },
  { href: '/journal', label: 'Journal' },
  { href: '/growth-pilot', label: 'Growth' },
] as const;

export interface StudioService {
  slug: string; title: string; description: string; outcome: string;
  image: string; imageAlt: string; imageLabel: string; deliverables: string[];
  legacyHref?: string;
}
export const services: StudioService[] = [
  { slug: 'brandi', title: 'Brändi ja visuaalinen suunnittelu',
    description: 'Selkeytetään, miltä yritys näyttää, kuulostaa ja tuntuu eri kanavissa.',
    outcome: 'Johdonmukainen visuaalinen suunta, jonka pohjalta sisältöä voidaan tehdä.',
    image: '/studio-brand-mark.svg', imageAlt: 'GhoulHousen tunnus', imageLabel: 'Oma bränditunnus',
    deliverables: ['Visuaalinen suunta ja lähtötilanteen kartoitus', 'Sovittu ilmeen ja viestinnän kokonaisuus', 'Käyttöohjeet valitulle materiaalille'] },
  { slug: 'sisallot', title: 'Sisältötuotanto ja some',
    description: 'Muutetaan arjen tekeminen suunnitelmalliseksi, tunnistettavaksi viestinnäksi.',
    outcome: 'Sisältöjä, joiden viesti ja julkaisurytmi ovat yritykselle selkeät.',
    image: '/worksite-concept-v3.webp', imageAlt: 'Työmaa-aiheinen konseptikuva', imageLabel: 'Konseptiesimerkki — ei asiakastyö',
    deliverables: ['Sisältösuunnitelma ja aiheiden määrittely', 'Sovitut julkaisusisällöt ja hyväksyntä', 'Kanavahallinta ja kuukausiraportointi Studio Core -paketissa'],
    legacyHref: '/some-sisallontuotanto' },
  { slug: 'verkkosivut', title: 'Verkkosivut ja digitaaliset kokemukset',
    description: 'Rakennetaan selkeä sivusto, jossa kävijä löytää tiedon ja seuraavan askeleen.',
    outcome: 'Responsiivinen digitaalinen kokonaisuus, joka kertoo palvelusta ymmärrettävästi.',
    image: '/ghoulhouse-site-proof.png', imageAlt: 'GhoulHousen aiemman oman sivuston kuvakaappaus', imageLabel: 'Oma julkaistu toteutus — aiempi versio',
    deliverables: ['Tarpeen ja sivurakenteen määrittely', 'Responsiivinen käyttöliittymä ja sisältöpolut', 'Tekninen toteutus ja sovitut testit'],
    legacyHref: '/verkkosivut-yritykselle' },
  { slug: 'kampanjat', title: 'Luova kampanjatuotanto',
    description: 'Kootaan kampanjan viesti, visuaaliset materiaalit ja digitaalinen käyttökokemus yhteen.',
    outcome: 'Selkeä yhteinen suunta sovitulle kampanjalle, kanaville ja mittareille.',
    image: '/bathroom-concept-v2.webp', imageAlt: 'Sisustusaiheinen konseptikuva', imageLabel: 'Konseptiesimerkki — ei asiakastyö',
    deliverables: ['Tavoite, kohderyhmä ja kampanjan viesti', 'Sovitut luovat materiaalit', 'Julkaisun ja seurannan suunnitelma'] },
];

export interface StudioProject {
  slug: string; title: string; category: string; kind: 'Oma työ' | 'Konsepti';
  image: string; alt: string; caption: string; summary: string; sections: { title: string; body: string }[];
}
export const projects: StudioProject[] = [
  { slug: 'ghoulhouse-verkkosivut', title: 'GhoulHouse.fi', category: 'Verkkosivut', kind: 'Oma työ',
    image: '/ghoulhouse-site-proof.png', alt: 'GhoulHousen aiemman julkaistun etusivun kuvakaappaus',
    caption: 'Oman sivuston aiempi julkaisuversio. Ei asiakasreferenssi.',
    summary: 'Oma julkaistu verkkosivutoteutus: palvelut, työnäytteet, oppaat ja yhteydenottopolku.',
    sections: [
      { title: 'Tavoite', body: 'Tehdä palveluista ymmärrettävä kokonaisuus ja ohjata kävijä oikeaan yhteydenottopolkuun.' },
      { title: 'Toteutus', body: 'Palveluiden omat sisältöpolut, käytännön oppaita, työnäyte ja responsiivinen sivurakenne.' },
      { title: 'Mitä työ osoittaa', body: 'Tehty digitaalinen toteutus ja oma visuaalinen järjestelmä. Esimerkki ei ole näyttö asiakkaalle tuotetusta liiketoimintatuloksesta.' },
    ] },
  { slug: 'tyomaa-sisalto-konsepti', title: 'Työstä sisällöksi', category: 'Sisältötuotanto', kind: 'Konsepti',
    image: '/worksite-concept-v3.webp', alt: 'Rakennustyömaa-aiheinen konseptikuva',
    caption: 'Konseptikuva — ei asiakkaan työmaa eikä asiakastyö.',
    summary: 'Julkaisun ideointiesimerkki: työvaiheen dokumentoinnista ymmärrettävään sisältöön.',
    sections: [
      { title: 'Lähtökohta', body: 'Työmaa-aiheisen kuvan ympärille voidaan rakentaa julkaisu, joka kertoo mitä työssä tapahtuu.' },
      { title: 'Luova suunta', body: 'Selkeä kuva, napakka otsikko ja konteksti. Sisältö ei tarvitse keksittyä asiakastarinaa.' },
      { title: 'Esimerkin rajaus', body: 'Konsepti havainnollistaa mahdollista tuotantotapaa. Sitä ei ole esitetty tilattuna työnä tai asiakkaan saavutuksena.' },
    ] },
  { slug: 'kylpyhuone-konsepti', title: 'Yksityiskohdista kokonaisuus', category: 'Kampanjat', kind: 'Konsepti',
    image: '/bathroom-concept-v2.webp', alt: 'Kylpyhuoneaiheinen konseptikuva',
    caption: 'Konseptikuva — ei asiakkaan kohde eikä tulosvertailu.',
    summary: 'Visuaalinen esimerkkisuunta, jossa materiaalit, rajaus ja yksityiskohdat tukevat viestiä.',
    sections: [
      { title: 'Lähtökohta', body: 'Yksittäinen hyvin valittu kuva voi auttaa kertomaan laadusta ja käyttökokemuksesta.' },
      { title: 'Luova suunta', body: 'Rauhallinen rajaus ja lyhyt teksti nostavat kuvan yksityiskohdan keskiöön.' },
      { title: 'Esimerkin rajaus', body: 'Konseptityö ei ole asiakkaan toteutunut remontti tai tulosväite.' },
    ] },
];

export interface StudioArticle {
  slug: string; title: string; category: string; image: string; alt: string; summary: string; source: string;
  sections: { title: string; body: string }[];
}
export const articles: StudioArticle[] = [
  { slug: 'verkkosivut-itse-vai-ammattilaiselta', title: 'Verkkosivut itse vai ammattilaiselta?', category: 'Verkkosivut', image: '/ghoulhouse-site-proof.png',
    alt: 'GhoulHousen oman verkkosivun aiempi kuvakaappaus', summary: 'Vertaa rakennetta, tavoitteita ja ylläpitoa pelkän hinnan sijaan.', source: '/oppaat/verkkosivut-itse-vai-ammattilaiselta',
    sections: [{ title: 'Aloita tavoitteesta', body: 'Määritä mitä sivuston pitää kertoa ja miten kävijä ottaa seuraavan askeleen.' }, { title: 'Arvioi käytännön resurssit', body: 'Pohdi, kenellä on aika ja osaaminen toteuttaa sekä ylläpitää sivustoa.' }, { title: 'Tarkista ennen julkaisua', body: 'Testaa sisältö, mobiilikäyttö, yhteydenottopolku ja sivukohtaiset metatiedot.' }] },
  { slug: 'rakennusyrityksen-some', title: 'Rakennusyrityksen some alkaa työstä', category: 'Sisällöt', image: '/worksite-concept-v3.webp', alt: 'Työmaa-aiheinen konseptikuva', summary: 'Miten arjen työ muuttuu suunnitelmalliseksi sisältörytmiksi.', source: '/oppaat/rakennusyrityksen-some',
    sections: [{ title: 'Lähtöaineisto on arjessa', body: 'Tallenna sovitut työvaiheet, materiaalit ja yksityiskohdat niin, että kuvan käyttöön on lupa.' }, { title: 'Yksi työ, monta näkökulmaa', body: 'Kerro työn tavoite, toteutuksen vaihe ja ratkaisu omina sisältöaiheinaan.' }, { title: 'Rakenna rytmi', body: 'Suunnittele aiheita etukäteen, hyväksytä julkaisut ja seuraa mitä kanavissa tapahtuu.' }] },
  { slug: 'tyomaakuvat-sosiaaliseen-mediaan', title: 'Työmaakuvat sosiaaliseen mediaan', category: 'Sisällöt', image: '/bathroom-concept-v2.webp', alt: 'Sisustusaiheinen konseptikuva', summary: 'Viisi näkökulmaa samasta kohteesta ja konteksti kuvan rinnalle.', source: '/oppaat/tyomaakuvat-sosiaaliseen-mediaan',
    sections: [{ title: 'Kuvaa tarkoituksella', body: 'Ota yleiskuva, työvaihe ja tärkeät yksityiskohdat. Varmista lupa kuvata ja julkaista.' }, { title: 'Kerro mitä kuvassa tapahtuu', body: 'Kirjoita lyhyt, todennettava kuvaus työn vaiheesta ja sen merkityksestä.' }, { title: 'Hyväksytä julkaisu', body: 'Valitse kuvat, rajaa tarpeettomat henkilötiedot pois ja sovi julkaisusta.' }] },
];

export const plans = [
  { id: 'GH-STUDIO-CORE', name: 'Studio Core', description: 'Säännöllinen näkyvyys ja johdonmukaiset sisällöt.', features: ['2 hyväksyttyä kanavaa', '8 sisältöä kuukaudessa', 'Sisältösuunnitelma ja kanavahallinta', 'Kuukausiraportti'], interest: 'studio' },
  { id: 'GH-GROWTH-PILOT', name: 'Growth Pilot', description: 'Signaaleihin perustuva B2B-asiakashankinta.', features: ['ICP ja varmennetut ostosignaalit', 'Personoitu yhteydenotto', 'Vastausten käsittely ja kvalifiointi', 'Tapaamisten seuranta ja viikkoraportti'], interest: 'growth' },
  { id: 'GH-STUDIO-GROWTH', name: 'Studio + Growth', description: 'Luova tuotanto ja asiakashankinta yhdessä.', features: ['Studio Core -sisällöt', 'Growth Pilot -prosessi', 'Yhteinen kasvukatselmus'], interest: 'combined' },
] as const;

export const processSteps = [
  { title: 'Kartoitus', body: 'Selvitetään nykytilanne, tavoitteet ja tärkeimmät tarpeet.' },
  { title: 'Suunnitelma', body: 'Sovitaan sisältö, vastuut, aikataulu sekä seurattavat mittarit.' },
  { title: 'Tuotanto', body: 'Toteutetaan sovitut materiaalit ja hyväksytetään ne.' },
  { title: 'Julkaisu ja seuranta', body: 'Julkaistaan sovitusti ja arvioidaan seuraavat kehitysaskeleet.' },
];
