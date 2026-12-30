// Portfolio records stay available offline and merge on paired devices.
window.makeUniversity=function(tools){
'use strict';
const {e,a,btn,header,reads,ec,all,econ,seminars,done,fmt}=tools;
const {plan,classes,references,rows,gaps}=window.UniversityCourseData;
const key='ma.portfolio.v1', labels=new Map([['kursused','Kursused'],['opimapp','Õpimapp'],['tu-vordlus','Võrdlus Tartu Ülikooliga']]);
const course=i=>'kursus-'+(i+1),paper=i=>'proovitoo-'+(i+1),lab=(i,k)=>'praktikum-'+(i+1)+'-'+(k+1);
const notes=new Map(), units=[...all,...econ];
const syllabus=i=>[...units.filter(o=>plan[i][4].split(' ').includes(o.c.id)),...plan[i][5].map(n=>seminars[n-1])].filter(Boolean);
const duration=n=>[n>=60?Math.floor(n/60)+' t':'',n%60?(n%60)+' min':''].filter(Boolean).join(' ');
const total=i=>duration(classes[i].reduce((n,t)=>n+t.minutes,0));
const number=value=>{
 const v=String(value??'').trim().replace(/[−–]/g,'-').replace(/[\s\u00a0]/g,'').replace(',','.');
 return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v)&&Number.isFinite(+v)?+v:NaN;
};
const correct=(t,v)=>Math.abs(number(v)-t.answer)<=t.tol+1e-9;
plan.forEach(([title],i)=>{
 labels.set(course(i),title);labels.set(paper(i),'Proovitöö · '+title);
 classes[i].forEach((t,k)=>{labels.set(lab(i,k),t.title);notes.set(lab(i,k),t)});
});
const clean=(input,strict=false)=>{
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Vigane õpimapp');
 const result={};
 const str=(s,len)=>typeof s==='string'?s.slice(0,len):'';
 for(const [id,r] of Object.entries(input)){
  if(!r||typeof r!=='object'||(!notes.has(id)&&!/^proovitoo-[1-9]$/.test(id))){if(strict)throw Error('Tundmatu töö');continue}
  const t=notes.get(id),v=[0,1,2].includes(r.v)?r.v:0;
  const entry={draft:str(r.draft,16000),vals:(t?t.tasks:[0,1,2]).map((_,k)=>str(r.vals?.[k],40))};
  if(t){
   entry.initial=str(r.initial,1000);
   entry.checked=t.tasks.map((task,k)=>r.checked?.[k]===true&&correct(task,entry.vals[k]));
   entry.marks=t.rubric.map((_,k)=>!!entry.draft.trim()&&r.marks?.[k]===true);
  }else{
   entry.v=v;entry.submitted=!!entry.draft.trim()&&r.submitted===true;
   entry.best=Number.isInteger(r.best)&&r.best>=0&&r.best<=3?r.best:null;
  }
  result[id]=entry;
 }
 return result;
};

