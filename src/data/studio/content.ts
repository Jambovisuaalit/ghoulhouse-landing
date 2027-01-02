export const studioNavigation = [
  { href: '/studio', label: 'Etusivu' },
  { href: '/studio/services', label: 'Palvelut' },
  { href: '/studio/work', label: 'Projektit' },
  { href: '/studio/about', label: 'Studio' },
  { href: '/studio/contact', label: 'Yhteys' },
] as const;

export const services = [
  {
    id: 'suunnittelu',
    title: 'Visuaalinen suunnittelu',
    brief: 'Ilme, joka tekee yrityksestäsi tunnistettavan.',
    description: 'Suunnittelemme visuaalisen kokonaisuuden, joka tekee viestistäsi selkeän ja auttaa pitämään eri materiaalit yhdenmukaisina.',
    deliverables: ['Visuaalinen identiteetti ja värimaailma', 'Typografia ja graafiset periaatteet', 'Sovittu kokonaisuus brändimateriaaleja'],
  },
  {
    id: 'verkkosivut',
    title: 'Verkkosivustot',
    brief: 'Selkeä verkkoilme, joka ohjaa seuraavaan askeleeseen.',
    description: 'Rakennamme responsiivisen verkkosivuston sisältöä, käyttökokemusta ja yhteydenottotavoitetta varten. Rakenne suunnitellaan yrityksen omista tarpeista.',
    deliverables: ['Sivurakenne ja sisältöhierarkia', 'Responsiivinen suunnittelu ja toteutus', 'Tekninen käyttöönotto sovitussa laajuudessa'],
  },
  {
    id: 'sisalto',
    title: 'Sisällöntuotanto',
    brief: 'Kuvat ja sisällöt, jotka tekevät työsi ymmärrettäväksi.',
    description: 'Suunnittelemme yrityksen viestiä tukevat visuaaliset ja digitaaliset sisällöt. Sisältöjen määrä, formaatti ja käyttökanavat sovitaan projektikohtaisesti.',
    deliverables: ['Sisältöjen suunnittelu ja rajaus', 'Sovittujen visuaalisten materiaalien tuotanto', 'Valmiit aineistot sovittuihin kanaviin'],
  },
] as const;

export const processSteps = [
  { title: 'Kartoitus', text: 'Määritämme tarpeen, kohderyhmän ja tavoitteen.' },
  { title: 'Suunnittelu', text: 'Sovimme rakenteen, laajuuden ja toteutustavan.' },
  { title: 'Toteutus', text: 'Luomme sovitun kokonaisuuden ja käymme sen läpi yhdessä.' },
  { title: 'Viimeistely', text: 'Tarkistamme laadun ja toimitamme sovitut materiaalit.' },
] as const;
