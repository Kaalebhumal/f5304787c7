'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {createModel,pairing}=require('../study-sync.js');
const sandbox={window:{}};
for (const name of ['init','micro','methods','macro','marketing','market','exams'])
 vm.runInNewContext(fs.readFileSync(require.resolve('../study-'+name+'.js'),'utf8'),sandbox);
const ids=['alused','andmed','klient','mikro','arvestus','pakkumine','turud','mootmine','turundus','makro','rahandus','finants','avalik','maailm','strateegia'];
const slugs=ids.flatMap(id=>sandbox.window.STUDY.find(c=>c.id===id).lessons.map((_,i)=>id+'-'+(i+1)));
const m=createModel(slugs,Array.from(sandbox.window.STUDY_EXAMS,t=>t.length));
const pc={'alused-1-q':true,test0:4,test1:0,'note-alused-1':'private',memo0:'private',grade1:1,amount:7700};
const phone={'alused-1-c':true,test0:0,test5:7,'klient-3-c':true,lastLesson:'klient-3',lastTime:500};
test('Only known correct exercises, best valid scores and the last answered lesson can leave the browser',()=>{
 const p=m.snapshot({...pc,test4:5,'another-1-c':true,'alused-2-q':1,lastLesson:'private',lastTime:1});
 assert.deepEqual(p,{steps:['alused-1-q'],tests:[4,0,-1,-1,-1,-1],last:'',at:0});
 assert(!m.pack(p).includes('private'));
 assert.throws(()=>m.absorb({}, {...p,steps:['memo0']}));
 assert.throws(()=>m.absorb({}, {...p,tests:[1,1,1,1,5,0]}));
 assert.throws(()=>m.absorb({}, {...p,at:1,last:'klient-3'}));
});
test('Merging partial checks is commutative and idempotent and keeps notes local',()=>{
 const a={...pc},b={...phone};
 assert(m.absorb(a,m.snapshot(phone)));assert(m.absorb(b,m.snapshot(pc)));
 assert.deepEqual(m.snapshot(a),m.snapshot(b));assert.equal(m.absorb(a,m.snapshot(phone)),false);
 assert.equal(b.memo0,undefined);assert.equal(a.memo0,'private');
 assert.equal(a.test0,4);assert.equal(b.test1,0);assert.equal(a.test5,7);
 assert(m.contains(m.snapshot(a),m.snapshot(phone)));
 assert(!m.contains(m.snapshot(phone),m.snapshot(a)));
 assert.equal(m.resume(a),'klient-3');
});
test('Old offline results count without sending the learner back to an old lesson',()=>{
 const a={...phone};
 m.absorb(a,m.snapshot({'alused-4-c':true,lastLesson:'alused-4',lastTime:120}));
 assert(a['alused-4-c']);assert.equal(m.resume(a),'klient-3');
 a['klient-3-q']=true;assert.equal(m.resume(a),'klient-4');
 assert.equal(m.resume({'strateegia-4-c':true,'strateegia-4-q':true,lastLesson:'strateegia-4',lastTime:13}),'alused-1');
});
test('Portable codes roundtrip 120 flags and do not accept pairing keys or invalid scores',()=>{
 const all={test0:4,test1:3,test2:2,test3:1,test4:0,test5:8,lastLesson:'strateegia-4',lastTime:Date.now()};
 for(const slug of slugs)for(const kind of ['c','q'])all[slug+'-'+kind]=true;
 assert.equal(slugs.length,60);assert.equal(m.resume(all),undefined);
 for(const state of [{},pc,phone,all]){
  const snap=m.snapshot(state);
  assert.deepEqual(m.unpack(m.pack(snap)),snap);
 }
 assert.throws(()=>m.unpack('OP1-0000'));assert.throws(()=>m.unpack('MA1.test'));
 assert.throws(()=>m.unpack(m.pack(m.snapshot(all)).replace('-543219-','-994219-')));
});
test('Pairing cannot select arbitrary URLs, HTTP hosts or privileged API keys',()=>{
 const ref='a'.repeat(20);
 const valid='MA1.'+ref+'.sb_publishable_'+'b'.repeat(32)+'.'+'c'.repeat(32);
 assert.equal(pairing(valid).url,'https://'+ref+'.supabase.co/rest/v1/rpc/academy_sync');
 for(const bad of [valid.replace(ref,'example.org/'),valid.replace('publishable','secret'),valid+'?',valid.slice(1),'OP1-123',valid+'\nmalformed'])assert.equal(pairing(bad),null);
});
