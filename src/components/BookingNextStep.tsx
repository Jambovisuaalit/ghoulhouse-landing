import type { BookingPresentation } from '@/commercial/booking';
export default function BookingNextStep({booking,receipt}:{booking:BookingPresentation;receipt:'received'|'preview'|null}) {
  if (receipt === 'preview') return <p>Testi: seuraava vaihe on 20 minuutin kartoitus. Ei oikeaa kalenterivarausta.</p>;
  if (receipt !== 'received') return null;
  return <section aria-label="Kartoitusajan varaaminen"><h3>Seuraavaksi 20 minuutin kartoitus</h3>
    {booking.url ? <><a href={booking.url} rel="noreferrer" referrerPolicy="no-referrer">Varaa 20 min kartoitus →</a><p>Ajan vahvistaa Google Calendar. Avaaminen ei vielä ole varaus.</p></> : <p>Pyyntö vastaanotettu. Kartoitusaika sovitaan erikseen.</p>}
  </section>;
}