const service=window.PortfolioSync, copiesKey='ma.portfolio.copies.v1';
let book={},copies=[],writable=true,lastSeen={},activeHost,activeId;
const warning='Salvestamine ei õnnestunud. Ära sulge lehte enne, kui oled õpimapist koopia alla laadinud.';
function normalize(input){
 if(!input||!Array.isArray(input.copies)||!input.work)throw Error('portfolio');
 const entries=clean(input.work,true);
 const work=Object.fromEntries(Object.keys(entries).sort().map(id=>[id,entries[id]]));
 const seen=new Set(),distinct=[];
 for(const item of input.copies){
  if(typeof item?.id!=='string'||!Object.hasOwn(work,item.id))throw Error('copy');
  const id=item.id,entry=clean({[id]:item.entry},true)[id];
  const signature=JSON.stringify({id,entry});
  if(!seen.has(signature)&&!service.same(entry,work[id])){
   distinct.push({id,entry});seen.add(signature);
  }
 }
 return {work,copies:distinct};
}
const snapshot=()=>normalize({work:book,copies});
const disk=()=>normalize({work:JSON.parse(localStorage.getItem(key)||'{}'),copies:JSON.parse(localStorage.getItem(copiesKey)||'[]')});
try{
 const d=disk();book=d.work;copies=d.copies;lastSeen=snapshot();
}catch{writable=false}
function repaint(changed){
 const h=activeHost,id=activeId;
 if(!h?.isConnected)return;
 if(!id){
  const strip=h.querySelector('.ut-banner');if(strip)strip.outerHTML=banner();
  return;
 }
 if(!h.querySelector('.ut-wrap'))return;
 const nav=h.querySelector('.ut-nav');if(nav)nav.outerHTML=bar();
 if(id==='tu-vordlus'||(notes.has(id)||id.startsWith('proovitoo-'))&&!changed)return;
 const focus=document.activeElement,field=h.contains(focus)&&focus.id?focus.id:'';
 const pos=field?[focus.selectionStart,focus.selectionEnd]:null;
 const footer=h.querySelector('footer.w-foot');
 const expanded=[...h.querySelectorAll('details')].map(d=>d.open);
 const scroll=window.scrollY;
 render(h,id);
 if(footer)h.append(footer);
 h.querySelectorAll('details').forEach((d,j)=>{if(expanded[j])d.open=true});
 if(field){
  const target=document.getElementById(field);
  if(target&&h.contains(target)){
   target.focus({preventScroll:true});
   if(pos[0]!=null&&target.setSelectionRange)target.setSelectionRange(...pos);
  }
 }
 window.scrollTo(0,scroll);
}
function display(s){
 const changed=!service.same(book[activeId],s.work[activeId]);
 // A live form closes over its record. Reuse it if only another task changed.
 for(const id of Object.keys(s.work))if(service.same(book[id],s.work[id]))s.work[id]=book[id];
 book=s.work;copies=s.copies;repaint(changed);
}
function storePortfolio(s){
 if(!writable)throw Error('storage');
 try{
  const variants=JSON.stringify(s.copies);
  if(s.copies.length||localStorage.getItem(copiesKey)!==null)localStorage.setItem(copiesKey,variants);
  localStorage.setItem(key,JSON.stringify(s.work));
  lastSeen=normalize(s);
 }catch(err){writable=false;throw err}
}
function reconcileTabs(){
 if(!writable)return;
 const other=disk();
 if(service.same(other,lastSeen))return;
 const local=snapshot(),s=normalize(service.combine(lastSeen,local,other));
 if(!service.same(s,other))storePortfolio(s);else lastSeen=normalize(s);
 if(!service.same(s,local))display(s);
}
function save(h){
 if(writable)try{
  if(service)reconcileTabs();
  storePortfolio(snapshot());
 }catch{writable=false}
 const b=h.querySelector('.ut-save');
 if(b)b.textContent=writable?'Salvestatud selles brauseris.':warning;
 tools.onChange?.();
}
let channel;
if(service){
 channel=service.create({
  storage:{getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v),removeItem:k=>localStorage.removeItem(k)},
  read(){if(!writable)throw Error('storage');reconcileTabs();return snapshot()},
  apply(s){storePortfolio(s);display(s)},
  normalize
 });
 window.addEventListener?.('storage',evt=>{
  if((evt.key===key||evt.key===copiesKey)&&evt.newValue!==null){
   try{reconcileTabs();tools.onChange?.()}catch{writable=false}
  }
 });
}
const isDone=id=>{const r=book[id];return !!r?.draft.trim()&&r.checked?.every(Boolean)&&r.marks?.every(Boolean)};
const complete=i=>classes[i].filter((_,k)=>isDone(lab(i,k))).length;
const count=()=>plan.reduce((sum,_,i)=>sum+complete(i),0);
const grade=i=>book[paper(i)]?.best;
const gradeText=i=>grade(i)==null?'Veel tegemata':'Parim tulemus '+grade(i)+'/3';
const focus=i=>{const k=classes[i].findIndex((_,k)=>!isDone(lab(i,k)));return k<0?paper(i):lab(i,k)};
function next(){
 for(let i=0;i<plan.length;i++){
  const id=focus(i);
  if(id!==paper(i)||grade(i)!==3)return id;
 }
 return 'projekt';
}
const bar=()=>`<nav class="ut-nav" aria-label="Kursuse töövahendid">${a('kursused','Kursused')}${a('opimapp','Õpimapp · '+count()+'/29'+(copies.length?' · Võrdle versioone ('+copies.length+')':''))}${a('tu-vordlus','Võrdlus TÜ-ga')}</nav>`;
const remoteHint=()=>window.localAcademy||location.protocol!=='https:'?'Kohalik õppeversioon. Veebis saad seadmed siduda.':'Sünkroonimiseks vali ülal „Seo seadmed“.';
const local=()=>`<p class="ac-small ut-save" role="status">${writable?e(tools.message?.()||remoteHint()):warning}</p>`;
const stage=(h,v)=>{h.innerHTML=`<article class="u-article ut-wrap">${bar()}${v}</article>`};
const stageTitle=(i,k)=>'Kursus '+(i+1)+' / 9'+(k==null?'':' · praktikum '+(k+1)+' / '+classes[i].length);
const links=arr=>`<div class="ut-links">${arr.map(([k,t])=>a(k,t+' →')).join('')}</div>`;
const block=(title,body)=>`<details class="ut-fold"><summary>${e(title)}</summary><div>${body}</div></details>`;
const notice=`<p class="ac-small">Seotud seadmed jagavad ka õpimapi vastuseid ja proovitöid. ${a('opimapp','Ava õpimapp →')}</p>`;
function card(i){
 const [title,obj]=plan[i],n=complete(i),p=classes[i].length;
 return `<section class="ut-card">
 <div class="ac-kicker">Kursus ${i+1} &nbsp;·&nbsp; ${p} praktikumi &nbsp;·&nbsp; ${total(i)}</div>
 <h2>${a(course(i),title,'ut-title')}</h2><p>${e(obj)}</p>
 <div class="ut-meter"><progress value="${n}" max="${p}" aria-label="Valmis praktikumid"></progress><small>${n}/${p} valmis</small></div>
 <div class="w-between">${a(course(i),'Ava kursus →')}<small>${e(gradeText(i))}</small></div></section>`;
}
function banner(){
 const dest=next();
 return `<section class="ut-banner"><div><div class="ac-kicker">9 kursust · 29 praktikumi</div><h2>Proovi ise majandusotsuseid teha</h2><p>${e(labels.get(dest)||'Iseseisev uurimisprojekt')}</p></div><div class="w-actions">${btn('kursused','Vaata kursusi',true)}${a(dest,count()?'Jätka tööd →':'Ava esimene praktikum →')}</div></section>`;
}
function overview(h){
 const dest=next();
 h.innerHTML=`<div class="ut-wrap">${bar()}${header('Iseseisev õpe · 9 kursust','Majandusteaduse kursused','Alusta ühe lõunakoha müügilangusest. Lõpuks suudad ise püstitada uurimisküsimuse, andmeid kontrollida ja kaitsta oma soovitust inimese ees, kes selle eest maksab.')}
 <section class="ut-box"><div class="ac-kicker">${count()} / 29 praktikumi valmis · soovitan järgmisena</div>
 <h2>${e(labels.get(dest)||'Iseseisev uurimisprojekt')}</h2>
 <div class="w-actions">${btn(dest,'Ava töö →',true)}${a('opimapp','Vaata enda vastuseid')}</div>${notice}</section>
 <div class="ut-intro"><h2>Kuidas kursusel õppida?</h2>
 <p>Võta korraga üks praktikum. Alusta olukorrast ja pane enne arvutamist kirja oma oletus. Kui mõiste on uus, ava viidatud õppetükk. Lahenda arvutused, põhjenda valikut ja võrdle oma tööd näidisega. Kursuse lõpus ootab uus juhtum, kus vihjeid saad alles pärast vastamist.</p>
 <p>Planeeri nädalas kaks praktikumi ja üks kordamiskord. Praktikumide ajahinnang on kokku 41 tundi ja 55 minutit. Lisa aega lugemiseks, seminarideks, proovitöödeks ja uurimuseks. Siinsed üheksa kursust seovad varasemad viis õppemoodulit üheks õpiteeks.</p></div>
 <div class="ut-grid">${plan.map((_,i)=>card(i)).join('')}</div>
 <section class="ut-box"><h2>Kaitse oma tulemust</h2><p>Kui oskad lahendada etteantud juhtumeid, sõnasta päris uurimisküsimus. Anna kaaslasele oma andmetabel ja palu tal tulemus sinu juhiste järgi uuesti arvutada. Paranda kohad, kus selgitus jäi napiks.</p>${links([['projekt','Uurimisprojekt'],['kirjalik','Kirjalik lõpueksam'],['tu-vordlus','Mida veel ülikoolis õpitakse?']])}</section></div>`;
}
function detail(i,n){
 const [group,code,title,credits,refs]=rows[n];
 return `<div class="ut-source"><div class="ac-kicker">${e(code)} · ${e(credits)} EAP TÜ-s</div><h3>${e(title)}</h3><p>${e(gaps[n])}</p>
 ${reads(refs)}${i<0?links(plan.flatMap((p,j)=>p[6].includes(n+1)?[[course(j),'Kursus '+(j+1)+' · '+p[0]]]:[])):''}</div>`;
}
function compare(h){
 stage(h,`${header('Õppekava 2442 · 2026','Kuidas see õpe suhestub TÜ majandusteadusega?','Tartu Ülikooli bakalaureuseõpe kestab kolm aastat ja annab 180 EAP. Siin on iseseisva õppija kursused, mille koostamisel võrdlesin TÜ avalikke ainekirjeldusi, õpiväljundeid ja hindamisviise. Ülikoolilt selle töö eest ainepunkte ei saa.')}
 <h2>Kuidas võrdlust lugeda?</h2>
 <p>Vaata allpool 32 aine või lõpetamisviisi seost üheksa kursusega. TÜ peaeriala kaks alusmoodulit, suunamoodul ja erialamoodul on igaüks 24 EAP. Lisaks kuuluvad õppekavasse valikained, vabaained ja lõputöö või lõpueksam. Üliõpilane teeb ka valikuid, mistõttu ei läbi kõik siin toodud aineid. Lähtusin 2026. aasta kinnitatud õppekavast. Varasema tutvustuslehe ainenimed võivad erineda.</p>
 <p>ÕIS-is on näiteks mikro- ja makroökonoomika kumbki 9 EAP. Mõlema puhul harjutab tudeng ainet mitmes osas. Mikroökonoomikas kasutatakse muu hulgas õpimappi, teste ja rühmatööd. Makroökonoomikas seotakse praktilised tööd kontrolltöödega. Siin lahendad igas kursuses mitu juhtumit, hindad oma põhjendust ja teed uute arvudega proovitöö.</p>
 <section class="ut-box"><h2>Millest jääb puudu?</h2><p>Eriti vajavad lisatööd matemaatilised tuletused, tarkvaraga andmeanalüüs, sotsioloogia ja äriõigus. Õppejõu kirjalikku tagasisidet, meeskonnatöö kogemust, juhendatud praktikat ning kaitsmist komisjoni ees ei saa siin iseseisvalt läbida. Kinnistele Moodle’i materjalidele ja eksamitöödele ligipääsu polnud.</p><p>Kõige rohkem võidad sellest, kui teed kahe viimase kursuse tööd oma andmetega ning lased juhendajal või kogenud analüütikul hinnata nii arvutusi kui järeldusi.</p></section>
 ${reads(references)}
 ${[...new Set(rows.map(r=>r[0]))].map(g=>block(g,rows.map((r,n)=>r[0]===g?detail(-1,n):'').join(''))).join('')}
 ${btn('kursused','Tagasi kursuste juurde →',true)}`);
}
function coursePage(h,i){
 const [name,obj,pre,deliver,,,related,method]=plan[i],g=classes[i],lessons=syllabus(i);
 stage(h,`${header(stageTitle(i),name,obj)}
 <section class="ut-box"><div class="ac-kicker">Eeldused ja töövahendid</div><p>${e(pre)}</p>
 <div class="ac-kicker">Sinu töö tulemus</div><p>${e(deliver)}</p>
 <p>${e(method)}</p>${btn(focus(i),complete(i)?'Jätka kursust →':'Alusta esimest praktikumi →',true)}</section>
 <h2>Õppeplaan</h2><p>Praktikumidele kulub hinnanguliselt ${total(i)}. Lugemiseks ja ülesannete parandamiseks arvesta eraldi aega. Töö on valmis, kui arvutused on õiged ja oled oma kirjaliku soovituse hindamispunktide kaupa üle vaadanud.</p>
 ${g.map((t,k)=>`<section class="ut-row"><div class="ac-kicker">Praktikum ${k+1} · ${t.minutes} min · ${isDone(lab(i,k))?'Valmis':book[lab(i,k)]?'Pooleli':'Alustamata'}</div><h3>${a(lab(i,k),t.title,'ut-title')}</h3><p>${e(t.objective)}</p>${a(lab(i,k),'Ava praktikum →')}</section>`).join('')}
 <section class="ut-box"><div class="ac-kicker">Proovitöö · 25 min · ${gradeText(i)}</div><h2>Kas saad uue juhtumiga hakkama?</h2>
 <p>Kasuta ainult oma arvutusi ja märkmeid. Siht on kolm õiget vastust kolmest. Hinda oma soovitust eraldi näidise järgi. Kui mõni tehe ebaõnnestub, korda vastavat praktikumi ja proovi uut varianti.</p>${btn(paper(i),'Ava proovitöö →',true)}</section>
 ${lessons.length?block('Õppetükid ja seminarid · '+lessons.filter(done).length+'/'+lessons.length,links(lessons.map(l=>[l.slug,(done(l)?'✓ ':'')+(l.tag?l.tag+' · ':'')+l.title]))):''}
 ${block('Seos TÜ õppeainetega ja puuduvad oskused',related.map(n=>detail(i,n-1)).join(''))}
 ${links([[i===8?'projekt':course(i+1),i===8?'Iseseisev uurimisprojekt':'Edasi · '+plan[i+1][0]],['kursused','Kõik kursused']])}`);
}

