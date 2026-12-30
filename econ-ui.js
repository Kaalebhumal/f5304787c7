/* Pedagogical tools for the statistics and econometrics chapters. */
(function(){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=x=>x.toLocaleString('et-EE',{maximumFractionDigits:2});
const prose=s=>String(s).split(/\n\s*\n/).map(x=>'<p>'+esc(x)+'</p>').join('');
const table=(rows,caption='')=>!rows?.length?'':'<figure class="ec-data"><div tabindex="0" role="region" aria-label="Andmetabel"><table><thead><tr>'+rows[0].map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.slice(1).map(row=>'<tr><th scope="row">'+esc(row[0])+'</th>'+row.slice(1).map((x,i)=>'<td data-label="'+esc(rows[0][i+1])+'"><span>'+esc(x)+'</span></td>').join('')+'</tr>').join('')+'</tbody></table></div>'+(caption?'<figcaption>'+esc(caption)+'</figcaption>':'')+'</figure>';
const mix=p=>({phone:p,desktop:1000-p,fromPhone:p*.03,fromDesktop:(1000-p)*.11,total:p*.03+(1000-p)*.11});
function mixer(host){
 host.innerHTML=`<aside class="ec-lab" aria-label="Külastuste jaotuse katse">
 <div class="ac-kicker">Proovi ise · 1000 külastust</div><h3>Kui palju loeb see, kust ostja tuleb?</h3>
 <p>Jätame ostumäärad aprilli tasemele. Arvutis lõpeb ostuga 11 ja telefonis 3 külastust sajast. Muuda ainult seda, kui palju tullakse telefonist.</p>
 <label for="ec-phone">Telefonist tulnud külastusi <output id="ec-p" for="ec-phone"></output></label>
 <input id="ec-phone" type="range" min="0" max="1000" step="100" value="500">
 <div class="ec-presets"><button data-phone="100">Märtsi jaotus</button><button data-phone="500">Pooleks</button><button data-phone="900">Aprilli jaotus</button></div>
 <div id="ec-mix-out" aria-live="polite"></div></aside>`;
 const slider=host.querySelector('input'),out=host.querySelector('#ec-mix-out');
 function draw(){
  const m=mix(+slider.value);
  host.querySelector('#ec-p').textContent=m.phone+' / 1000';
  host.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.phone===m.phone)));
  out.innerHTML=`<div class="ec-stack" aria-hidden="true"><i style="width:${m.desktop/10}%"></i></div>
  <div class="ec-label"><span>Arvuti · ${m.desktop}</span><span>Telefon · ${m.phone}</span></div>
  <p>Arvutist ${m.desktop} × 11% = <b>${fmt(m.fromDesktop)}</b> tellimust<br>Telefonist ${m.phone} × 3% = <b>${fmt(m.fromPhone)}</b> tellimust</p>
  <strong>${fmt(m.total)} tellimust · ostumäär ${fmt(m.total/10)}%</strong>
  <p>${m.phone===500?'See ongi lihtkeskmise 7% eeldus. Nüüd vali aprilli jaotus.':m.phone===900?'See annab aprilli 38 tellimust. Vali nüüd märtsi jaotus. Kas ostumäär ületab märtsi tegelikku tulemust 9,2%?':m.phone===100?'Sama jaotusega oleks aprillis tulnud 102 tellimust. Märtsis oli neid 92. Kümme rohkem, kuigi tegelik tellimuste arv vähenes.':'Võrdle kaht kõrvutist asendit. Kui sajast arvutikülastusest saavad telefonikülastused, väheneb tellimuste arv kaheksa võrra.'}</p>`;
 }
 slider.oninput=draw;host.querySelectorAll('button').forEach(b=>b.onclick=()=>{slider.value=b.dataset.phone;draw();});draw();
}
const xy=[14,14,19,24,24];
function fitted(b){
 const a=19-3*b,points=xy.map((y,i)=>({x:i+1,y,yhat:a+b*(i+1),resid:y-a-b*(i+1)}));
 const sse=points.reduce((s,p)=>s+p.resid**2,0);
 return {a,b,sse,r2:1-sse/100,points};
}
function download(host,name,data,type){
 const url=URL.createObjectURL(new Blob([data],{type:type+';charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download=name;host.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),20000);
}
function fitLab(host){
 host.innerHTML=`<aside class="ec-lab"><div class="ac-kicker">Vähimruutude katse</div><h3>Otsi viie punkti vahele sobiv sirge</h3>
 <p>Iga punkt on üks nädal. Sirge läbib alati keskmist punkti (3, 19). Nii valime iga kalde jaoks parima vabaliikme. Katkendjoon näitab, kui palju tegelik tulemus sirgest erineb. Püüa saada jääkide ruutude summa võimalikult väikeseks.</p>
 <div id="ec-chart"></div>
 <label for="ec-b">Kalle · tellimusi 100 € kohta <output for="ec-b"></output></label>
 <input type="range" min="0" max="6" step="0.1" value="1" id="ec-b">
 <div id="ec-fit" aria-live="polite"></div>
 <div class="ec-presets"><button id="ec-flat">Ainult keskmine</button><button id="ec-best">Näita parimat sirget</button><button id="ec-csv">Laadi andmed alla (CSV)</button></div></aside>`;
 const s=host.querySelector('input'),chart=host.querySelector('#ec-chart'),out=host.querySelector('#ec-fit');
 function draw(){
  const {a,b,sse,r2,points}=fitted(+s.value),x=i=>52+(i-1)*100,y=v=>224-6.5*v;
  host.querySelector('output').textContent=fmt(b);
  chart.innerHTML=`<svg role="img" aria-label="Reklaamikulu ja tellimused. Sirge kalle ${fmt(b)}, jääkide ruutude summa ${fmt(sse)}." viewBox="0 0 510 280" class="ec-svg">
  <text x="12" y="16">Tellimusi</text>
  ${[5,10,15,20,25,30].map(v=>`<path d="M44 ${y(v)}H470" stroke="currentColor" opacity=".18"/><text x="34" y="${y(v)+5}" text-anchor="end">${v}</text>`).join('')}
  <path d="M52 ${y(a+b)}L452 ${y(a+5*b)}" stroke="var(--ac-green)" stroke-width="3"/>
  ${points.map(p=>`<path d="M${x(p.x)} ${y(p.y)}V${y(p.yhat)}" stroke="#c4772a" stroke-dasharray="4 3" stroke-width="3"/><circle cx="${x(p.x)}" cy="${y(p.y)}" r="5" fill="currentColor"/><text x="${x(p.x)}" y="235" text-anchor="middle">${p.x*100}</text>`).join('')}
  <text x="250" y="270" text-anchor="middle">Reklaamikulu nädalas (€)</text></svg>`;
  out.innerHTML=`<strong>ŷ = ${fmt(a)} + ${fmt(b)}x</strong><p>Jääkide ruutude summa <b>${fmt(sse)}</b> · R² = ${fmt(r2)}</p>
  <p>${b===3?'Leidsid miinimumi. Sirge eksib ka nüüd, kuid ükski teine sirge ei anna väiksemat jääkide ruutude summat.':b===0?'Kõigi viie nädala prognoos on 19 tellimust. See on võrdluspunkt.':'Proovi muuta kallet ühe sammu võrra. Kas ruutude summa kahanes või kasvas?'}</p>`;
 }
 s.oninput=draw;host.querySelector('#ec-best').onclick=()=>{s.value=3;draw();};host.querySelector('#ec-flat').onclick=()=>{s.value=0;draw();};
 host.querySelector('#ec-csv').onclick=()=>download(host,'puiduring.csv','week,advertising_100_eur,orders\r\n'+xy.map((v,i)=>'ABCDE'[i]+','+(i+1)+','+v).join('\r\n'),'text/csv');draw();
}
function book(l){
 const parts=l.sections||l.parts.map(([title,text,table,caption,widget])=>({title,paragraphs:[text],table,caption,widget}));
 return (l.lead?prose(l.lead):'')+parts.map((p,i)=>`<section><h2>${esc(p.title)}</h2>${p.paragraphs.map(prose).join('')}${table(p.table,p.caption)}${p.formula?'<div class="ec-math">'+esc(p.formula)+'</div>':''}${p.caption&&!p.table?prose(p.caption):''}${p.widget==='mix'?'<div data-mixer></div>':''}${l.slug==='econ-2'&&i===parts.length-1?'<div data-fitlab></div>':''}</section>`).join('');
}
function mount(h){
 const m=h.querySelector('[data-mixer]'),f=h.querySelector('[data-fitlab]');if(m)mixer(m);if(f)fitLab(f);
}
window.EconTools={book,mount,prose,table,mix,fitted,download};
})();

(function(){
'use strict';
const data=[[1,14],[2,14],[3,17],[1,12],[2,16],[3,17],[3,23],[4,23],[5,26],[3,21],[4,25],[5,26]].map(([x,y],i)=>({x,y,z:i<6?0:1}));
function contrast(rows,adjusted){
 const average=(d,k)=>d.reduce((sum,r)=>sum+r[k],0)/d.length;
 const transformed=rows.map(r=>{
  const group=adjusted?rows.filter(q=>q.z===r.z):rows;
  return {x:r.x-average(group,'x'),y:r.y-average(group,'y')};
 });
 const xx=transformed.reduce((s,r)=>s+r.x*r.x,0),xy=transformed.reduce((s,r)=>s+r.x*r.y,0);
 return {xx,xy,slope:xy/xx};
}
const script=`# Run with Python 3 in the same folder as puiduring-12.csv
import csv
from pathlib import Path
from statistics import mean

with Path(__file__).with_name("puiduring-12.csv").open(encoding="utf-8-sig") as src:
    rows = list(csv.DictReader(src))

def fit(adjust):
    xx = xy = 0
    for row in rows:
        group = [r for r in rows if not adjust or r["holiday"] == row["holiday"]]
        dx = float(row["ad100"]) - mean(float(r["ad100"]) for r in group)
        dy = float(row["orders"]) - mean(float(r["orders"]) for r in group)
        xx += dx * dx
        xy += dx * dy
    slope = xy / xx
    print("Hooaeg arvesse võetud", adjust, "Sxx", xx, "Sxy", xy)
    print("Kalle", slope, "Kate miinus reklaam, eurodes", slope * 40 - 100)
fit(False)
fit(True)
`;
function practical(h,{a,btn,header,reads}){
 const {table,download}=window.EconTools;
 h.innerHTML=`<article class="u-article">${a('okonomeetria','← Ökonomeetria')}
 ${header('Iseseisev andmepraktikum · 60–90 min','Kas suurendaksid Puiduringi reklaamikulu?', 'Sõber näitab sulle 12 uue nädala tulemusi. Sinu ülesanne on kontrollida, kas kalendrit arvestades muutub ka sinu soovitus.')}
 <p>Need on uued õppeandmed. Üks rida vastab ühele nädalale. Pood teenib enne reklaamikulu ühelt tellimuselt 40 €. Plaanis on kulutada järgmisel tavalisel nädalal 200 euro asemel 300 eurot. Kirjuta enne arvutamist üles, mitu lisatellimust peab see keskmiselt tooma, et lisakulu kataks ennast.</p>
 ${table([['Nädal','Kingihooaeg','Reklaam','Tellimusi'],...data.map((r,i)=>[i+1,r.z?'Jah':'Ei',r.x*100+' €',r.y])],'CSV-failis on week nädala number, holiday hooaja tunnus (1 = jah), ad100 reklaamikulu sadades eurodes ja orders tasutud tellimuste arv.')}
 <div class="ec-presets"><button id="ec-data12">Laadi 12 nädalat alla (CSV)</button><button id="ec-code">Laadi kontrollarvutus alla (Python)</button></div>
 <section><h2>1. Arvuta kalle kogu tabeli põhjal</h2><p>Ava tabel oma arvutustabelis. Leia reklaamikulu ja tellimuste keskmised. Lahuta igal real kummastki näitajast selle keskmine. Korruta ühe rea kaks kõrvalekallet omavahel ja liida korrutised kokku. Jaga see summa reklaamikulu kõrvalekallete ruutude summaga. Kui jäid hätta, korda ${a('econ-2','sirge leidmist viie nädala näitel')}.</p>
 <h2>2. Võrdle ainult sarnaseid nädalaid</h2><p>Tee sama arvutus uuesti. Lahuta nüüd esimese kuue rea väärtustest ainult esimese kuue nädala keskmised ja viimastest ülejäänud kuue keskmised. Seejärel liida korrutised ja ruudud üle kõigi 12 rea. See annab ${a('econ-4','hooaja tunnusega mudeli')} ühise kalde.</p>
 <form id="ec-check" class="ec-lab"><label for="ec-raw">Esimene kalle (tellimusi 100 € kohta)</label><input id="ec-raw" inputmode="decimal" required><label for="ec-adj">Hooaega arvestav kalle</label><input id="ec-adj" inputmode="decimal" required><button class="ac-primary" type="submit">Kontrolli arvutust</button><p id="ec-fb" role="status"></p></form>
 <h2>3. Koosta omanikule põhjendatud soovitus</h2><p>Kirjuta omaette kuni 150 sõnaga, mida kummagi tulemuse põhjal teeksid. Miks võis kingihooaeg mõjutada nii reklaamikulu kui ka tellimusi? Milline veel mõõtmata põhjus võiks otsust muuta? Paku välja üks võrdlus, mis lubaks hinnata reklaami mõju.</p>
 <details class="w-src"><summary>Võrdle oma tulemust ja põhjendust</summary><p>Kogu tabeli keskmised on 3 ja 19,5. Kalle on 70 ÷ 20 = 3,5. Selle järgi jääks 100 euro peale 3,5 × 40 − 100 = 40 eurot üle, kui seos kirjeldaks lisakulu mõju.</p>
 <p>Tavalisel ajal on keskmised 2 ja 15, kingihooajal 4 ja 24. Rühmasisene kalle on 16 ÷ 8 = 2. Nüüd annaks sama tehe 2 × 40 − 100 = −20 eurot. Tasuvuspiir on 2,5 tellimust. Hooajal, mil ostetakse niigi rohkem, kulutas pood ka rohkem reklaamile. Kahe perioodi segamine suurendas esimest hinnangut.</p>
 <p>Ma ei suurendaks eelarvet veel püsivalt. Ka hooaja sees võib pood valida suurema eelarve just allahindlusega nädalatel. Mõju mõõtmiseks jagaksin võrreldavad müügipiirkonnad juhuslikult kahe eelarve vahel, hoiaksin hinnad samad ja jälgiksin, kas piirkondade kliendid näevad üksteise reklaame.</p>
 <p>Kui sul on Python 3, jäta mõlemad allalaaditud failid samasse kausta ja käivita seal <code>python3 puiduring.py</code>. Proovi failikoopias, kuidas muutub kalle, kui viimasel nädalal tellitakse viis lauda rohkem. Selgita, miks üks nädal võib väikest valimit nii palju mõjutada.</p></details>
 </section>
 <section><h2>Järgmine samm päris andmetega</h2><p>CORE Econi kolmandas andmeprojektis uuritakse, mis sai jookide hindadest pärast suhkrumaksu kehtestamist Berkeleys. Kasuta õpiku tabelit ning võrdle hinnamuutust maksustatud linnas ja võrdluspiirkonnas. Enne järeldust kontrolli, kas hinnad liikusid enne maksu sarnaselt. Kui andmestikust selleks ei piisa, selgita, milliseid varasemaid andmeid vajaksid.</p>
 ${reads([['CORE Econ · Doing Economics, projekt 3','https://books.core-econ.org/doing-economics/book/text/03-01.html']])}</section>
 <div class="w-actions">${a('econ-7','Korda võrdlusrühma valimist')}${btn('moodul-4','IV moodul →',true)}</div></article>`;
 const q=id=>h.querySelector('#ec-'+id);
 q('data12').onclick=()=>download(h,'puiduring-12.csv','week,holiday,ad100,orders\r\n'+data.map((r,i)=>[i+1,r.z,r.x,r.y].join(',')).join('\r\n'),'text/csv');
 q('code').onclick=()=>download(h,'puiduring.py',script,'text/plain');
 q('check').onsubmit=evt=>{
  evt.preventDefault();const n=id=>Number(q(id).value.trim().replace(',','.'));
  q('fb').textContent=n('raw')!==contrast(data,false).slope?'Kontrolli esimest kallet. Kas kasutasid reklaamikulu sadades eurodes ja lahutasid kõigi 12 nädala keskmise?':n('adj')!==contrast(data,true).slope?'Esimene kalle on õige. Teises arvutuses peaks tavaperioodi reklaamikulu keskmine olema 2 ja kingihooajal 4.':'Mõlemad kalded on õiged. Kummal pool tasuvuspiiri need asuvad?';
 };
}
Object.assign(window.EconTools,{practical,contrast,data,script});
})();
