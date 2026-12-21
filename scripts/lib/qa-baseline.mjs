// Temporary, SHA-bound migration comparison. Never infer this from an HTTP
// failure: missing production identity must still fail closed on other PR bases.
export const migrationBaseline = Object.freeze({
  prBaseSha: '3cc44f17b6645f121f030e014609c764c9ba2c10',
  sha: '9946fcf1ad4dbe79fc21fdc5ca91ae3c051e2d5f',
  base: 'https://ghoulhouse-home-cycc7o1hq-info-32533854s-projects.vercel.app',
  environment: 'preview',
  kind: 'pre-dependency-update-next-preview',
});

export function selectBaseline(prBaseSha) {
  if (prBaseSha === migrationBaseline.prBaseSha) return migrationBaseline;
  return { base: 'https://ghoulhouse.fi', sha: prBaseSha, environment: 'production', kind: 'production-pr-base' };
}

export async function verifyBaseline(target, fetcher = fetch) {
  const response = await fetcher(`${target.base}/api/qa-version`, { cache: 'no-store', signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw Error('Baseline identity unavailable');
  const identity = await response.json();
  if (!/^[a-f0-9]{40}$/.test(target.sha || '') || identity.sha !== target.sha || identity.environment !== target.environment ||
      !/^ghoulhouse-home-[a-z0-9]+-info-32533854s-projects\.vercel\.app$/.test(identity.url || '')) {
    throw Error('Baseline identity mismatch');
  }
  const immutable = `https://${identity.url}`;
  if (target.kind !== 'production-pr-base' && immutable !== target.base) throw Error('Baseline host mismatch');
  return { ...target, base: immutable };
}