const action=(id,label,primary=false)=>`<button type="button" class="ac-button${primary?' ac-primary':''}" id="${id}">${e(label)}</button>`;
function graph(h,t){
 const p=h.querySelector('#ut-plot');
 p.innerHTML=`<div class="ut-box"><div class="ac-kicker">Andmekatse · Eesti</div><h3>Kui palju muudab üks aasta sirge suunda?</h3>
 <label>Võrdle töötusega <select id="ut-axis"><option value="2">hinnakasvu</option><option value="3">SKP reaalkasvu</option></select></label>
 <label class="ut-line"><input id="ut-trim" type="checkbox">Jäta 2022. aasta välja</label>
 <div id="ut-figure" aria-live="polite"></div></div>`;
 function plot(){
  const axis=+p.querySelector('select').value,skip=p.querySelector('input').checked;
  const data=t.table.slice(1).map(row=>row.map(number)).filter(r=>!skip||r[0]!==2022);
  const mean=j=>data.reduce((s,r)=>s+r[j],0)/data.length;
  const mx=mean(1),my=mean(axis),b=data.reduce((s,r)=>s+(r[1]-mx)*(r[axis]-my),0)/data.reduce((s,r)=>s+(r[1]-mx)**2,0),b0=my-b*mx;
  const ticks=axis===2?[-5,0,5,10,15,20]:[-5,0,5,10],hi=axis===2?21:10;
  const X=x=>44+86*(x-4),Y=y=>248-(y+5)*206/(hi+5);
  const lab=t.table[0][axis],f=n=>fmt(n,2).replace('−','-');
  p.querySelector('#ut-figure').innerHTML=`<svg role="img" aria-label="${e(lab)} ja töötuse hajuvusdiagramm, ${data.length} aastat" viewBox="0 0 420 300">
  <text x="12" y="20">${e(lab)}</text>
  ${ticks.map(y=>`<line x1="44" x2="388" y1="${Y(y)}" y2="${Y(y)}" stroke="currentColor" opacity="${y===0?.45:.15}"/><text x="33" y="${Y(y)+5}" text-anchor="end">${y}</text>`).join('')}
  ${[4,5,6,7,8].map(x=>`<text x="${X(x)}" y="269" text-anchor="middle">${x}</text>`).join('')}
  <text x="216" y="293" text-anchor="middle">Töötus (%)</text>
  <path d="M44 ${Y(b0+4*b)} L388 ${Y(b0+8*b)}" stroke="var(--ac-green)" stroke-width="2.5"/>
  ${data.map(r=>`<circle cx="${X(r[1])}" cy="${Y(r[axis])}" r="${r[0]===2022?6:5}" fill="${r[0]===2022?'var(--ac-gold)':'var(--ac-ink)'}" stroke="var(--ac-paper)" stroke-width="1"><title>${r[0]} · ${f(r[1])}% ja ${f(r[axis])}%</title></circle>${r[0]===2022?`<text x="${X(r[1])+10}" y="${Y(r[axis])-5}">2022</text>`:''}`).join('')}
  </svg><p><strong>Kalle <output id="ut-slope">${f(b)}</output></strong> · ${data.length} aastat · y = ${f(b0)} ${b<0?'−':'+'} ${f(Math.abs(b))} × x</p>
  <p>Kui töötus erineb ühe protsendipunkti võrra ülespoole, on sirgel ${axis===2?'hinnakasv':'SKP reaalkasv'} ${f(Math.abs(b))} protsendipunkti ${b<0?'väiksem':'suurem'}. Kirjelda, millest seos peale töötuse veel sõltuda võiks.</p>`;
 }
 p.onchange=plot;plot();
}
const fields=(t,r)=>t.tasks.map(({q,unit},k)=>`<div class="ut-task"><label for="ut-num-${k}"><b>${k+1}.</b> ${e(q)}</label>
 <div class="ut-input"><input inputmode="text" autocomplete="off" maxlength="40" type="text" id="ut-num-${k}" value="${e(r.vals[k]??'')}" aria-describedby="ut-unit-${k} ut-fb-${k}"><span id="ut-unit-${k}">${e(unit)}</span></div>
 <div id="ut-fb-${k}" class="ut-fb"></div></div>`).join('');
