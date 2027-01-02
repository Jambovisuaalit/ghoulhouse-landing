import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers/load-ts.mjs';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
test('catalogue projection is exact, codes/terms are not manufactured OS release',()=>{
 const raw=readFileSync('src/commercial/catalog.json');assert.equal(createHash('sha256').update(raw).digest('hex'),'bb4812e9744713d69bbf5bd3e0731a8df93d6e9a701bc578aa39a87199f9d406');const c=JSON.parse(raw);assert.deepEqual(c.products.map(p=>p.monthlyNetCents),[99000,150000,249000]);assert.equal(c.products[0].minimumMonths,3);assert.equal(c.products[1].minimumMonths,null);assert.equal(c.osCatalogId,null);
});
test('Calendar rejects generic, untrusted, credential and PII URL shapes',()=>{
 const {googleBookingUrl}=loadTs('src/commercial/booking.ts');for(const u of ['https://calendar.google.com/','https://evil.test/schedule','http://calendar.app.google/test','https://calendar.app.google/test?email=pii','https://user@calendar.app.google/test','https://calendar.app.google/test#x'])assert.equal(googleBookingUrl(u),null);assert(googleBookingUrl('https://calendar.google.com/calendar/appointments/schedules/synthetic'));
});
test('Preview blocks inherited production Calendar approval and never permits an actual booking link',()=>{
 const names=['VERCEL_ENV','GH_CALENDAR_BOOKING_URL','GH_CALENDAR_BOOKING_APPROVED','GH_CALENDAR_DURATION_MINUTES','GH_CALENDAR_PREVIEW_LINK_APPROVED'];const old=Object.fromEntries(names.map(k=>[k,process.env[k]]));
 try{Object.assign(process.env,{VERCEL_ENV:'preview',GH_CALENDAR_BOOKING_URL:'https://calendar.app.google/synthetic',GH_CALENDAR_BOOKING_APPROVED:'true',GH_CALENDAR_DURATION_MINUTES:'20',GH_CALENDAR_PREVIEW_LINK_APPROVED:'false'});const {bookingConfig}=loadTs('src/commercial/booking.ts');assert.equal(bookingConfig().url,null);process.env.GH_CALENDAR_PREVIEW_LINK_APPROVED='true';assert.equal(bookingConfig(true).url,null);process.env.GH_CALENDAR_DURATION_MINUTES='30';assert.equal(bookingConfig().url,null);}finally{for(const[k,v]of Object.entries(old)){if(v===undefined)delete process.env[k];else process.env[k]=v;}}
});
