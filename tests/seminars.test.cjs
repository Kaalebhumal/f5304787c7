'use strict';
const fs=require('node:fs'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict');
const {createModel}=require('../study-sync.js');
const sandbox={window:{}};
for(const name of ['study-init','study-micro','study-methods','study-macro','study-marketing','depth-extra','depth-methods','depth-theory','depth-marketing','depth-ui'])
 vm.runInNewContext(fs.readFileSync(require.resolve('../'+name+'.js'),'utf8'),sandbox);
const {cases}=sandbox.window.makeAcademyDepth({});
test('All 20 seminars have numbered routes, references, worked quantitative and written assessments',()=>{
 assert.equal(cases.length,20);
 assert.equal(new Set(cases.map(c=>c.key)).size,20);
 for(const [index,c] of cases.entries()){
  assert.equal(c.slug,'seminar-'+(index+1));assert(c.title&&c.lead&&c.sections.length>=3&&c.table.length>1);
  assert(c.table.every(r=>r.length===c.table[0].length));
  assert.equal(c.checks.length,2);
  for(const [question,answer,tolerance,unit,why] of c.checks){
   assert(question&&unit&&why&&Number.isFinite(answer)&&Number.isFinite(tolerance)&&tolerance>0);
  }
  assert(c.criteria.length===3&&c.defend&&c.model&&c.reading.length);
  for(const [name,url] of c.reading)assert(name&&new URL(url).protocol==='https:');
 }
});
test('Keep all 60 existing lesson keys, upgrade OP1, resume across the module boundary and preserve both devices',()=>{
 const lessons=sandbox.window.STUDY.flatMap(c=>c.lessons.map((_,i)=>c.id+'-'+(i+1)));
 const list=Array.from(lessons);const extra=Array.from(cases,c=>c.slug),limits=[4,4,4,4,4,8];
 const old=createModel(list,limits);
 const full=createModel([...list,...extra],limits,[...list.slice(0,12),...extra.slice(0,4),...list.slice(12),...extra.slice(4)]);
 const pre={};for(const k of list.slice(0,12)){pre[k+'-q']=true;pre[k+'-c']=true;}
 const saved=old.pack(old.snapshot(pre));assert.match(saved,/^OP1-/);
 const state={};full.absorb(state,full.unpack(saved));assert.equal(full.resume(state),'seminar-1');
 for(const k of extra){state[k+'-q']=true;state[k+'-c']=true;}
 const code=full.pack(full.snapshot(state));assert.match(code,/^OP2-/);
 const merged={};full.absorb(merged,full.unpack(code));assert.deepEqual(merged,state);
 assert.equal(full.resume(merged),list[12]);assert.throws(()=>full.unpack(code+'!'));
});
test('New exercise files are in the offline cache and do not precede the initializer',()=>{
 const read=p=>fs.readFileSync(require.resolve('../'+p),'utf8'),index=read('index.html'),sw=read('sw.js');
 for(const f of ['depth-methods.js','depth-theory.js','depth-marketing.js','depth-extra.js','depth-lab.js','depth-ui.js','study-sync.js']){
  assert(sw.includes('"'+f+'"'));assert(index.indexOf(f)>index.indexOf('study-init.js')&&index.indexOf(f)<index.indexOf('study.js'));
 }
});
