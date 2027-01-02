import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { NextRequest } from 'next/server.js';
import { loadTs } from './helpers/load-ts.mjs';

test('Studio route pins source, denies disabled form, rejects invalid inputs; generic ignores spoofed source', async () => {
  const prior = process.env.STUDIO_LEADS_ENABLED;
  const envBefore = { VERCEL_ENV: process.env.VERCEL_ENV, STUDIO_INTAKE_APPROVED: process.env.STUDIO_INTAKE_APPROVED, STUDIO_PRIVACY_APPROVED: process.env.STUDIO_PRIVACY_APPROVED, GH_RELEASE_APPROVED:process.env.GH_RELEASE_APPROVED, GH_FIREWALL_VERIFIED:process.env.GH_FIREWALL_VERIFIED, GH_SERVICE_INTAKE_VERIFIED:process.env.GH_SERVICE_INTAKE_VERIFIED, STUDIO_RECEIPT_SECRET: process.env.STUDIO_RECEIPT_SECRET };
  Object.assign(process.env, { VERCEL_ENV: 'production', STUDIO_INTAKE_APPROVED: 'true', STUDIO_PRIVACY_APPROVED: 'true', GH_RELEASE_APPROVED:'true', GH_FIREWALL_VERIFIED:'true', GH_SERVICE_INTAKE_VERIFIED:'true', STUDIO_RECEIPT_SECRET: 'synthetic-local-fixture-only-not-a-credential' });
  const calls = [];
  const catalogSource=loadTs('src/commercial/catalog.ts');
  const mocks = {'@/commercial/catalog':{...catalogSource,hasOSCatalogBinding:()=>true},'@/lib/lead-storage': {storeLead: async (...args) => { calls.push(args); return '11111111-1111-4111-8111-111111111111'; }, LeadStorageError: class extends Error {}}};
  const {POST} = loadTs('src/app/api/leads/route.ts',mocks);
  const base = {company:'TESTI - Studio',name:'QA',email:'qa@example.invalid',service:'websites',intent:'photos',source:'forged',cost_center:'02_Growth'};
  const req=(url,body=base)=>new NextRequest('https://ghoulhouse.fi'+url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  try {
    delete process.env.STUDIO_LEADS_ENABLED;
    assert.equal((await POST(req('/api/studio/leads'))).status,503);
    process.env.STUDIO_LEADS_ENABLED='true';
    assert.equal((await POST(req('/api/studio/leads',{...base,email:'invalid'}))).status,400);
    assert.equal(calls.length,0);
    assert.equal((await POST(req('/api/studio/leads'))).status,201);
    assert.equal(calls[0][0].intent,'booking');
    assert.equal(calls[0][3],'ghoulhouse_studio');
    assert.equal(calls[0][0].source, undefined);
    assert.equal(calls[0][0].cost_center, undefined);
    assert.equal((await POST(req('/api/leads',{...base,intent:'booking'}))).status,201);
    assert.equal(calls[1][3],undefined);
  } finally { for (const [key, value] of Object.entries(envBefore)) { if (value === undefined) delete process.env[key]; else process.env[key] = value; } if(prior===undefined)delete process.env.STUDIO_LEADS_ENABLED; else process.env.STUDIO_LEADS_ENABLED=prior; }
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
