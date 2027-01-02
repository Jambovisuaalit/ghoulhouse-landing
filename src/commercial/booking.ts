export function googleBookingUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || url.port || url.search || url.hash) return null;
    const schedule = url.hostname === 'calendar.google.com' && /^\/calendar\/appointments\/schedules\/[A-Za-z0-9_-]+\/?$/.test(url.pathname);
    const short = url.hostname === 'calendar.app.google' && /^\/[A-Za-z0-9_-]+\/?$/.test(url.pathname);
    return schedule || short ? url.href : null;
  } catch { return null; }
}
export type BookingPresentation = {url:string|null;durationMinutes:20};
export function bookingConfig(siteLive=false):BookingPresentation {
  const url=googleBookingUrl(process.env.GH_CALENDAR_BOOKING_URL);
  const approved=process.env.GH_CALENDAR_BOOKING_APPROVED==='true' &&
    process.env.GH_CALENDAR_COMPANY_VERIFIED==='true' &&
    process.env.GH_CALENDAR_ORGANIZER==='hello@ghoulhouse.fi' &&
    process.env.GH_CALENDAR_DURATION_MINUTES==='20';
  return {url: process.env.VERCEL_ENV==='production' && siteLive && approved ? url : null,durationMinutes:20};
}
