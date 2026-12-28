(function(root) {
  'use strict';
  const icons={
    home:'M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z',
    book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
    show:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zM15 5v2m0 4v2m0 4v2',
    ads:'m3 10 17-6v15L3 13zM7 14l2 6h4l-2-5',
    tax:'M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2zM9 10h6m-6 4h3',
    flash:'M14 2 4 14h7l-1 8 10-12h-7z',
    exam:'M6 4h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M8 3v3h8V3zM8 13l3 3 5-6',
    done:'m5 12 5 5 9-10', arrow:'M4 12h16m-7-7 7 7-7 7',
    search:'M18 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zm-2 6 5 5',
    logo:'M2 18V8l5 4 5-8 5 8 5-4v10M6 21h12',
    moon:'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z',
    close:'m5 5 14 14m0-14L5 19', menu:'M3 5h18M3 12h18M3 19h18'
  };
  function icon(id,w=21) {
    return `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[id]||icons.home}"/></svg>`;
  }
  function stage(occupied=null,rain=false) {
    let light='',rows='',windows='',stars='';
    for(let i=0;i<19;i++){
      const x=5+i*21.7, y=8+Math.sin(i/18*Math.PI)*29;
      light+=`<path d="M${x} ${y}v6" stroke="#1b433d" stroke-width="2"/><circle cx="${x}" cy="${y+7}" r="3.3" fill="#fff4b1"/>`;
    }
    for(let i=0;i<6;i++) {
      for(let j=0;j<10;j++) {
        const pos=i*10+j, taken=occupied!==null&&pos<occupied;
        const x=200+(j-4.5)*(27+i*1.65)+(j<5?-6:6), y=172+18.6*i-(4.5-Math.min(j,9-j))*1.6;
        rows+=`<g transform="translate(${x} ${y}) scale(${.82+i*.05})" data-seat="${pos}" class="${taken?'sold':'open'}">
          <path d="M-10 3V-2Q-10-8-4-8H4Q10-8 10-2V3Z" fill="${occupied===null?'#52867a':taken?'#ffcd68':'#285d55'}" stroke="${occupied===null?'#83aa9a':taken?'#ffdc8c':'#80a99e'}" stroke-width="1.25"/>
          <path d="M-11 4H11M-8 5v3M8 5v3" stroke="${taken?'#f1a549':'#83aa9a'}" stroke-width="2.3" stroke-linecap="round"/></g>`;
      }
    }
    for(const x of [18,30,67,80,113,124,269,281,341,353,377,388]) for(let y=87;y<114;y+=12) {
      if((x+y)%5!==0) windows+=`<path d="M${x} ${y}v5" stroke="${(x+y)%3?'#ffc475':'#90b49c'}" stroke-width="4"/>`;
    }
    for(const [x,y,r] of [[22,53,4],[178,65,6],[359,44,5],[245,14,3],[117,55,3],[155,15,4],[69,33,3],[234,80,2]]) {
      stars+=`<path transform="translate(${x} ${y}) scale(${r/5})" d="M0-6Q0 0 5 0Q0 0 0 6Q0 0-5 0Q0 0 0-6" fill="#f3edc2"/>`;
    }
    const rainLines=rain?Array.from({length:25},(_,i)=>`<path d="M${i*17} ${i*31%80}l-4 11" stroke="#dbe9d8" opacity=".65"/>`).join(''):'';
    return `<svg class="mp-sky" viewBox="0 0 400 296" role="img" aria-label="Tartu kontserdisaal. ${occupied===null?'Vali piletihind, et näha müüdud kohti.':occupied+' kohta 60-st on müüdud.'}">
      <defs><linearGradient id="tartuSky" x2="0" y2="1"><stop stop-color="#214e50"/><stop offset="1" stop-color="${rain?'#84aab5':'#88bf9d'}"/></linearGradient></defs>
      <rect width="400" height="148" fill="url(#tartuSky)"/>
      <circle cx="294" cy="70" r="44" fill="${rain?'#c3dcdc':'#ffce70'}"/>
      <g fill="#e2ece0" opacity=".65"><path d="M230 66h92c-6-4-18-5-23-4q-7-9-18-6-10-11-28 4-18 0-23 6M39 54h57q-3-4-12-4-10-10-20-2-17-1-25 6"/></g>
      ${stars}
      <path d="M0 94 18 76h20l12 13 14-21h17l14 17h12V56l9-21 8 21v30h10l23-15 25 15 20-9 10 12h43l20-11 11 9h15V61l7-21 7 21v23h11l17-19 20 24 10-7h27v46H0Z" fill="#35756c"/>
      <path d="M0 79h42v22h10V70l6-6 7 6v24h7V80h19v33h7V79h12V66l8-10 9 10v12h17v44h108V92l20-15 21 15v20h20V91h7l11-12h32v29h7V83h30v43H0Z" fill="#194b46"/>
      <path d="M49 70 58 26l10 44zm48 10h48l-8-11h-31zm13-14h17l-3-12h-11zm3-12 5-21 6 21zm137 39h45l-21-19zm71-12 15-12h23l7 12z" fill="#ef8861"/>
      <circle cx="118" cy="67" r="4" fill="#ffe5a0"/><path d="M117 66v2h2" stroke="#214b45" fill="none"/>
      ${windows}
      <path d="M0 120h400v35H0z" fill="#2a706b"/><path d="M19 133h48m13 4h34m28-7h95m23 8h61m18-6h36M60 143h22m84-4h39m31-7h49" stroke="#86bfa7" stroke-width="2.2"/>
      <path d="M115 120Q192 32 270 120M100 121H291" stroke="#f8dfa7" stroke-width="5" fill="none"/>
      <path d="M145 96v24m19-36v36m19-42v42m19-42v42m19-36v36m19-24v24" stroke="#f8dfa7" stroke-width="1.8"/>
      ${rainLines}
      <path d="M0 7Q200 67 400 7" fill="none" stroke="#163c3a" stroke-width="2"/>${light}
      <path d="M0 139Q200 162 400 139V296H0Z" fill="#123d38"/>
      <path d="M0 139Q200 162 400 139" fill="none" stroke="#ffb16b" stroke-width="3"/>
      ${rows}
    </svg>`;
  }
  root.AcademyArt={icon,stage};
})(typeof window!=='undefined'?window:globalThis);
