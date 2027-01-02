/**
 * Isolated P1-P4 review build. Only copy audited Studio presentation modules.
 * No API routes, operational config, middleware, environment files, public asset
 * inventory, analytics, forms, or database clients enter the static export.
 * Never use this build for production.
 */
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { publicCases, mediaRegistry } from '../src/data/studio/cases.ts';
const root = process.cwd();
if ((process.env.VERCEL || process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'preview') throw new Error('Studio review builds are Preview-only');
const dir = mkdtempSync(join(tmpdir(), 'gh-studio-static-'));
const paths = ['src/app/studio','src/components/studio','src/data/studio','src/app/fonts/Montserrat-Variable.woff2','src/app/fonts/OFL.txt'];
const out = resolve(root, 'studio-preview-dist');
try {
  for (const path of paths) {
    mkdirSync(join(dir,path,'..'), { recursive:true });
    cpSync(join(root,path),join(dir,path),{recursive:true});
  }
  const cases=publicCases();
  // Next static exports cannot emit an empty dynamic route. No placeholder slug is generated.
  if (!cases.length) rmSync(join(dir,'src/app/studio/work/[slug]'),{recursive:true,force:true});
  for (const asset of cases.flatMap(record=>record.media)) {
    const approval=mediaRegistry.find(item=>item.path===asset.path);
    const source=join(root,'public',asset.path);
    if(!approval || !existsSync(source) || createHash('sha256').update(readFileSync(source)).digest('hex')!==approval.sha256) throw new Error('Unverified media file');
    const target=join(dir,'public',asset.path);
    mkdirSync(join(target,'..'),{recursive:true});
    cpSync(source,target);
  }
  symlinkSync(resolve(root,'node_modules'), join(dir,'node_modules'),'dir');
  const write = (path,content) => writeFileSync(join(dir,path),content);
  write('package.json', JSON.stringify({name:'gh-studio-preview',private:true,dependencies:{next:'15.5.31',react:'18.3.1','react-dom':'18.3.1'}}));
  write('tsconfig.json', JSON.stringify({compilerOptions:{target:'ES2020',lib:['DOM','ESNext'],strict:true,jsx:'preserve',module:'ESNext',moduleResolution:'node',esModuleInterop:true,skipLibCheck:true,noEmit:true,allowImportingTsExtensions:true,baseUrl:'.',paths:{'@/*':['./src/*']}},include:['src/**/*.tsx','src/**/*.ts','next-env.d.ts']}));
  write('next.config.js',"module.exports={output:'export',trailingSlash:true,poweredByHeader:false,experimental:{cpus:2}};\n");
  write('src/app/layout.tsx',`import type { Metadata } from 'next'; import localFont from 'next/font/local';
const font=localFont({src:'./fonts/Montserrat-Variable.woff2',weight:'400 900',variable:'--font-body',display:'swap'});
export const metadata: Metadata={metadataBase:new URL('https://ghoulhouse.fi'),robots:{index:false,follow:false,noarchive:true,noimageindex:true}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="fi"><body className={font.variable} style={{margin:0,background:'#F7F4EF'}}>{children}</body></html>}`);
  write('src/app/page.tsx',`export default function Page(){return <main style={{padding:32,color:'#111111',fontFamily:'var(--font-body),sans-serif'}}><h1>GhoulHouse Studio — Preview</h1><a href="/studio">Avaa Studio-esikatselu ↗</a></main>}`);
  mkdirSync(join(dir,'public'),{recursive:true});
  write('public/robots.txt','User-agent: *\nDisallow: /\n');
  // Explicit environment allowlist. No credentials, connection strings or provider keys.
  const env = Object.fromEntries(['PATH','HOME','TMPDIR','LANG','LC_ALL','TZ','SYSTEMROOT'].filter(key=>process.env[key]).map(key=>[key,process.env[key]]));
  const child=spawnSync(process.execPath,[join(root,'node_modules/next/dist/bin/next'),'build',dir],{cwd:dir,env:{...env,NEXT_TELEMETRY_DISABLED:'1',NODE_ENV:'production'},stdio:'inherit'});
  if(child.status!==0) throw new Error('Static export build failed');
  const exportDir=join(dir,'out');
  for(const path of ['studio/index.html','studio/services/index.html','studio/about/index.html','studio/contact/index.html','studio/work/index.html',...cases.map(record=>'studio/work/'+record.slug+'/index.html'),'robots.txt']) if(!existsSync(join(exportDir,path))) throw new Error('Missing export: '+path);
  for(const path of ['api','_next/server','functions']) if(existsSync(join(exportDir,path))) throw new Error('Executable or API route in export: '+path);
  const htmls=['studio/index.html','studio/services/index.html','studio/about/index.html','studio/contact/index.html','studio/work/index.html',...cases.map(record=>'studio/work/'+record.slug+'/index.html')];
  for(const path of htmls){
    const html=readFileSync(join(exportDir,path),'utf8');
    if(/<form\b|googletagmanager|wa\.me|supabase\.co|stripe\.com/i.test(html)) throw new Error('Disallowed integration in '+path);
    if(!html.includes('noindex')) throw new Error('Missing noindex: '+path);
  }
  rmSync(out,{force:true,recursive:true});cpSync(exportDir,out,{recursive:true});
  console.log('Isolated Studio static export:',readdirSync(out).join(', '));
} finally {rmSync(dir,{force:true,recursive:true});}
