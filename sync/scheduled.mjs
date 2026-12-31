import { pool, drain } from './worker.mjs';

async function connect(key, probe) {
  const url = new URL(process.env[key]);
  for (let attempt = 0; ; attempt++) {
    const db = pool(key, url.href);
    try {
      const result = await db.query(probe);
      if (!result.rows[0]?.ready) throw Error('Missing grants');
      return db;
    } catch (error) {
      await db.end();
      // Projects in a region may belong to either shared Supavisor cluster.
      if (
        attempt === 0 &&
        /^aws-1-eu-(north|central)-1\.pooler\.supabase\.com$/.test(url.hostname) &&
        /tenant or user not found|tenant not found/i.test(error.message)
      ) {
        url.hostname = url.hostname.replace('aws-1-', 'aws-0-');
        continue;
      }
      error.stage = key;
      throw error;
    }
  }
}

export async function runScheduled(enabled = false) {
  const source = await connect(
    'LANDING_DISPATCH_URL',
    "select has_function_privilege(current_user,'landing_sync.claim()','execute') as ready"
  );
  let target;
  try {
    target = await connect(
      'OS_RECEIVER_URL',
      "select has_function_privilege(current_user,'landing_sync.receive_landing_lead_v1(uuid,jsonb)','execute') as ready"
    );
    if (!enabled) return { probe: true, errors: 0, alerts: 0 };
    return await drain(source, target, 10);
  } finally {
    await Promise.all([source.end(), target?.end()]);
  }
}
