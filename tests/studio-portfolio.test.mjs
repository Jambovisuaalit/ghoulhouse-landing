import test from 'node:test';
import assert from 'node:assert/strict';
import { publicCases, findPublicCase, caseRegistry, mediaRegistry } from '../src/data/studio/cases.ts';
const approval={source:'test-only-evidence',approvedBy:'test-only-reviewer',approvedOn:'2027-01-02'};
const example={slug:'unit-test-only',client:'Test only',title:'Test only',category:'Verkkosivustot',summary:'Test summary',status:'approved',approval,situation:'Test situation',action:'Test action',media:[]};
const asset={...approval,id:'test',path:'/studio-media/test.webp',sha256:'a'.repeat(64),width:640,height:480};
test('real registry contains no unverified case or media; unknown returns undefined',()=>{
  assert.equal(caseRegistry.length,0);assert.equal(mediaRegistry.length,0);assert.deepEqual(publicCases(),[]);assert.equal(findPublicCase('not-published'),undefined);
});
test('draft, missing evidence, invalid dates, invalid slugs, duplicates fail closed',()=>{
  for(const record of [{...example,status:'draft'},{...example,approval:undefined},{...example,approval:{...approval,approvedOn:'2027-02-31'}},{...example,slug:'../unsafe'},{...example,action:''},{...example,result:{text:'Test metric',evidence:''}}]) assert.deepEqual(publicCases([record]),[]);
  assert.deepEqual(publicCases([example,example]),[]);
});
test('public view excludes source metadata and unsupported results',()=>{
  const [record]=publicCases([{...example,result:{text:'Test result',evidence:'test-only'}}]);
  assert.equal(record.result,'Test result'); assert.equal(record.approval,undefined); assert.equal(record.status,undefined); assert.ok(!JSON.stringify(record).includes('test-only-evidence'));
  assert.equal(publicCases([example])[0].result,undefined);
});
test('media without verified approval, alt, safe path or unique ID blocks entire case',()=>{
  const record={...example,media:[{assetId:'test',alt:'Test description'}]};
  for(const assets of [[],[{...asset,path:'https://example.com/image.jpg'}],[{...asset,sha256:'wrong'}],[asset,asset],[{...asset,approvedBy:''}]]) assert.deepEqual(publicCases([record],assets),[]);
  assert.deepEqual(publicCases([{...record,media:[{assetId:'test',alt:''}]}],[asset]),[]);
  assert.deepEqual(publicCases([record],[asset])[0].media,[{path:asset.path,width:640,height:480,alt:'Test description',caption:undefined}]);
});
