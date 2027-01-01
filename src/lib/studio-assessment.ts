export type Assessment = { name: string; company: string; email: string; phone: string; interest: string; budget: string; message: string; website: string; source: string };
export const interests = ['studio','growth','combined','website','brand','content','other'] as const;
export type AssessmentField = keyof Assessment;
export type AssessmentErrors = Partial<Record<AssessmentField,string>>;
const caps: Record<AssessmentField,number> = { name:100, company:150,email:200,phone:40,interest:30,budget:40,message:1500,website:200,source:150 };
export function validateAssessment(input: unknown): {ok:true;data:Assessment}|{ok:false;errors:AssessmentErrors} {
  const values = input && typeof input === 'object' && !Array.isArray(input) ? input as Record<string,unknown> : {};
  const data = Object.fromEntries(Object.keys(caps).map(key=>[key,typeof values[key]==='string' ? (values[key] as string).trim() : ''])) as Assessment;
  const errors:AssessmentErrors={};
  for (const key of Object.keys(caps) as AssessmentField[]) if (data[key].length>caps[key]) errors[key]='Syötä lyhyempi arvo.';
  if(data.name.length<2) errors.name='Kirjoita nimi.';
  if(data.company.length<2) errors.company='Kirjoita yrityksen nimi.';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email='Tarkista sähköpostiosoite.';
  if(!interests.some(x=>x===data.interest)) errors.interest='Valitse kiinnostava palvelu.';
  if(data.website) errors.website='Virheellinen pyyntö.';
  if(data.phone && !/^[+\d\s().-]{5,40}$/.test(data.phone)) errors.phone='Tarkista puhelinnumero.';
  if(data.source && !/^\/[a-z0-9\-\/]*$/.test(data.source)) errors.source='Virheellinen lähde.';
  return Object.keys(errors).length ? {ok:false,errors} : {ok:true,data};
}
