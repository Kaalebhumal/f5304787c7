(function(){
'use strict';
// Each client keeps its last acknowledged snapshot. Reconcile against that
// ancestor rather than comparing wall clocks (offline devices need not agree).
const json=JSON.stringify, same=(a,b)=>json(a)===json(b);
const empty=()=>({work:{},copies:[]});
const maxSize=8*1024*1024;
function combine(base,left,right){
 const work={},copies=[];
 const add=(id,entry)=>{
  if(!same(work[id],entry)&&!copies.some(c=>c.id===id&&same(c.entry,entry)))copies.push({id,entry});
 };
 for(const id of [...new Set([...Object.keys(left.work),...Object.keys(right.work)])].sort()){
  const a=left.work[id],b=right.work[id],o=base.work[id];
  // Missing records (old clients or a cleared device) never imply deletion.
  let entry;
  if(!a||same(a,o))entry=b||a;
  else if(!b||same(b,o)||same(a,b))entry=a;
  else if(id.startsWith('proovitoo-')){
   // An exam is one attempt. Do not mix answers from different variants.
   const attempt=({best,...rest})=>rest;
   const best=Math.max(a.best??-1,b.best??-1);
   const preferB=o&&same(attempt(a),attempt(o));
   entry={...(preferB?b:a),best:best===-1?null:best};
   if(!preferB&&!same(attempt(a),attempt(b))&&(!o||!same(attempt(b),attempt(o))))add(id,b);
  }else{
   let clash=false;
   const choose=(prev,x,y)=>{
    if(same(x,y)||same(y,prev))return x;
    if(same(x,prev))return y;
    clash=true;return x;
   };
   const initial=choose(o?.initial??'',a.initial,b.initial);
   const draft=choose(o?.draft??'',a.draft,b.draft);
   // A check belongs to exactly one calculation and a review to one text.
   const vals=a.vals.map((v,k)=>choose(o?.vals[k]??'',v,b.vals[k]));
   const checked=vals.map((v,k)=>choose(o?.checked[k]??false,a.vals[k]===v&&a.checked[k],b.vals[k]===v&&b.checked[k]));
   const marks=a.marks.map((v,k)=>choose(draft===o?.draft&&o.marks[k],draft===a.draft&&v,draft===b.draft&&b.marks[k]));
   if(clash){entry=a;add(id,b)}
   else entry={...a,draft,initial,vals,checked,marks};
  }
  work[id]=entry;
 }
 // A reviewed copy goes away only if the other client had already seen it.
 const has=(arr,item)=>arr.some(c=>same(item,c));
 for(const [one,other] of [[left,right],[right,left]]){
  for(const item of one.copies)if(!has(base.copies,item)||has(other.copies,item))add(item.id,item.entry);
 }
 copies.sort((a,b)=>json(a)<json(b)?-1:json(a)>json(b)?1:0);
 return {work,copies};
}

const bytes=s=>new TextEncoder().encode(s);
function encode(buffer){
 const a=new Uint8Array(buffer);
 let s='';
 for(let i=0;i<a.length;i+=0x4000)s+=String.fromCharCode(...a.subarray(i,i+0x4000));
 return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function decode(s){
 const b=atob(s.replace(/-/g,'+').replace(/_/g,'/'));
 return Uint8Array.from(b,c=>c.charCodeAt(0));
}
// Domain separation from the existing progress RPC. The pairing secret is
// still required by the server to authenticate the call, never put in the box.
async function codec(cfg){
 const scope='Majandusakadeemia/portfolio/v1/'+new URL(cfg.url).origin;
 const raw=await crypto.subtle.importKey('raw',bytes(cfg.secret),'HKDF',false,['deriveKey','deriveBits']);
 const params={name:'HKDF',hash:'SHA-256',salt:bytes(scope)};
 const account=encode(await crypto.subtle.deriveBits({...params,info:bytes('profile-id')},raw,128));
 const key=await crypto.subtle.deriveKey({...params,info:bytes('work')},raw,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 const opts=(iv,v)=>({name:'AES-GCM',iv,additionalData:bytes(scope+'/'+v)});
 return {account,async seal(data,version){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const box='v1.'+encode(iv)+'.'+encode(await crypto.subtle.encrypt(opts(iv,version),key,bytes(json(data))));
  if(box.length>maxSize)throw Object.assign(Error('size'),{tooBig:true});
  return box;
 },async open(box,version){
  if(typeof box!=='string'||box.length>maxSize||!/^v1\.[\w-]{16}\.[\w-]{22,}$/.test(box))throw Error('portfolio encoding');
  const [,nonce,body]=box.split('.');
  const data=await crypto.subtle.decrypt(opts(decode(nonce),version),key,decode(body));
  return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data));
 }};
}
async function rpc(cfg,since,expected,payload,signal){
 const body=json({p_key:cfg.secret,p_since:since,p_expected:expected,p_payload:payload});
 const res=await fetch(cfg.url.replace(/\/academy_sync$/,'/academy_portfolio'),{
  method:'POST',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
  headers:{'Content-Type':'application/json',apikey:cfg.apiKey},body,signal,keepalive:body.length<50000
 });
 if(!res.ok)throw Object.assign(Error('portfolio'),{unavailable:res.status===404,tooBig:res.status===413});
 return res.json();
}
function create({read,apply,normalize,storage,request=rpc}){
 const baseKey='ma.portfolio.ack.v1';
 let memory;
 function remember(account,version,snapshot){
  memory={account,version,snapshot};
  try{storage.setItem(baseKey,json(memory))}catch{try{storage.removeItem(baseKey)}catch{}}
 }
 function last(account){
  let disk;
  try{disk=JSON.parse(storage.getItem(baseKey))}catch{}
  const saved=memory?.account===account?memory:disk;
  if(saved?.account===account&&Number.isSafeInteger(saved.version)&&saved.version>=0){
   try{return {version:saved.version,snapshot:normalize(saved.snapshot)}}catch{}
  }
  return {version:-1,snapshot:empty()};
 }
 async function sync(cfg,signal,active){
  const check=()=>{if(signal.aborted||!active())throw Error('cancelled')};
  const c=await codec(cfg);
  check();
  let {version,snapshot}=last(c.account);
  // The stored revision is already a precondition for the write. A pending
  // edit can go directly to CAS. Its reply includes the newer box on a race.
  let reply=version>=0&&!same(read(),snapshot)?{version,box:null,accepted:false}:
   await request(cfg,version,null,null,signal);
  for(let n=0;n<4;n++){
   check();
   if(!reply||!Number.isSafeInteger(reply.version)||reply.version<0||reply.version<version||reply.accepted!==false)throw Error('revision');
   if(reply.version!==version){
    const cloud=reply.version===0&&reply.box===''?empty():normalize(await c.open(reply.box,reply.version));
    check();
    const local=read();
    const merged=normalize(combine(snapshot,local,cloud));
    if(!same(local,merged))apply(merged);
    snapshot=cloud;version=reply.version;
    remember(c.account,version,snapshot);
   }else if(reply.box!==null)throw Error('inconsistent version');
   const outgoing=read();
   if(same(outgoing,snapshot))return true;
   const payload=await c.seal(outgoing,version+1);
   check();
   reply=await request(cfg,version,version,payload,signal);
   check();
   if(reply?.accepted===true){
    if(reply.version!==version+1||reply.box!==null)throw Error('acknowledgement');
    remember(c.account,reply.version,outgoing);
    return same(read(),outgoing);
   }
   // Another device changed the record between our read and our write.
   // Decrypt the returned revision and merge again before retrying.
  }
  throw Error('concurrent changes');
 }
 return {sync};
}
const api={create,combine,empty,codec,same};
if(typeof module==='object'&&module.exports)module.exports=api;
else window.PortfolioSync=api;
})();
