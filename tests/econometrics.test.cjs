'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {createModel}=require('../study-sync.js');
const sandbox={window:{}};
for(const name of ['study-init','study-micro','study-methods','study-marketing','study-macro','econ-foundations','econ-applied','econ-ui'])
 vm.runInNewContext(fs.readFileSync(require.resolve('../'+name+'.js'),'utf8'),sandbox);
const {STUDY,ECON,EconTools:E}=sandbox.window;
test('The first module and eight linked econometrics chapters render narrative, tables and real tasks',()=>{
 assert.equal(ECON.length,8);
 for(const l of ECON){
  assert.ok(l.lead&&l.question&&l.takeaway&&l.sections.length>=4&&l.apply&&l.model);
  assert.ok(l.reading.length>=2);
  for(const [name,url] of l.reading)assert.ok(name.length>6&&new URL(url).protocol==='https:');
  assert.ok(l.quiz[1][l.quiz[2]]&&l.quiz[3].length>40);
  assert.ok(E.book(l).length>2000);
 }
 const first=STUDY.filter(c=>['alused','andmed','klient'].includes(c.id)).flatMap(c=>c.lessons);
 assert.equal(first.length,12);
 const cases=STUDY.flatMap(c=>c.lessons).filter(l=>l.real);
 assert.equal(cases.length,48);
 assert.equal(new Set(cases.map(l=>l.real.title)).size,48);
 for(const l of cases){
   assert.ok(l.topic && l.real.bridge.length>60 && l.real.text.length>200 && /\d/.test(l.real.text),l.title);
   assert.ok(l.real.sources.length>=1);
   for(const [name,url] of l.real.sources) assert.ok(name.length>3&&new URL(url).protocol==='https:');
   assert.ok(l.parts.length>=3&&l.parts.map(p=>p[1]).join(' ').split(/\s+/).length>=190,l.title);
   assert.ok(E.book(l).includes('<table>') && E.book(l).includes('</p><p>'),l.title);
   for(const [,,rows,caption] of l.parts)if(rows){
    assert.ok(rows.length>=2&&rows.every(row=>row.length===rows[0].length&&row.every(s=>String(s).trim())));
    assert.ok(caption,l.title);
   }
 }
 for(const l of first)assert.ok(E.book(l).includes('</p><p>'),l.title);
 const lesson=STUDY.find(c=>c.id==='andmed').lessons[0];
 assert.match(E.book(lesson),/<table>.*?900.*?11%.*?27.*?3%/s);
 assert.ok(E.book(lesson).includes('data-mixer'));
});
test('Simpson reversal, least squares and the 12-week replication use matching figures',()=>{
 assert.deepEqual([100,500,900].map(n=>E.mix(n).total),[102,70,38]);
 assert.equal(E.mix(100).total-92,10);assert.equal(E.mix(900).total-E.mix(100).total,-64);
 const fit=E.fitted(3);
 assert.equal(fit.sse,10);assert.equal(fit.a,10);assert.equal(fit.r2,.9);
 for(let i=0;i<=60;i++)assert.ok(E.fitted(i/10).sse>=fit.sse);
 assert.equal(E.contrast(E.data,false).slope,3.5);
 assert.equal(E.contrast(E.data,true).slope,2);
 const checks=[4*40-120,18-10-3*2,(3.1-2.5)/.2,11+2*1.5,19+2*2+8+2*2,3.2-1.96*.5,((37-25)-(20-15))*40-200,80+(12+8+16)/3];
 checks.forEach((v,i)=>assert.ok(Math.abs(ECON[i].calc[1]-v)<1e-8));
});
test('OP1, OP2 and OP3 merge, retain the original slots and resume after the third module',()=>{
 const lessons=['alused','andmed','klient','mikro','arvestus','pakkumine','turud','mootmine','turundus','makro','rahandus','finants','avalik','maailm','strateegia'].flatMap(id=>[1,2,3,4].map(n=>id+'-'+n));
 const base=lessons.concat(Array.from({length:20},(_,i)=>'seminar-'+(i+1)));
 const advanced=Array.from({length:8},(_,i)=>'econ-'+(i+1));
 const all=base.concat(advanced),limits=[4,4,4,4,4,8];
 const modern=createModel(all,limits,[...base.slice(0,36),'seminar-12',...advanced,...base.slice(36).filter(s=>s!=='seminar-12')]);
 const s={};
 for(const [keys,slug] of [[lessons,'andmed-1'],[base,'seminar-12'],[all,'econ-1']]){
  const m=createModel(keys,limits),data={[slug+'-c']:true,lastLesson:slug,lastTime:keys.length};
  const backup=m.pack(m.snapshot(data));modern.absorb(s,modern.unpack(backup));
  assert.equal(s[slug+'-c'],true);
  if(slug==='seminar-12'){s['seminar-12-q']=true;assert.equal(modern.resume(s),'econ-1');}
 }
 assert.equal(modern.resume(s),'econ-1');s['econ-1-q']=true;assert.equal(modern.resume(s),'econ-2');
 const p=modern.snapshot(s);assert.deepEqual(modern.unpack(modern.pack(p)),p);
 assert.match(modern.pack(p),/^OP3-/);assert.equal(p.steps.length,5);
});
