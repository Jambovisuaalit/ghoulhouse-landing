import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import BookingCTA from '@/components/BookingCTA';
import StudioInquiryForm from '@/components/StudioInquiryForm';
import { studioReceiptStatus, studioProductionReady, STUDIO_RECEIPT_COOKIE } from '@/lib/studio-receipt';
import { product, monthlyPrice, type ProductCode } from '@/commercial/catalog';
import styles from '../studio/studio.module.css';
export const metadata: Metadata = { title: 'Yhteydenotto ja ajanvaraus | GhoulHouse Studio', description: 'Studio Core -kartoituspyyntö ja hyväksytty 20 minuutin ajanvaraus.', alternates: { canonical: 'https://ghoulhouse.fi/contact' }, robots: { index:false,follow:false } };
export default async function Contact({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
 const selected = (await searchParams).product;
 const valid = selected === 'STUDIO_CORE' || selected === 'GROWTH_PILOT' || selected === 'STUDIO_GROWTH';
 const preview = process.env.VERCEL_ENV !== 'production';
 const status = studioReceiptStatus((await cookies()).get(STUDIO_RECEIPT_COOKIE)?.value);
 return <main className={styles.studio}><h1>Keskustellaan tarpeestasi.</h1><p>Yksi yhteydenottopolku. Kartoituspyyntö ei ole kalenterivaraus tai tilaus.</p>{selected !== 'GROWTH_PILOT' && selected !== 'STUDIO_GROWTH' && <BookingCTA productCode={valid ? selected as ProductCode : undefined} showCalendar />}
 {selected && !valid && <p role="status">Palveluvalintaa ei tunnistettu. Valitse palvelu lomakkeella.</p>}
 {valid && <p>Kiinnostuksesi: {product(selected as ProductCode).name} · {monthlyPrice(selected as ProductCode)} € / kk + ALV. Palvelusisältö ja sopimusehdot vahvistetaan erikseen.</p>}
 {selected === 'GROWTH_PILOT' || selected === 'STUDIO_GROWTH' ? <p>Growth-kartoitus käsitellään erillisellä Growth-sivustolla. Sen tuotantokytkentä ja yhteinen OS-kohdistus odottavat käyttöönottoa. Tätä valintaa ei lähetetä Studion kustannuspaikalle.</p> : (preview || studioProductionReady()) ? <><h2>Studio-kartoituspyyntö</h2><StudioInquiryForm preview={preview} status={status} /></> : <p>Studio-lomake ei ole vielä käytössä. Ota yhteys nykyisen sivuston vahvistetun yhteydenottopolun kautta.</p>}
 </main>;
}
