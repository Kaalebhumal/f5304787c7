'use strict';
const fs=require('node:fs'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict');
const src=name=>fs.readFileSync(require.resolve('../'+name),'utf8');
const sandbox={window:{}};
for(const name of ['study-init','study-micro','study-methods','study-macro','study-marketing','university-data'])
 vm.runInNewContext(src(name+'.js'),sandbox);
const {plan,classes,references,rows,gaps}=sandbox.window.UniversityCourseData;
const text=s=>typeof s==='string'&&s.trim().length>0;
const https=items=>{assert.ok(items.length);for(const [title,url] of items){assert(text(title));assert.equal(new URL(url).protocol,'https:')}};
test('The nine study plans account for every subject and seminar and link all 32 comparison entries',()=>{
 assert.equal(plan.length,9);assert.equal(classes.length,plan.length);
 const subjects=plan.flatMap(p=>p[4].split(' ').filter(Boolean));
 assert.deepEqual([...subjects].sort(),[...sandbox.window.STUDY.map(c=>c.id),'econ'].sort());
 assert.deepEqual([...plan.flatMap(p=>p[5])].sort((a,b)=>a-b),Array.from({length:20},(_,i)=>i+1));
 assert.equal(rows.length,32);assert.equal(gaps.length,rows.length);
 assert.deepEqual([...new Set(plan.flatMap(p=>p[6]))].sort((a,b)=>a-b),Array.from({length:32},(_,i)=>i+1));
 for(const [j,row] of rows.entries()){assert(text(gaps[j]));assert(row[3]>0);https(row[4])}
 https(references);
});
test('Every practicum has prerequisites, a rectangular dataset, applied teaching and a reviewable submission',()=>{
 const ids=new Set(['turukatse','econ-praktika','projekt']);
 for(const c of sandbox.window.STUDY)c.lessons.forEach((_,k)=>ids.add(c.id+'-'+(k+1)));
 for(let i=1;i<=20;i++)ids.add('seminar-'+i);
 for(let i=1;i<=8;i++)ids.add('econ-'+i);
 const all=classes.flat();assert.equal(all.length,29);assert.equal(all.reduce((n,t)=>n+t.minutes,0),2515);
 assert.equal(all.flatMap(t=>t.tasks).length,123);assert.equal(all.flatMap(t=>t.rubric).length,100);
 for(const t of all){
  assert(t.reading.length&&t.reading.every(([route,label])=>ids.has(route)&&text(label)),t.title);
  assert(t.table.length>1&&t.table.every(r=>r.length===t.table[0].length),t.title);
  assert(t.teach.length>=3&&t.teach.every(([title,p])=>text(title)&&text(p)));
  for(const s of [t.title,t.objective,t.intro,t.decision,t.model,t.caption])assert(text(s),t.title);
  assert(t.rubric.length>=3&&t.rubric.every(pair=>pair.length===2&&pair.every(text)));
  https(t.sources);
  for(const q of t.tasks){assert(Number.isFinite(q.answer)&&q.tol>=0);assert([q.q,q.unit,q.hint,q.why].every(text),q.q)}
 }
});
test('Annual data reproduce both slope estimates with 2022 selected or omitted',()=>{
 const data=classes[3][0].table.slice(1).map(row=>row.map(x=>+x.replace(',','.')));
 assert.equal(data.length,12);
 const sum=(rows,f)=>rows.reduce((s,r)=>s+f(r),0);
 for(const [rows,b] of [[data,-1.5248948106591873],[data.filter(r=>r[0]!==2022),-0.21144380639868732]]){
  const n=rows.length,x=sum(rows,r=>r[1]),y=sum(rows,r=>r[2]);
  const slope=(n*sum(rows,r=>r[1]*r[2])-x*y)/(n*sum(rows,r=>r[1]**2)-x*x);
  assert(Math.abs(slope-b)<1e-10);
 }
});
test('All 27 independent variants have three finite responses, model reasoning and clear feedback',()=>{
 const srcText=src('university.js');
 const exam=vm.runInNewContext(srcText.slice(srcText.indexOf('function exam(i,v)'),srcText.indexOf('function examPage('))+'\n;exam');
 for(let i=0;i<plan.length;i++){
  const stories=new Set();
  for(let v=0;v<=2;v++){
   const t=exam(i,v);stories.add(t.story);assert(t.reflect&&t.model&&t.title&&t.story);
   assert.equal(t.tasks.length,3);
   for(const a of t.tasks){assert(Number.isFinite(a.answer)&&a.why&&a.q&&a.unit);assert(Math.abs(+a.answer.toFixed(2)-a.answer)<=a.tol+1e-9)}
  }
  assert.equal(stories.size,3);
 }
});
test('Both entry point and offline cache load course dependencies before the study router',()=>{
 for(const file of ['index.html','sw.js']){
  const s=src(file),ids=['university-data.js','university.js','study.js'].map(x=>s.indexOf('"'+x+'"'));
  assert(ids[0]>=0&&ids[0]<ids[1]&&ids[1]<ids[2]);
 }
});
