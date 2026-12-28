const test=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const vm=require('node:vm');
const source=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const sandbox={window:{}};
for (const name of ['init','micro','methods','macro','marketing','market','exams']) vm.runInNewContext(source('study-'+name+'.js'),sandbox);
vm.runInNewContext(source('study.js'),sandbox);
const {STUDY,STUDY_EXAMS}=sandbox.window;
const lessons=STUDY.flatMap(c=>c.lessons);
const check=(q,opts,index,why)=>{
 assert.ok(q.length>12&&why.length>25);
 assert.equal(opts.length,3);assert.equal(new Set(opts).size,3);
 assert.ok(Number.isInteger(index)&&opts[index]);
};
test('Fifteen subjects, each with four complete lessons and public readings',()=>{
 assert.equal(STUDY.length,15);
 assert.equal(new Set(STUDY.map(c=>c.id)).size,15);
 assert.equal(new Set(lessons.map(l=>l.title)).size,60);
 for (const c of STUDY){
  assert.equal(c.lessons.length,4);assert.ok(c.reading.length>=2);
  for(const [name,url] of c.reading){assert.ok(name.length>3);assert.equal(new URL(url).protocol,'https:');}
  for(const l of c.lessons){
   assert.equal(l.parts.length,3);for(const [title,words] of l.parts)assert.ok(title&&words.length>65,l.title);
   assert.ok(l.question&&l.formula&&l.example&&l.trap&&l.apply&&l.model);
   assert.equal(l.calc.length,4);assert.ok(Number.isFinite(l.calc[1]));
   check(...l.quiz);
  }
 }
});
test('Every test has independent cases, valid keys and a specific lesson for review',()=>{
 assert.equal(STUDY_EXAMS.map(q=>q.length).join(','),'4,4,4,4,4,8');
 const seen=new Set(lessons.map(l=>l.quiz[0]));
 for(const [id,n,...quiz] of STUDY_EXAMS.flat()){
  assert.ok(STUDY.find(c=>c.id===id).lessons[n-1]);
  assert.ok(!seen.has(quiz[0]));seen.add(quiz[0]);check(...quiz);
 }
});
test('Curriculum scripts and stylesheet are loaded and cached under the site subpath',()=>{
 const sw=source('sw.js'),html=source('index.html');
 const assets=JSON.parse(sw.match(/const ASSETS = (.*);/)[1]);
 for(const file of assets) assert.ok(fs.existsSync(path.join(__dirname,'..',file)),file);
 for(const script of html.matchAll(/(?:src|href)="(study[^"]+)"/g))assert.ok(assets.includes(script[1]));
 assert.ok(html.indexOf('study-init.js')<html.indexOf('study-marketing.js')&&html.indexOf('study.js')<html.indexOf('wealth.js'));
 assert.ok(html.includes('src="gate.js"'));assert.ok(html.includes('noindex'));
});
test('Coffee shop, statistics, accounts, regression, experiments and finance examples reconcile',()=>{
 const ans=(id,n)=>STUDY.find(c=>c.id===id).lessons[n-1].calc[1];
 assert.deepEqual([6,8,10].map(p=>(210-15*p)*(p-3)),[360,450,420]);
 assert.equal((52-40)*5-80,-20);assert.equal((56-40)*5-80,0);
 const calc={
  andmed:[(800*.04+200*.14)/10,(120+4*6)/(2*4),100*100/(100+300),196*Math.sqrt(.25/400)],
  arvestus:[2400+800+3800-2900-600,1500+300-2200-400+200,(80*15+200)/10,6000*360/72000+28-18],
  mootmine:[16-(3+.15*100),90+8-14,100*(180-150)/3000,(460-500)-(330-400)],
  finants:[2205/1.05**2,-6000+3300/1.1+3025/1.1**2,.7*800-.3*400,.25*4+.75*12]};
 for(const [id,vals] of Object.entries(calc))vals.forEach((v,i)=>assert.ok(Math.abs(v-ans(id,i+1))<.00001,id));
});
