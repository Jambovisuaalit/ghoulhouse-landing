import test from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server.js';
import { loadTs } from './helpers/load-ts.mjs';
function env(values) { const old={}; for(const [key,v] of Object.entries(values)){old[key]=process.env[key];process.env[key]=v;} return ()=>{for(const [key,v]of Object.entries(old)){if(v===undefined)delete process.env[key];else process.env[key]=v;}}; }
const payload={company:'Synthetic QA',name:'QA',email:'qa@example.invalid',service:'websites',intent:'booking'};
function req(body=payload,type='application/json'){return new NextRequest('https://preview.example/studio'.replace('/studio','/api/studio/leads'),{method:'POST',headers:{'content-type':type},body:type==='application/json'?JSON.stringify(body):new URLSearchParams(body)});}
test('Studio Preview never invokes storage despite inherited enable/config flags',async()=>{
 const restore=env({VERCEL_ENV:'preview',STUDIO_LEADS_ENABLED:'true'});let calls=0;
 try{const {POST}=loadTs('src/app/api/leads/route.ts',{'@/lib/lead-storage':{storeLead:async()=>{calls++;throw Error('MUST NOT CALL')},LeadStorageError:class extends Error{}}});const response=await POST(req());assert.equal(response.status,202);assert.equal((await response.json()).mode,'preview');assert.equal(calls,0);assert.match(response.headers.get('set-cookie'),/HttpOnly/i);assert.match(response.headers.get('set-cookie'),/SameSite=strict/i);
 const form=await POST(req(payload,'application/x-www-form-urlencoded'));assert.equal(form.status,303);assert.equal(form.headers.get('location'),'/studio?lead=preview#yhteys');assert.equal(calls,0);
 }finally{restore()}
});
test('Studio production refuses absent independent approvals',async()=>{const restore=env({VERCEL_ENV:'production',STUDIO_LEADS_ENABLED:'true',STUDIO_INTAKE_APPROVED:'false'});try{const {POST}=loadTs('src/app/api/leads/route.ts');assert.equal((await POST(req())).status,503);}finally{restore()}});
test('signed receipt rejects forged, expired, future and preview status in production',()=>{
 const restore=env({VERCEL_ENV:'production',STUDIO_LEADS_ENABLED:'true',STUDIO_INTAKE_APPROVED:'true',STUDIO_PRIVACY_APPROVED:'true',GH_RELEASE_APPROVED:'true',GH_FIREWALL_VERIFIED:'true',GH_SERVICE_INTAKE_VERIFIED:'true',STUDIO_RECEIPT_SECRET:'synthetic-local-fixture-only-not-a-credential'});
 try{const {createStudioReceipt,studioReceiptStatus}=loadTs('src/lib/studio-receipt.ts',{'@/commercial/catalog':{hasOSCatalogBinding:()=>true}});const token=createStudioReceipt('11111111-1111-4111-8111-111111111111',1000);assert.equal(studioReceiptStatus(token,1001),'received');assert.equal(studioReceiptStatus(token+'x',1001),null);assert.equal(studioReceiptStatus(token,1000+600001),null);assert.equal(studioReceiptStatus(token,999),null);assert.equal(studioReceiptStatus('preview',1001),null);assert.equal(studioReceiptStatus(undefined),null);}finally{restore()}
});
test('Studio rejects spoofed product code before any persistence',async()=>{
 const restore=env({VERCEL_ENV:'preview'});try{const {POST}=loadTs('src/app/api/leads/route.ts');assert.equal((await POST(req({...payload,productCode:'STUDIO_GROWTH'}))).status,400);}finally{restore()}
});
