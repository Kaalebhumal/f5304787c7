window.makeAcademyDepth=function initDepth({e,a,btn,href,header,reads,num,unit,terms,courses,all,modelState,store,done}){
 const order=['alused','andmed','klient','intervjuu','matemaatika','mikro','arvestus','pakkumine','turud','mootmine','turundus','econometrics','makro','rahandus','finants','juhtimine','avalik','maailm','strateegia','uurimus'];
 const disciplines=['Alternatiivkulu','Piiranguga optimum','Kihitatud valim','Kvalitatiivne analüüs','Lineaarne optimeerimine','Tarbija heaolu','Rahavood','Hinnastamine','Cournot’ mudel','Katse tasuvus','Statistiline järeldamine','Mitmene regressioon','Kasvumudel','Reaalintress','Investeerimisotsus','Organisatsioon ja stiimulid','Avalik valik','Rahvusvaheline kaubandus','Teabe väärtus','Eesti andmed'];
 const cases=order.map((key,i)=>({...window.ACADEMY_DEPTH[key],key,slug:'seminar-'+(i+1),n:i,term:Math.floor(i/4),tag:disciplines[i]}));
 const group=i=>cases.filter(c=>c.term===i);
 const bridge={intervjuu:'klient',matemaatika:'andmed',econometrics:'mootmine',juhtimine:'arvestus',uurimus:'makro'};
 const table=t=>`<div class="d-table" role="region" aria-label="Juhtumi andmed" tabindex="0"><table><thead><tr>${t[0].map(v=>`<th scope="col">${e(v)}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map(r=>`<tr><th scope="row">${e(r[0])}</th>${r.slice(1).map(v=>`<td>${e(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 function strip(i,marketing=false){
  return `<section class="d-seminars"><div class="ac-kicker">Seminarid · ${unit(i)}</div>${group(i).filter(c=>!marketing||['klient','pakkumine','turundus','strateegia'].includes(c.key)).map(c=>`<a href="${href(c.slug)}" class="d-link"><span data-seminar="${c.n}">${num(c.n+1)}</span><div><b>${e(c.title)}</b><small>${e(c.tag)} · ${c.time} min</small></div><i aria-hidden="true">→</i></a>`).join('')}</section>`;
 }
 function index(h){
  h.innerHTML=header('20 seminari · 40 arvutust','Seminarid','Lahenda juhtum oma arvutuskäiguga. Seejärel otsusta, kas sinu järeldus peab vastu ka siis, kui muudad üht eeldust. Ajakulu sisaldab lugemist ja kirjalikku põhjendust.')+
  `<div class="d-band"><div><b>Arvutused lahendatud <span data-dcount></span></b><small>Otsuse põhjendust saad hinnata kolme kriteeriumi järgi.</small></div>${a('opijuhis','Kuidas õppida?')}</div>`+
  terms.map((t,i)=>`<div class="u-rule"><h2>${t[0]}</h2>${a('moodul-'+(i+1),'Põhitunnid →')}</div>${strip(i)}`).join('')+`<div class="w-actions">${btn('projekt','Tee uurimisprojekt →',true)}</div>`;
 }
 function open(h,c){
  const before=all[12*c.term+11],first=c.n%4===0,last=c.n%4===3,base=bridge[c.key]||c.key;
  const concept=courses.find(k=>k.id===base);
  h.innerHTML=`<article class="u-article" data-case="${e(c.key)}">
   <nav class="w-between">${a('seminarid','← Kõik seminarid')}<small>${c.n+1} / 20</small></nav>
   ${header('Seminar '+num(c.n+1)+' · '+c.tag+' · '+c.time+' min',c.title,c.lead)}
   <p class="ac-small">Eelteadmised · ${a(base+'-1',concept.title)}</p>
   ${table(c.table)}
   <p class="ac-small">${c.key==='uurimus'?'Allikad leiad seminari lõpust.':'Õppejuhtumis on kasutatud näidisandmeid.'}</p>
   ${c.sections.map(([t,p])=>`<section><h2>${e(t)}</h2><p>${e(p)}</p></section>`).join('')}
   <section class="w-card u-task"><div class="ac-kicker">Iseseisev lahendus</div><h2>Sinu arvutuskäik</h2><p>${e(c.task)}</p>
   ${c.checks.map(([q,v,tol,u,why],i)=>`<form data-check="${i}"><label for="case-${i}">${i+1}. ${e(q)} (${e(u)})</label><div class="u-form"><input id="case-${i}" required autocomplete="off" type="text" inputmode="${v<0?'text':'decimal'}" placeholder="Sisesta arv" maxlength="24"><button type="submit" class="ac-primary">Kontrolli</button></div><div role="status" data-check-result></div><details><summary>Vaata lahenduskäiku</summary><p>${e(why)}</p></details></form>`).join('')}
   <p class="ac-small" role="status" data-case-status="${c.n}"></p></section>
   ${c.key==='econometrics'?'<details class="w-src d-lab"><summary>Katseta regressiooniga ja laadi andmed alla</summary><div id="d-regression"></div></details>':''}
   <section class="u-practice"><div class="ac-kicker">Otsuse kaitsmine</div><h3>${e(c.defend)}</h3>
   <label for="case-note">Sinu väide, tõend ja tugevaim vastuväide</label><textarea id="case-note" maxlength="6000"></textarea><small id="case-saved">See tekst jääb ainult siia brauserisse.</small>
   <details><summary>Võrdle põhjendust ja hinda ennast</summary><p>${e(c.model)}</p><p>Anna iga tõendatud väite eest üks punkt. Kui mõni jääb puudu, täienda vastust.</p><ol>${c.criteria.map(v=>`<li>${e(v)}</li>`).join('')}</ol></details>
   <button id="case-download">Salvesta põhjendus (.txt)</button></section>
   <section><h2>Loe edasi</h2>${reads(c.reading)}</section>
   <nav class="w-between w-end">${a(first?before.slug:cases[c.n-1].slug,'← Tagasi')}${btn(last?'test-'+(c.term+1):cases[c.n+1].slug,last?'Mooduli kontrolltöö →':'Järgmine seminar →',true)}</nav>
   </article>`;
  const note=h.querySelector('#case-note'),k='note-'+c.slug;note.value=modelState[k]||'';
  note.oninput=()=>{store(k,note.value);h.querySelector('#case-saved').textContent='Põhjenduse saad eraldi tekstifailina alla laadida.';};
  h.querySelector('#case-download').onclick=()=>{
   const title=c.title+'\n\n'+c.defend+'\n\n'+note.value+'\n\n'+c.criteria.join('\n');
   const url=URL.createObjectURL(new Blob([title],{type:'text/plain;charset=utf-8'})),link=document.createElement('a');
   link.href=url;link.download=c.slug+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),12000);
  };
  h.querySelectorAll('form[data-check]').forEach((f,i)=>{
   const key=c.slug+(i?'-q':'-c'),[,v,tol,,why]=c.checks[i],result=f.querySelector('[data-check-result]');
   f.onsubmit=evt=>{
    evt.preventDefault();
    const raw=f.querySelector('input').value.trim().replace(/[\s\u00a0]/g,'').replace(',','.').replace('−','-');
    const numeric=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw);
    const ok=numeric&&Math.abs(Number(raw)-v)<=tol+1e-10;
    if(ok)store(key,true);
    result.innerHTML=`<p class="u-feedback${ok?'':' u-try'}">${ok?'Õige. '+e(why):numeric?'Vaata üle eeldused, ühikud ja arvutuse märk. Ümarda alles lõpus.':'Sisesta vastus arvuna.'}</p>`;
   };
  });
  if(c.key==='econometrics'&&window.academyRegression)window.academyRegression(h.querySelector('#d-regression'));
 }
 function update(){
  document.querySelectorAll('[data-dcount]').forEach(el=>el.textContent=cases.filter(done).length+' / '+cases.length);
  document.querySelectorAll('[data-seminar]').forEach(el=>{
   const c=cases[+el.dataset.seminar];
   el.classList.toggle('d-done',done(c));el.textContent=done(c)?'✓':num(c.n+1);
  });
  document.querySelectorAll('[data-case-status]').forEach(el=>{
   const c=cases[+el.dataset.caseStatus];
   el.textContent=done(c)?'✓ Mõlemad arvutused on tehtud. Põhjenda nüüd oma otsust.':'Seminari arvutused lähevad kirja, kui mõlemad vastused on õiged.';
   el.parentElement.querySelectorAll('[data-check-result]').forEach((field,i)=>{
    if(!field.textContent&&modelState[c.slug+(i?'-q':'-c')])field.textContent='✓ Varem õigesti lahendatud.';
   });
  });
 }
 function guide(h){
  const stages=[
   ['Kliendi valik','Võrdle võimalusi sama ressursi piires. Erista inimese tegelikku käitumist tema seletusest.','Koosta intervjuu kava, kodeeri vastused ja selgita, millist ostjate rühma sinu valim ei esinda.'],
   ['Hind ja tootmine','Tuleta sobiv hind ning arvuta, millal tootmisvõimsuse lisamine end tasub.','Esita kuluarvestus ja rahavoog eraldi. Kontrolli, kas sinu lahend mahub eelarvesse.'],
   ['Põhjuslik mõju','Arvuta müügi muutus koos määramatusega. Võrdle juhuslikku katset vaatlusuuringuga.','Koosta korduvkasutatav andmetabel. Kaitse võrdlusrühma valikut ja näita, kuidas üks vaatlus võib järeldust pöörata.'],
   ['Kapital ja juhtimine','Ühenda majandustsükkel, inflatsioon, investeerimisotsus ja inimeste motivatsioon.','Võrdle kahte rahastamisplaani vähemalt kolmes stsenaariumis. Näita, kuidas tulemustasu muudaks müüja valikuid.'],
   ['Majanduspoliitika ja turuvalik','Küsi, kes otsusest võidab, kes kaotab ja kuidas muutuvad stiimulid.','Kirjuta otsus kahe turu kohta. Kaitse seda ka siis, kui vahetuskurss või nõudlus liigub teises suunas.']
  ];
  h.innerHTML=`<article class="u-article">${header('Õpijuhis · iseseisev õpe','Kuidas hinnata, kas oskad?','Jõua igas moodulis ühe otsuseni, mida suudad arvude, teooria ja vastuväidete abil kaitsta. Siin on üks võimalik õppimisjärjekord.')}
  <section class="d-band"><div><b>Esimene õhtu · 45 min</b><small>15 min lugemist, 15 min ülesandeid ja 15 min enda näite jaoks. Arvuta näiteks ühe tööpakkumise alternatiivkulu.</small></div>${btn('alused-1','Alusta →',true)}</section>
  <section><h2>Ühe mooduli tööplaan</h2><p>Võta ühes nädalas üks aine. Loe selle neli tundi läbi, kasuta soovitatud õpikupeatükki ja lahenda mõlemad kontrollülesanded ilma lahendust avamata. Järgmisel päeval seleta ühte tulemust oma sõnadega. Kolme aine järel võta kahe nädala jooksul ette neli seminari, mooduli kirjalik töö ja test.</p>
  <p>Pärast kolmandat moodulit võta neli nädalat ökonomeetriaks. Nii kulub viiele moodulile ja ökonomeetriale kokku umbes 29 nädalat. Varu uurimistöö ja praktika jaoks veel vähemalt kuus nädalat. Kui valem jääb võõraks, kuluta üks õppesessioon ainult selle tuletamisele. Ajakava on soovitus.</p></section>
  ${stages.map(([title,goal,proof],i)=>`<section class="w-card"><div class="ac-kicker">${unit(i)} · nädalad ${5*i+1+(i>2?4:0)}–${5*i+5+(i>2?4:0)}</div><h2>${title}</h2><p>${goal}</p><p><strong>Iseseisev töö.</strong> ${proof}</p><div class="w-actions">${a('moodul-'+(i+1),'Tunnid')}${a(group(i)[0].slug,'Seminarid')}${a('test-'+(i+1),'Kontrolltöö')}</div></section>${i===2?'<section class="u-practice"><div class="ac-kicker">Nädalad 16–19</div><h2>Ökonomeetria</h2><p>Alusta e-poe viie nädala müügiaruandest. Igal nädalal loe kaks peatükki, seejärel hinda oma mudelit uute andmetega. Kontrolli, kas soovitus muutub, kui arvestad kingihooaega.</p>'+btn('okonomeetria','Ökonomeetria →',true)+'</section>':''}`).join('')}
  <section class="u-practice"><h2>Kas võid edasi minna?</h2><p>Soovituslik lävend on moodulis 3/4 ja lõputestis 6/8. Seejärel tee ${a('kirjalik','kirjalik lõpueksam')} ja võrdle oma tööd hindamiskriteeriumidega. Nädal hiljem vaheta ühes ülesandes arvud ja eeldus. Kui suudad lahenduse uuesti tuletada ning nimetada tingimuse, mille korral soovitus muutub, oled sammu edasi astunud. Linnuke näitab õiget arvutust või valikvastust. Põhjendust hinda eraldi.</p></section>
  <section><h2>Praktika ja kaitsmine</h2><p>Leia ühe ettevõtte või organisatsiooni otsus, mille uurimiseks on sul luba. Sõnasta tellijaga küsimus, mõõdik ja alternatiiv. Koosta enne tulemuste vaatamist analüüsiplaan. Esita andmed anonüümselt, lisa andmesõnastik, korratav arvutusfail ning 5–8 lehekülje pikkune aruanne koos kirjanduse, jooniste ja piirangutega. Võrdle vähemalt kaht sõltumatut uuringut ja selgita, milline nende eeldus sinu andmetes ei kehti.</p>
  <p>Palu teisel inimesel arvutus algandmetest korrata. Kaitse otsust kümne minutiga. Lase tal valida üks eeldus, mida sa pead kohapeal muutma. Salvesta esialgne tulemus, kriitika ja parandatud versioon. Kui päris tellijat veel pole, alusta Eesti jaekaubanduse juhtumist.</p>${btn('projekt','Ava uurimisprojekt →',true)}</section>
  <section><h2>Võrdlus bakalaureuseõppega</h2><p>Tartu Ülikooli majandusteaduse kraadiõpe kestab kolm aastat ja hõlmab 180 EAP-d. Siin saad harjutada mitut sama oskust. Kursuse maht ja iseseisev tagasiside on väiksemad. Ainuüksi testi tulemus ei näita, kuidas sa kaitseksid lõputööd või lahendaksid kliendi probleemi.</p>
  ${table([['Oskus','Kuidas jätkata pärast akadeemiat?'],['Majandusteooria','Lahenda vahetaseme mikro- ja makroökonoomika pikki tõestus- ja mudelülesandeid.'],['Matemaatika','Süvenda integraale, maatriksalgebrat, mitme muutuja optimeerimist ja dünaamikat.'],['Andmeanalüüs','Korda uuringut R-is või Pythonis. Kontrolli mudeli eeldusi, aegridu, valikunihet ja tundlikkust.'],['Majandusajalugu ja institutsioonid','Võrdle kaht reformi algallikate põhjal ja seosta need õiguskeskkonnaga.'],['Juhtimine ja turundus','Rakenda plaani meeskonnas, mõõda tulemust ja küsi tagasisidet.'],['Uurimistöö','Tee juhendatud iseseisev uurimus ning kaitse tulemusi kriitilise lugeja ees.']])}
  ${reads([['Tartu Ülikool · õppekava ülesehitus','https://majandus.ut.ee/et/sisu/majandusteaduse-oppekava-ulesehitus'],['TalTech · majandusteadus','https://taltech.ee/sisseastuja/bakalaureuseoppe-erialad/rakenduslik-majandusteadus'],['MIT · Economics 14-1','https://catalog.mit.edu/degree-charts/economics-course-14/']])}</section>
  <div class="w-actions">${btn('oppekava','Ava õppekava →',true)}${a('allikad','Õpikud ja allikad')}</div></article>`;
 }
 function written(h){
 const cases=[
  ['Kas ostjate kohta saab järeldusi teha?', 'Stuudio intervjueeris kuut senist püsiklienti. Viis lubasid uue paketi osta. Müügijuht eeldab, et 500 uuest huvilisest ostab samuti viis kuuendikku. Sõnasta hinnatav suurus, too välja kaks veaallikat ja kavanda parem mõõtmine.', 'Hindan nende uute huviliste osakaalu, kes ostavad kindla hinnaga paketi 30 päeva jooksul. Püsiklientide kogemused ja valmisolek võivad erineda uute omadest. Ütlus ei kohusta ostma. Võtan huviliste nimekirjast juhuvalimi, pakun kõigile samu tingimusi ning jälgin tähtaegselt tasutud tellimusi. Arvestan nimetajas ka vastamata jätjaid, kui nad said pakkumise kätte ja ostu on võimalik mõõta.', ['Piiritletud sihtrühm ja periood','Valikunihe','Kavatsuse ja käitumise erinevus','Korratav mõõtmisviis']],
  ['Mis hinnaga müüa?', 'Pakkumiskatse põhjal oletad, et nädalane nõudlus on q = 160 − 4p. Hind p on eurodes. Ühiku muutuvkulu on 10 € ja nädala püsikulu 300 €. Võimsust on kuni 48 tellimuse jaoks. Leia vaba ja piiratud optimum ning kummagi kasum. Eelda, et nõudlus on mudeli piires teada ja hinda saab vabalt valida.', 'Kasum on (p − 10)(160 − 4p) − 300. Tuletis 200 − 8p on null hinnal 25 €. Teine tuletis on −8. Sel hinnal müüksid 60 ühikut ja teeniksid 600 €. Täisvõimsusel saab võtta hinna (160 − 48) / 4 = 28 €. Odavamalt ei saa müüa üle 48 ühiku ning kallimalt hakkab kasum vähenema. Piiratud kasum on 18 × 48 − 300 = 564 €.', ['Kasumifunktsioon','Maksimumi põhjendus','Mõlemad hinnad ja kogused','600 € ja 564 €']],
  ['Kas reklaam tasus ära?', 'Eraldi katse toimus mitme nädala jooksul piisava võimsuse juures. 1000 juhuslikult jaotatud huvilisest said pooled reklaami. Neist ostis 80. Kontrollrühmas ostis 60. Ühe tellimuse kate oli 18 € ja kampaania maksis 300 €. Leia tasuvuslävi, lisakasum ja ostumäärade erinevuse ligikaudne 95% usaldusvahemik. Kasuta sõltumatute osakaalude standardviga.', '16% − 12% = 4 protsendipunkti. Lisakasumi hinnang on (80 − 60) × 18 − 300 = 60 €. Tasuvuslävi on 300 / (18 × 500) = 3,33 protsendipunkti ehk vähemalt 17 lisaostu. Standardviga on √(0,16 × 0,84 / 500 + 0,12 × 0,88 / 500) ≈ 0,02191. Vahemik 0,04 ± 1,96 × 0,02191 ulatub ligikaudu −0,29 kuni 8,29 protsendipunktini. Nii null kui ka tasuvuslävi jäävad vahemikku. Laiendaksin katset enne suurt kulutust.', ['Võrreldav määrade vahe','Lävi ja ümardus','Majanduslik mõju','Usaldusvahemik ja piirang']],
  ['Kas osta uus seade?', 'Seadme hind on täna 400 €. Kahe järgmise aasta lõpus annab see kummalgi aastal 240 € lisaraha. Jääkväärtus on null. Kasuta 10% aastast nõutavat tootlust. Kui nõudlus nõrgeneb, oleks kummagi aasta rahavoog 180 €. Leia mõlemad puhasnüüdisväärtused ning positiivse oodatava väärtuse jaoks vajalik tugevama stsenaariumi tõenäosus.', 'Tugeva nõudluse väärtus on −400 + 240 / 1,1 + 240 / 1,1² = 16,53 €. Nõrga oma on −400 + 180 / 1,1 + 180 / 1,1² = −87,60 €. Kui p on tugeva nõudluse tõenäosus, peab p × 16,53 − (1 − p) × 87,60 olema üle nulli. Täpsete arvudega on piir umbes 84,13%. Kahe rahavoo ühine diskontomäär on siin oletus. Kontrolli, kas risk ja kapitali hind seda toetavad.', ['Õige ajastus','Mõlemad nüüdisväärtused','Tõenäosuslävi','Riski tõlgendus']],
  ['Kelle jaoks on otsus kasulik?', 'Linn kaalub alustavate ettevõtete koolitusele 20 € toetust osaleja kohta. Maksja hind langeks 14 €, pakkuja saaks pärast toetust 6 € rohkem, osalejaid lisanduks 30 ja uus koguarv oleks 130. Ühe lisanduva osaleja väline kasu oleks 12 €. Eelda lineaarset nõudlust ja pakkumist, konkurentsi ning muudest moonutustest vaba algtasakaalu. Arvuta eelarvekulu ja ühiskonna heaolu muutus. Põhjenda, milline eeldus võiks vastuse ümber pöörata.', 'Eelarve kulu on 130 × 20 = 2600 €. Ostjate ülejääk kasvab 14 × (100 + 30 / 2) = 1610 € ja pakkujate oma 6 × (100 + 30 / 2) = 690 €. Pärast kulu jääb −300 €. Väline kasu on 30 × 12 = 360 €, seega netovõit 60 €. Olemasolevatele osalejatele makstav toetus on selles mudelis ülekanne. Halduskulu üle 60 € või keskmine lisakasu alla 10 € osalejalt pööraks tulemuse negatiivseks.', ['Kulu kõigilt osalejatelt','Kahe poole ülejääk','Väliskasu ainult lisandujatelt','Otsuse muutumise tingimus']]
 ];
 h.innerHTML=`<article class="u-article">${header('Kirjalik lõpueksam · 120 min · 20 punkti','Kaitse viit otsust','Kasuta kalkulaatorit või tabelarvutust. Iga juhtum on iseseisev. Kirjuta enne näidisvastuste avamist üles arvutuskäik ja üks põhjus, miks tulemus võib tegelikkuses erineda.')}
 <p>Esimesed neli juhtumit puudutavad näidisettevõtet. Viimases hindad poliitikameedet. Jäta lõppu 15 minutit oma arvutuste kontrolliks.</p>
 ${cases.map(([t,q],i)=>`<section class="w-card"><div class="ac-kicker">Ülesanne ${i+1} · 4 punkti</div><h2>${t}</h2><p>${q}</p><label for="paper-${i}">Sinu lahenduskäik</label><textarea id="paper-${i}" data-paper="${i}" maxlength="7000"></textarea></section>`).join('')}
 <p class="ac-small">Tekst säilib selles brauseris. Laadi töö alla, et saaksid selle anda teisele inimesele hindamiseks.</p>
 <button class="ac-primary" id="paper-download">Salvesta vastused (.txt)</button>
 <details id="paper-key"><summary>Ava alles pärast lahendamist · vastused ja hindamine</summary><p>Iga täidetud kriteerium annab ühe punkti. Soovitan sihiks vähemalt 15 punkti ja igast teemast vähemalt kaks. Palu hindajal kontrollida ka arvutuskäiku.</p>
 ${cases.map(([t,,solution,rubric],i)=>`<section><h3>${t}</h3><p>${solution}</p>${rubric.map(k=>`<label class="paper-score"><input type="checkbox" data-point="${i}"> ${k}</label>`).join('')}</section>`).join('')}<p role="status" id="paper-total"></p></details>
 <div class="w-actions">${a('eksamid','← Kontrolltööd')}${btn('projekt','Jätka uurimusega →',true)}</div></article>`;
 const drafts=Array.from(h.querySelectorAll('[data-paper]'));
 drafts.forEach((v,i)=>{v.value=modelState['memoPaper'+i]||'';v.oninput=()=>store('memoPaper'+i,v.value);});
 const score=()=>{const grades=cases.map((_,i)=>h.querySelectorAll(`[data-point="${i}"]:checked`).length);
  h.querySelector('#paper-total').textContent='Enesehinnang '+grades.reduce((s,n)=>s+n,0)+' / 20 · ülesannete kaupa '+grades.join(' + ');};
 h.querySelector('#paper-key').onchange=score;score();
 h.querySelector('#paper-download').onclick=()=>{
  const text=cases.map(([t,q],i)=>[t,q,drafts[i].value].join('\n\n')).join('\n\n——\n\n');
  const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'})),link=document.createElement('a');
  link.href=url;link.download='majandusakadeemia-kirjalik-eksam.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),12000);
 };
}
 return {cases,group,strip,index,open,update,guide,written};
};
