import type { Metadata } from 'next';
import { growthPilot as gp } from '@/data/growth-pilot';
export const metadata: Metadata = { title: 'Growth Pilot V2 – kaupalliset ehdot | GhoulHouse', alternates: { canonical: '/sopimusehdot/growth-pilot-v2' } };
export default function TermsV2() { return <main style={{maxWidth:760,margin:'auto',padding:'32px 20px',fontFamily:'var(--font-body), Arial, sans-serif',lineHeight:1.65}}>
<h1>Growth Pilot V2 – kaupalliset ehdot</h1><p>Hyväksytty 29.12.2026 · Yritysasiakkaille</p>
<h2>Palveluntarjoaja</h2><p>GhoulHouse Oy, Y-tunnus 3651127-5, hello@ghoulhouse.fi.</p>
<h2>Palvelusisältö</h2><ul>{gp.deliverables.map(([n,t,d])=><li key={n}><strong>{t}.</strong> {d}</li>)}</ul>
<h2>Hinta ja sopimuskausi</h2><p>{gp.monthlyPrice}/kk + ALV ({gp.monthlyGross} sis. ALV 25,5 %). Vähimmäiskausi {gp.minimumMonths} kk, {gp.minimumPrice} + ALV ({gp.minimumGross} sis. ALV 25,5 %).</p><p>{gp.payment} {gp.renewal}</p>
<h2>Lisäpalvelut</h2><p>{gp.extras}</p>
<h2>Asiakaskohtaiset ehdot</h2><p>Muut ehdot, asiakaskohtaiset tiedot ja mahdolliset poikkeamat sovitaan erikseen kirjallisesti ennen sitovaa sopimusta. Tämä sivu ei muuta aiemmin sovittuja sopimuksia.</p>
<p><a href="/growth-pilot">Takaisin palveluun</a> · <a href="/sopimusehdot">Aiemmat V1-ehdot</a> · <a href="/tietosuoja">Tietosuoja</a></p></main>; }
