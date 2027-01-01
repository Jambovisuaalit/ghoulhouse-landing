import { NextRequest, NextResponse } from 'next/server';
import { validateAssessment } from '@/lib/studio-assessment';
export const dynamic='force-dynamic';
const json=(body:unknown,status:number)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});
export async function POST(request:NextRequest) {
  const origin=request.headers.get('origin');
  const host=request.headers.get('host');
  try { if (origin && new URL(origin).host!==host) return json({ok:false,code:'invalid_origin'},403); } catch { return json({ok:false,code:'invalid_origin'},403); }
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return json({ok:false,code:'invalid_content_type'},415);
  if(Number(request.headers.get('content-length')||0)>10000) return json({ok:false,code:'too_large'},413);
  let body:unknown;
  try {
    const reader=request.body?.getReader();
    const chunks:Uint8Array[]=[];let size=0;
    if(reader) { while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>10000){await reader.cancel();return json({ok:false,code:'too_large'},413);}chunks.push(value);} }
    const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
    body=JSON.parse(new TextDecoder().decode(bytes));
  } catch {return json({ok:false,code:'invalid_json'},400);}
  const result=validateAssessment(body);
  if(!result.ok) return json({ok:false,code:'invalid',errors:result.errors},422);
  // No verified Studio/Growth intake contract exists. Never persist or forward this request.
  return json({ok:false,code:'preview_disabled'},503);
}
