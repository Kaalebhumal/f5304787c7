(function () {
  'use strict';

  // Quantities are per week. In the slider domain, both equilibria are interior.
  const fee = 48;
  const price = new Intl.NumberFormat('et-EE', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const eur = value => price.format(value) + ' €';
  const signed = value => (value > 0 ? '+' : '') + eur(value);
  function market(ad, cost, tax) {
    // Buyer pays 21 + ad − 0.20Q, producers receive cost + 0.05Q.
    // Compute monetary totals in cents to avoid false near-zero verdicts.
    const q = 4 * (21 + ad - cost - tax);
    const sellerCents = 100 * cost + 5 * q;
    const surplusCents = q * (sellerCents - 100 * cost) / 2;
    return {
      q,
      seller: sellerCents / 100,
      buyer: (sellerCents + 100 * tax) / 100,
      revenue: tax * q,
      surplusCents
    };
  }

  function plot(m, ad, cost, tax) {
    const x = q => 36 + 3.28 * q;
    const y = p => 220 - 7 * p;
    const line = (x1, y1, x2, y2, style) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${style}/>`;
    const curve = (start, end, style) =>
      line(x(0), y(start), x(100), y(end), style);
    const tick = (cx, cy, value, anchor = 'middle') =>
      `<text x="${cx}" y="${cy}" text-anchor="${anchor}">${value}</text>`;
    const grid = 'stroke="var(--ac-line)"';
    const axis = 'stroke="var(--ac-muted)" stroke-width="1.25"';
    const desc = `Nõudlus langeb ja pakkumine tõuseb. Nädalas müüakse ${m.q} kimpu. Ostja maksab ${eur(m.buyer)} ja müüjale jääb ${eur(m.seller)} kimbu eest.`;
    const qx = x(m.q), by = y(m.buyer), sy = y(m.seller);
    return `<svg viewBox="0 0 384 269" width="384" height="269" role="img" aria-label="${desc}">
      <title>Turutasakaal lillede nädalaturul</title><desc>${desc}</desc>
      <g fill="var(--ac-muted)" font-size="15">
        ${[0,7,14,21,28].map(p => line(36,y(p),364,y(p),grid) + tick(27,y(p)+5,p,'end')).join('')}
        ${[0,20,40,60,80,100].map(q => line(x(q),24,x(q),220,grid) + tick(x(q),240,q)).join('')}
        ${tick(36,16,'Hind kimbu eest (€)','start')}
        ${tick(364,263,'Kimpe nädalas','end')}
      </g>
      ${line(36,24,36,220,axis)}${line(36,220,364,220,axis)}
      ${ad ? curve(21,1,'stroke="var(--ac-muted)" stroke-dasharray="3 5" stroke-width="2"') : ''}
      ${curve(21+ad,1+ad,'stroke="var(--ac-green)" stroke-width="3"')}
      ${curve(cost,cost+5,'stroke="var(--ac-ink)" stroke-width="2.5"')}
      ${tax ? curve(cost+tax,cost+tax+5,'stroke="var(--ac-ink)" stroke-width="2.5" stroke-dasharray="10 5"') : ''}
      ${line(qx,sy,qx,220,'stroke="var(--ac-muted)" stroke-width="1.5" stroke-dasharray="3 4"')}
      ${tax ? line(qx,by,qx,sy,'stroke="var(--ac-gold)" stroke-width="10"') : ''}
      ${tax ? `<circle cx="${qx}" cy="${sy}" r="${tax === 1 ? 2.45 : 3.1}" fill="var(--ac-card)" stroke="var(--ac-ink)" stroke-width="1.9"/>` : ''}
      <circle cx="${qx}" cy="${by}" r="${tax === 1 ? 2.6 : 4.5}" fill="var(--ac-green)" stroke="var(--ac-card)" stroke-width="1.4"/>
    </svg>`;
  }

  const controls = [
    ['Reklaami mõju', 0, 6, 4, 'Kui palju rohkem on ostjad sama koguse juures valmis kimbu eest maksma?'],
    ['Tootmiskulu', 3, 7, 4, 'Esimeste kimpude piirkulu. Üks lisaeuro tõstab kogu pakkumiskõverat ühe euro võrra.'],
    ['Ühikumaks', 0, 6, 2, 'Iga müüdud kimbu eest läheb see summa riigile.']
  ];
  const styles = `
    .u-market{max-width:850px;min-width:0;margin:16px auto;color:var(--ac-ink);font:16px/1.5 var(--ac-type,system-ui);container-type:inline-size}
    .u-market *{box-sizing:border-box}
    .u-market p,.u-market h3,.u-market figure{margin:0}
    .u-market .um-board{border:1px solid var(--ac-line);background:var(--ac-card);border-radius:16px;padding:clamp(12px,3cqi,23px)}
    .u-market .um-header,.u-market .um-line{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
    .u-market .um-header{margin-bottom:10px}
    .u-market .um-header button{background:var(--ac-paper);border:1px solid var(--ac-line);color:var(--ac-green);cursor:pointer;padding:7px 12px;border-radius:8px;font-size:14px}
    .u-market :is(input,summary,button):focus-visible{outline:3px solid var(--ac-green);outline-offset:3px}
    .u-market .um-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-items:center;margin:20px 0}
    .u-market .um-controls{display:grid;gap:15px}
    .u-market .um-controls label{display:block;cursor:pointer;font-size:15px;font-weight:650}
    .u-market .um-controls input[type=range]{display:block;cursor:pointer;accent-color:var(--ac-green);background:none;width:100%;margin:1px 0;height:30px;padding:0;border:0;box-shadow:none;appearance:auto}
    .u-market .um-controls small,.u-market .um-detail,.u-market .um-legend{display:block;font:400 14px/1.4 var(--ac-type,system-ui);color:var(--ac-muted)}
    .u-market .um-value,.u-market .um-total,.u-market .um-stats strong{font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--ac-green)}
    .u-market .um-value{padding:2px 7px;background:var(--ac-pale);border-radius:6px}
    .u-market .um-chart svg{display:block;width:100%;height:auto;max-width:495px;margin:auto}
    .u-market .um-legend{display:flex;gap:5px 15px;flex-wrap:wrap;justify-content:center;margin-top:8px;font-size:13px}
    .u-market .um-legend span{display:inline-flex;align-items:center;gap:5px}
    .u-market .um-legend i{width:24px;border-top:3px solid var(--ac-ink)}
    .u-market .um-legend .um-demand{border-color:var(--ac-green)}
    .u-market .um-legend .um-before{border-color:var(--ac-muted);border-top-style:dotted}
    .u-market .um-legend .um-tax{border-top-style:dashed}
    .u-market .um-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;border-radius:10px;overflow:hidden;background:var(--ac-line);border:1px solid var(--ac-line)}
    .u-market .um-stats div{padding:10px;background:var(--ac-paper);color:var(--ac-muted);font-size:14px}
    .u-market .um-stats strong{display:block;font-size:clamp(17px,3cqi,22px)}
    .u-market .um-result{padding:14px;background:var(--ac-pale);border-radius:10px;margin:12px 0;border-left:4px solid var(--ac-gold)}
    .u-market .um-result p,.u-market details p{margin-top:7px;font-size:15px}
    .u-market .um-total{font-weight:700;font-size:21px;color:var(--ac-ink)}
    .u-market .um-detail{margin:14px 0}
    .u-market summary{cursor:pointer;color:var(--ac-green);font-weight:650;padding:7px 0}
    @container (min-width:640px){
      .u-market .um-grid{grid-template-columns:minmax(205px,.84fr) minmax(0,1.35fr)}
      .u-market .um-stats{grid-template-columns:repeat(4,minmax(0,1fr))}
    }`;

  window.drawStudyMarket = function (element) {
    element.innerHTML = `<section class="u-market" aria-label="Lilleturu mudel">
      <style>${styles}</style>
      <div class="um-board">
        <div class="um-header"><h3>Kas ühisreklaam tasub ära?</h3><button type="button">Taasta algseis</button></div>
        <p>Lillekasvatajad ostavad koos 48 euro eest nädalase reklaami. Katseta, kui palju peab kasvama ostjate maksevalmidus, et tootjad kulu tagasi teeniksid.</p>
        <div class="um-grid">
          <div class="um-controls">${controls.map(([name,min,max,initial,note]) => `
            <label><span class="um-line">${name}<span aria-hidden="true" class="um-value"></span></span>
            <input type="range" min="${min}" max="${max}" step="1" value="${initial}" aria-label="${name} eurodes kimbu kohta">
            <small>${note}</small></label>`).join('')}
          </div>
          <figure><div class="um-chart"></div><figcaption class="um-legend"></figcaption></figure>
        </div>
        <div aria-live="polite" aria-atomic="true" class="um-summary"></div>
        <div class="um-detail"></div>
        <details><summary>Kuidas arvutused käivad?</summary>
          <p>Olgu Q nädalas müüdud kimpude arv. Ostja hind on 21 + reklaami mõju − 0,20 × Q. Müüjale jääb tootmiskulu liuguri väärtus + 0,05 × Q. Nende hindade vahe võrdub ühikumaksuga.</p>
          <p class="um-math"></p>
          <p>Tootjate hinnavõit on müügitulu pärast maksu, millest on lahutatud muutuvkulud. Joonisel on see müüjale jääva hinna ja pakkumiskõvera vaheline kolmnurk kuni müüdud koguseni. Selle pindala on Q × (müüja hind − piirkulu nullkogusel) / 2.</p>
          <p>Võrdluses püsivad tootmiskulu ja maks samad. Reklaamita pole kampaaniakulu. Kui makstud reklaami mõju on null, tuleb 48 eurot ikkagi tasuda.</p>
          <p>See on väljamõeldud konkurentsiturg. Kõik kasvatajad saavad reklaamist osa, muud püsikulud ei muutu ja ostud ei liigu teistest nädalatest siia. Üksiku poe puhul tuleks arvestada ka konkurentidele läinud müüki.</p>
        </details>
      </div>
    </section>`;
    const select = selector => element.querySelector(selector);
    const sliders = [...element.querySelectorAll('input[type=range]')];
    const badges = [...element.querySelectorAll('.um-value')];
    const stat = (title, value) => `<div>${title}<strong>${value}</strong></div>`;
    function update() {
      const [ad, cost, tax] = sliders.map(input => Number(input.value));
      sliders.forEach((input,i) => {
        badges[i].textContent = (i === 0 && ad > 0 ? '+' : '') + input.value + ' €';
        input.setAttribute('aria-valuetext', input.value + (Number(input.value) === 1 ? ' euro kimbu kohta' : ' eurot kimbu kohta'));
      });
      const m = market(ad, cost, tax);
      const base = market(0, cost, tax);
      const gain = (m.surplusCents - base.surplusCents) / 100;
      const net = (m.surplusCents - base.surplusCents - 100 * fee) / 100;
      const verdict = net > 0 ? 'Kampaania toob lisakasumit' : net < 0 ? 'Kampaania vähendab kasumit' : 'Kampaania katab täpselt oma kulu';
      select('.um-chart').innerHTML = plot(m, ad, cost, tax);
      select('.um-legend').innerHTML = `
        <span><i class="um-demand"></i>Nõudlus</span>
        ${ad ? '<span><i class="um-before"></i>Reklaamita nõudlus</span>' : ''}
        <span><i></i>Pakkumine</span>
        ${tax ? '<span><i class="um-tax"></i>Pakkumine koos maksuga</span>' : ''}`;
      select('.um-summary').innerHTML = `
        <div class="um-stats">
          ${stat('Ostja maksab',eur(m.buyer))}${stat('Müüjale jääb',eur(m.seller))}
          ${stat('Müük nädalas',m.q + ' kimpu')}${stat('Maksutulu nädalas',eur(m.revenue))}
        </div>
        <div class="um-result"><div class="um-line"><strong>${verdict}</strong><span class="um-total">${signed(net)}</span></div>
          <p>Reklaamita müüdaks ${base.q} kimpu. Kampaaniaga müüakse ${m.q} kimpu. ${ad ? `Tootjate hinnavõit kasvab ${eur(gain)} võrra.` : 'Tootjate hinnavõit ei muutu.'} Reklaam maksab ${fee} €.</p>
          <p>${eur(m.surplusCents/100)} − ${eur(base.surplusCents/100)} − ${eur(fee)} = <strong>${eur(net)}</strong></p>
        </div>`;
      select('.um-detail').textContent = tax
        ? `Kuldne lõik näitab maksu kahe hinna vahel. Maksuta olukorraga võrreldes maksab ostja ${eur(tax * 0.8)} rohkem ja müüjale jääb ${eur(tax * 0.2)} vähem. Selles mudelis reageerib pakkumine hinnale tugevamalt kui nõudlus.`
        : 'Praegu ostja ja müüja hind ühtivad. Lisa üks euro maksu. Kas ostja hind tõuseb terve euro võrra?';
      select('.um-math').textContent = `Nõudluse ja ${tax ? 'maksuga ' : ''}pakkumise lõikepunktis on Q = (21 + ${ad} − ${cost} − ${tax}) / 0,25 = ${m.q}. Maksutulu on ${m.q} × ${tax} € = ${eur(m.revenue)}.`;
    }
    sliders.forEach(input => input.addEventListener('input', update));
    select('button').addEventListener('click', () => {
      sliders.forEach((input, i) => { input.value = controls[i][3]; });
      update();
    });
    update();
  };
})();
