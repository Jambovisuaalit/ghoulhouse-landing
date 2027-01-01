import { PageIntro } from '@/components/studio/StudioSections';
import StudioAssessmentForm from '@/components/studio/StudioAssessmentForm';
import { studioMeta } from '@/lib/studio-meta';
import { siteConfig } from '@/config/site';
export const metadata=studioMeta('Maksuton markkinointikartoitus','Kerro yrityksesi lähtötilanteesta ja tavoitteista. Kartoitus ei sido ostamaan.','/yhteys');
export default async function Page({searchParams}:{searchParams:Promise<{palvelu?:string}>}) {
 const q=await searchParams;return <main className="st-main"><PageIntro label="Yhteys" title="Aloitetaan keskustelu." description="Maksuton markkinointikartoitus on ensimmäinen askel kohti selkeämpää suunnitelmaa. Ei ostositoumusta."/><section className="st-section st-bone" id="kartoitus"><div className="st-shell st-contact-grid"><aside><h2>Millainen on seuraava askel?</h2><p>Käydään läpi nykyinen tekeminen, tavoite ja sopiva palvelukokonaisuus.</p><p><strong>GhoulHouse Oy</strong><br/>Helsinki, Suomi</p><p>{siteConfig.company.contactEmail}</p><p>Esikatselussa lomake ei luo liidiä tai käynnistä yhteydenottoa.</p></aside><StudioAssessmentForm initialInterest={q.palvelu}/></div></section></main>;
}
