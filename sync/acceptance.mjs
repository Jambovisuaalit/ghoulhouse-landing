import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { drain } from './worker.mjs';

const os = new PGlite(), land = new PGlite();
const read = path => readFileSync(path,'utf8');
const root = process.env.OS_ROOT ?? '../../os-v1';
const ddl = read(root+'/supabase/migrations/20261226040419_gh_os_crm_intake_v1.sql');
const roles = 'create role anon; create role authenticated; create role service_role;';
await os.exec(roles + `
create table public.organizations(id uuid primary key);
insert into organizations values(gen_random_uuid());
create table crm_companies(organization_id uuid,id uuid,primary key(organization_id,id));
create schema gh_private;
create function gh_private.crm_valid_business_id(text) returns boolean language sql as 'select true';
` + ddl.slice(ddl.indexOf('create table public.crm_intake'),ddl.indexOf('create policy')) + `
alter table crm_intake_records add unique(organization_id,id);
insert into crm_intake_records(organization_id,source_name,source_version,source_row,source_kind,name,review_status,raw_record)
select id,'fixture','1',n,'prospect','fixture','HOLD','{}' from organizations,generate_series(1,5239)n;
create temp table baseline as select * from crm_intake_records;
` + read(root+'/sync/receiver.sql'));
await land.exec(roles + `
create table leads(id uuid primary key default gen_random_uuid(),source text default 'ghoulhouse.fi',
company text default 'Demo',name text default 'Test',email text,phone text default '123456',
intent text,service text,profile text,website text,instagram text,message text,no_profile boolean);
` + read('outbox.sql'));
const scalar = async (db,sql) => Object.values((await db.query(sql)).rows[0])[0];
const count = () => scalar(os,'select count(*) from crm_intake_records');
const send = "select landing_sync.receive_landing_lead_v1(gen_random_uuid(),";
const data = '{"name":"Test","company":"Demo","phone":"123456"}';
await test('anonymous receiver denied',async()=>{
  await os.exec('set role anon');
  await assert.rejects(os.query(send+"'"+data+"')"),{code:'42501'});
  await os.exec('reset role');
});
await test('missing binding fails closed',async()=>{
  await assert.rejects(os.query(send+"'"+data+"')"),{code:'P0002'});
  await os.exec('insert into landing_sync.binding(organization_id) select id from organizations');
});
await test('tenant injection rejected',async()=>{
  await assert.rejects(os.query(send+"'"+data.replace('{','{"organization_id":"other",')+"')"),{code:'22023'});
});
await test('transaction rollback removes job',async()=>{
  await land.exec('begin; insert into leads default values; rollback');
  assert.equal(await scalar(land,'select count(*) from landing_sync.outbox'),0);
});
await test('only landing inserts queued',async()=>{
  await land.exec("insert into leads(source) values('other'); insert into leads default values");
  assert.equal(await scalar(land,'select count(*) from landing_sync.outbox'),1);
});
await test('restricted worker roles cannot read tables',async()=>{
  await land.exec('set role landing_dispatch');
  await os.exec('set role landing_receiver');
  await assert.rejects(land.query('select * from landing_sync.outbox'),{code:'42501'});
  await assert.rejects(os.query('select * from crm_intake_records'),{code:'42501'});
});
const expire = () => land.exec("reset role; update landing_sync.outbox set due=now(); set role landing_dispatch");
await test('lease recovery fences stale acknowledgments',async()=>{
  const token = await scalar(land,'select token from landing_sync.claim()');
  assert.equal((await land.query('select * from landing_sync.claim()')).rows.length,0);
  await expire();
  await land.query('select * from landing_sync.claim()');
  assert.equal(await scalar(land,`select landing_sync.finish('${token}',true)`),null);
  await expire();
});
await test('lost response yields alert and backoff',async()=>{
  const report = await drain(land,{query:async(...args)=>{await os.query(...args); throw Error();}});
  assert.deepEqual(report,{errors:1,alerts:1});
  assert.equal((await land.query('select * from landing_sync.claim()')).rows.length,0);
});
await test('retry delivers once on HOLD and clears payload',async()=>{
  await expire();
  assert.deepEqual(await drain(land,os),{errors:0,alerts:0});
  await os.exec('reset role');
  await land.exec('reset role');
  assert.equal(await count(),5240);
  assert.equal(await scalar(os,"select count(*) from crm_intake_records join landing_sync.binding using(organization_id) where source_name='ghoulhouse.fi' and review_status='HOLD' and linked_company_id is null"),1);
  assert.equal(await scalar(land,'select delivered is not null and payload is null from landing_sync.outbox'),true);
});
await test('all baseline rows unchanged',async()=>{
  assert.equal(await scalar(os,'select count(*) from (table baseline except table crm_intake_records) d'),0);
});
await Promise.all([os.close(),land.close()]);
