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
  // Actual OS releases are versioned separately for each service, not one guessed ID.
  const source = catalog as unknown as { authority:string; products:Array<{ code:string; osCatalogId?:string|null; osCatalogVersion?:number|null; osProductId?:string|null }> };
  const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const rows=source.products;
  const required=["STUDIO_CORE","GROWTH_PILOT","STUDIO_GROWTH"];
  return source.authority==="os-active-catalogue-export" && rows.length===3 &&
    required.every(code=>rows.filter(row=>row.code===code).length===1) &&
    rows.every(row=>uuid.test(row.osCatalogId??"") && uuid.test(row.osProductId??"") && Number.isInteger(row.osCatalogVersion) && (row.osCatalogVersion??0)>0) &&
    new Set(rows.map(row=>row.osProductId)).size===3;
}
