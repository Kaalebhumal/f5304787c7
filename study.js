(function(){

'use strict';
const terms=[
 ['Valik ja ostukäitumine','Kelle probleemi lahendad ja kas teed õiged järeldused?',['alused','andmed','klient'],'Tee viis lühikest intervjuud. Kodeeri korduvad probleemid ning märgi üles ka need vastused, mis sinu ideega ei sobi.'],
 ['Hind ja kasum','Kuidas seada hind, mis katab kulud ja sobib ostjale?',['mikro','arvestus','pakkumine'],'Koosta kahe hinnaga pakkumine. Leia mõlema variandi nõutav müügimaht ja selgita, millise eelduse eksimine pööraks otsuse ümber.'],
 ['Konkurents ja turunduse mõju','Kuidas teada, kas reklaam tõi päriselt uusi kliente?',['turud','mootmine','turundus'],'Koosta katseplaan. Määra ette valim, võrdlusrühm, jälgimisaeg, lisakate ja reegel, mille järgi kampaania lõpetad.'],
 ['Majandustsükkel ja kapital','Kuidas jõuab intressimuutus kliendi ja ettevõtte eelarvesse?',['makro','rahandus','finants'],'Kavanda uue müügikanali investeering. Näita, kuidas muutub selle puhasnüüdisväärtus, kui korraga vähenevad ostud ja kallineb rahastus.'],
 ['Poliitika ja uued turud','Kuidas valida eksporditurgu ja hinnata mõju ühiskonnale?',['avalik','maailm','strateegia'],'Võrdle kaht turgu. Põhjenda, kuidas muudavad sinu valikut ostujõud, valuutarisk, regulatsioon, konkurendid ja tehingu mõju kõrvalistele inimestele.']
];
const ids=terms.flatMap(t=>t[2]), courses=ids.map(id=>window.STUDY.find(c=>c.id===id));
const all=courses.flatMap((c,i)=>c.lessons.map((l,n)=>({...l,c,n,i,slug:c.id+'-'+(n+1)})));
const marketing=['klient','pakkumine','turundus','strateegia'];
const pairs=[
 ['alused-1','klient-1'],['alused-2','pakkumine-1'],['alused-3','strateegia-2'],['alused-4','turundus-2'],
 ['andmed-1','turundus-1'],['andmed-2','pakkumine-3'],['andmed-3','klient-3'],['andmed-4','klient-2'],
 ['mikro-1','pakkumine-4'],['mikro-2','arvestus-3','pakkumine-3'],['mikro-3','klient-1'],['mikro-4','strateegia-2'],
 ['arvestus-1','pakkumine-4'],['arvestus-2','turundus-3'],['arvestus-4','pakkumine-4'],
 ['turud-1','strateegia-1'],['turud-2','pakkumine-3'],['turud-3','strateegia-1'],['turud-4','klient-4','pakkumine-2'],
 ['mootmine-1','turundus-1'],['mootmine-2','turundus-3'],['mootmine-3','turundus-4'],['mootmine-4','strateegia-3'],
 ['makro-1','strateegia-3'],['makro-2','klient-3'],['makro-3','pakkumine-1'],['makro-4','strateegia-1'],
 ['rahandus-1','arvestus-1'],['rahandus-2','pakkumine-3'],['rahandus-3','makro-4'],['rahandus-4','finants-1'],
 ['finants-1','turundus-3'],['finants-2','strateegia-3'],['finants-3','pakkumine-4'],['finants-4','strateegia-4'],
 ['avalik-1','strateegia-4'],['avalik-2','klient-3'],['avalik-3','pakkumine-3'],['avalik-4','finants-2'],
 ['maailm-1','strateegia-3'],['maailm-2','strateegia-3'],['maailm-3','makro-1'],['maailm-4','strateegia-2']
];
const e=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const href=id=>'#/academy'+(id?'/'+id:'');
const a=(id,txt,cls='u-text')=>`<a class="${cls}" href="${href(id)}">${e(txt)}</a>`;
const btn=(id,txt,on=false)=>a(id,txt,'ac-button'+(on?' ac-primary':''));
const ec=window.EconTools;
const econ=(window.ECON||[]).map((l,n)=>({...l,n,slug:'econ-'+(n+1),econ:true,c:{title:'Ökonomeetria',id:'econ',reading:l.reading}}));
const find=slug=>all.find(l=>l.slug===slug)||econ.find(l=>l.slug===slug);
const num=n=>String(n).padStart(2,'0');
const unit=n=>['I','II','III','IV','V'][n];
const fmt=(n,d=0)=>n.toLocaleString('et-EE',{maximumFractionDigits:d});
const key='ma.study.v1';
let state={},durable=true;
try{const raw=JSON.parse(localStorage.getItem(key));if(raw&&typeof raw==='object'&&!Array.isArray(raw))state=raw;}catch(_){durable=false;}
// Only the two checks per lesson and the best exam scores cross devices.
const depth=window.makeAcademyDepth?.({e,a,btn,href,header:(...v)=>header(...v),reads:v=>reads(v),num,unit,terms,courses,all,modelState:state,store,done:l=>done(l)});
const seminars=depth?.cases||[];
// Keep the first 80 slots fixed so older offline backups remain valid.
const work=[...all,...seminars,...econ];
const ordered=terms.flatMap((t,i)=>[...all.filter(l=>t[2].includes(l.c.id)),...seminars.filter(c=>c.term===i),...(i===2?econ:[])]);
const model=window.StudySync?.createModel(work.map(l=>l.slug),window.STUDY_EXAMS.map(q=>q.length),ordered.map(l=>l.slug));
const done=l=>!!state[l.slug+'-q']&&!!state[l.slug+'-c'];
function next(){
 const slug=model?.resume(state);
 const item=work.find(l=>l.slug===slug)||ordered.find(l=>!done(l));
 const previous=seminars.find(l=>l.slug===state.lastLesson);
 if(previous&&depth.group(previous.term).every(done)&&all.filter(l=>terms[previous.term][2].includes(l.c.id)).every(done)&&!Number.isInteger(state['test'+previous.term])){
  return {slug:'test-'+(previous.term+1),title:'Mooduli '+unit(previous.term)+' kontrolltöö'};
 }
 return item||(!Number.isInteger(state.test5)?{slug:'test-6',title:'Lõputest'}:{slug:'kirjalik',title:'Kirjalik lõpueksam'});
}
const count=()=>all.filter(done).length;
const sync=model&&window.StudySync.install({
 model,portfolio:()=>uni,read:()=>model.snapshot(state),persistent:()=>durable,accept:p=>{
  if(!model.absorb(state,p))return false;
  persist();update();return true;
 }
});
function stored(){
 const other=JSON.parse(localStorage.getItem(key));
 return other&&typeof other==='object'&&!Array.isArray(other)?other:{};
}
function persist(k){
 try{
  const other=stored();
  if(model)model.absorb(state,model.snapshot(other));
  // Preserve drafts edited in a different tab, including during a network request.
  for(const name of Object.keys(other))if(name!==k&&/^(note-|memo|grade)/.test(name))state[name]=other[name];
  localStorage.setItem(key,JSON.stringify(state));durable=true;
 }catch(_){durable=false;}
}
function store(k,v){
 state[k]=v;
 const lessonKey=/-(c|q)$/.test(k);
 if(lessonKey){state.lastLesson=k.slice(0,-2);state.lastTime=Date.now();}
 persist(k);update();
 if(lessonKey||/^test[0-5]$/.test(k))sync?.changed();
}
window.addEventListener?.('storage',evt=>{
 if(evt.key!==key||!evt.newValue||!model)return;
 try{
  const other=stored(),p=model.snapshot(other),changed=model.absorb(state,p);
  for(const name of Object.keys(other))if(/^(note-|memo|grade)/.test(name))state[name]=other[name];
  if(!model.contains(p,model.snapshot(state)))persist();
  if(changed)update();
 }catch(_){}
});
function update(){
 depth?.update();
 document.querySelectorAll('[data-ecount]').forEach(x=>x.textContent=econ.filter(done).length+' / '+econ.length);
 document.querySelectorAll('[data-ucount]').forEach(x=>x.textContent=count()+' / '+all.length);
 document.querySelectorAll('[data-ubar]').forEach(x=>x.style.width=count()/all.length*100+'%');
 document.querySelectorAll('[data-step]').forEach(x=>{
  const l=find(x.dataset.step),ok=done(l);
  x.classList.toggle('u-passed',ok);x.textContent=ok?'✓':num(l.n+1);
 });
 document.querySelectorAll('[data-term]').forEach(x=>{
  const group=terms[+x.dataset.term][2];
  x.textContent=all.filter(l=>group.includes(l.c.id)&&done(l)).length+' / 12';
 });
 document.querySelectorAll('[data-exam]').forEach(x=>{
  const i=+x.dataset.exam,v=state['test'+i];
  x.textContent=(Number.isInteger(v)?'Parim '+v+' / '+window.STUDY_EXAMS[i].length:'Alusta')+' →';
 });
 const home=document.getElementById('ma-continue');
 if(home){
  const n=next(),started=work.some(l=>state[l.slug+'-c']||state[l.slug+'-q']);
  const button=home.querySelector('a');
  button.href=href(n?n.slug:'test-6');
  button.textContent=n?(started?'Jätka õppimist →':'Alusta esimest tundi →'):'Tee lõpueksam →';
  const hint=document.getElementById('ma-next');
  hint.hidden=!started||!n;
  hint.textContent=n&&started?(n.slug.startsWith('seminar-')?'Seminar · ':n.slug.startsWith('test-')?'Järgmisena · ':'Järgmine tund · ')+n.title:'';
 }
 const current=document.querySelector('[data-current]');
 if(current){
  const l=find(current.dataset.current);
  current.textContent=done(l)?'✓ Mõlemad kontrollülesanded on lahendatud.':state[l.slug+'-c']?'Arvutus on tehtud. Lahenda veel valikülesanne.':state[l.slug+'-q']?'Valikülesanne on tehtud. Lahenda veel arvutus.':'Õppetükk läheb kirja, kui lahendad arvutuse ja valikülesande õigesti.';
  for(const [suffix,selector,msg] of [['c','#u-sum','✓ Arvutus on juba lahendatud.'],['q','#u-qresult','✓ Valikülesanne on juba lahendatud.']]){
   const field=document.querySelector(selector);
   if(field&&!field.textContent&&state[l.slug+'-'+suffix])field.textContent=msg;
  }
 }
 if(sync)sync.paint();
 else document.querySelectorAll('[data-ulocal]').forEach(x=>x.textContent=durable?'Harjutuste tulemused jäävad sellesse brauserisse.':'Brauser ei lubanud salvestamist. Edenemine säilib sellel lehel.');
}
const progress=()=>`<div class="w-track"><div data-ubar></div></div>`;
const header=(tag,title,sub)=>`<header class="u-header"><div class="ac-kicker">${e(tag)}</div><h1>${e(title)}</h1><p>${e(sub)}</p></header>`;
const reads=links=>`<div class="u-reads">${links.map(([title,url])=>`<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(title)} ↗</a>`).join('')}</div>`;
function art(){
 const tree=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect y="-43" x="-2" width="4" height="43" fill="#204838"/><path d="M0-94Q44-32 0-22Q-42-32 0-94" fill="#277061"/><path d="M0-94Q44-32 0-22Z" fill="#125346"/></g>`;
 const windowRow=(x,y,n)=>Array.from({length:n},(_,i)=>`<path d="M${x+24*i},${y}v-11a6 6 0 0 1 12 0v11Z" fill="#39756b"/>`).join('');
 return `<svg viewBox="0 0 480 185" aria-hidden="true" class="u-art"><rect width="480" height="185" fill="#c6dfcf"/><circle cx="360" cy="68" r="44" fill="#f3bc56"/><path d="M0 105Q70 63 165 111T380 99T500 85V190H0Z" fill="#9abb99"/>
 <g fill="#fdf2d6"><path d="M18 45h128c-10-12-19-13-30-10C97 7 73 12 64 29 38 25 31 39 18 45"/><path d="M363 54h95q-6-10-21-9-14-23-40-3-15-4-34 12"/></g>
 <g fill="none" stroke="#286557" stroke-width="2.4" stroke-linecap="round"><path d="M255 30q8-2 12 5 4-8 12-8m3 17q6-2 10 3 2-6 10-7"/></g>
 <path d="M15 155V90h89v65" fill="#fae2ad"/><path fill="#c37549" d="M7 91 32 65h56l25 26z"/>${windowRow(24,118,3)}${windowRow(24,145,3)}
 <path d="M105 157V64h34v93" fill="#ffefc8"/><path d="M99 65 122 9l22 56" fill="#286457"/><circle cx="122" cy="81" r="10" fill="#407467"/><path d="M122 74v7l5 3" fill="none" stroke="#fff1cd" stroke-width="2"/>
 <path d="M334 155V91h120v64" fill="#f6db98"/><path d="M321 93 343 71h89l27 22" fill="#b35c43"/>${windowRow(366,119,4)}${windowRow(366,145,4)}
 <rect y="154" width="480" height="34" fill="#5b9275"/><path d="M0 171h480v14H0Z" fill="#316454"/>
 ${tree(31,164,.94)}${tree(74,164,.7)}${tree(451,164,1.08)}${tree(420,161,.62)}
 <path d="M119 174h248l31 11H85Z" fill="#f5d69f"/><path d="M132 167h223v8H132Z" fill="#a26445"/>
 <path d="M137 167V73h212v94" fill="#f9e6b6"/>
 <path d="M129 75V51h229v24" fill="#163f36"/><rect x="133" y="46" width="221" height="7" fill="#427560"/>
 <text x="243" y="68" fill="#fff1cd" font-family="Georgia,serif" text-anchor="middle" font-size="15" font-weight="bold" letter-spacing="4">TURUKOHVIK</text>
 <path fill="#194c43" d="M151 99h108v57H151zm125 0h54v68h-54z"/><path d="M156 112h98v39h-98zm126 0h42v40h-42z" fill="#78aca0"/>
 <path d="M156 150l32-38h26l-35 38zm128-16 19-22h15l-34 38z" fill="#c2dbca"/>
 <path d="M206 109v47m-55-15h108" stroke="#174c45" stroke-width="4"/>
 ${Array.from({length:10},(_,i)=>`<path d="M${133+i*22} 75h22l${(i-4)*2.5} 24q-12.25 17-24.5 0Z" fill="${i%2?'#fff5d5':'#e17c4d'}"/>`).join('')}
 <path fill="#154636" d="M129 148h28l-4 23h-20zm207 0h24l-4 23h-16z"/><path fill="#4a895c" d="M143 149q-26-10-20-20 11 0 18 13-9-24 0-29 10 4 5 27 9-17 16-11 0 14-19 20m206 0q-19-8-16-18 7-1 14 9-6-20 1-23 7 7 4 23 5-12 14-13 3 11-17 22"/>
 <path d="M369 175l6-41h30l6 41" fill="#dc9d58"/><path d="M372 175l6-38h23l-5 38Z" fill="#113d34"/><path d="M380 151h12q0 11-6 11t-6-11m2 14h10" stroke="#ffedc8" stroke-width="2" fill="none"/>
 </svg>`;
}
const uni=window.makeUniversity?.({e,a,btn,header,reads,ec,all,econ,seminars,done,fmt,onChange:()=>sync?.portfolioChanged(),message:()=>sync?.portfolioMessage()});
function front(h){
 const n=next(),started=work.some(l=>state[l.slug+'-c']||state[l.slug+'-q']);
 h.innerHTML=`<div class="u-hero"><div><div class="ac-kicker">Majandusakadeemia &nbsp; / &nbsp; 60 põhitundi · 8 ökonomeetriatundi · 20 seminari</div>
 <h1>Majandus ja<br> turundus</h1><p>Kuidas kujuneb hind? Miks inimesed ostavad? Õpi turgu analüüsima, katset kavandama ja oma otsust arvudega kaitsma.</p>
 <div id="ma-continue" class="w-actions">${btn(n?n.slug:'test-6',n?(started?'Jätka õppimist →':'Alusta esimest tundi →'):'Tee lõpueksam →',true)}${a('oppekava','Kõik õppeained')}${a('juhtumid','48 pärisjuhtumit →')}</div>
 <p class="ac-small" id="ma-next" hidden></p></div>
 <section class="u-cafe">${art()}<div class="u-counter"><div class="ac-kicker">Hinnakatse · vali lõuna hind</div><div class="u-prices">${[6,8,10].map(v=>`<button data-price="${v}" aria-pressed="false">${v} €</button>`).join('')}</div><div id="u-cafe-result" aria-live="polite"></div></div></section></div>
 ${uni?.banner()||''}
 <div class="d-band"><div><b>Kuidas õppida ja oma taset kontrollida?</b><small>Alusta esimese tunni näitest ning liigu arvutustest iseseisva uurimuseni.</small></div>${a('opijuhis','Õpijuhis →')}${a('okonomeetria','Ökonomeetria →')}${a('seminarid','Seminarid →')}</div>
 <div class="u-rule"><div><div class="ac-kicker">Õpitee</div><h2>Viis õppemoodulit</h2></div>${a('turundusrada','Turunduse õpitee →')}</div>
 ${terms.map((t,i)=>`<a class="u-term" href="${href('moodul-'+(i+1))}"><span class="u-no">${num(i+1)}</span><div><h3>${t[0]}</h3><span>${t[1]}</span></div><b><span data-term="${i}"></span> ${window.AcademyArt.icon('arrow')}</b></a>`).join('')}
 <div class="u-extra">${a('projekt','Uurimisprojekt · otsus päris andmete põhjal →')}${a('allikad','Õppekava alus ja õpikud →')}</div>`;
 const draw=p=>{
  const q=210-15*p;
  h.querySelectorAll('[data-price]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.price===p)));
  h.querySelector('#u-cafe-result').innerHTML=`<div class="u-digits"><div>Ostjaid<b>${q}</b></div><div>Käive<b>${q*p} €</b></div><div>Kate<b>${q*(p-3)} €</b></div></div><p>${p===6?'Iga lõuna maksab kohvikule 3 €. Kate on käive miinus lõunate muutuvkulu. Proovi hinda 8 €.':p===8?'Käive on sama kui 6 € hinnaga. Valmistad 30 lõunat vähem ja säästad 90 €.':'Iga lõuna jätab 7 €, kuid ostjaid on vähem. 8 € hinnaga teenid kokku 30 € rohkem katet.'}</p>${a('hinnakatse','Võrdle käivet ja kasumit →')}`;
 };
 h.querySelectorAll('[data-price]').forEach(b=>b.onclick=()=>draw(+b.dataset.price));draw(6);
}


function row(l){
 return `<a class="u-row" href="${href(l.slug)}"><span data-step="${l.slug}" class="${done(l)?'u-passed':''}">${done(l)?'✓':num(l.n+1)}</span><strong>${e(l.title)}</strong>${window.AcademyArt.icon('arrow',17)}</a>`;
}
function card(c){
 const i=ids.indexOf(c.id);
 return `<section class="w-card u-course" data-course="${c.id}"><div class="ac-kicker">Aine ${num(i+1)}${marketing.includes(c.id)?' · Turundus':''}</div>
 <h2>${e(c.title)}</h2><p>${e(c.goal)}</p>${all.filter(l=>l.c===c).map(row).join('')}</section>`;
}
function economics(h){
 h.innerHTML=`<article class="u-article">${header('Süvaõpe pärast III moodulit · 8 peatükki','Ökonomeetria','Kui reklaamile kulub sada eurot rohkem ja pood saab kolm tellimust juurde, kas need ostud tõi reklaam?')}
 <p>Ökonomeetria ühendab majandusteooria, andmed ja statistika, et kontrollida, kas arvud toetavad meie seletust. Ühe väljamõeldud e-poe näitel alustad viiest müüginädalast. Lõpuks hindad ise kampaania mõju ja koostad müügiprognoosi.</p>
 <div class="d-band"><div><b>Enne alustamist</b><small>Kui tunned end keskmiste ja valimite juures ebakindlalt, korda kahte esimese mooduli näidet.</small></div>${a('andmed-1','Kaalutud keskmine')}${a('andmed-4','Usaldusvahemik')}</div>
 ${['1. nädal · Küsimusest sirgeni','2. nädal · Millal hinnangut usaldada?','3. nädal · Mudeli valik ja kontroll','4. nädal · Mõju ja prognoos'].map((title,i)=>`<section><h2>${title}</h2>${econ.slice(i*2,i*2+2).map(row).join('')}</section>`).join('')}
 <section class="u-practice"><b>Lahendatud peatükke <span data-ecount></span></b><p>Iga nädal lahenda kaks peatükki. Kirjuta oma soovitus enne näidisvastuse avamist. Viimasel nädalal kontrolli, kas prognoos edestab lihtsat võrdlusreeglit.</p>
 <div class="w-actions">${btn(econ.find(l=>!done(l))?.slug||'econ-praktika',econ.every(done)?'Ava andmepraktikum →':'Jätka ökonomeetriaga →',true)}${a('econ-praktika','Andmepraktikum')}${a('seminar-12','Regressiooniseminar')}</div></section></article>`;
}
function catalogue(h,mode){
 const promo=mode==='turundusrada',one=mode.startsWith('moodul-'),i=+mode.split('-')[1]-1;
 const t=terms[i];
 h.innerHTML=(one?header('Moodul '+unit(i)+' / V',t[0],t[1]):promo?header('4 ainet · 16 õppetükki','Turunduse õpitee','Alusta kliendi käitumisest. Kujunda pakkumine, vali kanal, mõõda mõju ja otsusta, kas kasvada. Iga õppetüki lõpus on seotud majandusteema.'):header('5 moodulit · 15 ainet + ökonomeetria','Kõik õppeained','Igas põhiaines on neli õppetükki. III mooduli järel on kaheksa ökonomeetriatundi. Vali teema või liigu järjekorras turu uurimisest iseseisva analüüsini.'))+
 (!one&&!promo&&uni?`<div class="ut-nav">${a('kursused','Kursused ja praktikumid →')}${a('tu-vordlus','Võrdlus TÜ-ga →')}</div>`:'')+
 (one?`<div class="w-actions">${a('oppekava','← Õppekava')}${btn('test-'+(i+1),'Mooduli kontrolltöö')}</div>`:
 `<label class="u-search">Otsi õppetükki<input type="search" id="u-query" autocomplete="off" placeholder="Näiteks hinnaelastsus, regressioon või kaubamärk"></label><div id="u-search-results" aria-live="polite"></div>`)+
 `<div id="u-list">${terms.map(([name,sub,group],x)=>one&&x!==i?'':`<div class="u-coursegroup">
 ${one?'':`<div class="u-rule"><h2>${unit(x)} · ${name}</h2>${a('moodul-'+(x+1),'Ava moodul →')}</div>`}
 ${group.filter(k=>!promo||marketing.includes(k)).map(k=>card(courses[ids.indexOf(k)])).join('')}${!promo||x!==3?depth.strip(x,promo):''}${x===2&&!promo?'<section class="d-band"><div><b>Ökonomeetria · <span data-ecount></span></b><small>Uuri, millal reklaami ja müügi seos näitab tegelikku mõju. Õpi andmetest müüki prognoosima.</small></div>'+btn('okonomeetria','Kaheksa peatükki →',true)+'</section>':''}${promo&&x===3?`<p>Turunduseelarve on investeering. ${a('finants-2','Õpi võrdlema uue müügikanali tulevasi rahavooge →')}</p>`:''}</div>`).join('')}</div>`+
 (one?`<section class="u-practice"><div class="ac-kicker">Iseseisev töö</div><h2>Rakenda õpitut</h2><p>${t[3]}</p><div class="w-actions">${btn('test-'+(i+1),'Kontrolltöö →',true)}${btn(i===2?'okonomeetria':i===4?'projekt':'moodul-'+(i+2),i===2?'Ökonomeetria':i===4?'Uurimisprojekt':'Järgmine moodul')}</div></section>`:'');
 if(one)return;
 const q=h.querySelector('#u-query'),res=h.querySelector('#u-search-results');
 q.oninput=()=>{
  const text=q.value.trim().toLocaleLowerCase('et');
  h.querySelector('#u-list').hidden=!!text;
  const found=[...all,...econ].filter(l=>(!promo||marketing.includes(l.c.id))&&[l.title,l.c.title,l.question,l.formula,...(l.parts||[]).flat(),l.example,l.lead,l.topic,l.real?.title,l.real?.text,...(l.sections||[]).flatMap(p=>[p.title,...p.paragraphs])].join(' ').toLocaleLowerCase('et').includes(text));
  res.innerHTML=text?`<p>${found.length} vastet</p>`+found.map(row).join(''):'';
 };
}

const experiments={
 'pakkumine-3':{
  title:'Mitu 30-päevast piletit sul vaja läheks?',
  intro:'Võrdle 2022. aasta hinnakirjaga. Vaata kolme järjestikust 30-päevast perioodi. Oletame, et sõidad igal valitud perioodil sageli ja ükski sõit ei ületa tundi.',
  label:'Perioode, mil sõidaksid',min:1,max:3,step:1,start:3,unit:'',digits:0,
  calculate:n=>[n*12,30,`${n} × 12 € = ${n*12} €. ${n===3?'Pikema piletiga säästad 6 €.':'Ostes ainult vajalikud lühemad piletid, säästad '+(30-n*12)+' €.'}`],
  rows:['30 päeva piletid','90 päeva pilet'],money:' €'
 },
 'mootmine-4':{
  title:'Mis oleks, kui naaberosariigis poleks töökohti kadunud?',
  intro:'Jäta New Jersey muutus samaks. Muuda ainult Pennsylvania restoranide keskmist töötajate arvu pärast palgatõusu. Algne 21,17 pärineb uuringust. Proovi ka 23,33, mille korral poleks Pennsylvanias olnud mingit muutust.',
  label:'Täistöökohti pärast muutust Pennsylvanias',min:20,max:26,step:0.01,start:21.17,unit:'',digits:2,
  calculate:v=>{
   const change=v-23.33, estimate=0.59-change;
   return [0.59,estimate,`New Jersey muutus oli +0,59. Pennsylvanias on muutus ${fmt(v,2)} − 23,33 = ${fmt(change,2)}. Vahede vahe on ${fmt(estimate,2)} töökohta restorani kohta. ${v===21.17?'See on uuringu ümardatud andmetest saadud võrdlus.':v===23.33?'Nüüd annab üksnes New Jersey põhjal tehtud arvutus sama tulemuse.':'See on sinu oletusega arvutus. Võrdlusrühma käekäigust võib sõltuda isegi mõju märk.'}`];
  },rows:['New Jersey muutus','Vahede vahe'],money:'',presets:[['Uuring',21.17],['Muutuseta',23.33],['Kasv ühe koha võrra',24.33]]
 },
 'finants-1':{
  title:'Mis hinnaga ostaksid kaks lubatud makset?',
  intro:'Hoia Eesti riigi 2024. aasta võlakirja maksed paigal. Muuda ainult seda, millist aastatootlust ostja võlakirja väljalaskmise päeval nõuaks. Jätame maksud ja tasud välja.',
  label:'Nõutav aastatootlus',unit:'%',min:0,max:10,step:0.1,start:3.3,digits:1,
  calculate:v=>{
    const f=1+v/100,price=3.30/f+103.30/f**2;
    return [100,price,`3,30 ÷ ${fmt(f,3)} + 103,30 ÷ ${fmt(f,3)}² = ${fmt(price,2)} €. ${v===3.3?'Kupongimäär ja nõutav tootlus on võrdsed. Proovi nüüd 5%.':v>3.3?'Sama maksete jada eest pakuksid alla nimiväärtuse.':'Võlakiri pakub nõutavast määrast kõrgemat kupongi. Ostja võib maksta nimiväärtusest rohkem.'}`];
  },rows:['Nimiväärtus','Arvutuslik hind'],money:' €',presets:[['Kupongimäär',3.3],['Tootlus 5%',5]]
 },
 'maailm-2':{
  title:'Kui palju laekuks 1200 Rootsi krooni eest?',
  intro:'Vali üks kahest Euroopa Keskpanga võrdluskursist või katseta oma kurssi. Jätame teenustasu ja panga kursivahe välja. Kui ühe euro saamiseks kulub rohkem kroone, mis saab müüja eurotulust?',
  label:'Rootsi kroone ühe euro eest',unit:' SEK',min:9,max:14,step:0.001,start:11.459,digits:3,
  calculate:v=>[1200/11.096,1200/v,`1200 ÷ ${fmt(v,3)} = ${fmt(1200/v,2)} €. ${v===11.096?'See on 2023. aasta viimane avaldatud võrdluskurss.':v===11.459?'2024. aasta lõpu kursiga laekuks ligi 3,43 eurot vähem.':'Sinu oletatud kursiga laekuks '+fmt(Math.abs(1200/v-1200/11.096),2)+' eurot '+(v>11.096?'vähem':'rohkem')+' kui 2023. aasta lõpu kursiga.'}`],
  rows:['2023. aasta lõpp','Valitud kurss'],money:' €',presets:[['29.12.2023',11.096],['31.12.2024',11.459]]
 }
};
function mountExperiment(h,slug){
 const box=h.querySelector('[data-case-lab]'),x=experiments[slug];
 if(!box||!x)return;
 box.innerHTML=`<div class="ac-kicker">Proovi ise · muuda eeldust</div><h3>${e(x.title)}</h3>${ec.prose(x.intro)}
 <label for="case-range">${e(x.label)} <output for="case-range"></output></label>
 <input id="case-range" type="range" min="${x.min}" max="${x.max}" step="${x.step}" value="${x.start}">
 <div class="ec-presets">${(x.presets||[]).map(([name,value])=>`<button type="button" data-value="${value}">${e(name)}</button>`).join('')}</div>
 <div data-case-result aria-live="polite"></div>`;
 const slider=box.querySelector('input'),presets=box.querySelectorAll('button');
 function draw(){
  const v=Number(slider.value),[first,second,answer]=x.calculate(v);
  box.querySelector('output').textContent=fmt(v,x.digits)+x.unit;
  presets.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.value===v)));
  const max=Math.max(Math.abs(first),Math.abs(second),0.01),signed=slug==='mootmine-4';
  box.querySelector('[data-case-result]').innerHTML=[first,second].map((n,i)=>{
   const w=Math.abs(n)/max*(signed?50:100);
   return `<div class="u-measure"><div>${e(x.rows[i])}</div><b>${fmt(n,2)}${x.money}</b></div><div aria-hidden="true" class="u-strip${signed?' u-signed':''}"><i style="width:${w}%;left:${signed?n<0?50-w:50:0}%"></i></div>`;
  }).join('')+ec.prose(answer);
 }
 presets.forEach(b=>b.onclick=()=>{slider.value=b.dataset.value;draw();});
 slider.oninput=draw;draw();
}
function caseContent(l,library=false){
 const r=l.real;
 return `<div class="u-case-content">${ec.prose(r.text)}${!library&&experiments[l.slug]?'<aside class="ec-lab" data-case-lab></aside>':''}
 <div class="ac-kicker">Allikad</div>${reads(r.sources)}
 <div class="u-case-links">${library?btn(l.slug,experiments[l.slug]?'Ava tund ja katseta →':'Ava õppetükk →',true):a('juhtumid','Kõik pärisjuhtumid →')}</div></div>`;
}
function caseIndex(h){
 const cases=all.filter(l=>l.real);
 h.innerHTML=`<article class="u-article u-library">${header('II–V moodul · '+cases.length+' juhtumit','Pärisjuhtumid','Ava juhtum, et näha andmeid ja allikaid. Seotud õppetükis saad meetodi sammhaaval läbi teha. Uuringute hinnangud, ettevõtete aruanded ja arvutusnäited vastavad eri küsimustele. Kontrolli alati, mida mõõdeti.')}
 <label class="u-search" for="case-search">Otsi ettevõtet, riiki või teemat<input id="case-search" type="search" autocomplete="off" placeholder="Näiteks Ryanair, Tartu või intress"></label>
 <div class="ec-presets"><button type="button" data-scope="all">Kõik</button><button type="button" data-scope="labs">Muudetavate arvudega</button></div>
 <p class="ac-small" id="case-count" role="status"></p><div id="case-list"></div></article>`;
 const input=h.querySelector('#case-search'),controls=h.querySelectorAll('[data-scope]');
 let scope='all';
 function populate(){
  const query=input.value.toLocaleLowerCase('et').trim().split(/\s+/);
  const hits=cases.filter(l=>{
   const s=[l.topic,l.title,l.c.title,l.real.title,l.real.text,...l.real.sources.map(r=>r[0])].join(' ').toLocaleLowerCase('et');
   return (scope!=='labs'||experiments[l.slug])&&query.every(w=>s.includes(w));
  });
  controls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scope===scope)));
  h.querySelector('#case-count').textContent=hits.length?`${hits.length} ${hits.length===1?'juhtum':'juhtumit'}`:'Selle otsinguga juhtumeid ei leidnud. Proovi lühemat sõna või vali „Kõik“.';
  h.querySelector('#case-list').innerHTML=terms.map(([name,,group],i)=>{
    const list=hits.filter(l=>group.includes(l.c.id));
    if(!list.length)return '';
    return `<section><h2>${unit(i)} · ${e(name)}</h2>${list.map(l=>`<details data-case="${l.slug}"><summary>${e(l.real.title)}<small>${e(l.topic)}${experiments[l.slug]?' · Katseta ise':''}</small></summary>${caseContent(l,true)}</details>`).join('')}</section>`;
  }).join('');
 }
 input.oninput=populate;controls.forEach(b=>b.onclick=()=>{scope=b.dataset.scope;populate();});populate();
}


function lesson(h,l){
 const series=l.econ?econ:all,term=Math.floor(l.i/3),idx=series.indexOf(l),after=series[idx+1],before=series[idx-1],last=!l.econ&&idx%12===11;
 const back=l.econ?'okonomeetria':'moodul-'+(term+1);
 const onward=l.econ&&!after?'econ-praktika':last?depth.group(term)[0].slug:after.slug;
 const related=[...new Set(pairs.filter(g=>g.includes(l.slug)).flat())].filter(k=>k!==l.slug).map(find);
 const hasLab=['mikro-1','mikro-2','mikro-4','andmed-2','arvestus-3','pakkumine-3','turundus-4','mootmine-3','avalik-1','turud-2'].includes(l.slug);
 const note='note-'+l.slug;
 const nextMarketing=marketing.includes(l.c.id)&&last?all.slice(idx+1).find(x=>marketing.includes(x.c.id)):null;
 h.innerHTML=`<article class="u-article">
 <div class="w-between">${a(back,'← '+l.c.title)}${uni?.back(l)||''}</div>
 ${header(l.econ?'Ökonomeetria · Peatükk '+(idx+1)+' / 8':'Moodul '+unit(term)+' · Peatükk '+(idx%12+1)+' / 12',l.title,l.question)}
 ${l.real?`<div class="u-scene"><b>${e(l.topic)}</b> · Õppenäide väljamõeldud arvudega</div>`:''}
 ${ec.book(l)}
 ${l.econ?`<aside class="u-formula"><div class="ac-kicker">Mida otsustamiseks kaasa võtta?</div>${ec.prose(l.takeaway)}</aside>`:`
 <aside class="u-formula"><div class="ac-kicker">Põhiseos</div><strong>${e(l.formula)}</strong></aside>
 <section class="u-example"><h2>${l.slug==='andmed-1'?'Kontrollime, kuhu kadusid 54 tellimust':'Lahendatud näide'}</h2>${ec.prose(l.example)}<h3>Kus võib eksida?</h3>${ec.prose(l.trap)}</section>`}
 ${l.real?`<section class="u-case"><div class="ac-kicker">Pärisjuhtum</div><h2>${e(l.real.title)}</h2><p class="u-case-bridge">${e(l.real.bridge)}</p>${caseContent(l)}</section>`:''}
 ${l.slug==='mootmine-3'||l.slug==='mootmine-4'?a('okonomeetria','Kuidas seost ja mõju eristada? Õpi ökonomeetriat →'):''}
 ${hasLab?`<p>${a(['turundus-4','mootmine-3'].includes(l.slug)?'projekt':['andmed-2','arvestus-3','turud-2'].includes(l.slug)?'hinnakatse':'turukatse','Katseta interaktiivse mudeliga →')}</p>`:''}
 <section class="w-card u-task"><div class="ac-kicker">01 · Arvuta ise</div><h3>${e(l.calc[0])}</h3>
 <form><label for="u-val">Sinu vastus (${e(l.calc[2])})</label><div class="u-form"><input id="u-val" required placeholder="${l.calc[1]<0?'Näiteks −3':'Sisesta arv'}" type="text" inputmode="${l.calc[1]<0?'text':'decimal'}" autocomplete="off" maxlength="24"><button class="ac-primary" type="submit">Kontrolli</button></div></form>
 <div role="status" id="u-sum"></div><details><summary>Vaata lahenduskäiku</summary>${ec.prose(l.calc[3])}</details></section>
 <section class="w-card u-task"><div class="ac-kicker">02 · Põhjenda oma otsust</div><h3>${e(l.quiz[0])}</h3>
 <div class="w-answers">${l.quiz[1].map((s,i)=>`<button data-q="${i}"><span>${'ABC'[i]}</span>${e(s)}</button>`).join('')}</div><div role="status" id="u-qresult"></div></section>
 <section class="u-practice"><div class="ac-kicker">03 · Rakenda uues olukorras</div><h3>${e(l.apply)}</h3>
 <label for="u-note">Kirjuta oma põhjendus</label><textarea id="u-note" maxlength="4500" placeholder="Millisele eeldusele sinu vastus toetub?"></textarea><small id="u-save">Märge jääb sellesse brauserisse.</small>
 <details><summary>Võrdle näidisvastusega</summary>${ec.prose(l.model)}</details></section>
 <details class="w-src"><summary>Õpikud ja lisalugemine</summary>${reads(l.slug==='andmed-1'?l.c.reading.slice(0,2):l.c.id==='andmed'?l.c.reading.slice(2):l.c.reading)}</details>
 ${related.length?`<section class="u-near"><div class="ac-kicker">Seotud õppetükid</div>${related.map(row).join('')}</section>`:''}
 ${nextMarketing?`<p>${a(nextMarketing.slug,'Järgmine turundustund · '+nextMarketing.title+' →')}</p>`:''}
 <p class="ac-small" id="u-status" data-current="${l.slug}" role="status"></p><nav class="w-between w-end">${a(before?before.slug:l.econ?back:'oppekava','← Tagasi')}${btn(onward,onward==='econ-praktika'?'Andmepraktikum →':last?'Esimene seminar →':'Järgmine tund →',true)}</nav></article>`;
 ec.mount(h);mountExperiment(h,l.slug);
 const el=s=>h.querySelector(s);
 el('#u-note').value=typeof state[note]==='string'?state[note]:'';
 el('#u-note').oninput=evt=>{store(note,evt.target.value);el('#u-save').textContent=durable?'Salvestatud selles brauseris.':'Märget ei saanud salvestada.';};
 const fb=(s,yes,txt)=>{el(s).innerHTML=`<p class="u-feedback${yes?'':' u-try'}">${e(txt)}</p>`;};
 el('form').onsubmit=evt=>{
  evt.preventDefault();const raw=el('#u-val').value.trim().replace(/\s/g,'').replace(',','.').replace('−','-');
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw))return fb('#u-sum',false,'Sisesta ainult arv. Kümnendkohad võid eraldada komaga.');
  const ok=Math.abs(Number(raw)-l.calc[1])<1e-6;
  if(ok)store(l.slug+'-c',true);
  fb('#u-sum',ok,ok?'Õige! '+l.calc[3]:'Proovi veel. Kontrolli ühikut ja vaata, kas kasutasid kõiki vajalikke andmeid. Vajadusel ava lahenduskäik.');
 };
 h.querySelectorAll('[data-q]').forEach((b,i)=>b.onclick=()=>{
  const ok=i===l.quiz[2];
  if(ok)store(l.slug+'-q',true);
  h.querySelectorAll('[data-q]').forEach(x=>{x.classList.toggle('right',ok&&x===b);x.classList.toggle('wrong',!ok&&x===b);});
  fb('#u-qresult',ok,(ok?'Õige! ':'Proovi veel. ')+l.quiz[3]);
 });
 if(state[l.slug+'-c'])fb('#u-sum',true,'✓ Varem õigesti lahendatud. Võid uuesti proovida.');
 if(state[l.slug+'-q'])fb('#u-qresult',true,'✓ Varem õigesti vastatud.');
}
function exams(h){
 h.innerHTML=header('Teadmiste kontroll','Kontrolltööd ja lõpueksam','Vasta iseseisvalt. Pärast viimast vastust näed selgitusi ja viiteid nendele peatükkidele, mida tasub korrata.')+
 window.STUDY_EXAMS.map((group,i)=>`<a class="u-term" href="${href('test-'+(i+1))}"><span class="u-no">${i===5?'✓':unit(i)}</span><div><h3>${i===5?'Majanduse ja turunduse lõputest':terms[i][0]}</h3><span>${group.length} uut juhtumit</span></div><b data-exam="${i}">${Number.isInteger(state['test'+i])?'Parim '+state['test'+i]+' / '+group.length:'Alusta'} →</b></a>`).join('')+
 `<section class="d-band"><div><b>Kirjalik lõpueksam</b><small>5 otsust · 120 minutit · 20 punkti</small></div>${btn('kirjalik','Ava ülesanded →',true)}</section><div class="u-extra">${a('projekt','Iseseisev uurimisprojekt →')}${a('proov','Raha ja maksude lisatest →')}</div>`;
}
function test(h,i){
 const data=window.STUDY_EXAMS[i],picks=[];
 const draw=()=>{
  const j=picks.length,t=data[j];
  if(!t){
   const ok=k=>picks[k]===data[k][4],score=picks.filter((v,k)=>ok(k)).length;
   store('test'+i,Math.max(score,state['test'+i]||0));
   h.innerHTML=header(i===5?'Lõputest':'Kontrolltöö',score+' / '+data.length+' õiget',score===data.length?'Kõik otsused olid õiged. Proovi sama arutluskäiku iseseisvas töös.':'Vaata oma vastused ja põhjendused üle. Parim tulemus jääb meelde.')+
   data.map(([id,no,q,choices,correct,why],k)=>`<section class="w-card"><div class="ac-kicker">${ok(k)?'✓ Õige':'Korda'} · ${k+1}</div><h3>${e(q)}</h3><p>Sinu vastus oli „${e(choices[picks[k]])}”.</p>${ok(k)?'':`<p><b>Õige vastus on „${e(choices[correct])}”.</b></p>`}<p>${e(why)}</p>${a(id+'-'+no,find(id+'-'+no).title+' →')}</section>`).join('')+
   `<div class="w-actions"><button id="restart">Proovi uuesti</button>${btn(i===2?'okonomeetria':i<4?'moodul-'+(i+2):i===4?'test-6':'kirjalik',i===2?'Ökonomeetria →':i<4?'Järgmine moodul →':i===4?'Lõputest →':'Kirjalik lõpueksam →',true)}</div>`;
   h.querySelector('#restart').onclick=()=>{picks.length=0;draw();};window.scrollTo(0,0);return;
  }
  h.innerHTML=`<div class="u-article">${a('eksamid','← Kõik kontrolltööd')}${header(i===5?'Lõpueksam':'Moodul '+unit(i),'Juhtum '+(j+1)+' / '+data.length,t[2])}<div class="w-answers">${t[3].map((text,k)=>`<button data-answer="${k}" aria-pressed="false"><span>${'ABCDEF'[k]}</span>${e(text)}</button>`).join('')}</div>
  <div class="w-actions"><button class="ac-primary" id="next" disabled>${j===data.length-1?'Vaata tulemust':'Järgmine juhtum →'}</button></div></div>`;
  const next=h.querySelector('#next'),options=h.querySelectorAll('[data-answer]');
  options.forEach((b,k)=>b.onclick=()=>{options.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));next.disabled=false;next.onclick=()=>{picks.push(k);draw();};});
  window.scrollTo(0,0);
 };
 draw();
}


const statsUrl='https://andmed.stat.ee/et/stat/majandus__sisekaubandus__jaemuugi-mahuindeksid/KM020';
function project(h){
 const fields=[
 ['Uurimisküsimus','Sõnasta üks küsimus, millele saab arvudega vastata. Pane enne analüüsi kirja, milline tulemus muudaks sinu otsust.'],
 ['Andmed ja meetod','Nimeta allikas, periood, vaatlusühik ja võrdlusrühm. Selgita, millist viga võib valik tekitada.'],
 ['Tulemus','Näita arvutust koos ühikute ja võrdlusalusega. Kirjelda üht joonist ning lisa vähemalt üks tundlikkusanalüüs.'],
 ['Otsus ja vastuväide','Soovita tegevust, nimeta tugevaim konkureeriv seletus ja kirjuta, millise katse või vaatlusega neid eristaksid.']
 ];
 h.innerHTML=`<div class="u-article">${header('Iseseisev uurimisprojekt','Kas reklaam tasus end ära?','Kasuta kõigepealt väljamõeldud kohvikukatset. Seejärel tee ise väike uurimus ja kaitse üht äriotsust andmetega.')}
 <section class="w-card"><div class="ac-kicker">I · Õppekatse</div><h2>Kas kordaksid kampaaniat?</h2>
 <p>800 klienti jagati juhuslikult pooleks. Katserühm sai uue reklaamsõnumi, kontrollrühm seda ei saanud. Mõõdame nädala jooksul esimese ostu teinud kliente. Ühe ostu kate on 5 € ja kampaania kulu 80 €.</p>
 <table class="w-table"><thead><tr><th>Rühm</th><th>Inimesi</th><th>Ostjaid</th></tr></thead><tbody><tr><th>Kontroll</th><td>400</td><td>40</td></tr><tr><th>Katse</th><td>400</td><td id="u-N">52</td></tr></tbody></table>
 <label class="u-slide">Ostjaid katserühmas<input type="range" min="20" max="90" value="52" id="u-buy"></label>
 <div role="status" id="u-exp"></div><details><summary>Kuidas tulemust tõlgendada?</summary>
 <p>Algandmetel on ostumäärad 13% ja 10%. Eeldame, et kampaaniata oleks ka katserühmas ostnud umbes 40 inimest. Hinnang on 12 lisamüüki, mis toovad katet 60 €. Pärast kampaaniakulu jääb puudu 20 €. Muuda ostjate arvu, kuni lisakate katab kulud.</p>
 <p>Vahemik põhineb sõltumatute ostuotsuste normaaljaotuse lähendil. Määra vahe statistiline eristatavus nullist ja otsuse kasumlikkus on kaks eri küsimust. Võrdle ka vahemiku alumist piiri tasuvuslävega, mis on siin 4 protsendipunkti.</p>${a('mootmine-3','Õpi katset hindama →')}</details></section>
 <section class="u-practice"><div class="ac-kicker">II · Iseseisev uurimus</div><h2>Kas jaekaubanduses müüdi rohkem või kallimalt?</h2>
 <ol><li>Ava <a href="${statsUrl}" target="_blank" rel="noopener noreferrer">Statistikaameti tabel KM020 ↗</a>. Vali üks jaekaubanduse tegevusala ja 24 järjestikust kuud, millel on võrreldavad andmed. Salvesta müügitulu ja müügimahu indeks. Märgi üles allika kuupäev, ühikud ja metoodika.</li>
 <li>Võrdle iga viimase 12 kuu näitu aastataguse sama kuuga. Mõlema rea puhul kasuta tehet 100 × (uus / vana − 1). Vali püsiva baasaastaga mahuindeks. Kui indeks on juba kujul „eelmise aasta sama kuu = 100”, lahuta sellest otse 100.</li>
 <li>Joonista tabelarvutuses kaks kasvukõverat, märgi teljed ja leia suurima vahega kuu. Hinda, mida seletavad hinnad ja mida võis muuta tootevalik. Käibe ja mahu kasvumäärade vahe ei ole täpne hinnaindeks.</li>
 <li>Kas valitud sektori ettevõte peaks laiendama müügivõimsust või katsetama uut pakkumist? Korda analüüsi teisel tegevusalal ning põhjenda, mida nende andmetega reklaami põhjusliku mõju kohta öelda ei saa.</li></ol>
 <p>Kui tahad proovida poliitikamõju hindamist, tee lisaks <a href="https://books.core-econ.org/doing-economics/book/text/03-02.html" target="_blank" rel="noopener noreferrer">CORE’i magusajoogimaksu andmeharjutus ↗</a>.</p></section>
 <section class="w-card"><div class="ac-kicker">III · Kaitsmine</div><h2>Koosta uurimuse üheleheküljeline kokkuvõte</h2>
 ${fields.map(([name,desc],i)=>`<label class="u-memo">${i+1}. ${name}<small>${desc}</small><textarea data-memo="${i}" maxlength="5000"></textarea></label>`).join('')}
 <p class="ac-small">Tekst jääb sellesse brauserisse. Lisa oma joonis pärast allalaadimist. ${a('opijuhis','Loe täispika uurimuse ja kaitsmise juhendit.')} Hoia konfidentsiaalsed andmed eraldi.</p>
 <button id="u-export" class="ac-primary">Laadi analüüs alla (.txt)</button>
 <details><summary>Hinda oma tööd kuni 10 punktiga</summary><p>Anna iga kriteeriumi eest 0 punkti, kui see puudub, 1, kui osa jääb tõendamata, ja 2, kui lugeja saab seda iseseisvalt kontrollida.</p>
 ${['Selge ja kontrollitav küsimus','Allikas, ühikud ning võrreldavus','Korratavad arvutused ja joonis','Alternatiivne seletus ja ebakindlus','Põhjendatud otsus ning järgmine katse'].map((s,i)=>`<label class="u-grade">${s}<select data-grade="${i}"><option value="">–</option><option>0</option><option>1</option><option>2</option></select></label>`).join('')}<p role="status" id="u-grade"></p></details></section></div>`;
 const slider=h.querySelector('#u-buy');
 slider.oninput=()=>{
  const n=+slider.value,p=n/400,delta=100*(p-.1),ci=196*Math.sqrt((p*(1-p)+.09)/400),profit=(n-40)*5-80;
  h.querySelector('#u-N').textContent=n;h.querySelector('#u-exp').innerHTML=`<div class="u-digits"><div>Vahe<b>${fmt(delta,2)} pp</b></div><div>Lisaoste<b>${n-40}</b></div><div>Tulemus<b>${profit} €</b></div></div><p>Ostumäärade vahe ligikaudne 95% usaldusvahemik on ${fmt(delta-ci,2)} kuni ${fmt(delta+ci,2)} protsendipunkti. ${profit===0?'Punktihinnang on täpselt tasuvuslävel.':profit>0?'Keskmise hinnangu järgi tasus kampaania ära.':'Keskmise hinnangu järgi kulud ei kattunud.'} ${delta-ci<=4&&delta+ci>=4?'Vahemikku jääb ka tasuvuslävi.':''}</p>`;
 };slider.oninput();
 const mem=[...h.querySelectorAll('[data-memo]')],grades=[...h.querySelectorAll('[data-grade]')];
 mem.forEach((v,i)=>{v.value=state['memo'+i]||'';v.oninput=()=>store('memo'+i,v.value);});
 const grade=()=>{h.querySelector('#u-grade').textContent='Enesehinnang '+grades.reduce((s,g)=>s+Number(g.value),0)+' / 10 · hinnatud '+grades.filter(g=>g.value!=='').length+' / 5';};
 grades.forEach((v,i)=>{v.value=state['grade'+i]||'';v.onchange=()=>{store('grade'+i,v.value);grade();};});grade();
 h.querySelector('#u-export').onclick=()=>{
  const txt=['Majandusakadeemia · uurimisprojekt',statsUrl,...mem.map((v,i)=>fields[i][0]+'\n'+v.value),h.querySelector('#u-grade').textContent].join('\n\n');
  const url=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'})),el=document.createElement('a');el.href=url;el.download='majandusakadeemia-uurimus.txt';el.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 };
}
function priceLab(h){
 h.innerHTML=`<div class="u-article">${header('Mikroökonoomika × turundus','Milline hind jätab suurima kasumi?','Kohvikupidaja tahab kasumit suurendada. Katseta hinda ning uuri, kuidas mõjutavad müügitulu ja kasumit muutuvkulu ning püsikulu.')}
 <section class="w-card">${[['p','Lõuna hind (€)',3,14,8,.5],['cost','Ühe lõuna muutuvkulu (€)',1,8,3,.5],['fixed','Püsikulu päevas (€)',0,550,300,10]].map(([k,t,min,max,val,step])=>`<label class="u-slide">${t} <output id="out-${k}"></output><input type="range" min="${min}" max="${max}" step="${step}" value="${val}" id="price-${k}"></label>`).join('')}
 <div id="u-curve"></div><details><summary>Kuidas leida parim hind?</summary><p>Nõudlus on siin 210 − 15 × hind. Näitajad 210 ja 15 on õppe-eeldused. Ühe euro võrra kõrgem hind tähendab mudelis 15 ostu vähem. Murdarv näitab päevade keskmist müüki. Eeldame piisavat tootmisvõimsust.</p>
 <p>Kasum on (hind − muutuvkulu ühiku kohta) × kogus − püsikulu. Leia kasumi tuletise nullkoht või võrdle iga lubatud hinda. Muuda nüüd ainult püsikulu. Miks parim hind ei liigu?</p>${a('andmed-2','Tuletise selgitus →')}</details></section>${a('mikro-2','Jätka hinnaelastsusega →')}</div>`;
 const sliders=[...h.querySelectorAll('input')];
 function draw(){
  const [p,c,f]=sliders.map(s=>+s.value);
  sliders.forEach(s=>h.querySelector('#out-'+s.id.slice(6)).textContent=fmt(+s.value,1));
  const points=Array.from({length:23},(_,i)=>{const x=3+i/2,q=210-15*x;return{x,q,s:x*q,k:(x-c)*q-f};});
  const cur=points.find(d=>d.x===p),best=points.reduce((a,b)=>a.k>=b.k?a:b),high=800,low=Math.min(-50,Math.floor(Math.min(...points.map(d=>d.k))/50)*50);
  const x=v=>66+440*(v-3)/11,y=v=>14+192*(high-v)/(high-low);
  const graph=(k,color)=>`<polyline points="${points.map(d=>x(d.x)+','+y(d[k])).join(' ')}" fill="none" stroke="${color}" stroke-width="4"/><circle cx="${x(p)}" cy="${y(cur[k])}" r="6" fill="${color}" stroke="var(--ac-paper)" stroke-width="2"/>`;
  h.querySelector('#u-curve').innerHTML=`<div class="u-digits"><div>Lõunaid<b>${fmt(cur.q,1)}</b></div><div>Käive<b>${fmt(cur.s,2)} €</b></div><div>Kasum<b>${fmt(cur.k,2)} €</b></div></div>
  <div class="u-key"><b>● Kasum</b><span>● Käive</span></div>
  <svg class="u-plot" viewBox="0 0 540 252" role="img" aria-label="Käibe ja kasumi sõltuvus hinnast. Praegune hind ${p} eurot, kasum ${cur.k} eurot.">
  <g fill="none" stroke="var(--ac-muted)" stroke-width="1" opacity=".45"><path d="M66 14V206H510 M66 ${y(0)}H510"/><path stroke-dasharray="5 6" d="M${x(p)} 14V206"/></g>
  <g font-size="17" fill="var(--ac-muted)">${[high,400,0,low].filter(v=>v!==low||low< -120).map(v=>`<text x="58" y="${y(v)+5}" text-anchor="end">${v} €</text>`).join('')}${[3,5,7,9,11,14].map(v=>`<text text-anchor="middle" x="${x(v)}" y="230">${v} €</text>`).join('')}</g>
  ${graph('s','#d5882c')}${graph('k','var(--ac-green)')}</svg>
  <p class="ac-small">Rõhtteljel on lõuna hind ja püstteljel summa päevas.</p>
  <p aria-live="polite">Käibe tipp on hinnal 7 €. ${cur.k===best.k?'Leidsid parima lubatud hinna!':'Parima poole euro täpsusega hinnani jõudes oleks päeva tulemus '+fmt(best.k-cur.k,2)+' € parem.'} ${best.k<0?'Ka parimal hinnal jääb ettevõte kahjumisse.':''}</p>`;
 }
 sliders.forEach(x=>x.oninput=draw);draw();
}
function labs(h){
 const labs=[['andmed-1','Ostumäär ja seadmete osakaal','Muuda seda, kuidas külastused arvuti ja telefoni vahel jagunevad.'],['econ-2','Regressioonisirge','Leia väikseim jääkide ruutude summa.'],['econ-praktika','Andmepraktikum','Uuri reklaamikulu ja tellimuste seost.'],['hinnakatse','Hind, nõudlus ja kasum','Katseta kohvikus hinna ja omahinna mõju müügile.'],['turukatse','Reklaam ja turu tasakaal','Vaata, kuidas liiguvad nõudlus, pakkumine ja maksukoormus.'],['projekt','Turunduskatse ja uurimus','Hinda lisamüüki ja võrdle andmeid Statistikaametist.'],['reklaam','Reklaamikanalite võrdlus','Neli juhtumit kampaania mõõtmisest.'],['lisamang','Korralda kontsert','Leia kolme õhtu jooksul sobiv hind ja reklaamikulu.'],['pank','Pank ja intress','Võrdle kaht laenupakkumist.'],['firma','Ettevõtte esimene arve','Jälgi raha palga ja dividendini.'],['tulu','Viis tuludeklaratsiooni','Mängi läbi annetused ja 2026. aasta tulu deklareerimine.'],['kool','Koolimaja raharing','Uuri üüri ja maksustamise tegelikku majanduslikku sisu.'],['maailm','Kolme riigi ettevõttemaks','Võrdle Eesti, Soome ja USA näiteid.'],['algus','Esimese kliendini','Võrdle kolme teenimisviisi.'],['raha','Raha ja inflatsioon','Proovi liitkasvu ja ostujõu mudelit.'],['votted','Suurinvestorite otsused','Võrdle ettevõtete kapitali kasutamise viise.'],['maja','Lisaharjutus · maja ehitamine','Vabatahtlik näide laenu ja tagatise piiridest.']];
 h.innerHTML=header('Praktika','Katsed ja juhtumid','Kõik mudelid töötavad näidisandmetega. Vali õpitava teema juurde sobiv katse ja võrdle tulemust seminari järeldustega.')+labs.map(([id,t,s],i)=>`<a class="u-term" href="${href(id)}"><span class="u-no">${num(i+1)}</span><div><h3>${t}</h3><span>${s}</span></div>${window.AcademyArt.icon('arrow')}</a>`).join('')+`<div class="u-extra">${a('teemad','16 lühiteemat ja maksuõpetus')}${a('proov','Raha ja maksude lisatest')}</div>`;
}
function bibliography(h){
 h.innerHTML=header('Õppimise alus','Õppekava ja lugemisvara','Õpitee ühendab bakalaureuseõppe põhiteemad ja iseseisva turunduspraktika. Allolevad õpikud aitavad liikuda lühitunnist põhjalikuma analüüsini.')+
 `<section class="w-card"><h2>Kuidas õppida?</h2><p>Loe õppetükk läbi, lahenda arvutus, põhjenda valikut ja kirjuta oma vastus rakendusülesandele enne näidise avamist. Tee mooduli töö abita. Lõpus kaitse üht väidet andmetega ning otsi tõendeid, mis selle ümber lükkaksid.</p><p>Teemade valikul on eeskujuks Tartu Ülikooli majandusteaduse õppekava ning MIT majandusteooria, empiiriliste meetodite ja uurimistöö nõuded. Akadeemia on iseseisev õppevahend. Täielik bakalaureuseõpe hõlmab veel põhjalikumaid kursusi, juhendatud uurimistööd ja praktikat.</p>
 ${reads([['Tartu Ülikool · majandusteaduse õppekava','https://majandus.ut.ee/et/sisu/majandusteaduse-oppekava-ulesehitus'],['MIT · Economics 14-1','https://catalog.mit.edu/degree-charts/economics-course-14/'],['OpenStax · Principles of Marketing','https://openstax.org/details/books/principles-marketing'],['CORE Econ · Doing Economics','https://www.core-econ.org/project/doing-economics/'],['Statistikaamet · Eesti jaemüük',statsUrl]])}</section>`+
 courses.map((c,i)=>`<details class="w-src"><summary>${num(i+1)} · ${e(c.title)}</summary>${reads(c.reading)}</details>`).join('')+`<details class="w-src"><summary>Ökonomeetria · õpikud peatükkide kaupa</summary>${econ.map(l=>'<h3>'+e(l.title)+'</h3>'+reads(l.reading)).join('')}</details>`;
}


const titles={juhtumid:'Pärisjuhtumid',okonomeetria:'Ökonomeetria','econ-praktika':'Andmepraktikum',kirjalik:'Kirjalik lõpueksam',opijuhis:'Õpijuhis',seminarid:'Seminarid','':'Majandus ja turundus',oppekava:'Õppekava',turundusrada:'Turunduse õpitee',projekt:'Uurimisprojekt',eksamid:'Kontrolltööd',hinnakatse:'Hinnakatse',turukatse:'Turu tasakaal',katsed:'Katsed ja juhtumid',allikad:'Õpikud',proov:'Raha ja maksude lisatest',lisamang:'Kontserdimäng',reklaam:'Reklaamikatse',teemad:'Lühiteemad',eksam:'Aluste test'};
function side(id){
 const nav=document.getElementById('acSidebar'),icon=window.AcademyArt.icon;
 const page=find(id),seminar=seminars.find(s=>s.slug===id);
 const legacy=window.WealthContent.route.find(v=>v[0]===id);
 const term=terms.findIndex((t,k)=>id==='moodul-'+(k+1)||(page&&t[2].includes(page.c.id)));
 const active=uni?.label(id)?'kursused':page?.econ||id==='econ-praktika'?'okonomeetria':seminar?'seminarid':page||term!==-1?'oppekava':legacy?'katsed':id.startsWith('test-')?'eksamid':id;
 const items=[['','home','Avaleht'],...(uni?[['kursused','book','Kursused']]:[]),['oppekava','book','Õppekava'],['okonomeetria','book','Ökonomeetria'],['seminarid','book','Seminarid'],['turundusrada','ads','Turunduse õpitee'],['juhtumid','book','Pärisjuhtumid'],['katsed','flash','Katsed ja mängud'],['eksamid','exam','Kontrolltööd'],['projekt','tax','Uurimisprojekt']];
 nav.hidden=false;
 nav.innerHTML=`<div class="w-navmain">${items.map(([k,svg,n])=>`<a href="${href(k)}"${active===k?' aria-current="page"':''}>${icon(svg,19)}${n}</a>`).join('')}</div>
 <div class="w-navmore"><small>Moodulid</small>${['Valik ja ostukäitumine','Hind ja kasum','Konkurents ja mõju','Majandustsükkel','Poliitika ja uued turud'].map((t,i)=>`<a href="${href('moodul-'+(i+1))}"${term===i?' aria-current="page"':''}><span class="u-n">${num(i+1)}</span>${t}</a>`).join('')}</div>
 <div class="w-navmore">${a('opijuhis','Õpijuhis')}${a('teemad','Lühiteemad ja maksud')}${a('allikad','Õpikud ja allikad')}</div>
 <div class="w-navfoot"><b>Põhitunnid <span data-ucount></span></b>${progress()}<b>Ökonomeetria <span data-ecount></span></b><b>Seminarid <span data-dcount></span></b><a href="${window.localAcademy?'https://kaalebhumal.github.io/f5304787c7/':''}#/courses">Ingliskeelsed loengud ↗</a></div>`;
 nav.onclick=evt=>{if(evt.target.closest('a'))document.body.setAttribute('data-rail','closed');};
 document.querySelector('#wordmark').innerHTML=`<a href="${href('')}">${icon('logo',27)}Majandusakadeemia</a>`;
 const title=uni?.label(id)||(seminar?seminar.title:page?page.title:term!==-1?terms[term][0]:legacy?legacy[1]:Object.hasOwn(titles,id)?titles[id]:id.startsWith('test-')?'Teadmiste kontroll':window.AcademyData.lessons.find(l=>l.id===id)?.title||'Õpitee');
 document.querySelector('#crumb').innerHTML=`${a('','Majandusakadeemia')} <span> / ${e(title)}</span>`;
 document.title=title+' · Majandusakadeemia';
 document.querySelector('#themeBtn').setAttribute('aria-label','Hele või tume vaade');
 document.querySelector('#railToggle').setAttribute('aria-label','Õpitee menüü');
 sync?.mount();update();
}
function render(h,id){
 const l=find(id);
 const seminar=seminars.find(s=>s.slug===id);
 if(uni?.render(h,id)){}
 else if(seminar)depth.open(h,seminar);
 else if(id==='seminarid')depth.index(h);
 else if(id==='opijuhis')depth.guide(h);
 else if(id==='kirjalik')depth.written(h);
 else if(id==='juhtumid')caseIndex(h);
 else if(id==='okonomeetria')economics(h);
 else if(id==='econ-praktika')ec.practical(h,{a,btn,header,reads});
 else if(l)lesson(h,l);
 else if(!id)front(h);
 else if(id==='oppekava'||id==='turundusrada'||/^moodul-[1-5]$/.test(id))catalogue(h,id);
 else if(id==='eksamid')exams(h);
 else if(/^test-[1-6]$/.test(id))test(h,+id.slice(-1)-1);
 else if(id==='hinnakatse')priceLab(h);
 else if(id==='turukatse'){
  h.innerHTML=`<div class="u-article">${header('Mikroökonoomika × turundus','Kellele jääb reklaami tulu?','Lillekasvatajad ostavad ühiselt reklaami. Vaata, kuidas liigub turu tasakaal ja millal tasub lisandunud nõudlus reklaamikulu ära.')}<div id="u-market"></div>${a('mikro-1','Kuidas kujuneb tasakaaluhind? →')}</div>`;
  window.drawStudyMarket(h.querySelector('#u-market'));
 }
 else if(id==='projekt')project(h);
 else if(id==='allikad')bibliography(h);
 else if(id==='katsed')labs(h);
 else return false;
 h.insertAdjacentHTML('beforeend','<footer class="w-foot"><span>Majandusakadeemia</span><span data-ulocal></span></footer>');
 update();return true;
}
window.StudyUI={side,render};


})();
