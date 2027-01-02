import Link from 'next/link';
import { bookingConfig } from '@/commercial/booking';
import { contactHref, type ProductCode } from '@/commercial/catalog';
export default function BookingCTA({ productCode, label = 'Pyydä 20 min kartoitus', showCalendar = false }: { productCode?: ProductCode; label?: string; showCalendar?: boolean }) {
  const config = showCalendar ? bookingConfig() : { url: null };
  return <div className="booking-cta">
    <Link className="booking-cta__primary" href={showCalendar ? "#contact-form" : contactHref(productCode)}>{label} <span aria-hidden="true">↗</span></Link>
    {showCalendar && <div className="booking-cta__calendar">
      {config.url ? <><a href={config.url} target="_blank" rel="noopener noreferrer">Avaa Google Calendar -ajanvaraus (uusi välilehti)</a><p>Valitse vapaa aika Google Calendarissa. Vain kalenterin oma vahvistus vahvistaa varauksen. Sivusto ei vielä synkronoi tapahtumaa, siirtoa tai peruutusta OS:ään.</p></> : <p>Google Calendar -ajanvaraus ei ole vielä käytössä tässä ympäristössä. Voit jättää kartoituspyynnön lomakkeella. Pyyntö ei ole vahvistettu kalenterivaraus.</p>}
    </div>}
  </div>;
}
