// Legacy campaign destination; retain query parameters for measurement.
export function GET(request: Request) {
  const url = new URL(request.url);
  url.pathname = '/growth-pilot';
  return Response.redirect(url, 307);
}
