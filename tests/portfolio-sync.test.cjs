'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
if(!globalThis.crypto)globalThis.crypto=require('node:crypto').webcrypto;
const {create,combine,empty,codec}=require('../portfolio-sync.js');
const cfg={secret:'x'.repeat(32),url:'https://example.invalid/rest/v1/rpc/academy_sync'};
const id='praktikum-1-1';
const record=(draft,rest={})=>({draft,vals:['',''],initial:'',checked:[false,false],marks:[false,false],...rest});
const page=(draft,rest)=>({work:{[id]:record(draft,rest)},copies:[]});
test('Independent practicum edits compose and checks stay attached to their own fields',()=>{
 const a=page('ettepanek',{marks:[true,true]});
 const b=page('',{initial:'oletus',vals:['2,5',''],checked:[true,false]});
 assert.deepEqual(combine(empty(),a,b),page('ettepanek',{initial:'oletus',marks:[true,true],vals:['2,5',''],checked:[true,false]}));
 const c=page('muutsin');
 assert.deepEqual(combine(a,c,a),c);
 assert.deepEqual(combine(a,a,c),c);
 assert.deepEqual(combine(a,empty(),a),a);
});
test('Divergent drafts survive as distinct copies and deliberate resolution propagates',()=>{
 const a=page('arvuti'),b=page('telefon'),s=combine(page('algus'),a,b);
 assert.equal(s.copies[0].entry.draft,'telefon');assert.equal(s.work[id].draft,'arvuti');
 assert.deepEqual(combine(s,s,s),s);
 assert.deepEqual(combine(s,a,s),a);
 assert.deepEqual(combine(s,s,a),a);
 assert.equal(combine(page('algus'),a,s).copies.length,1);
});
test('An assessment is never spliced across variants and preserves the best score',()=>{
 const exam=(v,best)=>({work:{'proovitoo-1':{v,best,draft:String(v),submitted:true,vals:[String(v)]}},copies:[]});
 const s=combine(empty(),exam(1,1),exam(0,3));
 assert.deepEqual(s.work,exam(1,3).work);assert.deepEqual(s.copies[0].entry,exam(0,3).work['proovitoo-1']);
});
test('Authenticated boxes are tied to the project, pairing and revision',async()=>{
 const c=await codec(cfg),value=page('Minu õpimapp 📚'.repeat(850));
 const one=await c.seal(value,3),two=await c.seal(value,3);
 assert.notEqual(one,two);assert.match(one,/^v1\.[\w-]{16}\.[\w-]+$/);
 assert.deepEqual(await c.open(one,3),value);
 await assert.rejects(c.open(one,4));
 await assert.rejects((await codec({...cfg,secret:'y'.repeat(32)})).open(one,3));
 await assert.rejects((await codec({...cfg,url:'https://other.invalid/rest/v1/rpc/academy_sync'})).open(one,3));
});
function fixture(){
 const state={version:0,box:'',calls:[]};
 const request=async(_,since,expected,payload)=>{
  state.calls.push({since,expected});
  if(expected!==null&&state.version===expected){
   state.version++;state.box=payload;
   if(state.onWrite)state.onWrite();
   return {version:state.version,box:null,accepted:true};
  }
  return {version:state.version,box:since===state.version&&expected===null?null:state.box,accepted:false};
 };
 const device=()=>{
  const data=new Map(),d={work:empty()};
  const storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
  const open=()=>create({read:()=>structuredClone(d.work),apply:s=>d.work=structuredClone(s),normalize:structuredClone,storage,request});
  let channel=open();
  d.sync=()=>channel.sync(cfg,new AbortController().signal,()=>true);
  d.reload=()=>{channel=open()};
  return d;
 };
 return {state,device};
}
test('A stale writer merges with the current server version and both devices converge',async()=>{
 const {state,device}=fixture(),a=device(),b=device();
 a.work=page('algus');await a.sync();await b.sync();
 a.work=page('alpha');b.work=page('beta');await a.sync();await b.sync();a.reload();await a.sync();
 assert.deepEqual(a.work,b.work);assert.equal(a.work.copies.length,1);
 assert.equal(state.version,3);assert.equal(state.calls.filter(c=>c.expected===1).length,2);
 await b.sync();assert.equal(state.version,3);
 assert.deepEqual(state.calls.at(-1),{since:3,expected:null});
});
test('Typing during a request is retained and scheduled for the next upload',async()=>{
 const {state,device}=fixture(),a=device(),b=device();a.work=page('pooleli');
 state.onWrite=()=>{a.work=page('lõpetatud')};
 assert.equal(await a.sync(),false);state.onWrite=null;
 assert.equal(await a.sync(),true);await b.sync();assert.deepEqual(b.work,a.work);
});
test('A damaged or older cloud response cannot clear the local copy or replace the server',async()=>{
 const {state,device}=fixture(),a=device();a.work=page('siin');await a.sync();
 state.version++;state.box='broken';await assert.rejects(a.sync());
 assert.deepEqual(a.work,page('siin'));assert.equal(state.box,'broken');
 state.version=0;state.box='';await assert.rejects(a.sync());assert.equal(state.version,0);
});
test('The offline bundle and fresh project setup include portfolio support',()=>{
 const read=p=>fs.readFileSync(require.resolve('../'+p),'utf8');
 for(const p of ['index.html','sw.js']){
  const s=read(p);assert(s.includes('"portfolio-sync.js"'));
  assert(s.indexOf('"portfolio-sync.js"')<s.indexOf('"study-sync.js"'));
 }
 assert(read('sync/setup.sql').includes(read('sync/portfolio.sql').trim()));
});
