/** Draft commercial prices are server-only configuration, never committed to public Git. */
export function previewPrice(interest:string):string|null {
  try {
    const prices=JSON.parse(process.env.GH_STUDIO_PREVIEW_CATALOG || '{}') as Record<string,unknown>;
    const value=prices[interest];
    return typeof value==='number' && Number.isSafeInteger(value) && value>0 ? value.toLocaleString('fi-FI') : null;
  } catch { return null; }
}
