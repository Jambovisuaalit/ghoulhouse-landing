import pg from 'pg';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export async function drain(source, target, limit = 50) {
  let errors = 0;
  for (let i = 0; i < limit; i++) {
    const [job] = (await source.query('select * from landing_sync.claim()')).rows;
    if (!job) break;
    let ok = false;
    try {
      const result = await target.query(
        'select landing_sync.receive_landing_lead_v1($1,$2) as id',
        [job.id, JSON.stringify(job.data)]
      );
      ok = result.rows[0]?.id === job.id;
    } catch {
      // A missing acknowledgement can follow a committed insert.
    }
    const ack = await source.query('select landing_sync.finish($1,$2) as done', [job.token, ok]);
    if (!ok || !ack.rows[0]?.done) errors++;
  }
  const health = await source.query('select landing_sync.alerts() as count');
  return { errors, alerts: Number(health.rows[0].count) };
}

export function pool(key, value = process.env[key]) {
  const url = new URL(value);
  if (url.search || !url.password || !url.hostname || url.protocol !== 'postgresql:')
    throw Error('Invalid database configuration');
  const ssl = { rejectUnauthorized: true };
  if (url.hostname.endsWith('.pooler.supabase.com')) {
    // Packaged with the server function. Keep hostname verification enabled.
    ssl.ca = readFileSync(join(process.cwd(), 'sync/supabase-ca.crt'), 'utf8');
  }
  const db = new pg.Pool({ connectionString: url.href, ssl,
    max: 1, connectionTimeoutMillis: 5000, query_timeout: 15000 });
  db.on('error', () => { process.exitCode = 1; });
  return db;
}

async function run() {
  const source = pool('LANDING_DISPATCH_URL');
  const target = pool('OS_RECEIVER_URL');
  try {
    const report = await drain(source, target);
    console.log(JSON.stringify(report));
    if (report.errors || report.alerts) process.exitCode = 1;
  } finally {
    await Promise.all([source.end(), target.end()]);
  }
}

if (import.meta.main && process.env.LANDING_SYNC_ENABLED === 'true')
  run().catch(() => { console.error('Lead sync unavailable'); process.exitCode = 1; });