const writeField=(t,r)=>`<label class="ut-brief" for="ut-draft">${e(t)}</label><textarea id="ut-draft" rows="8" maxlength="16000" placeholder="Minu järeldus ja selle põhjendus…">${e(r.draft)}</textarea>`;
const makeRecord=(id)=>book[id]||clean({[id]:{}})[id];
function practical(h,i,k,id){
 const t=classes[i][k],r=makeRecord(id),after=k+1<classes[i].length?lab(i,k+1):paper(i);
 stage(h,`${a(course(i),'← '+plan[i][0])}
 ${header(stageTitle(i,k)+' · '+t.minutes+' min',t.title,t.objective)}
 ${ec.prose(t.intro)}
 <label class="ut-brief" for="ut-initial"><b>Sinu esimene oletus</b> · millist tulemust ootad ja miks?</label><input id="ut-initial" type="text" maxlength="1000" placeholder="Arvan, et…" value="${e(r.initial)}">
 ${block('Kui vajad tausta, alusta siit',links(t.reading))}
 ${ec.table(t.table,t.caption)}
 <div class="w-actions">${action('ut-csv','Laadi andmed alla · CSV')}</div>
 ${t.teach.map(([title,text])=>`<h2>${e(title)}</h2>${ec.prose(text)}`).join('')}
 ${id==='praktikum-4-1'?'<div id="ut-plot"></div>':''}
 ${id===lab(1,0)||id===lab(2,0)?'<div id="ut-try"></div>':''}
 <section class="ut-box"><div class="ac-kicker">Arvuta ise</div><h2>Kontrolli oma lahenduskäiku</h2>
 <p>Kirjuta ainult arv. Protsendi puhul sisesta näiteks 15 ja negatiivse arvu ette miinusmärk. Hoia vahetehted täpsed. Kui pole öeldud teisiti, ümarda lõpus kahe kümnendkohani.</p>
 <form class="ut-num">${fields(t,r)}<button class="ac-button ac-primary" type="submit">Kontrolli arvutusi</button><div class="ut-summary" role="status"></div></form></section>
 <div class="ac-kicker">Kirjalik töö · sinu otsus</div><h2>Mida sa soovitad?</h2>
 <p id="ut-recall" class="ut-copy"></p>${writeField(t.decision,r)}
 <section class="ut-review"><h3>Vaata oma vastus üle</h3><p>Võrdle enda põhjendust allolevate nõuetega. Märgi punkt täidetuks, kui oskad oma tekstis vastava koha välja tuua.</p>
 ${t.rubric.map(([title,description],j)=>`<label class="ut-line"><input type="checkbox" ${r.marks[j]?'checked':''}><span><b>${e(title)}</b><br>${e(description)}</span></label>`).join('')}
 <div id="ut-example">${block('Võrdle näidisvastusega',ec.prose(t.model))}</div></section>
 <div class="ut-box"><strong class="ut-status" role="status"></strong>${local()}<div class="w-actions">${btn(after,after===paper(i)?'Proovitöö →':'Järgmine praktikum →',true)}${a('opimapp','Õpimapp')}</div></div>
 <h3>Allikad ja edasine lugemine</h3>${reads(t.sources)}${a(course(i),'← Kursuse õppeplaan')}`);
 const q=s=>h.querySelector(s),inputs=[...h.querySelectorAll('.ut-num input')],boxes=[...h.querySelectorAll('.ut-review input')];
 q('#ut-csv').onclick=()=>{
  const text=t.table.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(';')).join('\r\n');
  ec.download(h,id+'.csv','\uFEFF'+text,'text/csv');
 };
 if(q('#ut-plot'))graph(h,t);
 experiment(h,id);
 const recall=()=>{q('#ut-recall').textContent=r.initial.trim()?'Sinu esialgne oletus oli „'+r.initial.trim()+'“. Mis sinu hinnangus muutus?':''};
 q('#ut-initial').oninput=evt=>{r.initial=evt.target.value;recall();persist()};recall();
 function status(){
  const active=!!r.draft.trim();
  boxes.forEach((b,j)=>{b.disabled=!active;b.checked=active&&r.marks[j]});
  q('#ut-example').hidden=!active;
  q('.ut-status').textContent=isDone(id)?'Valmis · arvutused kontrollitud ja enesehindamine tehtud.':`Arvutused ${r.checked.filter(Boolean).length}/${inputs.length} · enesehindamine ${r.marks.filter(Boolean).length}/${boxes.length}`+(active?'':' · kirjuta enne hindamist oma vastus.');
  if(q('.ut-nav').dataset.total!==String(count())){
   q('.ut-nav').outerHTML=bar();q('.ut-nav').dataset.total=String(count())
  }
 }
 function persist(){book[id]=r;save(h);status()}
 function show(j){
  const task=t.tasks[j],ok=correct(task,r.vals[j]),feedback=q('#ut-fb-'+j);
  r.checked[j]=ok;
  feedback.innerHTML=ok?`<strong>Õige.</strong> ${e(task.why)}`:!Number.isFinite(number(r.vals[j]))?'Sisesta arv ilma ühikuta.':`<strong>Proovi uuesti.</strong> ${e(task.hint)}${block('Vaata arvutuskäiku',ec.prose(task.why))}`;
 }
 inputs.forEach((field,j)=>{
  if(r.checked[j])show(j);
  field.oninput=()=>{r.vals[j]=field.value;r.checked[j]=false;q('#ut-fb-'+j).textContent='';q('.ut-summary').textContent='';persist()};
 });
 q('.ut-num').onsubmit=evt=>{
  evt.preventDefault();inputs.forEach((el,j)=>{r.vals[j]=el.value;show(j)});persist();
  const first=r.checked.indexOf(false);
  q('.ut-summary').textContent=first<0?'Kõik arvutused on õiged. Põhjenda nüüd oma soovitust.':`Õigeid ${r.checked.filter(Boolean).length}/${inputs.length}. Vaata uuesti ülesannet ${first+1}.`;
  if(first>=0)inputs[first].focus();
 };
 q('textarea').oninput=evt=>{r.draft=evt.target.value;r.marks.fill(false);persist()};
 boxes.forEach((b,j)=>b.onchange=()=>{r.marks[j]=b.checked;persist()});
 status();
}

