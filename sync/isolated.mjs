import pg from 'pg';
import fs from 'node:fs';
import { drain } from './worker.mjs';
import assert from 'node:assert/strict';
const read = (p) => fs.readFileSync(p, 'utf8');
const admin = (database) =>
  new pg.Pool({ host: process.env.TEST_SOCKET, port: 55439, user: 'postgres', database });
if (
  !process.env.TEST_SOCKET?.startsWith('/tmp/lead-sync.') ||
  !fs.existsSync(process.env.TEST_SOCKET + '/fresh-cluster')
)
  throw Error('Use isolated.sh');
const root = admin('postgres'),
  os = admin('ostest'),
  land = admin('landtest');
let step = 'setup';
try {
  for (const name of ['ostest', 'landtest']) {
    await root.query('create database ' + name);
  }
  await root.query('create role anon; create role authenticated; create role service_role');
  await os.query(
    "create schema auth;create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql as 'select null::uuid';create function auth.jwt() returns jsonb language sql as 'select null::jsonb'"
  );
  const fixture = read('../tests/notification-recovery.test.mjs')
    .split('await db.exec(`')[1]
    .split('`);')[0];
  await land.query(
    'create schema private;' +
      fixture
        .split('create schema private;')[1]
        .replace(', service text, no_profile boolean', '')
        .replace('active boolean', 'active boolean,command text')
        .replace('insert into cron.job values', 'insert into cron.job(jobname,active) values') +
      `
create function cron.schedule(text,text,text) returns integer language sql as 'select 1';
create function cron.unschedule(text) returns boolean language sql as 'select true';
create function public.submit_ghoulhouse_lead(text,text,text,text,text,text,text,text,text) returns uuid language sql as 'select null::uuid';`
  );
  for (const [repo, db] of [
    [process.env.OS_ROOT, os],
    ['..', land],
  ]) {
    const path = repo + '/supabase/migrations/';
    for (step of fs.readdirSync(path).sort())
      await db.query(read(path + step).replace('create extension if not exists pg_cron;', ''));
    console.log(repo, 'migrated');
  }
  step = 'leads constraints';
  await land.query(`alter table public.leads
 alter created_at set not null, alter source set not null, alter intent set not null,
 alter company set not null, alter name set not null, alter profile set not null,
 add check (char_length(company) between 1 and 120),
 add check (char_length(name) between 1 and 120),
 add check (char_length(profile) between 1 and 300),
 add check (char_length(email) between 3 and 254),
 add check (char_length(instagram)<=120), add check (char_length(phone)<=40),
 add check (char_length(website)<=300), add check (char_length(message)<=1200),
 add check (intent in ('photos','booking'))`);
  step = 'sync';
  await os.query(
    read(process.env.OS_ROOT + '/sync/receiver.sql') +
      "insert into organizations(name) values('Demo');insert into landing_sync.binding(organization_id) select id from organizations"
  );
  await land.query(
    read('../sync/outbox.sql') +
      'create trigger trg_notify_ghoulhouse_lead after insert on public.leads for each row execute function private.notify_ghoulhouse_lead()'
  );
  step = 'TLS';
  const pass = crypto.randomUUID();
  const pool = async (database, user) => {
    await root.query('alter role ' + user + " login password '" + pass + "'");
    return new pg.Pool({
      host: '127.0.0.1',
      port: 55439,
      user,
      password: pass,
      database,
      ssl: { ca: read(process.env.TEST_SOCKET + '/data/server.crt'), rejectUnauthorized: true },
    });
  };
  const a = await pool('landtest', 'landing_dispatch'),
    b = await pool('ostest', 'landing_receiver');
  for (const client of [a, b]) {
    const result = await client.query(
      'select ssl,version from pg_stat_ssl where pid=pg_backend_pid()'
    );
    console.log(result.rows);
    assert(result.rows[0].ssl);
  }
  await assert.rejects(
    new pg.Client({ host: '127.0.0.1', port: 55439, ssl: { rejectUnauthorized: true } }).connect(),
    /self.signed/i
  );
  step = 'submit';
  const many = (n, fn) => Promise.all(Array.from({ length: n }, (_, i) => fn(i)));
  const ids = await many(
    40,
    async (i) =>
      (
        await land.query(
          "select public.submit_ghoulhouse_lead_v4($1,'booking',$2,'QA','QA@example.com','Ei vielä verkkosivua tai Instagramia',null,null,null,'QA','social',true) id",
          [(i % 20).toString(16).padStart(64, 'a'), 'Demo' + (i % 20)]
        )
      ).rows[0].id
  );
  assert.equal(new Set(ids).size, 20);
  step = 'replay';
  const job = (await land.query('select * from landing_sync.outbox limit 1')).rows[0];
  await many(8, () =>
    b.query('select landing_sync.receive_landing_lead_v1($1,$2)', [job.lead_id, job.payload])
  );
  step = 'drain';
  const reports = await many(8, () => drain(a, b));
  for (const report of reports) assert.deepEqual(report, { errors: 0, alerts: 0 });
  const check = async (db, sql, n) =>
    assert.equal(Number((await db.query('select count(*) n from ' + sql)).rows[0].n), n, sql);
  await check(
    os,
    "crm_intake_records where review_status='HOLD' and linked_company_id is null",
    20
  );
  await check(os, 'crm_intake_records', 20);
  await check(land, 'landing_sync.outbox where delivered is not null and attempts=1', 20);
  assert.deepEqual(
    (await os.query('select lead_id from landing_sync.receipts')).rows.map((r) => r.lead_id).sort(),
    [...new Set(ids)].sort()
  );
  step = 'notifications';
  await check(land, 'private.lead_notification_outbox', 20);
  await land.query('select private.reconcile_ghoulhouse_resend_requests()');
  await check(land, 'net.http_request_queue', 20);
  await land.query(`insert into net._http_response(id,status_code,content) select id,200,json_build_object('id','mock-'||id)::text from net.http_request_queue;
update private.lead_notification_outbox set next_attempt_at=now()-interval '1 second';
select private.reconcile_ghoulhouse_resend_requests()`);
  await check(land, "private.lead_notification_outbox where state='accepted'", 20);
  step = 'preservation';
  for (const n of [5239, 5241]) {
    await os.query(
      "begin; delete from landing_sync.receipts; delete from crm_intake_records; insert into crm_intake_records(organization_id,source_name,source_version,source_row,source_kind,name,review_status,raw_record) select id,'fixture','1',n,'prospect','fixture','HOLD','{}' from organizations,generate_series(1," +
        n +
        ')n; commit;'
    );
    const session = await os.connect();
    try {
      await session.query("set test.expected_rows='" + n + "'");
      await session.query(read(process.env.OS_ROOT + '/sync/preservation.sql'));
    } finally {
      session.release();
    }
    await check(os, 'crm_intake_records', n);
    console.log('Preserved', n, 'synthetic rows');
  }
  console.log('PASS');
} catch (e) {
  console.error(step, e.message, e.position, e.where);
  process.exit(1);
}
process.exit();
