import assert from 'node:assert/strict';
const base = process.env.QA_BASE_URL || 'http://127.0.0.1:3000';
const page = async (path) => {const r=await fetch(base+path);assert.equal(r.status,200,path);return r.text();};
const home=await page('/');
assert(home.includes('750 €') && home.includes('/growth-pilot#kartoitus'));
const pilot=await page('/growth-pilot');
const terms=await page('/sopimusehdot/growth-pilot-v2');
for(const html of [pilot,terms]) for(const term of ['750 €','2 250 €','90 päivän','8 somejulkaisua','kampanjasivu','korjauskierros','7 vrk','1 kk','Mediabudjetit']) assert(html.includes(term),term);
assert(!pilot.includes('buy.stripe.com'),'Unverified checkout CTA');
assert(pilot.includes('mailto:hello@ghoulhouse.fi') && pilot.includes('id="kartoitus"'));
for(const path of ['/markkinointikumppanuus','/joulukampanja']){
 const r=await fetch(base+path+'?utm_source=qa',{redirect:'manual'});
 assert.equal(r.status,307); const target=new URL(r.headers.get('location'),base);
 assert.equal(target.pathname,'/growth-pilot'); assert.equal(target.searchParams.get('utm_source'),'qa');
}
console.log('Growth Pilot V2 read-only public-page smoke tests passed.');