function experiment(h,id){
 const panel=h.querySelector('#ut-try');
 if(!panel)return;
 const room=id===lab(2,0),x=q=>44+4.5*q,y=v=>252-(room?2.16:0.17)*v;
 panel.innerHTML=`<div class="ut-box"><div class="ac-kicker">Kontrolli oma joonist</div>
 <h3>${room?'Kui palju tube jääb puudu?':'Kas trükkida rohkem?'}</h3>
 <p>${room?'Langeta hinnalage paar eurot. Ennusta enne liuguri liigutamist, kui palju kasvab soovijate ja pakutavate tubade vahe.':'Vali kogus. Kus on müügitulu ja kogukulu vahe suurim? Kas suudad seda kogust täna pakkuda? Vaatame esmalt tulemust enne renditasu.'}</p>
 <label for="ut-slider">${room?'Hinnalagi':'Tootmismaht'} <b id="ut-current"></b></label>
 <input id="ut-slider" type="range" min="${room?20:0}" max="${room?80:75}" value="${room?60:25}" step="1" style="width:100%;accent-color:var(--ac-green)">
 <div class="w-actions">${(room?[40,50,60,70]:[35,45,50,60]).map(v=>`<button type="button" class="ac-button" data-amount="${v}">${v} ${room?'€':'m²'}</button>`).join('')}</div>
 <div id="ut-draw" aria-live="polite"></div></div>`;
 const slider=panel.querySelector('input'),out=panel.querySelector('#ut-draw');
 const path=(pairs,attr)=>`<polyline points="${pairs.map(([q,v])=>`${x(q)},${y(v)}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.4" ${attr||''}/>`;
 const txt=(a,b,s)=>`<text x="${a}" y="${b}" text-anchor="middle">${e(s)}</text>`;
 function draw(){
  const v=+slider.value,limit=Math.min(v,60),sold=limit-20,need=100-limit,loss=(40-sold)**2;
  panel.querySelector('#ut-current').textContent=v+(room?' €':' m²');
  const C=q=>120+6*q+.1*q*q,R=q=>18*q;
  const graph=room?
   `<polygon points="${x(sold)},${y(100-sold)} ${x(40)},${y(60)} ${x(sold)},${y(limit)}" fill="var(--ac-gold)" opacity=".86"/>`+
   path([[0,100],[80,20]])+path([[0,20],[80,100]],'stroke-dasharray="7 4"')+
   path([[0,limit],[80,limit]],'style="stroke:var(--ac-green)"')+
   [sold,need].map(q=>`<circle cx="${x(q)}" cy="${y(limit)}" r="5" fill="var(--ac-green)"/>`+path([[q,limit],[q,0]],'opacity=".45" stroke-dasharray="2 4"')).join(''):
   path([[0,0],[75,1350]])+path(Array.from({length:76},(_,q)=>[q,C(q)]),'stroke-dasharray="7 4"')+
   [45,50].map(q=>path([[q,0],[q,1350]],'opacity=".35" stroke-dasharray="2 4"')).join('')+
   path([[v,C(v)],[v,R(v)]],'style="stroke:var(--ac-green);stroke-width:6"');
  out.innerHTML=`<svg viewBox="0 0 430 316" role="img" aria-label="${room?'Nõudlus, pakkumine ja tehinguhind':'Müügitulu ja kogukulu valitud trükimahu juures'}">
   ${txt(122,18,room?'Hind toaöö eest (€)':'Päeva summa (€)')}
   ${(room?[0,20,40,60,80,100]:[0,300,600,900,1200]).map(n=>txt(20,y(n)+4,n)+path([[0,n],[80,n]],'opacity=".15"')).join('')}
   ${(room?[0,20,40,60,80]:[0,15,30,45,60,75]).map(n=>txt(x(n),276,n)).join('')}
   ${txt(220,304,room?'Toaööd':'Pindala (m²)')}${graph}</svg>
   <small>${room?'Langev pidev joon tähistab nõudlust, tõusev katkendjoon pakkumist. Rõhtjoon näitab tegelikku hinda.':'Pidev joon näitab tulu ja katkendjoon kulu. Püstised punktiirid tähistavad 45 ja 50 m² piiri.'}</small>
   ${room?`<p>Turuhind on <b>${limit} €</b>. Pakutakse ${sold} toaööd, soovitakse ${need}. Puudu jääb <b>${need-sold} toaööd</b>. ${v>60?'Hinnalagi ületab tasakaaluhinda ega piira turgu.':''}</p>
   <p>${loss?'Kollase kolmnurga pindala on '+fmt(loss)+' €. Nii suur on saamata jäänud kogukasu, kui toad antakse kõige suurema maksevalmidusega külalistele.':'Kõik mõlemale poolele kasulikud tehingud saavad toimuda.'}</p>`:
   `<p>Tulu ${fmt(R(v))} € − kulu ${fmt(C(v),2)} € = <b>${fmt(R(v)-C(v),2)} €</b>.</p>
   <p>${v>50?'See kogus ületab ka rendimasinaga lubatud mahtu.':v>45?'Renditasu 14 € arvestades oleks kasum '+fmt(R(v)-C(v)-14,2)+' €.':'Sellest kogusest saab oma masinaga jagu.'} Üks väike lisatellimus ${v===60?'ei suurenda enam kasumit. Kasumi tuletis on siin null.':(v<60?'suurendaks':'vähendaks')+' kasumit ligikaudu '+fmt(Math.abs(12-.2*v),2)+' eurot lisaruutmeetri kohta enne mahupiirangu ja rendi arvestamist.'}</p>`}`;
 }
 slider.oninput=draw;panel.querySelectorAll('[data-amount]').forEach(b=>b.onclick=()=>{slider.value=b.dataset.amount;draw()});draw();
}
function exam(i,v) {
  if (!Number.isInteger(i) || i < 0 || i > 8 || !Number.isInteger(v) || v < 0 || v > 2) throw new RangeError("Tundmatu kursus või eksamivariant");
  const f = n => n.toLocaleString("et-EE", {useGrouping:false,maximumFractionDigits:2}).replace(/-/g,"−");
  const task = (q,unit,answer,why) => ({q,unit,answer:Math.round(answer*100)/100,tol:0.005,why});
  const paper = (title,story,tasks,reflect,model) => ({title,story:"Väljamõeldud juhtum. "+story,tasks,reflect,model});
  if (i===0) {
    const [pass,buy,price,cost,rent]=[[240,36,7,3,147],[320,40,8,3,198],[400,64,9,3,396]][v];
    const rate=100*buy/pass,m=price-cost,total=buy*m,min=Math.ceil(rent/m);
    return paper("Kas laadaplatsil käib liiga vähe inimesi?",
      `Keraamiku letist möödus päevas ${pass} inimest. Neist ${buy} ostsid igaüks ühe kruusi. Hind oli ${price} € ja ühe kruusi valmistamine maksis ${cost} €. Päeva kohatasu oli ${rent} €. Muid kulusid ei olnud. Korraldaja arvates on müügi peamine takistus kõrvaline asukoht.`,[
      task("Mitu protsenti möödujatest ostis kruusi?","%",rate,`${buy} ÷ ${pass} × 100 = ${f(rate)}%. Nimetajas on kõik letist möödujad.`),
      task("Kui palju jäi müügist pärast kruuside valmistamiskulu mahaarvamist kohatasu katteks?","€",total,`Ühe kruusi jääktulu on ${price} − ${cost} = ${m} €. Kokku jäi ${buy} × ${m} = ${total} €.`),
      task("Mitu kruusi tuleb vähemalt müüa, et katta kõik päeva kulud?","kruusi",min,`${rent} ÷ ${m} = ${f(rent/m)}. Esimene piisav täisarv on ${min}.`)],
      "Kas päev tasus ära? Paku asukohale konkureeriv seletus ja kirjelda katset, millega neid eristada.",
      `Päeva tulemus oli ${total} − ${rent} = ${f(total-rent)} €. Ühe päeva põhjal ei tea, kas paremas kohas ostetaks rohkem. Võib ka olla, et hinnasilt jäi märkamata. Loosiksin võrreldavate laatade ajavahemike vahel nii letikoha kui ka sildi nähtavuse, jättes hinna samaks. Mõõdaksin möödujaid tunnis ja ostjate osakaalu igas kombinatsioonis. Kallimat kohta kaaluksin siis, kui lisamüügist jääv tulu kataks kohatasu vahe.`);
  }
  if (i===1) {
    const [p,F,L]=[[16,75,20],[18,100,30],[20,125,31]][v];
    const turn=2*(p-4),q=Math.min(turn,L),profit=x=>(p-4)*x-0.25*x*x-F;
    return paper("Kui palju glasuuri segada?",
      `Töökoda müüb kogu päevatoodangu hinnaga ${p} €/l. Päeva kogukulu eurodes on C(q) = ${F} + 4q + 0,25q², kus q on liitrite arv. Püsikulu tuleb maksta ka seisupäeval. Päevas saab teha ühe segu. Segisti mahutab kuni ${L} liitrit ja kogust saab jagada liitri murdosadeks.`,[
      task("Millise koguse juures oleks kasumi tuletis null, kui mahupiirangut poleks?","l",turn,`Piirkulu on 4 + 0,5q. Võrrandist ${p} − 4 − 0,5q = 0 saad ${turn} liitrit.`),
      task("Kui palju peaks töökoda olemasoleva segistiga tootma?","l",q,`Kasum kasvab kuni ${turn} liitrini. Lubatud vahemiku 0 kuni ${L} parim kogus on ${q} liitrit.`),
      task("Kui suur on suurim saavutatav päevakasum?","€",profit(q),`Kasum on ${p-4} × ${q} − 0,25 × ${q}² − ${F} = ${f(profit(q))} €.`)],
      "Kontrolli oma valikut mõlema otspunkti abil. Kui palju oleks üheks päevaks piiranguta segisti kasutamise õigus kõige rohkem väärt?",
      `Nulltoodangu kasum on −${F} € ja täis segistiga ${f(profit(L))} €. Kasumi teine tuletis on −0,5, seega pöördub kasv nulltuletise kohal languseks. ${turn>L?"See koht jääb praegusest mahupiirist välja.":"See koht mahub lubatud vahemikku."} Piiranguta kasum oleks ${f(profit(turn))} €. Õiguse eest maksaksin kuni ${f(profit(turn)-profit(q))} €, sest suurema tasu korral jääksin senise valikuga võrreldes kaotajaks.`);
  }
  if (i===2) {
    const [A,B,c]=[[70,10,10],[84,14,11],[100,20,12]][v],p=(A-B)/5,Q=B+2*p,d=A-3*c,s=B+2*c;
    return paper("Kellele jätkub järvel süstasid?",
      `Järve ääres tegutseb mitu rentijat. Ühel pärastlõunal on nõutav süstade arv Qd = ${A} − 3p ja pakutav arv Qs = ${B} + 2p. Hind p on ühe süsta rent eurodes. Vald kaalub hinnalae seadmist tasemele ${c} €.`,[
      task("Milline oleks turu tasakaaluhind ilma hinnalaeta?","€",p,`Nõutav ja pakutav kogus võrdsustuvad, kui 5p = ${A} − ${B}. Hind on ${p} €.`),
      task("Mitu süsta läheks selle tasakaaluhinnaga rendile?","süsta",Q,`${B} + 2 × ${p} = ${Q}. Nõudlus annab sama koguse.`),
      task("Mitu süsta jääks puudu, kui süsta eest küsitaks täpselt lubatud piirhinda?","süsta",d-s,`Hinnaga ${c} € soovitakse ${d} süsta ja pakutakse ${s}. Puudujääk on ${d} − ${s} = ${d-s}.`)],
      "Vald tahab anda rohkematele peredele võimaluse järvele minna. Hinda, mida hinnalagi muudaks, ning paku nappide kohtade jagamise reegel ja selle üks puudus.",
      `Süsta saaja säästaks ${p-c} €, aga rentida saaks vaid ${s} süsta senise ${Q} asemel. Puudujääk ${d-s} hõlmab ka neid, kes sooviksid rentida alles odavama hinnaga. Loosiksin tahtjate vahel ühe süsta pere kohta. See vähendab järjekorras ootamise tähtsust, kuid ei eelista väiksema sissetulekuga peresid. Eesmärgi hindamiseks loendaksin eraldi teenindatud peresid.`);
  }
  if (i===3) {
    const [s,k]=[[20,9],[25,16],[30,25]][v],y=Math.sqrt(k),inv=s*y/100,wear=0.05*k,steady=(s/5)**2;
    return paper("Kui kaugele viib suurem säästmine?",
      `Saare majandust kirjeldab Solow mudel. Kapital töötaja kohta on praegu k = ${k}. Aastatoodang töötaja kohta on y = √k. Toodangust säästetakse ja investeeritakse ${s}%. Aastas kulub ära 5% kapitalist. Töötajate arv ja tehnoloogia ei muutu. Toodangut ja kapitali mõõdetakse sama kauba ühikutes.`,[
      task("Kui suur on tänavune koguinvesteering töötaja kohta?","ühikut",inv,`Toodang on √${k} = ${y}. Investeering on ${f(s/100)} × ${y} = ${f(inv)}.`),
      task("Mitme ühiku võrra muutub kapital töötaja kohta aastaga?","ühikut",inv-wear,`Kulum on 0,05 × ${k} = ${f(wear)}. Muutus on ${f(inv)} − ${f(wear)} = ${f(inv-wear)}.`),
      task("Kui suur on kapital töötaja kohta positiivses püsiseisundis?","ühikut",steady,`Püsiseisundis ${f(s/100)}√k = 0,05k. Positiivse √k-ga jagades saad √k = ${s/5}, seega k = ${steady}.`)],
      "Volikogu lubab säästumäära tõstes püsivalt kiiremat kasvu. Selgita tänase tarbimise, üleminekuaja ja pika perioodi erinevust.",
      `Praeguse säästumääraga liigub toodang töötaja kohta ${y} ühikult ${s/5} ühikule. Kõrgem säästumäär jätaks samast tänasest toodangust vähem tarbimiseks, kuid kasvataks investeeringuid. Uue püsiseisundini jõudes katab investeering taas täpselt kulumi. Siis on toodangu kasv töötaja kohta null. Kõrgem tootmistase üksi ei taga suuremat tarbimist, sest rohkem kapitali tuleb ka asendada.`);
  }
  if (i===4) {
    const [cost,a,b]=[[1040,550,726],[1320,660,847],[1450,770,968]][v];
    const pa=a/1.1,pb=b/1.21,npv=pa+pb-cost,stress=npv-0.2*pb;
    return paper("Kas osta kaheks aastaks mahlapress?",
      `Ühistu maksaks mahlapressi eest täna ${cost} €. Esimese aasta lõpus tooks press pärast kõiki jooksvaid kulusid sisse ${a} € ja teise aasta lõpus ${b} €. Seejärel on pressi jääkväärtus null. Muid rahavooge pole. Nõutav aastane tulumäär on 10%.`,[
      task("Kui suur on esimese aasta netolaekumise nüüdisväärtus?","€",pa,`${a} ÷ 1,10 = ${f(pa)} €. Laekumiseni on üks aasta.`),
      task("Kui suur on teise aasta netolaekumise nüüdisväärtus?","€",pb,`${b} ÷ 1,10² = ${f(pb)} €. Diskonteerid kaks aastat.`),
      task("Kui suur on investeeringu puhasnüüdisväärtus koos märgiga?","€",npv,`${f(pa)} + ${f(pb)} − ${cost} = ${f(npv)} €. Tänast ostuhinda ei diskonteerita.`)],
      "Anna ühistule ostusoovitus. Kuidas mõjutaks seda teise aasta netolaekumise vähenemine 20% võrra? Millist eeldust enne lepingu sõlmimist kontrolliksid?",
      `Põhiarvutuse järgi ${npv>0?"ostaksin pressi":"loobuksin ostust"}, sest puhasnüüdisväärtus on ${f(npv)} €. Kehvema saagi korral väheneks teise aasta laekumise tänane väärtus ${f(0.2*pb)} €. Uus tulemus oleks ${f(stress)} €, seega ${npv>0?"muutuks soovitus ja jätaksin pressi ostmata":"jääksin loobumise juurde"}. Kontrolliksin, kui suur osa kavandatud töötlemismahust on kasvatajatega kokku lepitud ja kui palju sõltub saagist.`);
  }
  if (i===5) {
    const [leads,rate,time,duration,price,variable,ad]=[[80,25,660,45,35,15,240],[90,20,520,40,40,18,300],[120,15,780,35,45,20,390]][v];
    const demand=leads*rate/100,capacity=Math.floor(time/duration),sales=Math.min(demand,capacity),net=sales*(price-variable)-ad;
    return paper("Mitu kitarritundi saab muusikakool pakkuda?",
      `Kool kaalub ${ad} € maksvat kampaaniat. Plaani järgi tuleb ${leads} uut päringut ja ${rate}% küsijatest soovib osta ühe proovitunni. Õpetajal on selleks ${time} minutit. Üks tund koos ettevalmistusega võtab ${duration} minutit. Klient maksab ${price} € ja muutuvkulu on ${variable} € tunni kohta. Vaba aega mujale müüa ei saa. Arvesta ainult toimunud tunde.`,[
      task("Mitu soovijat peaks kampaania plaani järgi tooma?","soovijat",demand,`${leads} × ${f(rate/100)} = ${demand}. See on prognoos enne ajapiirangu arvestamist.`),
      task("Mitu tervet proovitundi mahub kõige rohkem õpetaja vabasse aega?","tundi",capacity,`${time} ÷ ${duration} ≈ ${f(time/duration)}. Mahub ${capacity} tundi ja üle jääb ${time-capacity*duration} minutit.`),
      task("Kui suur on kampaania prognoositav tulemus pärast muutuvkulu ja reklaamikulu?","€",net,`Tegelik müügimaht saab olla kuni ${sales} tundi. ${sales} × (${price} − ${variable}) − ${ad} = ${f(net)} €.`)],
      "Kas käivitaksid kampaania? Leia vähim tasuv tundide arv ja kirjelda, kuidas väldiksid klientidele katteta lubadusi.",
      `Kulude katmiseks on vaja vähemalt ${Math.ceil(ad/(price-variable))} tundi, sest ühelt tunnilt jääb ${price-variable} €. ${net>=0?"Katsetaksin kampaaniat ning jälgiksin, kui paljud broneerijad tegelikult kohale tulevad.":"Selle hinnaga jätaksin kampaania ära. Isegi täis graafik ei kataks reklaamikulu."} Avaksin broneerimiseks kõige rohkem ${capacity} aega. ${demand>capacity?`Prognoosi järgi jääks ${demand-capacity} soovijat ootele. Pakuksin neile vabanenud aega alles pärast tühistamist.`:"Kõik prognoositud soovijad mahuksid graafikusse. Ülejäänud ajad jätaksin hilisematele küsijatele."}`);
  }
  if (i===6) {
    const [n,rate,loss,fee]=[[5,10,120,45],[4,15,160,85],[6,20,150,105]][v];
    const p=rate/100,risk=1-(1-p)**n,expected=loss*risk,all=loss*p;
    return paper("Kas võtta väljapaneku veokindlustus?",
      `Galerii saadab messile ${n} eraldi pakitud keraamikatööd. Iga töö saab transpordil kahjustada tõenäosusega ${rate}%. Esialgu eelda sõltumatust. Kui kas või üks töö saab kahjustada, kaotab galerii ühe ${loss} € suuruse väljapanekutasu. Sama kulu tekib ka mitme kahjustuse korral. Muid kahjusid pole. Kindlustus maksab ${fee} € saadetise kohta ja hüvitab kogu kaotatud tasu. Ümarda lõppvastused kahe kümnendkohani.`,[
      task("Mitu kahjustatud tööd on ühe saadetise kohta keskmiselt oodata?","tööd",n*p,`Oodatav arv on ${n} × ${f(p)} = ${f(n*p)}.`),
      task("Kui suur on vähemalt ühe kahjustuse tõenäosus protsentides?","%",100*risk,`Kõik jõuavad tervelt kohale tõenäosusega ${f(1-p)} astmes ${n}. Selle vastandsündmuse tõenäosus on ${f(100*risk)}%.`),
      task("Kui suur on kindlustamata saadetise oodatav kahju?","€",expected,`Ühekordse tasu oodatav kaotus on ${loss} × (1 − ${f(1-p)}^${n}) ≈ ${f(expected)} €. Kasuta ümardamata tõenäosust.`)],
      `Vali väiksema oodatava kuluga lahendus. Kuidas muutuks arvutus, kui kõiki töid kahjustaks korraga üksainus veokiõnnetus tõenäosusega ${rate}% ja muud kahju tekkida ei saaks?`,
      `Sõltumatute kahjustuste korral ${expected>fee?"võtaksin kindlustuse":"jätaksin kindlustuse võtmata"}. Võrdlen ${fee} € kindlustusmakset ${f(expected)} € oodatava kahjuga. Ühise õnnetuse korral jääks kahjustatud tööde oodatav arv samaks, kuid tasu kaotamise tõenäosus oleks vaid ${rate}%. Oodatav kahju oleks ${loss} × ${f(p)} = ${f(all)} €. Sel juhul oleks odavam risk ise kanda. Kahjustuste koondumine muudab ühekordse hüvitise väärtust.`);
  }
  if (i===7) {
    const [values,ref]=[[[1600,1650,1700,1750,1800,1850,2950],1600],[[1700,1750,1800,1850,1900,1950,3050],1650],[[1500,1550,1600,1650,1700,1750,2850],1500]][v];
    const total=values.reduce((a,b)=>a+b,0),avg=total/values.length,median=values[3],gap=100*(median-ref)/ref;
    return paper("Kas piirkonna tüüpiline palgapakkumine on üle kümnendiku kõrgem?",
      `Analüütik leidis ühest piirkonnast seitse täistööajaga tehniku töökuulutust. Pakutud brutokuupalgad eurodes olid ${values.slice(0,6).join(", ")} ja ${values[6]}. Naaberpiirkonna sama kuu võrreldavate kuulutuste mediaan oli ${ref} €. Enne andmete vaatamist määratles analüütik tüüpilise pakkumise mediaanina. Väide nõuab rangelt üle 10% suuremat palka.`,[
      task("Mis on seitsme pakkumise aritmeetiline keskmine?","€/kuu",avg,`Palkade summa on ${total} €. Jagades selle seitsmega saad ${f(avg)} €.`),
      task("Mis on seitsme pakkumise mediaan?","€/kuu",median,`Suuruse järgi järjestatud seitsme palga keskel on neljas väärtus ehk ${median} €.`),
      task("Mitme protsendi võrra ületab leitud mediaan naaberpiirkonna mediaani? Ümarda kahe kümnendkohani.","%",gap,`(${median} − ${ref}) ÷ ${ref} × 100 ≈ ${f(gap)}%. Võrdlusalus on naaberpiirkonna mediaan.`)],
      "Kas valim toetab sõnastatud väidet? Selgita, miks suurima palga tõttu võib keskmine anda teise mulje, ja nimeta enne piirkondade kohta üldistamist kaks vajalikku kontrolli.",
      `Piir on ${ref} × 1,10 = ${f(ref*1.1)} €. Mediaan ${median} € ${gap>10?"ületab selle, seega valim toetab väidet":gap===10?"on täpselt piiril. Rangelt suurema vahe väide ei kehti":"jääb sellest allapoole, seega valim ei toeta väidet"}. Kõrgeim pakkumine tõstab keskmist, kuid selle edasine kasv jätaks neljanda väärtuse paigale. Ühe piirkonna keskmise kõrvutamine teise mediaaniga muudaks mõõdikut. Kontrolliksin korduskuulutusi ja nõutava kogemuse jaotust. Need on pakutud palgad, mille alusel tegelikke väljamakseid ei tea.`);
  }
  const [a,b,c,d,margin,cost]=[[72,84,76,80,20,140],[68,80,72,78,25,175],[75,86,78,81,30,240]][v];
  const delta=b-a,base=d-c,net=delta-base,limit=Math.ceil(cost/margin),balance=net*margin-cost;
  return paper("Kas remondiaja meeldetuletus tasus ära?",
    `Rattatöökoja A esindus hakkas saatma meeldetuletusi, B jätkas endistviisi. Mõlemas oli nii enne kui ka pärast muudatust täpselt 100 broneeringut kuus. A-s tuldi enne kohale ${a} ja pärast ${b} korral. B-s olid vastavad arvud ${c} ja ${d}. Ühe lisakülastuse pealt jääb pärast muutuvkulusid ${margin} €. Teenuse kuutasu A-s on ${cost} €. Vabu remondiaegu oli piisavalt.`,[
    task("Mitme protsendipunkti võrra muutus A kohaletuleku määr?","protsendipunkti",delta,`${b}% − ${a}% = ${delta} protsendipunkti.`),
    task("Kui suur oli meeldetuletuse hinnanguline mõju erinevuste erinevuse meetodil?","protsendipunkti",net,`B muutus oli ${d} − ${c} = ${base} protsendipunkti. A muutusest jääb pärast selle lahutamist ${delta} − ${base} = ${net} protsendipunkti.`),
    task("Mitu lisakülastust kuus on vaja vähemalt selleks, et katta teenuse kuutasu?","külastust",limit,`${cost} ÷ ${margin} = ${limit}. See on kuutasu katmiseks vajalik lisakülastuste arv.`)],
    "Kas jätkata teenusega praeguse hinnaga? Kaitse vastust eurodes, sõnasta võrdluse põhieeldus ning paku üks kontroll enne lepingu pikendamist.",
    `Saja broneeringu korral tähendab hinnang ${net} lisakülastust. Tulemus on ${net} × ${margin} − ${cost} = ${f(balance)} € kuus. ${balance>0?"Jätkaksin esialgu prooviperioodi, sest hinnanguline kasu ületab kulu.":balance<0?"Praeguse hinnaga loobuksin või küsiksin madalamat kuutasu.":"Kuutasu saab täpselt kaetud. Enne pikka lepingut küsiksin hinnasoodustust või koguksin lisaandmeid."} Eeldan, et meeldetuletuseta oleks A kohaletuleku määr muutunud sama palju kui B oma. Kontrolliksin varasemate kuude muutusi ja uuriksin, kas ainult A-s hakati samal ajal nõudma ettemaksu. Üks varasem kuu ei tõenda paralleelseid trende.`);
}

