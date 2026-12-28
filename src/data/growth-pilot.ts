// Approved commercial snapshot from GH OS catalog GROWTH_PILOT v2, 29.12.2026.
// Catalog ID: 5bcb92c4-4da6-48ee-a9a6-9258137d57d6
export const growthPilot = {
  version: 2,
  monthlyNet: 750,
  minimumMonths: 3,
  vatRate: 25.5,
  monthlyPrice: '750 €',
  minimumPrice: '2 250 €',
  monthlyGross: '941,25 €',
  minimumGross: '2 823,75 €',
  payment: 'Laskutus kuukausittain etukäteen, maksuehto 7 vrk.',
  renewal: 'Vähimmäiskauden jälkeen sopimus jatkuu toistaiseksi 1 kk kirjallisella irtisanomisajalla.',
  ctaLabel: 'Varaa maksuton markkinointikartoitus',
  ctaHref: '/growth-pilot#kartoitus',
  contactHref: 'mailto:hello@ghoulhouse.fi?subject=Growth%20Pilot%20%E2%80%93%20maksuton%20markkinointikartoitus',
  extras: 'Mediabudjetit, mainonnanhallinta, kuvauskäynnit ja laajat verkkosivustot hinnoitellaan erikseen.',
  deliverables: [
    ['01', 'Oma markkinointivastaava', 'Yhteyshenkilö markkinointisi koordinointiin.'],
    ['02', '90 päivän markkinointisuunnitelma', 'Sovitaan tavoitteet ja markkinoinnin suunta.'],
    ['03', '8 somejulkaisua kuukaudessa', 'Yhteensä enintään kahteen kanavaan, yksi korjauskierros sisältöä kohden.'],
    ['04', 'Google-yritysprofiilin hoito', 'Yritysprofiilin ylläpito.'],
    ['05', 'Konversio-optimoitu kampanjasivu', 'Yksi kampanjasivu sopimuskaudella.'],
    ['06', 'Kuukausiraportointi', 'Kuukausittainen yhteenveto.'],
  ],
} as const;
