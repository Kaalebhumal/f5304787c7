(function(root){

  'use strict';
  const W=root.AcademyWealthModels,P=root.AcademyPracticeData,D=root.AcademyData,C=root.WealthContent;
  const {icon,stage}=root.AcademyArt;
  const route=C.route, key='tms.academy.practice.et.2';
  const fmt=(n,d=0)=>Number(n).toLocaleString('et-EE',{minimumFractionDigits:d,maximumFractionDigits:d});
  const money=(n,d=0)=>fmt(n,d)+' €', eur=n=>money(n,2), percent=n=>fmt(n*100,1)+'%';
  const duration=m=>m===null?'Säästu pole':m===0?'Omaosa koos':m<12?m+(m===1?' kuu':' kuud'):Math.floor(m/12)+' a'+(m%12?' '+m%12+(m%12===1?' kuu':' kuud'):'');
  const pad=i=>String(i).padStart(2,'0');
  const href=id=>'#/academy'+(id?'/'+id:'');
  const link=(id,text,cl='ac-button')=>`<a class="${cl}" href="${href(id)}">${text}</a>`;
  const btn=(id,text,primary=false)=>`<button type="button" data-do="${id}"${primary?' class="ac-primary"':''}>${text}</button>`;
  const single=(h,s)=>h.querySelector(s),all=(h,s)=>Array.from(h.querySelectorAll(s));
  const click=(h,id,fn)=>{const a=single(h,`[data-do="${id}"]`);if(a)a.onclick=fn;};
  const get=id=>route.find(v=>v[0]===id);
  const links=keys=>keys.split(' ').map(k=>`<a href="${D.sources[k].url}" target="_blank" rel="noopener noreferrer">${D.sources[k].name} ↗</a>`).join('');
  const sources=keys=>`<details class="w-src"><summary>Allikad ja lugemine</summary><div>${links(keys)}</div></details>`;
  const more=(title,body,open=false)=>`<details class="w-more" ${open?'open':''}><summary>${title}</summary><div>${body}</div></details>`;
  const explain=(title,body)=>`<div class="w-call"><strong>${title}</strong><p>${body}</p></div>`;
  const metric=(label,value)=>`<div><span>${label}</span><b>${value}</b></div>`;
  const stats=(...groups)=>`<div class="w-stats">${groups.map(g=>metric(...g)).join('')}</div>`;
  const lines=items=>`<dl class="w-ledger">${items.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
  const chips=(items,chosen=0)=>`<div class="w-selector">${items.map(([id,text],i)=>`<button type="button" data-do="${id}" aria-pressed="${i===chosen}">${text}</button>`).join('')}</div>`;
  function tabs(h,labels,draw,start=0) {
    h.innerHTML=chips(labels.map((label,i)=>['tab'+i,label]),start)+'<div class="w-pane"></div>';
    const pane=single(h,'.w-pane');
    labels.forEach((v,i)=>click(h,'tab'+i,()=>{labels.forEach((_,j)=>single(h,`[data-do="tab${j}"]`).setAttribute('aria-pressed',j===i));draw(pane,i);}));
    draw(pane,start);
  }
  let state={};
  try {const raw=JSON.parse(localStorage.getItem(key));if(raw&&typeof raw==='object'&&!Array.isArray(raw))state=raw;} catch(_){}
  function record(k,value=true) {
    state[k]=value;
    try{localStorage.setItem(key,JSON.stringify(state));}catch(_){
      const p=document.getElementById('wPrivacy');if(p)p.textContent='Brauser ei lubanud salvestamist. Edenemine säilib selle vahelehe sulgemiseni.';
    }
    progress();
  }
  const done=()=>route.filter(([id])=>state['ok:'+id]===true).length;
  function progress() {
    document.querySelectorAll('[data-wdone]').forEach(x=>x.textContent=`${done()} / ${route.length}`);
    document.querySelectorAll('[data-wbar]').forEach(x=>x.style.width=100*done()/route.length+'%');
  }
  function section(q,text){return `<section class="w-card"><h2>${q}</h2>${text}</section>`;}
  function inputs(o,defs) {
    return `<div class="w-inputs">${defs.map(([k,label,min=0,max=1000000,step=1])=>{
      const control=Array.isArray(min)?`<select data-in="${k}">${min.map(([key,title])=>`<option value="${key}"${String(o[k])===String(key)?' selected':''}>${title}</option>`).join('')}</select>`:
      `<input type="number" inputmode="${step===1?'numeric':'decimal'}" min="${min}" max="${max}" step="${step}" data-in="${k}" value="${o[k]}">`;
      return `<label><span>${label}</span>${control}</label>`;
    }).join('')}</div>`;
  }
  function bind(h,obj,render) {
    const els=all(h,'[data-in]'),out=single(h,'.w-out');
    function update(){
      let bad=false;
      const next={};
      els.forEach(el=>{
        const invalid=el.tagName==='INPUT'&&(el.value===''||!el.validity.valid);
        el.setAttribute('aria-invalid',String(invalid));
        bad=bad||invalid;
        next[el.dataset.in]=el.tagName==='INPUT'?el.valueAsNumber:el.value;
      });
      if(bad){out.innerHTML='<p class="w-warn" role="status">Täida märgitud lahter lubatud väärtusega. Arvutus jätkub siis, kui kõik summad on korras.</p>';return;}
      Object.assign(obj,next);
      out.innerHTML=render(obj);
    }
    els.forEach(el=>{el.oninput=update;el.onchange=update;});update();
    return update;
  }
  const out='<div class="w-out" aria-live="polite" aria-atomic="true"></div>';
  function bars(items) {
    const top=Math.max(...items.map(a=>Math.abs(a[1])),1);
    return `<div class="w-bars">${items.map(([label,n,value],i)=>`<div><span>${label}</span><b>${value||money(n)}</b><div><i style="width:${Math.abs(n)*100/top}%;background:${n<0?'#d67958':['#24816d','#e4a247','#7b94ab'][i%3]}"></i></div></div>`).join('')}</div>`;
  }
  function check(h,arr,id,after,opts={}) {
    const [q,answers,correct,why]=arr;
    h.innerHTML=`<div class="w-test"><div class="ac-kicker">${opts.label||'Kontrolli oma otsust'}</div><h3>${q}</h3>
      <div class="w-answers">${answers.map((a,i)=>`<button type="button" data-opt="${i}"><span>${'ABCD'[i]}</span>${a}</button>`).join('')}</div>
      <div class="w-feedback" role="status"></div></div>`;
    let first=true;
    all(h,'[data-opt]').forEach((b,i)=>b.onclick=()=>{
      const ok=i===correct;
      const firstTry=first;first=false;
      all(h,'[data-opt]').forEach((el,j)=>{el.classList.toggle('right',j===correct&&ok);el.classList.toggle('wrong',j===i&&!ok);el.disabled=ok;});
      if(ok&&id)record('ok:'+id);
      const f=single(h,'.w-feedback');
      f.innerHTML=`<strong>${ok?'Õige!':'Vaata arvutust ja proovi uuesti.'}</strong><p>${why}</p>`;
      if(after)after(ok,f,firstTry);
    });
  }
  function scene() {
    const tree=(x,y,k,color)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-2 0V-26H2V0" fill="#504633"/><path d="M0-108-18-64-10-66-25-37-15-39-29-12H29L15-39 25-37 10-66 18-64Z" fill="${color}"/><path d="M0-108V-12H29L15-39 25-37 10-66 18-64Z" opacity=".14" fill="#102c2e"/></g>`;
    return `<svg class="w-scene" viewBox="0 0 510 350" aria-hidden="true">
      <defs><clipPath id="wArch"><path d="M20 350V215A235 208 0 0 1 490 215V350Z"/></clipPath>
        <pattern id="clad" width="7" height="8" patternUnits="userSpaceOnUse"><path d="M1 0v8" stroke="#984b34" stroke-width="1" opacity=".4"/></pattern>
        <pattern id="slate" width="13" height="9" patternUnits="userSpaceOnUse" patternTransform="skewX(37)"><path d="M1 0v9" stroke="#78a499" opacity=".6"/></pattern>
      </defs>
      <g clip-path="url(#wArch)">
        <path fill="#bdd8c2" d="M0 0h510v355H0z"/><circle cx="340" cy="112" r="67" fill="#ffe395"/>
        <path d="M-4 110h190q-3-7-21-5-7-11-28-9c-10-22-43-19-52 2q-20-6-37 6H0M308 82h138q-15-5-27-4c-9-13-36-14-47-5q-16-3-31 6z" fill="#fff3d4"/>
        <path d="M0 202Q113 111 287 176Q432 109 510 144V290H0Z" fill="#85ac8b"/>
        <path d="M0 183Q144 211 215 204T510 164v103H0Z" fill="#568572"/>
        <g fill="none" stroke="#254e47" stroke-width="2.3" stroke-linecap="round"><path d="M208 65q10-2 15 6 3-10 14-11M262 41q7 1 11 7 3-7 12-8M185 90q6 0 9 5 1-7 9-7"/></g>
        ${tree(97,228,1.27,'#356956')+tree(49,245,1.03,'#214f47')+tree(405,229,1.22,'#316353')+tree(462,243,1.65,'#194940')+tree(430,236,.93,'#24544b')}
        <path d="M0 231Q200 195 510 248V360H0Z" fill="#9ab46d"/>
        <path d="M0 290Q268 262 510 240V348H0Z" fill="#679460"/>
        <path d="M240 266Q284 288 212 314L136 350H318Q383 304 279 265Z" fill="#f3d996"/>
        <path d="M69 277 253 294 449 260 271 228Z" fill="#315c46" opacity=".48"/>
        <path d="M323 95V54h22v58" fill="#a14d34"/><path d="M320 58h28v6h-28z" fill="#623e31"/>
        <path d="M106 176 188 85 275 176V268H106Z" fill="#f7dfa8"/><path d="M275 176 396 170V258L275 268Z" fill="#da8056"/>
        <path d="M275 176 396 170V258L275 268Z" fill="url(#clad)"/>
        <path d="M182 81 328 81 410 177 266 185Z" fill="#244945"/><path d="M182 81 328 81 410 177 266 185Z" fill="url(#slate)"/>
        <path d="M92 183 187 78 279 184" stroke="#193e3a" stroke-width="12" stroke-linejoin="round" fill="none"/>
        <path d="M104 185 187 92 268 185" stroke="#fff1d2" stroke-width="5" fill="none"/>
        <g fill="#205450" stroke="#21443b" stroke-width="4">
          <path d="M124 182 181 119V249H124ZM192 120 249 182V249H192Z"/>
          <path d="M291 195h33v47h-33zm57-1h30v45h-30z" fill="#fbd281"/>
        </g>
        <path d="M126 184 179 125V149l-53 54zm68-57 53 57v10l-53-48z" fill="#8fb8aa"/>
        <path d="M124 199q38 14 57 1v49h-57zm68 11 57 13v26h-57z" fill="#42786a"/>
        <path d="M119 182H252m-103-27v96m71-96v96" stroke="#e9c890" stroke-width="4"/>
        <path d="M121 257h130l13 11H104zm-17 11h160l10 7H96z" fill="#cc8659"/>
        <path d="M282 270 399 260v-7l-117 8Z" fill="#e1b580"/>
        ${tree(59,298,1.35,'#193f36')+tree(450,305,1.05,'#224c39')+tree(406,296,.68,'#356443')}
        <path d="M0 274Q19 260 43 291Q74 264 100 303Q134 281 183 332L117 355H0ZM296 357Q367 292 407 310Q457 261 520 259V355Z" fill="#1d5143"/>
        <path d="M0 315q59-27 131 25l19 15H0zm356 35q78-37 154-46v46" fill="#103f36"/>
        <path d="M50 320q9-22 25-21m14 15 6-14m291 25 6-13m26 6q14-18 25-16" stroke="#e0b865" stroke-width="3" fill="none"/>
      </g></svg>`;
  }
  const initial={cost:240000,value:230000,cash:14000,equity:0,savings:600,net:3000,other:100,budget:1200,rate:4,years:30};
  let house={...initial},extra=0,custom=false;
  function landing(h) {
    const next=route.find(([id])=>!state['ok:'+id]);
    h.innerHTML=`<header class="w-hero ac-hero"><div><div class="ac-kicker">Majandusakadeemia · Eesti</div><h1>Kui kaugel on <br>sinu oma maja?</h1>
      <p>Vaata, kui palju raha jääb ehitusest puudu ja kuidas jõuaksid vajaliku summani kiiremini.</p>
      <div class="w-quick"></div>
      <div class="w-actions">${link('maja','Muuda arvutust '+icon('arrow',18),'ac-button ac-primary')}${link('algus','Kuidas teenida juurde?','w-textlink')}</div></div>
      <div class="w-cover">${scene()}<div class="w-caption"></div></div></header>
      <section class="w-index"><header><div><div class="ac-kicker">Sinu õpitee</div><h2>Üheksa otsust, mida läbi proovida</h2></div>
      ${link(next?next[0]:'proov',!done()?'Alusta siit →':next?'Jätka õppimist →':'Tee lõpueksam →','w-textlink')}</header>
      <div class="w-track"><div data-wbar></div></div>
      <p class="ac-small"><span data-wdone></span> ülesannet lahendatud. Summad on õppenäited. Kalkulaatorisse sisestatud arvud jäävad ainult avatud lehe mällu.</p>
      <div class="w-toc">${route.map(([id,t,l,g],i)=>`<a href="${href(id)}"><span class="w-num ${state['ok:'+id]?'w-ok':''}">${state['ok:'+id]?icon('done'):pad(i+1)}</span><div><small>${g}</small><h3>${t}</h3><p>${l}</p></div>${icon('arrow')}</a>`).join('')}</div></section>
      <section class="w-card"><div class="ac-kicker">Vabaks harjutamiseks</div><h2>Kas teooria peab praktikas vastu?</h2>
      <div class="w-actions">${link('proov','10 olukorraga eksam','ac-button ac-primary')}${link('teemad','16 alusteadmist')}${link('lisamang','Kontserdimäng')}${link('reklaam','Reklaamikatse')}</div></section>
      <p class="ac-small">Eesti maksunäited puudutavad 2026. aasta tulu. Iga peatüki lõpus on viited. Panga otsus, sinu maksuolukord ja tegelik ehitusmaksumus võivad näidetest erineda.</p>`;
    const area=single(h,'.w-quick'), c=single(h,'.w-caption');
    function draw(){
      const a=W.home(house), b=W.home({...house,savings:house.savings+extra});
      const saved=a.months!==null&&b.months!==null?a.months-b.months:null;
      area.innerHTML=`<div class="w-mini-label">${custom?'Sinu arvutus':'Näide'} · säästad ${money(a.savings)} kuus</div>${chips([['plus0','Praegu'],['plus250','+250 € kuus'],['plus500','+500 € kuus']],[0,250,500].indexOf(extra))}
        <div class="w-forecast" aria-live="polite"><b>${duration(b.months)}</b><span>${saved>0?saved+' kuud kiiremini':b.gap>0?'omaosaluse kogumiseks':'omaosaluse puudujääki ei ole'}</span></div>`;
      c.innerHTML=`<span>Projekti kulu<b>${money(a.cost)}</b></span><span>Veel koguda<b>${money(a.gap)}</b></span>`;
      [0,250,500].forEach(v=>click(area,'plus'+v,()=>{extra=v;draw();single(area,`[data-do="plus${v}"]`).focus({preventScroll:true});}));
    }
    draw();progress();
  }
  function houseLab(h) {
    h.innerHTML=`<div class="w-card"><div class="w-between"><h2>Mis sinu plaani piirab?</h2>${btn('reset','Taasta näide')}</div>
        <p>Muuda näidisandmeid. Kasuta ainult maja jaoks vaba raha ja arvesta ehitushinna sisse ka varu. Eraldi hädaabifond jäta välja.</p>
        ${inputs(house,[['cost','Kogu projekt koos krundiga (€)',1,10000000],['value','Valmis kinnistu turuväärtus (€)',1,10000000],['equity','Võlavaba krundi arvestatud panus (€)'],['cash','Kogutud raha (€)'],['net','Püsiv netosissetulek kuus (€)'],['other','Muud laenumaksed kuus (€)'],['budget','Sinu kuumakse piir ka intressitõusul (€)'],['rate','Laenu koguintress aastas (%)',0,25,.01],['years','Tähtaeg (1–30 aastat)',1,30],['savings','Reaalne sääst kuus (€)']])}
        <p class="ac-small">Krundi väärtuse arvestab pank. Siin eeldame, et see läheb nii projekti hinna kui oma panuse hulka samas summas. Ära arvesta krunti säästuna teist korda.</p>${out}
      </div>
      ${section('Miks võib raha poole ehituse pealt otsa saada?',`<p>Ehituslaenu võib pank maksta osade kaupa vastavalt tagatise väärtuse kasvule. Valmis maja hinnang ei pruugi katta järgmist arvet täna.</p>
        <div id="phase"></div><p>Enne lepingu sõlmimist küsi pangalt iga etapi väljamakse tingimused, hindamise kulu ja ajakulu. Võrdle neid ehitaja maksegraafikuga. Uuri ka, kes katab eelarve ületamise.</p>`)}
      ${more('Kuidas mudel laenupiiri leiab?',`<p>Vaatame tavalist muutuva intressiga laenu. Eesti Panga põhireeglid on kuni 85% tagatisest, kõik laenumaksed kuni 50% netosissetulekust ja tähtaeg kuni 30 aastat. Kuumakse testi intress on lepinguintress või 6%, olenevalt sellest, kumb on kõrgem. Riikliku tagatisega võib tagatuse piirmäär olla 90%. Pankadel on piiratud erandivõimalus.</p><p>Rakendame ka sinu enda valitud kuumakse ülempiiri. Piirmäärad ei taga laenu ega näita üksi turvalist laenukoormust. Pank kontrollib püsitulu, ülalpeetavaid, kohustusi ja vara. Siin ei prognoosita hindade, intressi ega tulude muutust. Arvutus eeldab annuiteeti ja täielikult väljastatud laenu.</p>`)}
      <div class="w-actions">${link('algus','Kust võiks tulla lisaraha?')}${link('pank','Vaata intressikulu')}</div>`;

    bind(single(h,'.w-card'),house,o=>{
      custom=JSON.stringify(o)!==JSON.stringify(initial);
      const r=W.home(o), slow=W.home({...o,savings:o.savings+250}),total=r.equity+r.cash;
      const hint={net:'Piirab püsitulu. Vaata, kuidas muutub tulemus väiksema muu laenumakse või suurema tõendatava netotulu puhul.',value:'Piirab tagatise turuväärtus. Suurem palk üksi laenupiiri edasi ei tõsta. Võrdle projekti maksumust hindaja prognoosiga.',budget:'Piirab sinu enda kuumakse ülempiir. Odavam projekt või suurem oma panus jätab kuueelarvesse rohkem ruumi.',ok:'Arvutuse järgi on oma panus olemas. Järgmine samm on hindamisakt ja panga etapiviisiline maksegraafik.'};
      return `${stats(['Laen mudelis',money(r.loan)],['Veel koguda',money(r.gap)],['Kogumisaeg',duration(r.months)])}
        <div class="w-stack" aria-hidden="true">${[Math.min(total,r.cost),r.loan,r.gap].map((n,i)=>`<i style="width:${n*100/r.cost}%;background:${['#488874','#94bea6','#dda047'][i]}"></i>`).join('')}</div>
        <p class="ac-small">Oma panus ${money(Math.min(total,r.cost))} + laen ${money(r.loan)} + puudujääk ${money(r.gap)} = ${money(r.cost)}.</p>
        ${explain('Mida muuta?',hint[r.reason])}
        ${bars([['Tagatis lubaks',r.collateral],['Sissetulek lubaks',r.incomeCap],['Sinu kuupiir lubaks',r.personalCap]])}
        ${lines([['Kuumakse praegu, intress '+fmt(r.rate,2)+'%',eur(r.pay)],['Kuumakse testis, intress '+fmt(r.stress,2)+'%',eur(r.stressed)],['Intress kokku püsiva näidismääraga',money(r.interest)],['Kogumisaeg 250 € suurema kuusäästuga',duration(slow.months)],['Et koguda puudujääk kolme aastaga',money(r.per3years)+'/kuu']])}
        ${r.savings+r.other>r.net?'<p class="w-warn">Sääst ja muud laenumaksed ületavad näidatud netotulu. Kontrolli arvud üle.</p>':''}
        <p class="ac-small">Kogumisaeg kuudes on ümardatud üles. Mudel hoiab hinnad ja laenupiirid samad ning ei arvesta hoiuseintressi. Salvestatud sisestusi ei teki.</p>`;
    });
    click(h,'reset',()=>{house={...initial};custom=false;extra=0;houseLab(h);});
    const p=single(h,'#phase'),o={next:28000,release:16000,liquid:8000};
    p.innerHTML=inputs(o,[['next','Järgmine ehitusarve (€)'],['release','Enne arvet vabanev laen (€)'],['liquid','Etapiks alles oma raha (€)']])+out;
    bind(p,o,m=>stats(['Enne arve tasumist puudu',money(Math.max(0,m.next-m.release-m.liquid))]));
  }


  const ventures=[
    {name:'Vahendusteenus',title:'Vii ostja ja teenusepakkuja kokku',idea:'Leia näiteks väikeseeria tootja, kellel jääb tootmisvõimsust üle. Uuri, mis töö talle sobib ja kui palju ta on nõus maksma uue, tasutud tellimuse eest.',
      start:'Lepi enne kliendi tutvustamist kirjalikult kokku, kelle tellimus läheb arvesse, millal tekib tasu, mida teha tühistamisel ja kes võib kontaktandmeid jagada. Väldi huvide konflikti ja kontrolli valdkonna loanõudeid. Kasuta ainult enda lubatud kontakte ja materjale.',
      example:'Kui tootja saab tellimuse eest 3000 € ja sulle kuulub lepinguga 5%, on sinu müük 150 €. Kliendi kogu ostusumma ei ole sinu tulu.',
      unit:'Tasu eduka tellimuse eest (€)',count:'Tasustatud tehinguid kuus',base:{n:4,price:150,unit:15,overhead:45,hours:3,salesTime:10,aim:700}},
    {name:'Oma toode',title:'Tee üks näidis enne suuremat partiid',idea:'Proovi näiteks väikest kaablihoidikut. Lase viiel töökohal näidata, kuidas nad juhtmeid praegu korras hoiavad. Küsi, kas keegi telliks näidise kindla hinnaga.',
      start:'Lisa omahinda materjal, praak, pakend, vahendustasu, tagastused ja sinu kanda jääv tarne. Enne müüki kontrolli tooteohutust, vastutust ja tagastustingimusi. Arvesta tootmise ja saatmise aega.',
      example:'Kui maksad ette 50 toote eest 8 € tükist, kulub kohe 400 €. Müües 20 toodet 22 € eest, laekub 440 €. Kontole lisandub enne muid kulusid 40 €, kuigi müüdud kauba kate on 280 €. Ülejäänud 240 € on laovarudes.',
      unit:'Müügihind tüki kohta (€)',count:'Müüdud tooteid kuus',base:{n:20,price:22,unit:8,overhead:60,hours:.5,salesTime:6,aim:700}},
    {name:'Stuudio klipid',title:'Kas Stuudio teeb kasutusvalmis klipid ise?',idea:'Kasuta testiks enda või tellija loal kasutatavat salvestist. Ühest salvestisest peaks automaatselt valmima kolm sobiva kuvasuhtega klippi, mille algus ja lõpp on mõistlikud ning heli ja subtiitrid sünkroonis.',
      start:'Tee kolm järjestikust katset eri salvestistega. Mõõda käsitsi parandamise minuteid, arvutuskulu ja ebaõnnestunud klippe. Kui pead ise lõikama, jäta teenus ootele. Müü ainult sellise materjali töötlust, mille õigused on selged.',
      example:'Näidishind kehtib ühe kolme klipiga paketi kohta. Loenda ajakulusse ka failide vastuvõtt, kontroll, kooskõlastus ja uus eksport.',
      unit:'Tasu kolme klipi eest (€)',count:'Tasulisi pakette kuus',base:{n:6,price:120,unit:18,overhead:65,hours:1,salesTime:7,aim:700}}
  ];
  let selected=0,studio=false;
  const plans=ventures.map(v=>({...v.base,target:36,pillar:'2'}));
  function showBridge(o,i,house) {
    const r=W.bridge(o,house,o.pillar,o.target,i!==1),home=W.home(house);
    const volume=r.extra===0?'Praegune sääst katab sihi':r.required===null?'Selle hinnaga ei jõua sihini':r.targetOver?'Võrdle OÜ-d':r.required+' müüki kuus';
    const timing=r.over?'Vaata OÜ arvestust':r.months===null?'Säästu ei jää':duration(r.months);
    return `<h3>Kui kiiresti koguneks maja omaosalus?</h3>
      <p>Võta võrdluseks ettevõtluskonto. Majaplaanis on koguda ${money(home.gap)} ja praegune kuusääst on ${money(home.savings)}. Et omaosa saaks kokku ${o.target} kuuga, peaksid säästma kuus veel vähemalt ${money(r.extra)}.</p>
      ${stats(['Pärast konto maksu ja sisestatud kulusid',eur(r.left)],['Omaosa kogumisaeg selle tempoga',timing],['Vajaliku lisasäästu jaoks',volume])}
      ${lines([['Kliendi kulu ühiku kohta',eur(r.buyer)],['Ühelt laekumiselt maksuks',eur(r.levy)],['Ühelt müügilt pärast maksu ja otsest kulu',eur(r.unit)]])}
      <p class="ac-small">${i===1?'Näites müüd oma toodet.':'Eeldame teenust tavalisele Eesti äriühingule, kes tasub lisaks tulumaksu 22/78.'} Maks arvestatakse kogu laekumiselt. Kulud sisesta tegelikult makstud summades. Eeldame püsivat müüki ja et kogu isiklik ülejääk läheb säästudesse. Kahjum vähendab säästu. Panga jaoks ei ole tulevane tellimus veel tõendatud tulu.</p>
      ${r.over||r.targetOver?'<p class="w-warn">Valitud või sihiks vajaliku müügimahu juures ületaksid 12 kuuga 40 000 €. Enne sellist kasvu kontrolli MTA-st ettevõtjana ja käibemaksukohustuslasena registreerimist. Ära kasuta ettevõtluskonto tulemusi üle piiri ulatuva aastaplaanina.</p>':''}
      <div class="w-actions">${link('maja','Muuda majaplaani')}${link('firma','Kontrolli OÜ makse')}</div>`;
  }
  const hoursAvailable={available:20};
  function showOptions(h){
    const p=single(h,'#wOptions');
    p.innerHTML=inputs(hoursAvailable,[['available','Tunde kõrvaltegevuseks kuus',0,744,.5]])+out;
    return bind(p,hoursAvailable,m=>{
      const rows=plans.map((o,i)=>{
        const title='<th scope="row">'+ventures[i].name+'</th>';
        if(i===2&&!studio)return '<tr>'+title+'<td colspan="3">Ootab automaatika katset</td></tr>';
        const a=W.timedVenture(o,house,m.available,i!==1);
        if(!a.possible||a.over)return '<tr>'+title+'<td colspan="3">'+(a.over?'Kontrolli aastakäivet':'Müük ja haldus ei mahu aega')+'</td></tr>';
        return '<tr>'+title+'<td>'+a.n+' / '+o.n+'</td><td>'+eur(a.left)+'</td><td>'+(a.netHour===null?'—':eur(a.netHour))+'</td></tr>';
      });
      return '<table class="w-table"><thead><tr><th>Tegevus</th><th>Mahub / plaan</th><th>Kuus kätte</th><th>Tunnis kätte</th></tr></thead><tbody>'+rows.join('')+'</tbody></table>'+
        '<p class="ac-small">Iga rida kasutab eraldi kogu vaba aega. Võtame esmalt maha müügi ja halduse tunnid. Ülejäänud aja jagame ühe tellimuse ajakuluga. Müükide ülempiiriks on sinu sisestatud tellimuste arv. Tunnitasu arvestab tegelikult kuluvat aega, ettevõtluskonto maksu ning muutuvaid ja püsivaid kulusid. Kasutame iga idee viimaseid kehtivaid andmeid. Võrdlus eeldab, et laovaru ei kasva.</p>'+
        '<p>Katseta, mis juhtub, kui sul jääb töö kõrvalt ainult kümme tundi. Kui tasuvus sõltub sellest, et iga huviline ostab, uuri kõigepealt, mitu päringut on ühe tellimuse saamiseks vaja.</p>';
    });
  }
  function startLab(h) {
    h.innerHTML=`${section('Milline idee tasub testimist?',`<p>Alusta ühest kliendist, kes on valmis maksma kindla tulemuse eest. Need hinnad on välja mõeldud. Asenda need päris hinnapakkumistega.</p><div id="ventures"></div>`)}
      ${section('Mida jõuad töö kõrvalt teha?',`<p>Võrdle kolme ideed sama ajapiiriga. Muuda üleval iga idee hinda, kulusid ja tellimuste arvu. Proovi siin, kas plaan mahub sinu kuusse.</p><div id="wOptions"></div>`)}
      ${section('Esimese 30 päeva tegevuskava',`<p>Tee esimene katse väikese kuluga. Märgi tehtud sammud siin brauseris.</p>${C.path.map(([when,title,desc,dest],i)=>`<div class="w-step"><label><input type="checkbox" data-plan="${i}" ${state['step'+i]?'checked':''}><span><small>${when}</small><strong>${title}</strong></span></label><p>${desc}${dest?' '+link(dest,'Ava arvutus →','w-textlink'):''}</p></div>`).join('')}<p class="w-stepstat" role="status"></p>`)}
      ${section('Ettevõtluskonto või OÜ?',`<p>Väikeste kuludega teenuse puhul eraisikule võib olla lihtne alustada ettevõtluskontoga. Maks läheb kogu laekumiselt ja kulusid eraldi maha arvata ei saa. 2026. aastal on määr 20%, millele II sambaga liitunul lisandub tema maksemäär.</p><p>Kui teenuse eest tasub tavaline Eesti äriühing, lisandub tellijale üldjuhul tulumaks 22/78. Kauba ostul sama teenusereegel ei rakendu. Kui kasutad palju materjali või müüd teenust ettevõtetele, võrdle enne lepingu sõlmimist ka OÜ kulusid ja kohustusi.</p><div id="accModel"></div><div class="w-actions">${link('firma','Vaata OÜ arvestust →','ac-button ac-primary')}</div>`)}
      <p class="ac-small">Mudelis ei hinnata nõudlust ega anta müügilubadust. OÜ tulemust ja isiklikku kontole laekuvat summat tuleb arvutada eraldi.</p>`;
    const box=single(h,'#ventures'),refreshOptions=showOptions(h);
    tabs(box,ventures.map(v=>v.name),(pane,i)=>{
      selected=i;
      const v=ventures[i],o=plans[i];
      function open() {
        pane.innerHTML=`<h3>${v.title}</h3><p>${v.idea}</p><p>${v.start}</p>${explain('Arvuline näide',v.example)}
        ${i===2?`<label class="w-verify"><input type="checkbox" id="wStudio" ${studio?'checked':''}>Olen ise kontrollinud, et Stuudio tegi klipid automaatselt valmis.</label>`:''}<div id="sales"></div>`;
        if(i===2)single(pane,'#wStudio').onchange=e=>{studio=e.target.checked;calculate();};
        calculate();
      }
      function calculate(){
        const sales=single(pane,'#sales');
        if(i===2&&!studio){refreshOptions();sales.innerHTML='<p class="w-warn">Stuudio töö pole kinnitatud. Plaanis on klippide müügitulu 0 €. Seni katseta vahendust või oma toodet.</p>';return;}
        sales.innerHTML=inputs(o,[['price',v.unit,0,100000,.01],['n',v.count,0,1000],['unit','Otsene kulu ühiku kohta (€)',0,100000,.01],['overhead','Püsikulu kuus (€)'],['hours','Tunde ühe töö või toote kohta',.5,500,.5],['salesTime','Müük ja haldus kuus (h)',0,744,.5],['aim','Soovitud ülejääk enne enda töötasu (€)'],['target','Mitme kuuga tahad omaosa koguda?',1,600],['pillar','II sammas ettevõtluskonto näites',[['0','Ei kohaldu'],['2','2%'],['4','4%'],['6','6%']]]])+out;
        bind(sales,o,()=>{
          refreshOptions();
          const a=W.orders(o),batch=Math.max(1,Math.ceil(o.n/50))*50;
          return `${stats(['Kuus enne enda tasu',eur(a.remainder)],['Kulub kuus',fmt(a.time,1)+' h'],['Ühe tunni kohta',a.perHour===null?'—':eur(a.perHour)])}
          ${lines([['Käive ilma käibemaksuta',eur(o.price*o.n)],['Otsesed kulud',eur(o.unit*o.n)],['Püsikulu',eur(o.overhead)],['Ühe müügi kate',eur(a.contribution)]])}
          ${explain('Kuidas jõuda sihini?',a.need===null?'Iga müük jätab nulli või kahjumi. Muuda hinda või ühikukulu.':`Eesmärgi jaoks vajad kuus vähemalt ${a.need} müüki ehk ${fmt(a.need*o.hours+o.salesTime,1)} töötundi.${a.priceNeeded!==null?' Praeguse mahu juures peaks ühe müügi hind olema vähemalt '+eur(a.priceNeeded)+'.':''}`)}
          ${a.time>168?'<p class="w-warn">See maht vajab üle 168 tunni kuus. Võrdle seda oma tegeliku vaba ajaga.</p>':''}
          <p class="ac-small">Siinses väikeses müüginäites müüja käibemaksu ei lisa. Ülejäägist tuleb katta veel enda töötasu ja sellega seotud maksud. See summa ei lähe automaatselt majafondi.</p>${showBridge(o,i,house)}
          ${i===1?explain('Kui tarnija müüb ainult 50 kaupa',`Oletame, et ostad nullist alustades vähemalt ühe täispartii ja kogu ühikukulu tuleb ette maksta. ${o.n} müügi jaoks ostad ${batch} tükki kokku ${eur(batch*o.unit)} eest. Laos jääb raha kinni ${eur((batch-o.n)*o.unit)}. Esimese kuu rahavoog pärast ettevõtluskonto maksu, kogu ostu ja püsikulu on ${eur(W.bridge(o,house,o.pillar,o.target,false).left-(batch-o.n)*o.unit)}. Ülal olev kogumisaeg eeldab, et laovaru enam ei kasva ja selleks on raha eraldi olemas.`):''}`;
        });
      }
      open();
    },selected);
    const counter=()=>{single(h,'.w-stepstat').textContent=all(h,'[data-plan]:checked').length+' / 5 sammu tehtud';};
    all(h,'[data-plan]').forEach(x=>x.onchange=()=>{record('step'+x.dataset.plan,x.checked);counter();});counter();
    const ac=single(h,'#accModel'),o={payment:500,expense:120,pillar:'2',kind:'service'};
    ac.innerHTML=inputs(o,[['payment','Laekumine (€)'],['expense','Sinu rahaline kulu (€)'],['pillar','II sammas',[['0','Ei kohaldu'],['2','2%'],['4','4%'],['6','6%']]],['kind','Tehing',[['service','Teenus Eesti äriühingule'],['consumer','Teenus eraisikule'],['goods','Kauba müük']]]])+out;
    bind(ac,o,m=>stats(['Kontolt maksuks',eur(m.payment*(.2+m.pillar/100))],['Sulle pärast kulu',eur(m.payment*(.8-m.pillar/100)-m.expense)],['Tellija kogukulu',eur(m.payment*(m.kind==='service'?100/78:1))])+'<p class="ac-small">Üks Eesti-sisene näidistehing. Enne kasutamist kontrolli ettevõtluskonto piiranguid ja aastakäivet MTA juhendist.</p>');
  }

  function costsLab(h){
    const p=single(h,'#wCosts');
    const config=[
      ['Kodukontor','Interneti arve kuus (€)','Põhjendatud tööosa (%)',40,50,100,'Tööandja ja töötaja leppisid enne kokku tegelikus tööosas. Hoia alles arve ning selgita, millel valitud osakaal põhineb. Ühistu remondilaen ega kogu kodu ehitushind selle alla ei kuulu.','remote'],
      ['Jõusaal','Sobiv spordikulu aastas (€)','Tervisehüve juba kasutatud (€)',360,100,400,'Eeldame, et tööandja pakub võimalust kõigile töötajatele, regulaarse spordiklubi kasutus on tõendatud ja tööandja on hüvitamisega nõus. Ühine seaduslik piir sobivatele tervise- ja spordikuludele on 400 € töötaja kohta aastas.','gym'],
      ['Töösõit','Tõendatud töösõidud kuus (km)','Hüvitis kilomeetri kohta (€)',320,.5,.5,'Eeldame töötaja isikliku sõiduautoga tehtud töösõite, kirjalikku otsust, kasutusõigust ja nõuetekohast sõidupäevikut. Maksuvabalt kuni 0,50 € kilomeetri kohta ning kuni 550 € kalendrikuus tööandja kohta. Tavalisi kodu ja töökoha vahelisi sõite siia ei lisata. Kütust eraldi teist korda ei hüvitata.','miles']
    ];
    tabs(p,config.map(v=>v[0]),(area,i)=>{
      const [,labelA,labelB,a,b,max,txt,source]=config[i],o={a,b};
      area.innerHTML=`<p>${txt}</p>`+inputs(o,[['a',labelA,0,100000,i===2?1:.01],['b',labelB,0,max,i===2?.01:1]])+out+`<div class="w-links">${links(source)}</div>`;
      bind(area,o,m=>stats(['Näites maksuvabalt hüvitatav summa',eur([m.a*m.b/100,Math.min(m.a,400-m.b),Math.min(550,m.a*m.b)][i])])+'<p class="ac-small">See on võimalik kuluhüvitis. Ettevõte kannab kulu ja hüvitise suurus ei näita sinu maksusäästu. Kui tingimused või tõendid puuduvad, ei saa seda tulemust eeldada.</p>');
    });
  }
  function firmLab(h) {
    h.innerHTML=`${section('Millal sul tekib kohustus?',`<ol class="w-list"><li><b>Asutamine.</b> RIK-i elektroonilise asutamise juhendis on OÜ riigilõiv 265 €. Osakapitali sissemakse on ettevõtte vara. Pane paika omanikud, juhatus, tegevusala, majandusaasta ja raamatupidamine. Hoia isiklik raha ettevõtte rahast lahus.</li>
      <li><b>Enne töötamist.</b> Tee sisule vastavad lepingud. Registreerimisele kuuluv töö märgi töötamise registrisse hiljemalt tööle asumise hetkeks.</li>
      <li><b>Arve ja käibemaks.</b> Jälgi kalendriaasta algusest seaduses arvesse minevat Eestis tekkivat käivet. 40 000 € ületamisel tekib üldjuhul registreerimiskohustus. Välismaalt ostetud reklaamiteenus võib tekitada piiratud registreerimise kohustuse juba esimesest ostust. Kontrolli enne tellimist müüja staatust ja teenuse liiki.</li>
      <li><b>Pärast väljamakset.</b> Maksustatavad töötasud ja tavapärased dividendid deklareeri ning tasu vastavad maksud üldjuhul järgmise kuu 10. kuupäevaks (TSD). Käibemaksukohustuslasel on KMD ja käibemaksu üldtähtaeg järgmise kuu 20. kuupäev.</li>
      <li><b>Pärast majandusaastat.</b> Esita aruanne kuue kuu jooksul ka siis, kui müüki ei toimunud. Kalendriaasta puhul on tavapärane tähtaeg 30. juuni.</li></ol>`)}
      ${section('Kuhu läheb kliendi raha?',`<p>Üks kuu. Tavaline Eestis müüdav teenus, üks töölepinguga töötaja ja käibemaksuga ostud. Proovi sama hinda nii käibemaksuga kui ilma.</p><div id="company"></div>`)}
      ${section('Kui palju kasumist jätta OÜ-sse?',`<p>Uus olukord. Aastaaruanne on kinnitatud, töötasu arvestatud, väljamakse lubatud ning selleks on piisavalt vaba raha. Muuda jaotatava raha osa koos tulumaksuga.</p><div id="split"></div>`)}
      ${more('Kas võiksin kogu töötasu dividendiks nimetada?',`<p>Töö tegemine, juhatuse ülesanded ja omanikuks olemine on erinevad rollid. Hinda töötunde, ülesannete sisu ja võrreldavat tasu. Töö eest makstavale tasule rakenduvad tööjõumaksud. Juhatuse liikme tasul on oma reeglid. Dividend on osalusel põhinev kasumijaotis, mille kohta on vaja nõuetekohast otsust.</p><p>Tavalise Eesti OÜ puhul ei teki jaotamata kasumilt ainuüksi selle teenimisel tulumaksu. Erisoodustused, ettevõtlusega mitteseotud kulud ja muud maksustatavad väljamaksed võivad tekitada maksu varem. Kui OÜ tasub sinu koduehituse, ei tee pelk arve firma nimel sellest ettevõtluskulu.</p>`)}
      ${section('Millist kulu võib tööandja hüvitada?', '<p>Kolm näidet töölepinguga töötaja kohta. Vali olukord ja muuda arve suurust. Üksnes osaluse omamine ei anna töötaja hüvesid.</p><div id="wCosts"></div>')}
      ${link('kool','Mida tõendab rendileping? →')}`;
    costsLab(h);
    const p=single(h,'#company'),o={billed:4000,cost:600,vat:'excl',gross:1600,pension:'2',allowance:700};
    p.innerHTML=inputs(o,[['billed','Kokkulepitud kuuhind (€)'],['vat','Kuidas hinda mõista?',[['excl','Hinnale lisandub 24%'],['incl','24% on hinna sees'],['off','KM-kohustus puudub']]],['cost','Ostude hind ilma 24% KM-ta (€)'],['gross','Töötaja brutopalk kuus (€)',1000,100000],['pension','II samba makse',[['0','Ei kohaldu'],['2','2%'],['4','4%'],['6','6%']]],['allowance','Maksuvaba tulu kuus (€)',0,700]])+out;
    bind(p,o,m=>{
      const a=W.company(m),s=a.payroll;
      return `${stats(['Klient maksab',eur(a.receipt)],['Töötaja saab',eur(s.net)],['OÜ kuu tulemus',eur(a.profit)])}
      ${lines([['Müügitulu käibemaksuta',eur(a.revenue)],['Kliendilt saadud käibemaks',eur(a.outputVAT)],['Tarnijale koos käibemaksuga',eur(a.invoiceCosts)],['Mahaarvatav sisendkäibemaks',eur(a.deductible)],[a.payableVAT<0?'KM enammakse näites':'Tasumisele kuuluv KM',eur(Math.abs(a.payableVAT))],['Palk koos tööandja maksudega',eur(a.employer)]])}
      ${explain('Mis jääb OÜ-le?',`Müügitulu ${eur(a.revenue)} − arvesse minevad kulud ${eur(a.invoiceCosts-a.deductible)} − tööjõukulu ${eur(a.employer)} = ${eur(a.profit)}. ${a.payableVAT<0?'Kuni käibemaksu tagastuseni on rahavoog '+eur(a.workingCash)+'.':''}`)}
      ${more('Näita palga kõiki ridu',lines([['Brutopalk',eur(s.gross)],['Töötaja töötuskindlustus 1,6%',eur(s.unemployment)],['II sammas',eur(s.pillar)],['Kinnipeetud tulumaks',eur(s.tax)],['Töötajale',eur(s.net)],['Tööandjale lisaks sotsiaalmaks 33%',eur(a.social)],['Tööandjale lisaks töötuskindlustus 0,8%',eur(a.employerUI)],['Tööga seotud maksud ja maksed kokku',eur(a.totalWageTaxes)]]))}
      ${m.vat==='off'&&m.billed*12>40000?'<p class="w-warn">Sellise igakuise käibega ületaksid 12 kuuga 40 000 €. Kontrolli, millal tekiks Eesti käibe puhul registreerimiskohustus. See valik kirjeldab üksikut kuud.</p>':''}
      <p class="ac-small">Arvutuse alampiir 1000 € brutopalka on näite valik. Kasutame tööealise Eesti residendi tavamäärasid. Eeldame, et ostud kuluvad samal kuul, kõik arved tasutakse ja registreeritud ettevõtjal on nende ostude osas täielik mahaarvamisõigus. Investeeringuid, laene ja muid tehinguid ei ole.</p>`;
    });
    const s=single(h,'#split'),v={pool:10000,percent:50};
    s.innerHTML=inputs(v,[['pool','Vaba kasum ja raha (€)'],['percent','Jaotamiseks koos maksuga (0–100%)',0,100]])+out;
    bind(s,v,m=>{
      const a=W.distribution(m.pool,m.percent);
      return bars([['Firma käsutusse jääb',a.retained,eur(a.retained)],['Omanikule dividendina',a.net,eur(a.net)],['OÜ tasub tulumaksu',a.tax,eur(a.tax)]])+`<p>${eur(a.pool)} jaguneb dividendiks ja tulumaksuks. Maks on netodividendilt 22/78. Kui jaotad kõik 10 000 €, saab omanik 7800 € ja OÜ tasub 2200 €.</p><p class="ac-small">Tavakorras maksustatav dividend Eesti residendist eraisikule. Üleminekujuhtumeid, varem maksustatud kasumit ja välisriigi tulusid pole arvestatud. OÜ kontole jäänud raha ei ole isiklik sissemakse maja eest.</p>`;
    });
  }
  function bankLab(h) {
    h.innerHTML=section('Mis juhtub, kui pank annab 100 000 € laenu?',`<p>Laenu väljastamisel tekib panga bilanssi ühelt poolt nõue kliendi vastu ja teisalt kliendi hoius. Nüüd on sul nii raha kui ka võlg. Teise panka maksmisel peab pank korraldama ka pankadevahelise arvelduse.</p>
      ${stats(['Sinu konto', '+100 000 €'],['Sinu võlg', '+100 000 €'],['Netovara muutus','0 €'])}
      <p>Pank teenib muu hulgas laenudelt saadud intressi ja rahastamise kulu vahest. Sellest tuleb katta ka tegevuskulu ja laenukahjumid. Pangale seavad piirid kapital, likviidsus, krediidirisk ning laenunõudlus.</p>
      <p>Kui 100 000 € laenujääk püsiks aasta muutumatuna, annaks 5% laenuintress ja 3% rahastamiskulu 2000 € vahet. Kui kulud ja krediidikahjumid on 2300 €, on selle näite tulemus 300 € kahjumit.</p>`)
      +section('Kumb laenupakkumine võidab?',`<p>Võrdle sama laenusummat ja tähtaega. Koguintress on siin Euribor pluss panga marginaal. Muuda Euribori ja vaata, kui palju jääb esimesest maksest võla vähendamiseks.</p><div id="compare"></div>`)
      +explain('Mida pangalt küsida?','Küsi mõlemalt sama summa ja tähtajaga maksegraafik, krediidi kulukuse määr, omafinantseering, intressi muutmise kuupäevad, kohustuslike lisateenuste hind, ennetähtaegse tagastamise tingimused ja ehituslaenu väljamaksete kord.');
    const p=single(h,'#compare'),o={loan:195500,years:30,base:2,ma:1.9,mb:1.6,fa:200,fb:1100};
    p.innerHTML=inputs(o,[['loan','Laenusumma (€)',1,10000000],['years','Tähtaeg aastates',1,30],['base','Euribor näites (%)',0,20,.01],['ma','A marginaal (%)',0,10,.01],['mb','B marginaal (%)',0,10,.01],['fa','A algtasu (€)'],['fb','B algtasu (€)']])+out;
    bind(p,o,m=>{
      const calc=(margin,fee)=>{
        const rate=m.base+margin, pay=W.payment(m.loan,rate,m.years),first=m.loan*rate/1200;
        return {pay,first,cost:pay*m.years*12-m.loan+fee,stress:W.payment(m.loan,rate+2,m.years)};
      };
      const a=calc(m.ma,m.fa),b=calc(m.mb,m.fb), gap=a.cost-b.cost, delta=a.pay-b.pay;
      return `<table class="w-table"><thead><tr><th>Näitaja</th><th>A</th><th>B</th></tr></thead><tbody>${[['Kuumakse',a.pay,b.pay],['Sellest esimesel kuul intress',a.first,b.first],['Sellest põhiosa',a.pay-a.first,b.pay-b.first],['Kuumakse, kui intress tõuseb 2 protsendipunkti',a.stress,b.stress],['Kõik intressid ja algtasu',a.cost,b.cost]].map(([l,x,y])=>`<tr><th>${l}</th><td>${eur(x)}</td><td>${eur(y)}</td></tr>`).join('')}</tbody></table>
        ${explain(Math.abs(gap)<.005?'Kulud on võrdsed':`${gap>0?'B':'A'} on kogu perioodi peale ${eur(Math.abs(gap))} soodsam`, delta*(m.fb-m.fa)>0?`Madalam kuumakse korvab algtasude vahe ${Math.ceil((m.fb-m.fa)/delta)} kuuga, kui võrrelda ainult kuumakseid ja algtasusid. Varem lõpetades võrdle ka laenujääke.`:'Varasemal tagastamisel võrdle sama kuupäeva laenujääke ja lepingu lõpetamise tasusid.')}
        <p class="ac-small">Väljamõeldud määrad, ühesugune annuiteetgraafik ja muutumatu baasintress. Arvutus ei hõlma kindlustust, hindamist ega muid teenuseid. Tegelik intress võib muutuda.</p>`;
    });
  }


  function growthLab(h) {
    h.innerHTML=section('Kas rohkem aitab aeg, tootlus või sääst?',`<p>Võrdle oma sissemakseid vara väärtusega. Proovi sama säästu kõrval 0%, 5% ja −10% aastatootlust. Seejärel lisa kuus 100 € ja vaata, mis muutub.</p><div id="growth"></div>`)+
      section('Mis juhtub, kui vara tuleb müüa homme?',`<p>Kui 20 000 € majafond on aktsiates ja turg kukub enne ehitusarvet 30%, jääb alles 14 000 €. Algse summa taastamiseks peaks see kasvama umbes 42,9%. Ehitaja tähtaeg ei pruugi oodata.</p><p>Erista ootamatute kulude varu, kindla tähtajaga ehitusraha ja pikaajaline vara. Võrdle raha kasutamise tähtaega, väärtuse muutumise ohtu, kulusid ja võimalust raha õigeks päevaks kätte saada. Hajutamine vähendab üksiku investeeringu mõju, ent kogu turg võib korraga langeda.</p>`)+
      section('Investeerimiskonto ja maksu ajastus',`<p>Investeerimiskonto süsteemis saab sobivalt finantsvaralt tulumaksu edasi lükata. Lihtsustatud näites pead arvestust, kui palju deklareeritud sissemaksetest on veel välja võtmata. Selle jäägi ületav väljamakse annab maksustatava summa.</p><div id="withdraw"></div><p class="ac-small">Eeldame üht õigesti deklareeritud investeerimiskontot, sobivat vara, piisavat kontojääki ja muid kandeid ei ole. Tavasüsteemis arvutatakse väärtpaberi müügi kasu tehingu järgi. Eri liiki vara, intressi, dividendi ja välismaal kinni peetud maksu puhul kontrolli täpset käsitlust MTA-st.</p>`);
    const p=single(h,'#growth'),o={start:5000,add:300,period:10,returnRate:5,infl:3};
    p.innerHTML=inputs(o,[['start','Alguses (€)'],['add','Iga kuu lõpus (€)'],['period','Aastaid',1,40],['returnRate','Tootlus aastas pärast kulusid (%)',-50,40,.1],['infl','Hindade kasv aastas (%)',0,30,.1]])+out;
    bind(p,o,m=>{
      const r=W.growth(m), max=Math.max(1,...r.points.flatMap(x=>[x.contributions,x.balance]));
      const coords=field=>r.points.map((x,i)=>`${i?'L':'M'}${10+i/m.period*490} ${166-150*x[field]/max}`).join(' ');
      return stats(['Sissemaksed',money(r.contributions)],['Vara väärtus',money(r.balance)],['Tänases ostujõus',money(r.real)])+
       `<svg class="w-graph" viewBox="0 0 510 192" role="img" aria-label="Vara väärtus ${money(r.balance)} ja sissemaksed ${money(r.contributions)} ${m.period} aasta pärast">
       <path d="M10 16H500M10 66H500M10 116H500M10 166H500" stroke="var(--ac-line)"/>
       <path d="${coords('balance')} L500 166 H10 Z" fill="#68b093" opacity=".14"/>
       <path d="${coords('balance')}" fill="none" stroke="var(--ac-green)" stroke-width="4"/>
       <path d="${coords('contributions')}" fill="none" stroke="#d68c2c" stroke-dasharray="8 5" stroke-width="3"/>
       <g fill="currentColor" font-size="13"><text x="10" y="188">Täna</text><text x="500" y="188" text-anchor="end">${m.period} a</text></g></svg>
       <p class="ac-small">Roheline joon näitab vara väärtust ja katkendjoon tehtud sissemakseid. Tootlus on igal aastal sama. Isiklik tulumaks ei ole maha arvatud. See on katse, mitte tootluslubadus.</p>`+
       lines([['Kasv või kahjum enne makse',eur(r.gain)],['100 € suurema kuupanuse mõju lõppväärtusele',money(W.growth({...m,add:m.add+100}).balance-r.balance)]]);
    });
    const q=single(h,'#withdraw'),w={basis:4000,take:4700};
    q.innerHTML=inputs(w,[['basis','Kasutamata sissemaksed (€)'],['take','Isiklik väljamakse (€)']])+out;
    bind(q,w,m=>stats(['Maksustatav osa',money(Math.max(0,m.take-m.basis))],['Sissemaksete uus jääk',money(Math.max(0,m.basis-m.take))]));
  }
  function capitalLab(h) {
    h.innerHTML=`<div class="w-card"><h2>Millise otsuse võtaksid üle?</h2><p>Allikad näitavad konkreetseid otsuseid. Järgmised arvud on väikese ettevõtte õppenäited. Ükski neist ei kirjelda nende inimeste isiklikku maksudeklaratsiooni.</p><div id="capital"></div></div>`;
    tabs(single(h,'#capital'),['Warren Buffett','Jeff Bezos','Elon Musk'],(p,i)=>{
      if(i===0){
        const o={purchase:900,units:3,each:60,fee:30};
        p.innerHTML=`<h3>Kas jätta kasum ettevõttesse?</h3><p>Buffett kirjutas 1984. aastal, et ettevõttesse jäetud rahal peab olema väljavaade luua omanikule vähemalt sama palju väärtust. Maksu edasilükkamine üksi ei näita, et uus seade on hea ost.</p>
         <p>Kas tööriist avab uusi tellimusi või on sul lihtsalt rohkem vaba aega? Loe juurde ainult realistlikud lisaostud. Proovi ka nulli.</p>`+inputs(o,[['purchase','Seadme hind (€)',1],['units','Tegelikud lisatellimused kuus'],['each','Kate lisatellimuselt (€)'],['fee','Uus püsikulu kuus (€)']])+out+`<div class="w-links">${links('berk')}</div>`;
        bind(p,o,m=>{
          const flow=m.units*m.each-m.fee;
          return stats(['Lisaraha kuus',money(flow)],['Ostu katmine',flow>0?Math.ceil(m.purchase/flow)+' kuud':'Ei tasu ära'],['1. aasta netorahavoog',money(flow*12-m.purchase)])+
            explain('Väike katse enne ostmist','Küsi seadme rendihinda ja müü üks proovipartii. Võrdle lisaraha rendi, ostu ja senise lahenduse puhul. Lihtne tasuvusaeg jätab kõrvale kulumise, jääkväärtuse, maksud ja raha ajaväärtuse.');
        });
      }else if(i===1){
        const o={spend:240,buyers:8,margin:22,repeats:4};
        p.innerHTML=`<h3>Millist müügikanalit kasvatada?</h3><p>Bezos kirjeldas Amazoni 1997. aasta kirjas, kuidas ettevõte mõõdab katsete tulemusi, loobub nõrkadest lahendustest ja laiendab toimivaid. Sinu puhul võiks mõõdik olla esimese ostu ja 90 päeva kordusostude kate kokku.</p>`+
          inputs(o,[['spend','Kampaania kulu (€)'],['buyers','Uusi kliente',1,10000],['margin','Kate ostu kohta (€)'],['repeats','Nende klientide kordusoste 90 päevaga']])+out+`<div class="w-links">${links('amzn')}</div>`;
        bind(p,o,m=>stats(['Kliendi hankimise kulu',eur(m.spend/m.buyers)],['Esimesed ostud pärast reklaamikulu',money(m.margin*m.buyers-m.spend)],['90 päevaga kokku',money(m.margin*(m.buyers+m.repeats)-m.spend)])+
          explain('Katseta enne laiendamist','Võrdle sama ajavahemiku ja sarnaste klientidega rühmi. Eeldame siin, et need ostud lisandusid tänu kampaaniale. Kui klient oleks ostnud niigi, on arvutus liiga optimistlik. Kordusostu oodates pead ikkagi arved tasuma.'));
      }else{
        const o={asset:10000,debt:4000,fall:30,limit:50};
        p.innerHTML=`<h3>Mis risk kaasneb vara pantimisega?</h3><p>Tesla 2025. aasta aktsionäride dokumendis on kirjas, et osa Muski aktsiatest oli tema isiklike laenukohustuste tagatiseks. Tema võimalik maksueesmärk ei ole dokumendist teada. Pantida saab vara võõrandamata, kuid võlg ja intress jäävad ning hinnalangus võib sundida müüma.</p><p>Proovi, kui suur hinnalangus paneks laenuandja antud näites lisatagatist nõudma.</p>`+
          inputs(o,[['asset','Väärtpaberite algväärtus (€)',1],['debt','Laenujääk (€)'],['fall','Vara hinnalangus (%)',0,100],['limit','Lepinguline laenupiir tagatisest (%)',1,100]])+out+`<div class="w-links">${links('musk loanrisk')}</div>`;
        bind(p,o,m=>{
          const r=W.assetLoan(m.asset,m.debt,m.fall,m.limit);
          return stats(['Vara pärast langust',money(r.value)],['Vara miinus võlg',money(r.remaining)],['Piiri taastamiseks tagasi maksta',eur(r.repay)])+
          explain('Mida sellest kodu jaoks järeldada?',`Kui tagatis odavneb, võib laenuandja nõuda lisaraha või vara müüa. Näites taastad piiri muu rahaga, ilma tagatist müümata. Lepingud erinevad. Oma maja sissemaksega sellist sundmüügi riski võtta oleks ohtlik.`);
        });
      }
    });
  }
  function schoolLab(h) {
    h.innerHTML=`${section('Kas ringiga tagasi tulnud raha on maksuvõit?',`<p>Hüpotees on, et linn annab koolile raha ja kool maksab selle linnale hoone kasutamise eest tagasi. Kõigepealt vaata, kas tegemist on ühe asutuste süsteemi sisekandega või kahe eri osalise lepinguga. Seejärel küsi, milline konkreetne maks muutub.</p><div id="rent"></div>`)}
      ${section('Mida näitavad päris dokumendid?',`
      <h3>Tartu · kaks eri pinda</h3><p>17. novembril 2026 teatas linnavalitsus, et küsib luba pikendada J. Liivi 4 ruumide üürilepingut Riigi Kinnisvara AS-iga. Samas teates kirjeldatakse linnale kuuluvat Puiestee 62 koolihoonet. Esimese pinna üürileandja ja teise pinna omanik on erinevad. Teatest ei selgu, et kool maksaks linnale renti maksude vähendamiseks.</p><p>Eelarve seletuskirja tabelis 12 on linna esialgne üüri- ja renditulu kokku 3 882 197 €. Koondsumma ei erista sinu hüpoteesi jaoks vajalikke kooli ja linna vahelisi makseid. Vaja oleks lepingut, eelarvekannet ja maksukäsitlust.</p>
      <div class="w-links">${links('tartu budget')}</div>
      <h3>Tallinn · kes rahastab remonti?</h3><p>Linna aruande lisa 24 kirjeldab renoveerimislepinguid eraettevõtetega. Näiteks seob aruanne neli koolihoonet OÜ-ga Kooliarendus. Rendikulu võib hõlmata remondi rahastamist ja hoone kasutamist. Ainuüksi lepingu olemasolust ei selgu maksuvõit.</p><div class="w-links">${links('tallinn')}</div>
      <h3>Viljandi · mida maksab väljaost?</h3><p>ERR kajastas 2018. aastal Viljandi otsust osta koolihooned RKAS-ilt tagasi 4,5 miljoni euro eest. Kirjeldatud eesmärk oli vähendada haldus- ja rendikulu. Võrdle tulevasi makseid väljaostu, intressi ja edasise remondikuluga.</p><div class="w-links">${links('viljandi')}</div>
      <h3>Woerden · millal tekib sisendkäibemaksu õigus?</h3><p>Hollandi omavalitsus müüs kaks hoonet käibemaksuga sihtasutusele alla ehitusmaksumuse. Sihtasutus vastutas haldamise eest ja andis osa pindadest koolidele tasuta kasutada. Euroopa Kohus leidis konkreetsetel asjaoludel, et omavalitsuse ehituse sisendkäibemaksu mahaarvamist ei tulnud piirata ostja hilisema kasutuse osakaaluga. Riigisisene kohus oli selle juhtumi puhul kuritarvituse välistanud.</p><p>Otsus puudutas maksustatavat müüki. Sellest ei saa järeldada, et sisemise rendiarve vormistamine annaks Eestis sama õiguse.</p><div class="w-links">${links('woerden')}</div>`)}
      ${section('Kuidas kontrollida oma tehingut?',`<ol class="w-list"><li>Joonista omanik, tegelik kasutaja, raha maksja ja riski kandja.</li><li>Arvuta sama vara kaks kasutusviisi kokku sama pika perioodi kohta. Lisa lepingutasud, intress, hooldus ja tagasimaksed.</li><li>Kirjuta iga maksu kõrvale, kellel ja miks see tekib. Erista lõplikku kokkuhoidu hiljem tasutavast maksust.</li><li>Põhjenda tehingut ka ilma soodustuseta. Hoia alles leping, hinna alus, töö tulemus ja maksetõend. Küsi suure või ebaselge tulevase tehingu kohta vajadusel MTA siduvat eelotsust.</li></ol><p>Kui elad ise OÜ-le kuuluvas majas tasuta või alla turuhinna, võib tekkida erisoodustus ja käibemaksu korrigeerimise kohustus. Eluruumi pikaajalise üüri puhul puudub üldine õigus valida vabatahtlikku käibemaksuga maksustamist.</p>`)} `;
    const p=single(h,'#rent'),period={repair:10000,yearRent:6000,period:5};
    tabs(p,['Sisekanne','Maksuvaba üür','Maksustatav äripind'],(q,i)=>{
      if(i===0){
        const m={allocation:12000,rent:9000};
        q.innerHTML='<p>Väljamõeldud näide. Ühe linna kahe eelarveüksuse vahel liigutatakse raha. Eeldame, et välist teenusemüüki ei toimu.</p>'+inputs(m,[['allocation','Linnalt kooli eelarvesse (€)'],['rent','Koolilt linnale tagasi (€)']])+out;
        bind(q,m,a=>stats(['Linna üksus',money(a.rent-a.allocation)],['Kooli üksus',money(a.allocation-a.rent)],['Kokku väljast juurde',money(0)])+'<p>Üksuste saldod muutusid vastassuunas. Sisemiste summade liitmine ei ütle midagi väliste remondikulude ega maksude kohta.</p>');
      }else{
        const o=period;
        q.innerHTML=`<p>Teine näide. Eraldi omanik ja üürnik, üks mitteeluruum, üks aasta. ${i===1?'Omanik annab pinna maksuvabalt üürile.':'Käibemaksukohustuslasest omanik on enne käivet MTA-d nõuetekohaselt teavitanud ja üür maksustatakse.'} Üürnikul puudub mahaarvamisõigus.</p>`+inputs(o,[['repair','Remont enne 24% käibemaksu (€)'],['yearRent','Aasta üür enne võimalikku KM-i (€)'],['period','Võrdlusperiood aastates',1,10]])+out;
        bind(q,o,m=>{
          const comp=W.rentVAT(m.repair,m.yearRent,m.period),a=i===2?comp.exempt:0,b=i===2?comp.perYear:0;
          return lines([['Remondiarvel KM',eur(m.repair*.24)],['Omaniku mahaarvatav osa',eur(a)],['Üüri arvele lisatav KM',eur(b)],['Üürnik maksab kokku',eur(m.yearRent+b)],['Kahe poole kanda jääv KM sellel aastal',eur(m.repair*.24-a+b)]])+
            '<h3>Mis saab pikema aja jooksul?</h3><p>Võrdle mõlema poole kanda jäävat käibemaksu kokku valitud perioodil. Remont tehakse üks kord, üüri tasutakse igal aastal.</p>'+
            bars([['Maksuvaba üür',comp.exempt,eur(comp.exempt)],['Maksustatav üür',comp.taxed,eur(comp.taxed)]])+
            explain('Kellele jääb kulu?',`Maksuvaba üüri korral jääb remondi käibemaks omanikule. Maksustatava üüri korral jääb igal aastal üürnikule ${eur(comp.perYear)}. ${comp.difference===0?'Valitud perioodi summad on võrdsed.':'Maksustatava üüri puhul on nende ühine koormus valitud perioodil '+eur(Math.abs(comp.difference))+(comp.difference>0?' suurem.':' väiksem.')} Proovi kõrvuti üht ja viit aastat.`)+
            '<p class="ac-small">Eeldame püsivat 24% määra ja sama üüri enne käibemaksu. Raha ajaväärtust ei arvestata. Kogu remont on seotud ühe kasutusviisiga ja omanikul on maksustatava üüri korral täielik mahaarvamisõigus. Kinnisasja kasutuse muutumisel võib sisendkäibemaksu korrigeerimise periood olla kümme kalendriaastat. Näite arvud on välja mõeldud.</p>';
        });
      }
    });
  }
  function worldLab(h) {
    const m={gain:10000,share:0};
    h.innerHTML=section('Millal maks tekib?',`<p>Võrdle kolme kohalikku äriühingut, igaüks tegutseb ainult oma koduriigis. Eeldame võrdse suurusega kasumit enne ettevõtte tulumaksu ning Soomes ja USAs samas summas maksustatavat kasumit. Summad on võrreldavuse huvides eurodes.</p>
      <div id="world">${inputs(m,[['gain','Kasum enne tulumaksu (€)'],['share','Eestis jaotatav osa koos maksuga (%)',0,100]])+out}</div>
      <p>Soome Oy ja USA tavalise C‑corporation’i näited vaatavad kasumilt arvutatud ettevõtte maksu juba teenimise perioodil. Eesti tavalise OÜ näites muuda jaotust 0%-lt 100%-le. Küsi, kui suurt osa saab seni ettevõttes kasutada ja kas sellel rahal on hea kasutus.</p><p class="ac-small">Võrdleme ainult üht maksukihti. Välja jäävad muu hulgas omaniku tulu, USA osariigi maksud, erirežiimid, maksusoodustused, valuutakurss ja enamiku tegelike ettevõtete erinev maksubaas. See pole riikide paremusjärjestus.</p>`)
      +section('Töötad Tartus, tellija on välismaal',`<p>Välisriigi tellija, sealne pangakonto ja seal registreeritud firma on kolm eri asja. Enne pakkumist küsi järgmised küsimused.</p>
      <ol class="w-list"><li>Kus on sinu enda maksuresidentsus? Eesti resident deklareerib üldjuhul ka välismaalt saadud tulu.</li><li>Kes teeb tööd, kus langetatakse juhtimisotsused ning kas teises riigis tekib püsiv tegevuskoht?</li><li>Kas raha on ettevõtte müügitulu, palk, litsentsitasu, intress või dividend? Kontrolli välisriigis kinni peetud maksu tõendit.</li><li>Mida ütleb kohaldatav maksuleping ja kas kasutatakse vabastus- või krediidimeetodit? Esimesel võib tulu olla Eestis vabastatud, teisel vähendab lubatud ulatuses välismaks Eestis arvutatud maksu.</li><li>Kontrolli käibemaksu ja sotsiaalkindlustust eraldi. Välisriigi ettevõtja ja eraisiku ostud võivad erineda.</li></ol>
      ${explain('Enne esimese välisarve saatmist','Kirjuta välja riigid, tellija staatus, teenuse liik, töö ja juhtimise asukoht, hind ning maksetingimused. Palu raamatupidajal kinnitada arve maksukäsitlus. Ära eelda, et välisriigi registrikanne tühistab Eestis tekkinud kohustused.')}`);
    bind(single(h,'#world'),m,o=>{
      const a=W.globalTax(o.gain,o.share);
      return bars([['Eesti OÜ tulumaks jaotuselt',a.est.tax,eur(a.est.tax)],['Soome Oy 20%',a.fi,eur(a.fi)],['USA föderaalne 21%',a.us,eur(a.us)]])+stats(['OÜ-sse jääb',eur(a.est.retained)],['Eesti netodividend',eur(a.est.net)]);
    });
  }


  function taxLab(h){
    h.innerHTML=section('Kes saab tagasi ja kes maksab juurde?',`<p>Viis väljamõeldud tööealist Eesti residenti deklareerivad 2027. aastal oma 2026. aasta tulu. Neil pole muid mahaarvamisi, välismaist tulu ega muid maksunõudeid. Vali juhtum ja ennusta tulemus.</p>
      ${more('Arvutusabi',`<p>Lahuta näidistulust 8400 € ning lubatud koolituskulud ja annetused. Nende kulude ühispiir on väiksem kahest summast, kas 1200 € või 50% Eestis maksustatavast tulust. Arvuta positiivselt jäägilt 22% ja võrdle juba tasutud maksuga.</p>`)}
      <div id="people"></div>`) + `<div class="w-actions">${link('annetus','Proovi oma annetusnäidet')}${link('kontrollnimekiri','Kuus kontrolli e-MTAs')}${link('palgaleht','Vaata netopalka')}</div>`;
    const kind=n=>n>0?eur(n)+' tagasi':n<0?eur(-n)+' juurde':'Täpselt tasutud';
    const area=single(h,'#people');
    tabs(area,P.taxpayers.map(t=>t.name),(p,i)=>{
      const t=P.taxpayers[i],r=P.tax(t);
      p.innerHTML=`<h3>${t.title}</h3>`+lines([['Tulu pärast töötaja makseid, enne maksuvaba tulu',money(t.income)],['Juba tasutud tulumaks',money(t.paid)],['Sobiv õppemaks',money(t.training)],[t.eligible?'Tõendatud annetus nimekirja kuuluvale ühingule':'Ülekanne sõbrale',money(t.gift)]])+`<div id="taxcheck"></div>`;
      check(single(p,'#taxcheck'),['Mis on aastaarvestuse tulemus?',t.options.map(kind),t.options.indexOf(r.after),t.why],null,(ok,f)=>{
        f.innerHTML+=lines([['Maks enne annetust',eur(r.taxBefore)],['Maks pärast annetust',eur(r.taxAfter)],['Maks vähenes',eur(r.saving)],['Tasutud maks miinus lõplik maks',kind(r.after)]]);
        if(ok) {
          record('person'+i);f.innerHTML+='<p>'+P.taxpayers.filter((_,k)=>state['person'+k]).length+' / 5 lahendatud</p>';
          if(i<4){f.innerHTML+=btn('nextperson','Järgmine juhtum →',true);click(f,'nextperson',()=>{single(area,`[data-do="tab${i+1}"]`).click();area.scrollIntoView({block:'start'});});}
        }
      });
    });
  }
  function finalExam(h) {
    let n=0,score=0,missed=[];
    h.innerHTML=`${link('','← Avaleht','w-textlink')}<header class="w-heading"><div class="ac-kicker">Lõpueksam · 10 olukorda</div><h1>Kas teeksid sama otsuse oma rahaga?</h1><p>Esimene vastus läheb arvesse. Paranda eksimus enne järgmist küsimust. Lõpus näed, mida tasub veel läbi proovida.</p></header><div class="w-card" id="wExam"></div>`;
    const area=single(h,'#wExam');
    function show(){
      const entry=C.exam[n];
      if(!entry) {
        record('exam',score);
        area.innerHTML=`<h2>${score} / ${C.exam.length} esimesel katsel</h2>`+
          (missed.length?'<p>Korda just neid teemasid.</p><div class="w-actions">'+[...new Set(missed)].map(id=>link(id,get(id)[1])).join('')+'</div>':'<p>Kõik vastused olid õiged. Proovi nüüd muuta maja eelarvet ja põhjenda, mida muudaksid oma esimese kliendipakkumise juures.</p>')+
          `<div class="w-actions">${btn('resetexam','Uus katse',true)}${link('maja','Vaata majaplaani')}</div>`;
        click(area,'resetexam',()=>{n=score=0;missed=[];show();});return;
      }
      check(area,entry.slice(1),null,(ok,f,first)=>{
        if(first){if(ok)score++;else missed.push(entry[0]);}
        if(ok){f.innerHTML+=btn('next',n===9?'Näita tulemust':'Järgmine otsus →',true);click(f,'next',()=>{n++;show();area.scrollIntoView({block:'start'});const b=single(area,'button');if(b)b.focus({preventScroll:true});});}
      },{label:`Ülesanne ${n+1} / 10 · ${get(entry[0])[3]}`});
    }
    show();
  }
  function adLab(h) {
    h.innerHTML=section('Milline reklaam töötab?',`<p>Kontserdi müügitulemused on välja mõeldud. Vali enne arvutuskäiku vastus.</p><div id="ads"></div>`);
    const host=single(h,'#ads');
    tabs(host,['Ostjad','Kasum','Katse','Maksevorm'],(p,i)=>{
      const c=P.campaigns[i];
      p.innerHTML=`<h3>${c.title}</h3><p>${c.line}</p><div class="w-pair">${c.data.map(([a,b],j)=>`<article><b>${j?'B':'A'}</b>${lines([[c.labels[0],a],[c.labels[1],b+['%',' €','',''][i]]])}</article>`).join('')}</div><div id="adcheck"></div>`;
      check(single(p,'#adcheck'),['Mida järeldad?',c.options,c.answer,c.why],null,(ok,f)=>{
        f.innerHTML+=bars(P.campaign(c).map((obj,j)=>[(j?'B':'A')+' · '+obj.formula,obj.value,obj.value+' '+c.unit]));
        if(ok&&i<3){f.innerHTML+=btn('adnext','Järgmine valik →',true);click(f,'adnext',()=>{single(host,`[data-do="tab${i+1}"]`).click();host.scrollIntoView({block:'start'});});}
      });
    });
  }
  function gigLab(h) {
    h.innerHTML=section('Täida saal ja kata kulud',`<p>Kolm õhtut Tartus. Piletihind, reklaam ja huviliste arv on mudeli eeldused. Kontserdil on 60 kohta. Siin jätame maksud kõrvale.</p><div id="gig"></div>`);
    const host=single(h,'#gig');
    tabs(host,P.concerts.map(c=>c.title),(p,i)=>{
      const c=P.concerts[i],o={price:8,ad:0};
      p.innerHTML=`<p>${c.lead}</p><b>Eesmärk on vähemalt ${c.minPeople} kuulajat ja ${money(c.minProfit)} kasumit.</b>
        <div class="w-gig"><div id="seats"></div><div><label>Piletihind <b id="gigPrice"></b><input type="range" min="6" max="24" step="1" value="8" aria-label="Piletihind"></label>${i?chips([[0,'0 €'],[40,'40 €'],[90,'90 €']]):''}<div id="gigResult" aria-live="polite"></div></div></div>
        <div class="w-actions">${btn('try','Kinnita valik',true)}${btn('showBest','Võrdle parima tulemusega')}</div><div id="gigFeedback" role="status"></div>
        ${more('Kuidas huviliste arv muutub?',`<p>Iga euro võrra kallim pilet vähendab huviliste arvu ${c.slope} võrra. Selles mudelis on huvilisi ${c.intercept} − ${c.slope} × piletihind${i?' ja reklaam lisab kas '+c.ads[1]+' või '+c.ads[2]+' huvilist':''}. Müüa saab kuni 60 piletit.</p>`)}`;
      const f=single(p,'#gigFeedback'),value=()=>P.concert(i,o.price,o.ad);
      function update(){
        const r=value();
        single(p,'#seats').innerHTML=stage(r.seats,i===1);single(p,'#gigPrice').textContent=money(o.price);
        single(p,'#gigResult').innerHTML=lines([['Müüdud kohti',r.seats+' / 60'],['Käive',money(r.turnover)],['Kulud',money(r.costs)],['Kasum',money(r.profit)]]);
        f.innerHTML='';
      }
      single(p,'input').oninput=e=>{o.price=e.target.valueAsNumber;update();};
      if(i)P.budgets.forEach(b=>click(p,b,()=>{o.ad=b;all(p,'.w-selector button').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.do===b));update();}));
      click(p,'try',()=>{
        const r=value();
        f.innerHTML=explain(r.goal?'Mõlemad eesmärgid täidetud!':r.seats<c.minPeople?'Kuulajaid on veel vähe.':'Kasum jääb sihist alla.',`Praeguse hinnaga on kulude katmiseks vaja ${r.cover} piletit. ${c.takeaway}`);
        if(r.goal&&i<2){f.innerHTML+=btn('concertnext','Järgmine õhtu →');click(f,'concertnext',()=>{single(host,`[data-do="tab${i+1}"]`).click();host.scrollIntoView({block:'start'});});}
      });
      click(p,'showBest',()=>{
        const best=P.options(i).filter(x=>x.goal).sort((a,b)=>b.profit-a.profit)[0];
        f.innerHTML=explain('Suurim kasum, kui kuulajaid peab olema vähemalt '+c.minPeople,`${money(best.price)} pilet ja ${money(best.ad)} reklaami annavad ${best.seats} müüki ning ${money(best.profit)} kasumit. ${c.takeaway}`);
      });
      update();
    });
  }
  function sidebar(main,id) {
    const nav=document.getElementById('acSidebar');
    const oldCourse=root.localAcademy?'https://kaalebhumal.github.io/f5304787c7/#/courses':'#/courses';
    nav.innerHTML=`<div class="w-navmain">${[['','home','Avaleht'],['maja','show','Minu majaplaan'],['algus','flash','Esimene klient'],['firma','tax','Minu OÜ'],['teemad','book','16 alusteadmist'],['proov','exam','Lõpueksam']].map(([key,svg,t])=>`<a href="${href(key)}" ${id===key?'aria-current="page"':''}>${icon(svg,18)}${t}</a>`).join('')}</div>
      <div class="w-navmore"><small>Harjutused</small>${route.slice(3).map(([k,t],i)=>`<a href="${href(k)}" ${id===k?'aria-current="page"':''}>${t}</a>`).join('')}</div>
      <div class="w-navfoot"><b>Õpitee <span data-wdone></span></b><div class="w-track"><div data-wbar></div></div>
      <a href="${oldCourse}">Ingliskeelsed loengud ↗</a></div>`;
    nav.hidden=false;
    nav.onclick=e=>{if(e.target.closest('a'))document.body.setAttribute('data-rail','closed');};
    document.querySelector('#wordmark').innerHTML=`<a href="${href('')}">${icon('logo',27)}Majandusakadeemia</a>`;
    const item=get(id),t=item?item[1]:({teemad:'16 alusteadmist',proov:'Lõpueksam',reklaam:'Reklaamikatse',lisamang:'Kontserdimäng',eksam:'Aluste test'}[id]||D.lessons.find(l=>l.id===id)?.title||'Õpitee');
    document.querySelector('#crumb').innerHTML=`<a href="${href('')}">Majandusakadeemia</a> <span> / ${t}</span>`;
    document.title=t+' · Majandusakadeemia';
    document.querySelector('#themeBtn').setAttribute('aria-label','Hele või tume vaade');
    document.querySelector('#railToggle').setAttribute('aria-label','Õpitee menüü');
    progress();
  }
  function warmup(h,l) {
    const intro=single(h,'.ac-hero');
    if(!intro)return;
    const div=document.createElement('section');div.className='w-card w-before';intro.after(div);
    check(div,P.warmups[l.id],null,null,{label:'Enne lugemist · tee oma valik'});
  }
  const modules={maja:houseLab,algus:startLab,firma:firmLab,pank:bankLab,raha:growthLab,votted:capitalLab,kool:schoolLab,maailm:worldLab,tulu:taxLab};
  function render(h,id) {
    sidebar(h,id);
    if(!id)landing(h);
    else if(id==='proov')finalExam(h);
    else if(id==='lisamang'||id==='reklaam'){
      h.innerHTML=`<div class="w-actions">${link('','← Avaleht')}${link(id==='lisamang'?'reklaam':'lisamang',id==='lisamang'?'Reklaamikatse':'Kontserdimäng')}</div><div id="extra"></div>`;
      (id==='lisamang'?gigLab:adLab)(single(h,'#extra'));
    } else if(get(id)){
      const item=get(id),i=route.indexOf(item),[k,t,intro,group,keys]=item;
      h.innerHTML=`<div class="w-work"><div class="w-between">${link('','← Avaleht','w-textlink')}<small>${pad(i+1)} / 09</small></div>
      <header class="w-heading"><div class="ac-kicker">${group}</div><h1>${t}</h1><p>${intro}</p></header><div id="wBody"></div>
      <section id="wTest" class="w-card"></section>${sources(keys)}
      <nav class="w-between w-end">${link(i?route[i-1][0]:'','← Tagasi')}${link(i===8?'proov':route[i+1][0],i===8?'Lõpueksam →':route[i+1][1]+' →','ac-button ac-primary')}</nav></div>`;
      modules[id](single(h,'#wBody'));check(single(h,'#wTest'),C.checks[id],id);
    }else return false;
    h.insertAdjacentHTML('beforeend',`<footer class="w-foot"><span>Majandusakadeemia · 2026</span><span id="wPrivacy">Arvusid ei salvestata. Tehtud harjutuste märgid jäävad sellesse brauserisse.</span></footer>`);
    return true;
  }
  root.WealthAcademy={render,warmup};

})(window);