function examPage(h,i,id){
 const r=makeRecord(id),t=exam(i,r.v),score=t.tasks.filter((task,j)=>correct(task,r.vals[j])).length;
 const feedback=()=>`<section class="ut-box" id="ut-result" tabindex="-1"><div class="ac-kicker">Arvutused · ${score}/3 · ${gradeText(i)}</div>
 <h2>${score===3?'Kõik kolm on õiged':'Millist sammu uuesti proovida?'}</h2>
 ${t.tasks.map((task,j)=>`<p><b>${j+1}. ${correct(task,r.vals[j])?'Õige.':'Kontrolli arvutust.'}</b> ${e(task.why)}</p>`).join('')}
 <h3>Võrdle oma soovitust</h3>${ec.prose(t.model)}<p>Kas sinu soovituses on ka otsust muutev eeldus? Arvuline tulemus ei sisalda kirjaliku osa hinnangut.</p>
 <div class="w-actions">${action('ut-retry','Uus variant')}${a(course(i),'Korda praktikume')}${a(i===8?'projekt':course(i+1),i===8?'Uurimisprojekt →':'Järgmine kursus →')}</div>
 <small>Uus variant jätab õpimappi parima punktisumma. Praeguse lahenduse saad enne vahetamist ${a('opimapp','failina talletada')}.</small></section>`;
 stage(h,`${a(course(i),'← '+plan[i][0])}${header('Proovitöö · variant '+(r.v+1)+' / 3 · 25 min',t.title,'Lahenda kolm omavahel seotud ülesannet ja põhjenda otsust. Tagasiside avaneb pärast terve töö esitamist.')}
 ${ec.prose(t.story)}
 <form class="ut-exam"><p class="ac-small">Sisesta arv ilma ühikuta. Vajadusel ümarda lõppvastus kahe kümnendkohani.</p>
 ${fields(t,r)}<h2>Kuidas otsustad?</h2>${writeField(t.reflect,r)}${local()}
 <div role="alert" id="ut-alert"></div>${r.submitted?'':'<button class="ac-button ac-primary" type="submit">Esita proovitöö</button>'}</form>
 ${r.submitted?feedback():''}`);
 const form=h.querySelector('form'),draft=form.querySelector('textarea'),inputs=[...form.querySelectorAll('input')];
 function persist(){
  r.draft=draft.value;r.vals=inputs.map(o=>o.value);book[id]=r;save(h);
 }
 if(r.submitted){
  [...inputs,draft].forEach(el=>el.readOnly=true);
  h.querySelector('#ut-retry').onclick=()=>{
   book[id]=clean({[id]:{best:r.best,v:(r.v+1)%3}})[id];save(h);examPage(h,i,id);h.scrollIntoView();
  };
 }else{
  form.oninput=persist;
  form.onsubmit=evt=>{
   evt.preventDefault();persist();
   const bad=inputs.find(o=>!Number.isFinite(number(o.value)));
   if(bad||!r.draft.trim()){
    h.querySelector('#ut-alert').textContent=bad?'Kirjuta igasse lahtrisse arv.':'Kirjuta oma soovitus ja põhjenda seda.';(bad||draft).focus();return;
   }
   r.submitted=true;r.best=Math.max(r.best??0,t.tasks.filter((task,j)=>correct(task,r.vals[j])).length);
   persist();examPage(h,i,id);h.querySelector('#ut-result').focus();
  };
 }
}

