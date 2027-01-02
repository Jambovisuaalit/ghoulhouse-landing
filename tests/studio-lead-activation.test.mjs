import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { NextRequest } from 'next/server.js';
import { loadTs } from './helpers/load-ts.mjs';

test('Studio route pins source, denies disabled form, rejects invalid inputs; generic ignores spoofed source', async () => {
  const prior = process.env.STUDIO_LEADS_ENABLED;
  const priorEnv = process.env.VERCEL_ENV;
  const priorRelease = process.env.STUDIO_RELEASE_APPROVED;
  const calls = [];
  const mocks = {'@/lib/lead-storage': {storeLead: async (...args) => { calls.push(args); return '11111111-1111-4111-8111-111111111111'; }, LeadStorageError: class extends Error {}}};
  const {POST} = loadTs('src/app/api/leads/route.ts',mocks);
  const base = {company:'TESTI - Studio',name:'QA',email:'qa@example.invalid',service:'websites',intent:'photos',source:'forged',cost_center:'02_Growth'};
  const req=(url,body=base)=>new NextRequest('https://ghoulhouse.fi'+url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  try {
    process.env.VERCEL_ENV='production';
    delete process.env.STUDIO_RELEASE_APPROVED;
    delete process.env.STUDIO_LEADS_ENABLED;
    assert.equal((await POST(req('/api/studio/leads'))).status,503);
    process.env.STUDIO_LEADS_ENABLED='true';
    assert.equal((await POST(req('/api/studio/leads'))).status,503);
    process.env.STUDIO_RELEASE_APPROVED='true';
    assert.equal((await POST(req('/api/studio/leads',{...base,email:'invalid'}))).status,400);
    assert.equal(calls.length,0);
    const verified=await POST(req('/api/studio/leads'));
    assert.equal(verified.status,201);
    assert.equal((await verified.json()).receipt,'11111111-1111-4111-8111-111111111111');
    assert.equal(calls[0][0].intent,'booking');
    assert.equal(calls[0][3],'ghoulhouse_studio');
    assert.equal(calls[0][0].source, undefined);
    assert.equal(calls[0][0].cost_center, undefined);
    assert.equal((await POST(req('/api/leads',{...base,intent:'booking'}))).status,201);
    assert.equal(calls[1][3],undefined);
  } finally { for (const [k,v] of Object.entries({STUDIO_LEADS_ENABLED:prior,VERCEL_ENV:priorEnv,STUDIO_RELEASE_APPROVED:priorRelease})) { if(v===undefined)delete process.env[k]; else process.env[k]=v; }}
});

test('isolated SQL: one Studio retry, one notification, one receipt, fixed attribution, legacy compatibility', async () => {
  const db=new PGlite();
  const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
  try {
    await db.exec(`create role anon; create role authenticated; create role service_role; create schema private;
      create table public.leads(id uuid primary key default gen_random_uuid(),source text,intent text,company text,name text,email text,profile text,phone text,website text,instagram text,message text,service text,no_profile boolean);
      create table private.test_notifications(lead_id uuid primary key, payload jsonb);
      create table public.crm_intake_records(id uuid primary key, organization_id uuid, source_name text, source_version text, source_row int, source_kind text, name text, review_status text, raw_record jsonb, linked_company_id uuid, unique(organization_id,id));
      create table public.organizations(id uuid primary key);
      insert into public.organizations values('11111111-1111-4111-8111-111111111111');`);
    for(const f of ['20261002224042_trusted_ghoulhouse_lead_ingest_v4.sql','20261016184511_lead_validation_deduplication.sql','20261016185140_lead_notification_recipient.sql'])await db.exec(read('supabase/migrations/'+f));
    await db.exec(read('sync/outbox.sql'));
    // Existing receiver shape only, in a disposable local database; no production data.
    await db.exec(`create role landing_receiver nologin;
      create table landing_sync.binding(singleton boolean primary key default true,organization_id uuid unique not null references organizations);
      insert into landing_sync.binding(organization_id) select id from organizations;
      create table landing_sync.receipts(lead_id uuid primary key, organization_id uuid not null references landing_sync.binding(organization_id), intake_id uuid unique not null, foreign key(organization_id,intake_id) references crm_intake_records(organization_id,id) deferrable initially deferred);`);
    await db.exec(read('sync/studio-os-receiver-v1.candidate.sql'));
    await db.exec(read('sync/studio-landing-v1.candidate.sql'));
    await db.exec(`create function private.test_notify() returns trigger language plpgsql as $$begin insert into private.test_notifications values(new.id,private.ghoulhouse_notification_payload(new));return new;end$$;
      create trigger test_notify after insert on public.leads for each row execute function private.test_notify();`);
    const args=`($1,'booking','TESTI - GH_STUDIO_LEAD_ACTIVATION_V1','QA','qa@example.invalid','Ei vielä verkkosivua tai Instagramia',null,null,null,'SYNTEETTINEN TESTI','websites',true)`;
    const submit=async(fn,rate)=>(await db.query('select public.'+fn+args+' as id',[rate])).rows[0].id;
    const id=await submit('submit_ghoulhouse_studio_lead_v1','a'.repeat(64));
    assert.equal(await submit('submit_ghoulhouse_studio_lead_v1','b'.repeat(64)),id);
    const one=(await db.query('select source from public.leads')).rows;
    assert.deepEqual(one,[{source:'ghoulhouse_studio'}]);
    const q=(await db.query('select payload from landing_sync.outbox where lead_id=$1',[id])).rows[0].payload;
    assert.equal(q.cost_center,'01_Studio');assert.equal(q.source,'ghoulhouse_studio');
    for(let i=0;i<2;i++)assert.equal((await db.query('select landing_sync.receive_landing_lead_v1($1,$2) as id',[id, JSON.stringify(q)])).rows[0].id,id);
    assert.equal((await db.query('select count(*)::int as n from landing_sync.receipts')).rows[0].n,1);
    const intake=(await db.query('select source_name,review_status,raw_record,linked_company_id from crm_intake_records')).rows[0];
    assert.equal(intake.source_name,'ghoulhouse_studio'); assert.equal(intake.raw_record.cost_center,'01_Studio'); assert.equal(intake.review_status,'HOLD');assert.equal(intake.linked_company_id,null);
    const notify=(await db.query('select payload from private.test_notifications')).rows;
    assert.equal(notify.length,1); assert.match(notify[0].payload.subject,/TESTI/); assert.match(notify[0].payload.text,/01_Studio/);
    await assert.rejects(db.query('select landing_sync.receive_landing_lead_v1($1,$2)',[id,JSON.stringify({...q,cost_center:'02_Growth'})]),/invalid lead/);
    await assert.rejects(db.query('select landing_sync.receive_landing_lead_v1($1,$2)',[id,JSON.stringify({...q,message:'different'})]),/conflicting replay/);
    const legacy=await submit('submit_ghoulhouse_lead_v4','c'.repeat(64));
    assert.notEqual(legacy,id);
    const old=(await db.query('select payload from landing_sync.outbox where lead_id=$1',[legacy])).rows[0].payload;
    assert.equal(old.source,undefined);assert.equal(old.cost_center,undefined);
    await db.query('select landing_sync.receive_landing_lead_v1($1,$2)',[legacy,JSON.stringify(old)]);
    assert.equal((await db.query("select count(*)::int n from crm_intake_records where source_name='ghoulhouse.fi'")).rows[0].n,1);
    assert.equal((await db.query("select has_function_privilege('anon','public.submit_ghoulhouse_studio_lead_v1(text,text,text,text,text,text,text,text,text,text,text,boolean)','execute') as permitted")).rows[0].permitted,false);
  } finally {await db.close();}
});

test('trusted Edge restricts Studio routing and preserves old RPC; no external calls', async()=>{
  const priorDeno=globalThis.Deno, priorFetch=globalThis.fetch;
  let handler, seen=[];
  globalThis.Deno={env:{get:n=>({SUPABASE_URL:'https://example.invalid',SUPABASE_SECRET_KEYS:'{"default":"synthetic"}'})[n]},serve:f=>{handler=f}};
  try {
    loadTs('supabase/functions/ghoulhouse-lead-ingest/index.ts',{'npm:jose@6.2.12':{createRemoteJWKSet:()=>({}),jwtVerify:async()=>({payload:{environment:'production',owner_id:'team_zwsvoePoiBeskRuyl2Iar883',project_id:'prj_4St4iNqJbNIbdpsoOaftanarvDLW',project:'ghoulhouse-home'}})}});
    globalThis.fetch=async (url,init)=>{seen.push({url,body:JSON.parse(init.body)});return Response.json('11111111-1111-4111-8111-111111111111');};
    const request=(source)=>new Request('https://example.invalid',{method:'POST',headers:{authorization:'Bearer synthetic','x-gh-client-key':'a'.repeat(64),...(source?{'x-gh-lead-source':source}:{})},body:JSON.stringify({intent:'booking',company:'TESTI',source:'forged',cost_center:'02_Growth'})});
    assert.equal((await handler(request('bad'))).status,400);
    assert.equal(seen.length,0);
    assert.equal((await handler(request('ghoulhouse_studio'))).status,201);
    assert.match(seen[0].url,/submit_ghoulhouse_studio_lead_v1$/);
    assert.equal(seen[0].body.p_source,undefined);
    assert.equal((await handler(request())).status,201);
    assert.match(seen[1].url,/submit_ghoulhouse_lead_v4$/);
  } finally {globalThis.Deno=priorDeno;globalThis.fetch=priorFetch;}
});

test('Studio Preview never stores, even inherited flags, spoofed attribution or old form; native redirect neutral', async () => {
  const prior = Object.fromEntries(['VERCEL_ENV','STUDIO_PREVIEW_MODE','STUDIO_LEADS_ENABLED','STUDIO_RELEASE_APPROVED'].map(k=>[k,process.env[k]]));
  let calls=0;
  const {POST}=loadTs('src/app/api/leads/route.ts',{'@/lib/lead-storage':{storeLead:async()=>{calls++;throw Error('MUST NOT BE CALLED')},LeadStorageError:class extends Error{}}});
  const base={company:'TESTI - Studio Preview',name:'QA',email:'qa@example.invalid',service:'websites',intent:'booking',source:'forged',cost_center:'02_Growth'};
  const req=(url,body=base,headers={})=>new NextRequest('https://preview.example.invalid'+url,{method:'POST',headers:{'content-type':'application/json',...headers},body:JSON.stringify(body)});
  try {
    process.env.VERCEL_ENV='preview';process.env.STUDIO_LEADS_ENABLED='true';process.env.STUDIO_RELEASE_APPROVED='true';process.env.STUDIO_PREVIEW_MODE='true';
    const result=await POST(req('/api/studio/leads'));assert.equal(result.status,202);
    assert.deepEqual(await result.json(),{ok:true,status:'preview',sent:false,stored:false});
    assert.equal((await POST(req('/api/studio/leads',{...base,email:'invalid'}))).status,400);
    assert.equal((await POST(req('/api/studio/leads',{...base,fax:'bot'}))).status,400);
    assert.equal((await POST(req('/api/studio/leads',base,{'sec-fetch-site':'cross-site'}))).status,403);
    assert.equal((await POST(req('/api/leads'))).status,503);
    const html=await POST(new NextRequest('https://preview.example.invalid/api/studio/leads',{method:'POST',body:new URLSearchParams(base)}));
    assert.equal(html.status,303);assert.match(html.headers.get('location'),/lead=preview#yhteys$/);
    assert.equal(calls,0);
  } finally {for(const [k,v] of Object.entries(prior)){if(v===undefined) delete process.env[k]; else process.env[k]=v;}}
});

test('Studio browser confirmation requires a receipt and does not trust direct URL flags', async () => {
  const {isStudioReceipt}=loadTs('src/lib/studio-preview.ts');
  assert.equal(isStudioReceipt('received'),false);assert.equal(isStudioReceipt(null),false);
  assert.equal(isStudioReceipt('11111111-1111-4111-8111-111111111111'),true);
  const page=readFileSync('src/app/studio/page.tsx','utf8');
  assert.doesNotMatch(page,/lead === 'received'/);
  const form=readFileSync('src/app/studio/StudioContactForm.tsx','utf8');
  assert.match(form,/response.status === 201.*status === 'received'/);
  assert.match(form,/isStudioReceipt\(value.receipt\)/);
  assert.match(form,/value.sent === false && value.stored === false/);
  assert.match(form,/Testi valmis. Tietoja ei lähetetty eikä tallennettu/);
});

test('Studio paper price shown only in review, never production', () => {
  const prior = Object.fromEntries(['VERCEL_ENV','STUDIO_PREVIEW_MODE'].map(k=>[k,process.env[k]]));
  const {isStudioPricingReview}=loadTs('src/lib/studio-preview.ts');
  try {
    process.env.STUDIO_PREVIEW_MODE='true';delete process.env.VERCEL_ENV;assert.equal(isStudioPricingReview(),true);
    process.env.VERCEL_ENV='preview';assert.equal(isStudioPricingReview(),true);
    process.env.VERCEL_ENV='production';assert.equal(isStudioPricingReview(),false);
  } finally {for(const [k,v] of Object.entries(prior)){if(v===undefined)delete process.env[k]; else process.env[k]=v;}}
});
