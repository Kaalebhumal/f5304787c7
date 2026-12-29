/* Fictional stores. Y and all intermediate calculations use hundreds of euros. */
window.academyRegression = function(root) {
  'use strict';
  const example = [[0,0,9],[0,0,11],[0,1,13],[0,1,15],[1,0,17],[1,0,19],[1,1,21],[1,1,23]];
  const task = [[0,0,18],[0,0,20],[0,0,22],[0,1,22],[1,0,30],[1,1,30],[1,1,32],[1,1,34]];
  const sum = a => a.reduce((s,n) => s+n,0);
  const mean = a => sum(a)/a.length;
  const num = (x,k=0) => x.toFixed(k).replace('.',',').replace('-','−');
  const short = n => num(n,3).replace(/0+$/,'').replace(/,$/,'');
  const eur = (x,k=0) => num(x*100,k)+' €';
  const name = i => 'ABCDEFGH'[i];
  const get = selector => root.querySelector(selector);
  let sample = false;

  root.innerHTML = `
    <p>Ennusta, mis juhtub kampaania kordajaga, kui ainsa suure kampaaniata poe kate tõuseb 3000 eurolt 3400 euroni. Proovi järele.</p>
    <div class="w-selector" role="group" aria-label="Vali andmestik">
      <button type="button" data-task>Teine piirkond</button>
      <button type="button" data-example>Seminari näide</button>
    </div>
    <div data-controls>
      <label class="u-slide">Poe E kate <output></output>
        <input type="range" min="26" max="38" step="1" value="30" aria-label="Poe E kate sadades eurodes">
      </label>
      <div class="w-selector">
        <button type="button" data-start>Algne 30</button>
        <button type="button" data-test>Proovi 34</button>
      </div>
    </div>
    <div class="w-call" role="status" aria-atomic="true"></div>
    <svg class="ac-chart" style="max-width:480px;margin:auto" viewBox="0 0 310 131" role="img"></svg>
    <small>Joon näitab kampaania kordaja 95% usaldusvahemikku. Püstine katkendjoon tähistab nulli.</small>
    <p data-compare></p>
    <p data-meaning></p>
    <details>
      <summary>Kontrolli arvutust ja jääke</summary>
      <p data-method></p>
      <table class="w-table" style="table-layout:fixed;width:100%">
        <caption>Kate Y, ennustus Ŷ ja jääk sadades eurodes</caption>
        <thead><tr><th scope="col" style="width:19%">Pood</th><th scope="col" style="width:10%">Z</th><th scope="col" style="width:10%">D</th><th scope="col">Y</th><th scope="col">Ŷ</th><th scope="col" style="width:25%">Jääk</th></tr></thead>
        <tbody></tbody>
      </table>
      <small>Z = 1 tähistab suurt poodi ja D = 1 kampaaniat. Jääk on Y − Ŷ.</small>
      <p data-error></p>
    </details>
    <div class="w-actions"><button type="button" data-csv>Laadi andmed alla (CSV)</button></div>
    <small>Failis on kaheksa poe praegused andmed. Vali tabelarvutuses eraldajaks semikoolon. Sobita regressioon vabaliikmega, kus Y on sõltuv tunnus ning D ja Z on selgitavad tunnused.</small>`;
  const slider = get('input');
  const rows = () => sample ? example : task.map((row,i) => i===4 ? [1,0,+slider.value] : row);

  function draw() {
    const data = rows();
    const groups = [0,1].map(z => data.filter(row => row[0]===z));
    const gap = group => {
      const avg = d => mean(group.filter(row => row[1]===d).map(row => row[2]));
      return avg(1)-avg(0);
    };
    const raw = gap(data), [small,large] = groups.map(gap);
    const dMean = groups.map(g => mean(g.map(row => row[1])));
    const yMean = groups.map(g => mean(g.map(row => row[2])));
    const dd = sum(data.map(([z,d]) => (d-dMean[z])**2));
    const dy = sum(data.map(([z,d,y]) => (d-dMean[z])*(y-yMean[z])));
    const b = dy/dd, a = yMean[0]-b*dMean[0], c = yMean[1]-b*dMean[1]-a;
    const fit = data.map(([z,d]) => a+b*d+c*z);
    const residual = data.map((row,i) => row[2]-fit[i]);
    const ss = sum(residual.map(r => r*r)), df = data.length-3;
    const se = Math.sqrt(ss/df/dd), lo = b-2.571*se, hi = b+2.571*se;

    get('[data-controls]').hidden = sample;
    get('[data-task]').setAttribute('aria-pressed',String(!sample));
    get('[data-example]').setAttribute('aria-pressed',String(sample));
    get('output').textContent = slider.value+' × 100 €';
    slider.setAttribute('aria-valuetext',eur(+slider.value));
    get('.w-call').innerHTML = `<strong>Kampaania kordaja b̂ = ${eur(b)}</strong><br>
      95% usaldusvahemik on ${eur(lo,1)} kuni ${eur(hi,1)}.
      ${lo<=0 && hi>=0 ? 'Vahemik sisaldab nulli.' : 'Vahemik jääb tervikuna nullist kõrgemale.'}`;
    // A fixed euro scale keeps estimates comparable as the slider moves.
    const x = value => 20+(value+8)*15;
    const svg = get('svg');
    svg.setAttribute('aria-label',`Üldine vahe ${eur(raw)}, suurust arvestades ${eur(b)}. 95% usaldusvahemik ${eur(lo,1)} kuni ${eur(hi,1)}.`);
    svg.innerHTML = `
      <path d="M20 33H290 M20 88H290" stroke="var(--ac-line)" stroke-width="2"/>
      <path d="M140 23V107" stroke="var(--ac-muted)" stroke-dasharray="3 3"/>
      <text x="20" y="16">Üldine vahe</text><text x="290" y="16" text-anchor="end">${eur(raw)}</text>
      <rect x="${x(raw)-5}" y="28" width="10" height="10" fill="var(--ac-gold)" stroke="var(--ac-ink)"/>
      <text x="20" y="71">Suurust arvestades</text><text x="290" y="71" text-anchor="end">${eur(b)}</text>
      <path d="M${x(lo)} 81v14m0 -7H${x(hi)}m0 -7v14" stroke="var(--ac-green)" stroke-width="3" fill="none"/>
      <circle cx="${x(b)}" cy="88" r="6" fill="var(--ac-green)"/>
      <text x="20" y="124" text-anchor="middle">−800</text><text x="140" y="124" text-anchor="middle">0</text><text x="290" y="124" text-anchor="middle">1000</text>`;
    get('[data-compare]').textContent = `Kampaaniaga ja kampaaniata poodide keskmise katte vahe on väikestes poodides ${eur(small)} ja suurtes ${eur(large)}. Mõlemad suurusklassid saavad siin võrdse kaalu. `+
      (sample ? 'Mõlemas kampaaniarühmas on sama palju suuri poode. Üldine ja korrigeeritud vahe langevad kokku.'
        : 'Kampaaniaga poodidest on suured kolm neljast, kampaaniata poodidest ainult üks neljast. See erinevus suurendab üldist vahet. Iga 100 € võrra kõrgem poe E kate vähendab ühist hinnangut 50 € võrra.');
    get('[data-meaning]').textContent = (b===0 ? 'Vastassuunalised erinevused tasakaalustavad teineteist. ' : '')+
      'Kui poed valiti kampaaniasse oodatava nõudluse järgi, võib see mõjutada ka müügikatet. Põhjusliku mõju hindamiseks võiks kampaania kummaski suurusklassis välja loosida.';
    get('[data-method]').textContent = `Pärast suurusklassi keskmiste lahutamist on Σ(d × y) = ${num(dy,2)} ja Σd² = ${num(dd,1)}. Nende jagatis on b̂ = ${num(b,1)}. Ennustus on Ŷ = ${short(a)} ${b<0?'−':'+'} ${num(Math.abs(b),1)}D + ${short(c)}Z.`;
    get('tbody').innerHTML = data.map(([z,d,y],i) =>
      `<tr${!sample && i===4?' style="background:var(--ac-pale)"':''}><th scope="row" style="width:19%">${name(i)}</th><td>${z}</td><td>${d}</td><td>${y}</td><td>${short(fit[i])}</td><td>${short(residual[i])}</td></tr>`).join('');
    get('[data-error]').textContent = `Jääkide ruutude summa on ${short(ss)}. Kolme hinnatud kordaja järel jääb 8 − 3 = ${df} vabadusastet. Standardviga on √(${short(ss)} / 5 / ${num(dd,1)}) ≈ ${num(se,3)}. Seminari veaeeldustel saad vahemiku valemiga b̂ ± 2,571 × standardviga. Eurodesse teisendamiseks korruta mõlemad piirid sajaga.`;
  }
  slider.oninput = draw;
  get('[data-task]').onclick = () => { sample=false; draw(); };
  get('[data-example]').onclick = () => { sample=true; draw(); };
  get('[data-start]').onclick = () => { slider.value='30'; draw(); };
  get('[data-test]').onclick = () => { slider.value='34'; draw(); };
  get('[data-csv]').onclick = () => {
    const csv = ['Pood;Z;D;Y_100_EUR', ...rows().map((r,i) => [name(i),...r].join(';'))].join('\r\n')+'\r\n';
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    link.download = sample ? 'poed-naide.csv' : 'poed-E-'+slider.value+'.csv';
    root.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href),1000);
  };
  draw();
};
