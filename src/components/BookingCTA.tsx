import Link from 'next/link';
import { contactHref, type ProductCode } from '@/commercial/catalog';
export default function BookingCTA({ productCode, label = 'Aloita kartoitus', showCalendar = false }: { productCode?: ProductCode; label?: string; showCalendar?: boolean }) {
  return <div className="booking-cta">
    <Link className="booking-cta__primary" href={showCalendar ? "#contact-form" : contactHref(productCode)}>{label} <span aria-hidden="true">→</span></Link>
    {showCalendar && <p>Kerro yrityksestäsi lomakkeella. Kalenteriajan voi varata vasta vahvistetun vastaanoton jälkeen, kun ajanvaraus on hyväksytysti käytössä.</p>}
  </div>;
}
