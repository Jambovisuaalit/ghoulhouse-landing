import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const m=JSON.parse(await readFile(new URL('./recovery-manifest.json',import.meta.url),'utf8'));
let failures=0;
for(const [file,original] of Object.entries(m.baselineRawSha1)){
 const expected=m.copyRevisionRawSha1[file]||original;
 try{const data=await readFile(new URL(file,import.meta.url));const actual=createHash('sha1').update(data).digest('hex');if(actual!==expected){failures++;console.error('FAIL',file,'SHA-1 mismatch')}else console.log('PASS',file)}catch(e){failures++;console.error('FAIL',file,e.code||e.message)}
}
console.log('Source gate failures:',failures);
if(failures)process.exitCode=1;
