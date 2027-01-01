'use client';
import { useState, useRef, type FormEvent } from 'react';
import { validateAssessment, interests, type AssessmentErrors, type AssessmentField } from '@/lib/studio-assessment';
const choices:Record<typeof interests[number],string>={studio:'Studio Core',growth:'Growth Pilot',combined:'Studio + Growth',website:'Verkkosivut',brand:'Brändi ja visuaalinen suunnittelu',content:'Sisältötuotanto',other:'Muu / en vielä tiedä'};
export default function StudioAssessmentForm({initialInterest=''}:{initialInterest?:string}) {
 const [errors,setErrors]=useState<AssessmentErrors>({});const [busy,setBusy]=useState(false);const [message,setMessage]=useState('');const [interest,setInterest]=useState(interests.some(x=>x===initialInterest)?initialInterest:'');const status=useRef<HTMLDivElement>(null);
 function showErrors(next:AssessmentErrors){setErrors(next);setMessage('Tarkista merkityt kentät.');setTimeout(()=>document.getElementById('st-'+Object.keys(next)[0])?.focus(),0);}
 async function submit(event:FormEvent<HTMLFormElement>) {
  event.preventDefault();if(busy)return;
  const data=Object.fromEntries(new FormData(event.currentTarget).entries());const result=validateAssessment(data);setMessage('');
  if(!result.ok){showErrors(result.errors);return;}
  setErrors({});setBusy(true);let focusStatus=true;
  try{
   const response=await fetch('/api/studio-assessment',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(result.data),signal:AbortSignal.timeout(10000),cache:'no-store'});
   const reply=await response.json();
   if(reply.code==='invalid'){focusStatus=false;showErrors(reply.errors||{});return;}
   if(reply.code==='preview_disabled')setMessage('Tiedot tarkistettu. Ei lähetetty: esikatselun yhteydenottoja ei tallenneta.');
   else setMessage('Tarkistus ei onnistunut. Tietoja ei lähetetty. Yritä uudelleen.');
  } catch {setMessage('Tarkistus ei onnistunut. Tietoja ei lähetetty. Yritä uudelleen.');}
  finally{setBusy(false);if(focusStatus)setTimeout(()=>status.current?.focus(),0);}
 }
 const attrs=(field:AssessmentField)=>({id:'st-'+field,name:field,'aria-invalid':Boolean(errors[field]),'aria-describedby':errors[field]?'st-error-'+field:undefined});
 const error=(field:AssessmentField)=>errors[field]&&<p id={'st-error-'+field} className="st-error">{errors[field]}</p>;
 return <form className="st-form" noValidate onSubmit={submit} method="post" action="/api/studio-assessment">
  <p className="st-notice">Testilomake. Älä syötä oikeita henkilötietoja. Lomake validoi tiedot, mutta ei tallenna tai lähetä niitä.</p>
  <div className="st-form-row"><div className="st-field"><label htmlFor="st-name">Nimi *</label><input {...attrs('name')} autoComplete="off" maxLength={100} required/>{error('name')}</div><div className="st-field"><label htmlFor="st-company">Yritys *</label><input {...attrs('company')} autoComplete="off" maxLength={150} required/>{error('company')}</div></div>
  <div className="st-form-row"><div className="st-field"><label htmlFor="st-email">Sähköposti *</label><input {...attrs('email')} type="email" autoComplete="off" maxLength={200} required/>{error('email')}</div><div className="st-field"><label htmlFor="st-phone">Puhelin (valinnainen)</label><input {...attrs('phone')} type="tel" autoComplete="off" maxLength={40}/>{error('phone')}</div></div>
  <div className="st-form-row"><div className="st-field"><label htmlFor="st-interest">Kiinnostava palvelu *</label><select {...attrs('interest')} value={interest} onChange={e=>setInterest(e.target.value)} required><option value="">Valitse palvelu</option>{interests.map(value=><option key={value} value={value}>{choices[value]}</option>)}</select>{error('interest')}</div><div className="st-field"><label htmlFor="st-budget">Budjetti (valinnainen)</label><select {...attrs('budget')}><option value="">Ei vielä tiedossa</option><option value="under1000">Alle 1 000 €</option><option value="1000-2500">1 000–2 500 €</option><option value="2500plus">Yli 2 500 €</option></select>{error('budget')}</div></div>
  <div className="st-field"><label htmlFor="st-message">Mitä haluaisit kehittää? (valinnainen)</label><textarea {...attrs('message')} rows={5} maxLength={1500}/>{error('message')}</div>
  <div className="st-honeypot" aria-hidden="true"><label htmlFor="st-website">Verkkosivu (jätä tyhjäksi)</label><input id="st-website" name="website" tabIndex={-1} autoComplete="off"/></div><input type="hidden" name="source" value="/yhteys"/>
  <small>* Pakolliset kentät. <a className="st-link" href="/tietosuoja">Tietosuoja</a></small>
  <button className="st-btn" disabled={busy} type="submit">{busy?'Tarkistetaan…':'Testaa kartoituslomake'}<span aria-hidden="true">↗</span></button>
  <div ref={status} role="status" aria-live="polite" tabIndex={-1} className={message?'st-form-status':''}>{message}</div>
  <noscript><p>Testilomake vaatii JavaScriptin. Yhteydenottoa ei lähetetä.</p></noscript>
 </form>
}
