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
export function bookingConfig() {
  const url = googleBookingUrl(process.env.GH_CALENDAR_BOOKING_URL);
  const approved = process.env.GH_CALENDAR_BOOKING_APPROVED === 'true' && process.env.GH_CALENDAR_DURATION_MINUTES === '20';
  const environmentAllowed = process.env.VERCEL_ENV === 'production' || process.env.GH_CALENDAR_PREVIEW_LINK_APPROVED === 'true';
  return { url: approved && environmentAllowed ? url : null, durationMinutes: 20 };
}
