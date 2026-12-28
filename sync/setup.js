(function(){
 'use strict';
 const el=id=>document.getElementById(id);
 const tell=text=>{el('status').textContent=text;};
 async function copy(field){
  const area=el(field);
  try{
   await navigator.clipboard.writeText(area.value);
   tell(field==='code'?'Sidumiskood kopeeritud. Salvesta see turvaliselt.':'Seadistus kopeeritud. Ava oma projekti SQL Editor.');
  }catch(_){
   if(field==='sql')area.parentElement.open=true;
   area.hidden=false;area.focus();area.select();tell('Vali tekst ja kopeeri see käsitsi.');
  }
 }
 el('copy-code').onclick=()=>copy('code');
 el('copy-sql').onclick=()=>copy('sql');
 el('prepare').onsubmit=async e=>{
  e.preventDefault();
  const match=/^(?:https:\/\/)?([a-z0-9]{20})(?:\.supabase\.co\/?)?$/.exec(el('project').value.trim());
  const pub=el('publishable').value.trim();
  if(!match||!/^sb_publishable_[a-zA-Z0-9_-]{16,100}$/.test(pub)){
   tell('Kontrolli oma projekti aadressi ja avalikku võtit.');return;
  }
  el('generate').disabled=true;
  try{
   const response=await fetch('./setup.sql',{credentials:'omit',redirect:'error'});
   const template=await response.text();
   if(!response.ok||!template.includes('__PAIRING_SHA256__')||!template.includes('public.academy_sync('))throw Error();
   const bytes=crypto.getRandomValues(new Uint8Array(24));
   const key=btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_');
   const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key));
   const hex=Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');
   el('sql').value=template.replace('__PAIRING_SHA256__',hex);
   el('code').value=['MA1',match[1],pub,key].join('.');
   el('project').readOnly=el('publishable').readOnly=true;
   el('ready').hidden=false;el('generate').textContent='Kood on loodud';
   el('copy-code').focus();tell('Salvesta kood enne andmebaasi seadistamist.');
  }catch(_){
   el('generate').disabled=false;
   tell('Seadistust ei saanud laadida. Ava see leht akadeemia veebiversioonist.');
  }
 };
})();
