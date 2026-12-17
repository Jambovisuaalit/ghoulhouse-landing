// Node 20+. Read-only route checks. Usage: node route-contract.mjs https://ghoulhouse.fi
const origin = new URL(process.argv[2] || 'https://ghoulhouse.fi').origin;
const paths = ['/', '/markkinointikumppanuus','/somepalvelut','/verkkosivut-rakennusyrityksille','/google-nakyvyys','/rakennusalan-markkinointi','/lvi-yrityksille','/saneerausyrityksille','/referenssit','/tietosuoja'];
const aliases = [['/kampanja',307],['/joulukampanja',308]];
let failed = 0;
const check = (ok,label) => { console.log((ok?'PASS ':'FAIL ')+label); if(!ok) failed++; };
const get = (path) => fetch(new URL(path,origin),{redirect:'manual',signal:AbortSignal.timeout(15000)});
for(const path of paths){
  try {
    const res=await get(path); check(res.status===200,path+' HTTP 200 (actual '+res.status+')');
    if(res.status!==200) continue;
    const html=await res.text();
    const h1=html.match(/<h1(?:\s[^>]*)?>/gi)||[];
    check(h1.length===1,path+' exactly one H1');
    const canonical=(html.match(/<link\b[^>]*>/gi)||[]).find(x=>/\brel\s*=\s*["']canonical["']/i.test(x));
    const href=canonical?.match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1];
    check(!!href && new URL(href,origin).pathname===path && new URL(href,origin).hostname==='ghoulhouse.fi',path+' canonical');
    if(['/', '/markkinointikumppanuus','/somepalvelut','/verkkosivut-rakennusyrityksille','/google-nakyvyys','/rakennusalan-markkinointi'].includes(path)){
      check(/Pyydä maksuton markkinointikartoitus/i.test(html),path+' shared CTA text');
    }
    const links=(html.match(/<a\b[^>]*>/gi)||[]).map(a=>a.match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1]).filter(Boolean);
    const stale=links.filter(link=>{try{const u=new URL(link,origin);return (u.origin===origin||u.hostname==='ghoulhouse.fi') && aliases.some(([p])=>u.pathname===p)}catch{return false}});
    check(stale.length===0,path+' no internal campaign alias links');
  }catch(e){check(false,path+' '+e.message)}
}
for(const [path,status] of aliases){
  try {
    const res=await get(path+'?utm_source=route_qa');
    check(res.status===status,path+' redirect '+status+' (actual '+res.status+')');
    const location=res.headers.get('location');
    const dest=location?new URL(location,origin):null;
    check(dest?.pathname==='/markkinointikumppanuus',path+' canonical destination');
    check(dest?.searchParams.get('utm_source')==='route_qa',path+' preserves UTM');
  }catch(e){check(false,path+' '+e.message)}
}
try{
 const res=await get('/sitemap.xml');const xml=await res.text();
 check(res.status===200,'sitemap HTTP 200');
 const locs=[...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map(m=>new URL(m[1].trim(),origin).pathname);
 check(paths.every(p=>locs.includes(p)||p==='/tietosuoja'),'sitemap includes canonical public routes');
 check(!aliases.some(([p])=>locs.includes(p)),'sitemap excludes campaign aliases');
}catch(e){check(false,'sitemap '+e.message)}
console.log('Failures:',failed);process.exitCode=failed?1:0;
