(function(){
'use strict';

function createModel(slugs,limits,order=slugs){
 const keys=slugs.flatMap(s=>[s+'-c',s+'-q']);
 const allowed=new Set(keys);
 function valid(p){
  return !!p && Array.isArray(p.steps) && p.steps.length<=keys.length &&
   p.steps.every(v=>allowed.has(v)) && new Set(p.steps).size===p.steps.length &&
   Array.isArray(p.tests) && p.tests.length===limits.length &&
   p.tests.every((v,i)=>Number.isInteger(v)&&v>=-1&&v<=limits[i]) &&
   Number.isSafeInteger(p.at) && p.at<=Date.now()+300000 &&
   (p.at===0 ? p.last==='' : p.at>0 && slugs.includes(p.last) &&
    (p.steps.includes(p.last+'-c')||p.steps.includes(p.last+'-q')));
 }
 function snapshot(state){
  const steps=keys.filter(k=>state[k]===true);
  const tests=limits.map((limit,i)=>{
   const v=state['test'+i];
   return Number.isInteger(v)&&v>=0&&v<=limit?v:-1;
  });
  const result={steps,tests,last:state.lastLesson,at:state.lastTime};
  return valid(result)?result:{steps,tests,last:'',at:0};
 }
 // An earlier device may only have one of the two answers. Never downgrade a result.
 function absorb(state,p){
  if(!valid(p))throw Error('invalid progress');
  const current=snapshot(state);
  let changed=false;
  for(const k of p.steps)if(state[k]!==true){state[k]=true;changed=true;}
  p.tests.forEach((v,i)=>{if(v>current.tests[i]){state['test'+i]=v;changed=true;}});
  if(p.at>current.at||(p.at===current.at&&p.last>current.last)){
   state.lastLesson=p.last;state.lastTime=p.at;changed=true;
  }
  return changed;
 }
 function contains(p,other){
  return valid(p)&&other.steps.every(v=>p.steps.includes(v))&&other.tests.every((v,i)=>p.tests[i]>=v)&&
   (p.at>other.at||(p.at===other.at&&p.last>=other.last));
 }
 function resume(state){
  let start=order.indexOf(snapshot(state).last);
  if(start<0) start=order.findIndex(s=>Boolean(state[s+'-c'])!==Boolean(state[s+'-q']));
  if(start<0)start=0;
  return order.slice(start).concat(order.slice(0,start)).find(s=>!state[s+'-c']||!state[s+'-q']);
 }
 // Explicit, portable, versioned progress copy for offline use. No account or notes.
 function pack(p){
  if(!valid(p))throw Error('invalid progress');
  const advanced=p.steps.some(k=>k.startsWith('econ-'));
  const extended=p.steps.some(k=>k.startsWith('seminar-'));
  const bits=keys.slice(0,advanced?176:extended?160:120).map(k=>+p.steps.includes(k)).join('');
  const flags=bits.match(/.{4}/g).map(s=>parseInt(s,2).toString(16)).join('');
  return [advanced?'OP3':extended?'OP2':'OP1',flags,p.tests.map(n=>n+1).join(''),slugs.indexOf(p.last)+1,p.at].join('-');
 }
 function unpack(text){
  const code=text.trim();
  if(!/^(?:OP1-[0-9a-f]{30}|OP2-[0-9a-f]{40}|OP3-[0-9a-f]{44})-[0-5]{5}[0-9]-\d{1,2}-\d{1,16}$/.test(code)) throw Error('invalid copy');
  const [,flags,scores,index,time]=code.split('-');
  const bits=Array.from(flags,c=>parseInt(c,16).toString(2).padStart(4,'0')).join('');
  const result={steps:keys.filter((k,i)=>bits[i]==='1'),tests:Array.from(scores,c=>+c-1),last:+index?slugs[+index-1]:'',at:+time};
  if(!valid(result)||pack(result)!==code) throw Error('invalid copy');
  return result;
 }
 return {snapshot,absorb,contains,resume,pack,unpack,valid};
}

function pairing(input){
 const m=/^MA1\.([a-z0-9]{20})\.(sb_publishable_[a-zA-Z0-9_-]{16,100})\.([a-zA-Z0-9_-]{32})$/.exec(input.trim());
 return m?{url:'https://'+m[1]+'.supabase.co/rest/v1/rpc/academy_sync',apiKey:m[2],secret:m[3]}:null;
}

function install({model,read,accept,persistent,portfolio}){
 const accountKey='ma.pair.v1';
 const hosted=location.protocol==='https:'&&!window.localAcademy;
 const saved=()=>{try{return localStorage.getItem(accountKey)||'';}catch(_){return '';}};
 const allowed=()=>{try{return !window.TMS_GATE||localStorage.getItem('tms.key')===window.TMS_GATE;}catch(_){return false;}};
 let code=hosted&&pairing(saved())?saved():'';
 let running=null, retry=false, lastOK=0, status=code?'wait':'local';
 let open,box,timer,portfolioText;
 const el=id=>document.getElementById('ma-'+id);
 const labels={local:'Seo seadmed',wait:'Ootel',busy:'Sünkroonin',ok:'Sünkroonis',offline:'Võrguta',error:'Proovi uuesti',denied:'Kontrolli koodi',memory:'Selles vaates',missing:'Õpimapp ootel',large:'Õpimapp liiga suur',partial:'Õpimapp ootel'};
 function show(value){
  status=value;
  const time=lastOK?new Date(lastOK).toLocaleTimeString('et-EE',{hour:'2-digit',minute:'2-digit'}):'';
  const lines={
   local:'Õpitulemused on praegu ainult selles brauseris.',
   wait:'Uued tulemused ootavad ühendust.',
   busy:'Ühendan seadmete tulemusi…',
   ok:'Õpitulemused ja õpimapp on sünkroonis · '+time,
   missing:'Õpitulemused on üle kantud. Õpimapp ootab andmebaasi uuendust.',
   large:'Õpimapp on automaatseks ülekandeks liiga suur. Salvesta õpimapist koopia ja vaata üle teised versioonid.',
   partial:'Õpitulemused on üle kantud. Õpimapi muudatused on ootel. Proovin uuesti.',
   offline:'Internetiühendus puudub. Proovin uuesti, kui ühendus taastub.',
   error:'Sünkroonimine ei õnnestunud. Proovin uuesti, kui leht on avatud.',
   denied:'Sidumiskood ei kehti või ühendus on keelatud. Kontrolli koodi.',
   memory:'Brauser ei lubanud sidumist salvestada. Järgmisel avamisel sisesta kood uuesti.'
  };
  const u=portfolio?.();
  portfolioText=!hosted?'Kohalik õppeversioon. Seadmed saad siduda akadeemia veebis.':value==='local'?'Õpimapp on selles brauseris. Ühendamiseks vali ülal „Seo seadmed“.':lines[value];
  document.querySelectorAll('.ut-save').forEach(node=>{
   if(u?.writable())node.textContent=portfolioText;
  });
  if(open){
   open.dataset.state=value;
   const title=hosted?labels[value]:'Õpiseis';
   el('label').textContent=title;
   open.setAttribute('aria-label','Õpitulemused · '+title);
   open.title=lines[value];
   el('message').textContent=lines[value];
   el('conflicts').hidden=!u?.conflicts();
   el('pair-form').hidden=!!code||!hosted;
   el('devices').hidden=!code;
   el('connect').disabled=value==='busy';
   el('sync-now').disabled=value==='busy';
  }
  document.querySelectorAll('[data-ulocal]').forEach(x=>x.textContent=!persistent()?
   'Brauser ei salvesta tulemusi. Kopeeri õpiseis enne lehe sulgemist.':lines[value]);
 }
 function cancel(){
  clearTimeout(timer);
  if(running)running.abort();
  running=null;retry=false;
 }
 async function refresh(candidate=''){
  if(!hosted||!allowed()||!(candidate||code))return;
  if(running){retry=true;return;}
  clearTimeout(timer);
  const target=candidate||code, cfg=pairing(target);
  if(!cfg){show('denied');return;}
  if(navigator.onLine===false){show('offline');return;}
  const controller=new AbortController();
  running=controller;
  const timeout=setTimeout(()=>controller.abort(),12500);
  const p=read();
  let progressSaved=false;
  if(status!=='ok'||!lastOK||box?.open)show('busy');
  try{
   const res=await fetch(cfg.url,{
    method:'POST',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
    headers:{'Content-Type':'application/json',apikey:cfg.apiKey},
    body:JSON.stringify({p_key:cfg.secret,p_steps:p.steps,p_tests:p.tests,p_last:p.last,p_at:p.at}),
    signal:controller.signal,keepalive:true
   });
   if(!res.ok)throw Object.assign(Error('sync'),{denied:[401,403].includes(res.status)});
   const remote=await res.json();
   if(running!==controller||!allowed())return;
   if(!model.contains(remote,p))throw Error('incomplete');
   if(candidate){
    if(saved()&&saved()!==candidate)throw Error('different account');
    code=candidate;
    try{localStorage.setItem(accountKey,code);}catch(_){}
    el('pair').value='';
   }
   accept(remote);
   progressSaved=true;
   const channel=portfolio?.()?.channel;
   if(channel){
    const active=()=>running===controller&&allowed()&&target===code&&(!saved()||saved()===target);
    if(!await channel.sync(cfg,controller.signal,active))retry=true;
    if(!active())return;
   }else if(portfolio?.())throw Error('portfolio unavailable');
   lastOK=Date.now();
   if(!model.contains(remote,read()))retry=true;
   show(retry?'wait':saved()===code?'ok':'memory');
  }catch(err){
   if(running===controller){
    retry=false;
    show(err.denied?'denied':navigator.onLine===false?'offline':err.unavailable?'missing':err.tooBig?'large':progressSaved?'partial':'error');
   }
  }finally{
   clearTimeout(timeout);
   if(running===controller){
    running=null;
    if(retry){retry=false;refresh();}
   }
  }
 }
 function portfolioChanged(){
  if(!code&&!running){show('local');return}
  clearTimeout(timer);
  show(navigator.onLine===false?'offline':'wait');
  timer=setTimeout(()=>refresh(),650);
 }
 function changed(){
  if(!code&&!running)return;
  show('wait');
  refresh();
 }
 async function copy(value,info){
  info.textContent='';
  try{
   await navigator.clipboard.writeText(value);
   info.textContent='Kopeeritud. Kleebi see teises seadmes akadeemia õpitulemuste aknasse.';
  }catch(_){
   const input=document.createElement('textarea');
   input.readOnly=true;input.value=value;
   input.setAttribute('aria-label','Kopeeri käsitsi');
   info.textContent='Vali ja kopeeri tekst käsitsi.';
   info.appendChild(input);input.focus();input.select();
  }
 }
 function mount(){
  if(open){show(status);if(code&&!running&&Date.now()-lastOK>15000)refresh();return;}
  open=document.createElement('button');
  open.type='button';open.id='ma-sync-open';
  open.innerHTML=`<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a8 8 0 0 1 13.5-4L20 9m-5 0h5V4M20 14a8 8 0 0 1-13.5 4L4 15m5 0H4v5"/></svg><span id="ma-label"></span>`;
  document.getElementById('themeBtn').before(open);
  box=document.createElement('dialog');box.id='ma-sync';
  box.setAttribute('aria-labelledby','ma-title');
  box.innerHTML=`
   <div class="ma-head"><h2 id="ma-title">Õpitulemused</h2><button id="ma-close" type="button" aria-label="Sulge">×</button></div>
   <div class="ma-state" id="ma-message" role="status"></div>
   <p>Ühendatud seadmetes uuenevad õppetükkide edenemine ja õpimapp, sealhulgas esialgsed oletused, arvutused, kirjalikud vastused, enesehindamine ja proovitööd. Õpimapi sisu krüptitakse enne saatmist. Muud isiklikud märkmed ja finantskalkulaatorite sisendid jäävad seadmesse.</p>
   <p id="ma-conflicts" hidden>Sama töö kohta on mitu vastust. <a href="#/academy/opimapp">Võrdle õpimapis →</a></p>
   <form id="ma-pair-form" autocomplete="off">
    <label for="ma-pair">Seadmete sidumiskood</label>
    <p>Kasuta mõlemas seadmes sama isiklikku MA1-koodi. Juba seotud seadmes vali „Kopeeri sidumiskood“.</p>
    <input id="ma-pair" maxlength="180" required type="password" placeholder="MA1.…" autocomplete="off" autocapitalize="off" spellcheck="false">
    <button id="ma-connect" type="submit" class="ma-primary">Ühenda ja liida tulemused</button>
    <small>Kasuta ainult oma isiklikku koodi. Koodi valdaja saab lugeda ja muuta ka õpimapi vastuseid. Kood salvestatakse sellesse brauserisse.</small>
    <details><summary>Kust saan esimese koodi?</summary><p>Ava Macis oma isiklik sidumisfail ja vajuta „Kopeeri minu sidumiskood“. Teise seadme jaoks saad sama koodi kopeerida juba seotud seadmest. Akadeemia parool on eraldi.</p></details>
   </form>
   <div id="ma-devices" hidden>
    <button id="ma-sync-now" class="ma-primary">Sünkrooni kohe</button>
    <button id="ma-share">Kopeeri sidumiskood</button>
    <small>Hoia kood enda teada. Seda on vaja ka siis, kui kustutad brauseri andmed.</small>
    <div id="ma-copied" role="status"></div>
    <button id="ma-unlink">Katkesta selle seadme ühendus</button>
    <small>Senised tulemused jäävad alles nii siin kui ka teises seadmes.</small>
   </div>
   ${hosted?'':`<p>Automaatseks ühendamiseks kasuta <a href="https://kaalebhumal.github.io/f5304787c7/#/academy" rel="noopener noreferrer">akadeemia veebiversiooni</a>. Kohaliku õpiseisu saad sinna kopeerida.</p>`}
   <details id="ma-backup"><summary>Varukoopia ja taastamine</summary>
    <p>Fail sisaldab läbitud ülesandeid, poolelioleva tunni tunnust ja parimaid testitulemusi. Õpimapi vastuste varukoopia saad õpimapi lehelt eraldi alla laadida. Sidumiskood ja märkmed jäävad välja. Taastamisel liidetakse tulemused.</p>
    <button id="ma-backup-save">Laadi õpiseis alla</button>
    <label for="ma-backup-read">Taasta failist</label>
    <input id="ma-backup-read" type="file" accept=".json,application/json">
    <div id="ma-backup-msg" role="status"></div>
   </details>
   <details id="ma-manual"><summary>Õpiseisu käsitsi ülekandmine</summary>
    <p>Kopeeri õpiseis ja kleebi see teises seadmes siia. See on ühekordne koopia. Varasemad tulemused jäävad alles.</p>
    <button id="ma-export">Kopeeri õpiseis</button>
    <label for="ma-import">Teise seadme õpiseis</label>
    <input id="ma-import" type="text" autocomplete="off" maxlength="80" placeholder="OP1-…, OP2-… või OP3-…" autocapitalize="off" spellcheck="false">
    <button id="ma-merge">Liida tulemused</button>
    <div id="ma-result" role="status"></div>
   </details>`;
  document.body.appendChild(box);
  el('manual').open=!hosted;
  open.onclick=()=>{box.showModal();if(code)refresh();};
  el('close').onclick=()=>box.close();
  el('conflicts').querySelector('a').onclick=()=>box.close();
  box.onclose=()=>{
   el('pair').value=el('import').value=el('copied').textContent=el('result').textContent='';
   if(!code&&running)cancel();
   if(!code)show('local');
  };
  el('pair-form').onsubmit=evt=>{evt.preventDefault();refresh(el('pair').value.trim());};
  el('sync-now').onclick=()=>refresh();
  el('share').onclick=()=>copy(code,el('copied'));
  el('unlink').onclick=()=>{
   try{localStorage.removeItem(accountKey);}catch(_){show('memory');return;}
   cancel();code='';lastOK=0;el('copied').textContent='';show('local');
  };
  el('backup-save').onclick=()=>{
   const date=new Date().toISOString();
   const copy=JSON.stringify({format:'majandusakadeemia-1',saved:date,progress:model.pack(read())},null,2);
   const url=URL.createObjectURL(new Blob([copy],{type:'application/json'}));
   const link=document.createElement('a');link.download='akadeemia-opiseis-'+date.slice(0,10)+'.json';
   link.href=url;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),20000);
  };
  el('backup-read').onchange=async({target})=>{
   const file=target.files[0];if(!file)return;
   try{
    if(file.size>4096)throw Error();
    const data=JSON.parse(await file.text());
    if(data.format!=='majandusakadeemia-1'||typeof data.progress!=='string')throw Error();
    const added=accept(model.unpack(data.progress));
    if(added)changed();
    el('backup-msg').textContent=added?'Õpiseis taastatud.':'Kõik tulemused olid juba olemas.';
   }catch(_){el('backup-msg').textContent='Vali akadeemiast alla laaditud õpiseisu fail.';}
   target.value='';
  };
  el('export').onclick=()=>copy(model.pack(read()),el('result'));
  el('merge').onclick=()=>{
   try{
    const added=accept(model.unpack(el('import').value));
    if(added)changed();
    el('result').textContent=added?'Õpiseis lisatud.':'Kõik tulemused olid juba olemas.';
    el('import').value='';
   }catch(_){el('result').textContent='Kontrolli, kas kopeerisid terve õpiseisu koodi.';}
  };
  show(status);
  if(!hosted)return;
  const wake=()=>{if(!document.hidden&&!running&&document.body.dataset.academy==='1')refresh();};
  window.addEventListener('focus',wake);
  window.addEventListener('pageshow',wake);
  window.addEventListener('online',wake);
  window.addEventListener('offline',()=>{if(code)show('offline');});
  const flush=()=>{if(code&&status==='wait')refresh()};
  window.addEventListener('pagehide',flush);
  document.addEventListener('visibilitychange',()=>document.hidden?flush():wake());
  window.addEventListener('storage',evt=>{
   if(evt.key===accountKey||evt.key==='tms.key'||evt.key===null){
    cancel();code=pairing(saved())?saved():'';
    el('copied').textContent='';show(code?'wait':'local');wake();
   }
  });
  let tick=0;
  setInterval(()=>{
   tick++;
   if(status!=='denied'&&(tick%3===0||document.querySelector('.ut-wrap')))wake();
  },10000);
  if(code&&!allowed()){
   const checkGate=setInterval(()=>{
    if(!code||allowed()){clearInterval(checkGate);wake();}
   },1500);
  }
  wake();
 }
 return {mount,changed,portfolioChanged,portfolioMessage:()=>portfolioText,paint:()=>show(status)};
}

if(typeof module==='object'&&module.exports)module.exports={createModel,pairing};
else window.StudySync={createModel,install};
})();
