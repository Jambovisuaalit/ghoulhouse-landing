import { caseCategories, type CaseCategory } from './case-categories.ts';
export type Approval = { source: string; approvedBy: string; approvedOn: string };
export type CaseMedia = { assetId: string; alt: string; caption?: string };
export type MediaApproval = Approval & { id: string; path: string; sha256: string; width: number; height: number };
export type CaseRecord = {
  slug: string; title: string; client: string; category: CaseCategory; summary: string;
  status: 'draft' | 'approved'; approval?: Approval; situation: string; action: string;
  result?: { text: string; evidence: string }; media: readonly CaseMedia[];
};
export type PublicMedia = { path: string; width: number; height: number; alt: string; caption?: string };
export type PublicCase = Omit<CaseRecord, 'status' | 'approval' | 'media' | 'result'> & {
  result?: string; media: PublicMedia[];
};
// No client permission or approved client imagery has been verified for this release.
// Entries must come from the approved case/asset evidence in the existing workflow.
export const caseRegistry: readonly CaseRecord[] = [];
export const mediaRegistry: readonly MediaApproval[] = [];

const present = (value: string | undefined) => Boolean(value?.trim());
const approved = (value?: Approval) => Boolean(value && present(value.source) && present(value.approvedBy) &&
  /^\d{4}-\d{2}-\d{2}$/.test(value.approvedOn) && Number.isFinite(Date.parse(value.approvedOn)) &&
  new Date(value.approvedOn).toISOString().slice(0,10) === value.approvedOn);
export function validMedia(asset: MediaApproval) {
  return approved(asset) && /^\/studio-media\/[a-z0-9][a-z0-9/_-]*\.(webp|jpg|jpeg|png|avif)$/.test(asset.path) &&
    !asset.path.includes('//') && /^[a-f0-9]{64}$/.test(asset.sha256) &&
    Number.isInteger(asset.width) && asset.width > 0 && Number.isInteger(asset.height) && asset.height > 0;
}
export function publicCases(records: readonly CaseRecord[] = caseRegistry, assets: readonly MediaApproval[] = mediaRegistry): PublicCase[] {
  return records.flatMap(record => {
    if (record.status !== 'approved' || !approved(record.approval) ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug) ||
        records.filter(candidate => candidate.slug === record.slug).length !== 1 ||
        !caseCategories.includes(record.category) ||
        ![record.title, record.client, record.summary, record.situation, record.action].every(present) ||
        (record.result && (!present(record.result.text) || !present(record.result.evidence)))) return [];
    const media: PublicMedia[] = [];
    for (const item of record.media) {
      const matches = assets.filter(asset => asset.id === item.assetId);
      const asset = matches[0];
      if (matches.length !== 1 || !validMedia(asset) || !present(item.alt)) return [];
      media.push({ path: asset.path, width: asset.width, height: asset.height, alt: item.alt, caption: item.caption });
    }
    // Never return approval metadata, evidence paths, or unpublished records to client components.
    return [{ slug: record.slug, title: record.title, client: record.client, category: record.category,
      summary: record.summary, situation: record.situation, action: record.action, result: record.result?.text, media }];
  });
}
export function findPublicCase(slug: string) { return publicCases().find(record => record.slug === slug); }
export function relatedCases(record: PublicCase) {
  return publicCases().filter(other => other.slug !== record.slug)
    .sort((a,b) => Number(b.category === record.category) - Number(a.category === record.category)).slice(0,3);
}