function alternateWorks(){
 if(!copies.length)return '';
 return `<section class="ut-conflicts ut-box"><h2>Ühest tööst on mitu versiooni</h2>
 <p>Kahes seadmes muutus sama vastus. Võrdle allpool mõlemat. Kui vahetad põhiversiooni, jääb senine vastus siia teise variandina alles.</p>
 ${copies.map(({id,entry},i)=>`<article class="ut-row"><h3>${e(labels.get(id))}</h3>
 <b>Praegu kasutusel</b><div class="ut-copy">${e(describe(id,book[id]))}</div>
 <b>Teine versioon</b><div class="ut-copy">${e(describe(id,entry))}</div>
 <div class="w-actions"><button type="button" class="ut-restore ac-button" data-copy="${i}">Võta teine versioon kasutusele</button>
 <button type="button" class="ut-dismiss ac-button" data-copy="${i}">Jäta alles ainult praegune</button></div></article>`).join('')}</section>`;
}
function describe(id,r){
 const nums=r.vals.map((v,k)=>(k+1)+') '+(v||'—')).join('   ');
 const label=notes.has(id)?`Arvutused ${r.checked.filter(Boolean).length}/${r.vals.length} · enesehindamine ${r.marks.filter(Boolean).length}/${r.marks.length}`:`Variant ${r.v+1} · ${r.submitted?'esitatud':'pooleli'} · ${r.best==null?'Hindamata':'Parim tulemus '+r.best+'/3'}`;
 return label+'\n'+nums+'\n'+(r.initial?'Oletus · '+r.initial+'\n':'')+r.draft;
}
function portfolio(h){
 const works=()=>[...labels.keys()].filter(id=>book[id]);
 const summary=id=>describe(id,book[id]);
 stage(h,`${header('Õpimapp · '+count()+' / 29 praktikumi','Minu tööd','Siin on sinu arvutused, otsused, enesehindamised ja proovitööde tulemused. Kirjalikule tööle annad hinnangu ise.')}
 ${alternateWorks()}
 <section class="ut-box"><h2>Jätka teises seadmes</h2>
 ${window.localAcademy||location.protocol!=='https:'?'<p>Automaatseks sünkroonimiseks ava <a href="https://kaalebhumal.github.io/f5304787c7/#/academy/opimapp">veebiversioon</a>. Kui alustasid siin, salvesta koopia ja ava see üks kord veebis.</p>':'<p>Kasuta telefonis ja arvutis sama isiklikku sidumiskoodi. Juba seotud seadmes vali ülaribalt „Sünkroonis“ ja „Kopeeri sidumiskood“. Teises seadmes vali „Seo seadmed“. Vastused uuenevad ise ka siis, kui pärast võrguühenduseta õppimist akadeemia uuesti avad.</p>'}
 ${local()}<h3>Varukoopia</h3><p>Fail sisaldab vastuseid ja teisi versioone. Hoia seda privaatsena.</p>
 <div class="w-actions">${action('ut-export','Salvesta koopia',true)}${action('ut-import','Ava koopia')}${action('ut-text','Laadi vastused tekstina')}</div>
 <input id="ut-file" type="file" accept="application/json,.json" hidden>
 <div id="ut-report" role="status"></div><div id="ut-choice"></div></section>
 ${!works().length?`<h2>Alusta esimese soovitusega</h2>${btn(lab(0,0),'Uuri lõunakoha müüki →',true)}`:''}
 ${works().map(id=>`<div class="ut-row"><h3>${a(id,labels.get(id),'ut-title')}</h3><div class="ut-copy">${e(summary(id))}</div>${a(id,'Ava töö →')}</div>`).join('')}`);
 const q=s=>h.querySelector(s),file=q('#ut-file'),report=q('#ut-report'),choice=q('#ut-choice');

 h.querySelectorAll('.ut-conflicts button').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.copy,{id,entry}=copies[i];
  if(b.classList.contains('ut-restore')){
   const old=book[id];book[id]=entry;copies[i]={id,entry:old};
   if(!notes.has(id))book[id].best=Math.max(old.best??-1,entry.best??-1)===-1?null:Math.max(old.best??-1,entry.best??-1);
  }else{
   if(!window.confirm('Kas eemaldada see teine versioon kõigist seotud seadmetest? Praegune vastus jääb alles.'))return;
   copies.splice(i,1);
  }
  save(h);portfolio(h);
 });
 const tag='majandusakadeemia-opimapp-',stamp=new Date().toISOString().slice(0,10);
 q('#ut-export').onclick=()=>ec.download(h,tag+stamp+'.json',JSON.stringify({format:key,work:book,copies},null,2),'application/json');
 q('#ut-text').onclick=()=>ec.download(h,tag+stamp+'.txt',[...works().map(id=>`${labels.get(id)}\n${summary(id)}`),...copies.map(c=>`${labels.get(c.id)} · teine versioon\n${describe(c.id,c.entry)}`)].join('\n\n'),'text/plain');
 q('#ut-import').onclick=()=>file.click();
 file.onchange=async()=>{
  choice.replaceChildren();report.textContent='';
  try{
   const chosen=file.files[0];if(!chosen)return;
   if(chosen.size>12000000)throw Error();
   const raw=JSON.parse(await chosen.text());if(raw.format!==key)throw Error();
   const imported=normalize({work:raw.work,copies:raw.copies??[]}),add=imported.work,ids=Object.keys(add);
   const conflicts=ids.filter(id=>book[id]&&JSON.stringify(add[id])!==JSON.stringify(book[id]));
   report.textContent=`Failis on ${ids.length} tööd. Neist ${conflicts.length} erinevad siin juba olevatest vastustest.`;
   if(!ids.length)return;
   choice.innerHTML=(conflicts.length?'<p>Vali, millised tööd faili omadega asendada. Teised siinsed tööd jäävad alles.</p>':'')+conflicts.map(id=>`<label class="ut-line"><input type="checkbox" value="${id}">${e(labels.get(id))}</label>`).join('')+action('ut-merge','Lisa uued ja asenda valitud tööd');
   q('#ut-merge').onclick=()=>{
    const chosen=[...choice.querySelectorAll(':checked')].map(el=>el.value);
    const apply=ids.filter(id=>!book[id]||chosen.includes(id));
    apply.forEach(id=>book[id]=add[id]);
    copies=normalize({work:book,copies:[...copies,...imported.copies.filter(c=>apply.includes(c.id))]}).copies;
    save(h);portfolio(h);
    h.querySelector('#ut-report').textContent=`Õpimappi lisatud või asendatud töid on ${apply.length}.`;
   };
  }catch{report.textContent='Vali siit õpimapist salvestatud JSON-fail. Avamine ei õnnestunud.'}
  finally{file.value=''}
 };
}
function render(h,id){
 activeHost=h;activeId=id;
 if(!labels.has(id))return false;
 const [name,n,k]=id.split('-'),i=n-1;
 if(id==='kursused')overview(h);
 else if(id==='tu-vordlus')compare(h);
 else if(id==='opimapp')portfolio(h);
 else if(name==='kursus')coursePage(h,i);
 else if(name==='praktikum')practical(h,i,k-1,id);
 else if(name==='proovitoo')examPage(h,i,id);
 return true;
}
return {render,banner,channel,conflicts:()=>copies.length,writable:()=>writable,label:id=>labels.get(id),back:l=>{
 const i=plan.findIndex((_,j)=>syllabus(j).includes(l));
 return i<0?'':a(course(i),'Kursus '+(i+1)+' · õppeplaan →');
}};

};
