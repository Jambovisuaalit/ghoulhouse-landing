import source from './catalog.json';
export type ProductCode = 'STUDIO_CORE' | 'GROWTH_PILOT' | 'STUDIO_GROWTH';
export const catalog = source;
export function product(code: ProductCode) {
  const value = catalog.products.find(item => item.code === code);
  if (!value) throw new Error('Unknown catalogue product');
  return value;
}
export function monthlyPrice(code: ProductCode) {
  return new Intl.NumberFormat('fi-FI', { maximumFractionDigits: 0 }).format(product(code).monthlyNetCents / 100);
}
export function contactHref(code?: ProductCode) { return code ? `/contact?product=${encodeURIComponent(code)}` : '/contact'; }
export function hasOSCatalogBinding() {
  return Boolean(catalog.osCatalogId && catalog.osCatalogVersion && catalog.products.every(item => item.osProductId));
}
