import { ImageResponse } from 'next/og';
export const runtime = 'edge';
export async function GET() {
  return new ImageResponse(<div style={{ display:'flex', flexDirection:'column', justifyContent:'space-between', width:'100%', height:'100%', padding:64, background:'#F7F4EF', color:'#111111', borderTop:'16px solid #C9282D', fontFamily:'sans-serif' }}><div style={{ display:'flex', fontSize:30 }}>GHOULHOUSE STUDIO</div><div style={{ display:'flex', fontSize:80, lineHeight:1.05 }}>Hyvä työ pitää näkyä.</div><div style={{ display:'flex', fontSize:26 }}>BRÄNDI · VERKKOSIVUT · SISÄLLÖT</div></div>,{width:1200,height:630});
}
