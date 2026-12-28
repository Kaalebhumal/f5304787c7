(function(root) {
  'use strict';
  // All audiences, prices, donations and outcomes are fictional teaching scenarios.
  const M = root.AcademyModels || require('./academy-models.js');
  const concerts = [
    {title:'Avakontsert', lead:'Sul on 60 kohta. Ruum ja helitehnika maksavad 360 €. Iga kuulaja lisab kuludele 3 €.',
      fixed:360, unit:3, intercept:102, slope:4, minPeople:50, minProfit:100, ads:[0,0,0],
      takeaway:'Kui koht on juba müüdud, ei teki odavama hinnaga lisaruumi. Vaata, mitu piletit pead müüma, et rent tagasi teenida.'},
    {title:'Vihmane reede', lead:'Vihm vähendab huvi. Saad tellida 40 € või 90 € eest reklaami. Võid ka reklaamist loobuda.',
      fixed:360, unit:3, intercept:88, slope:4, minPeople:50, minProfit:65, ads:[0,12,17],
      takeaway:'Iga uus kuulaja toob sisse piletihinna, millest tuleb maha võtta tema teenindamise kulu. Arvesta ainult neid lisaoste, mis veel saali mahuvad.'},
    {title:'Külalissolist', lead:'Solist küsib esinemise eest tasu. Püsikulu on nüüd 560 € ja iga kuulaja maksab sulle 4 €. Publikut on juurde tulnud ja hinnatõus peletab vähem ostjaid.',
      fixed:560, unit:4, intercept:103, slope:3, minPeople:48, minProfit:180, ads:[0,6,9],
      takeaway:'Suurema püsikulu katmiseks vajad rohkem müüki või suuremat katet pileti kohta. Kui saal on täis, ei too lisareklaam ühtegi lisaostu.'}
  ];
  const budgets=[0,40,90];
  function concert(i, price, ad) {
    const c=concerts[i];
    if(!c || !Number.isInteger(price) || price<6 || price>24 || !Number.isInteger(ad) || !budgets.includes(ad) || (i===0 && ad!==0)) return null;
    const interested=Math.max(0,c.intercept-c.slope*price+c.ads[budgets.indexOf(ad)]);
    const seats=Math.min(60,interested);
    const turnover=price*seats, costs=c.fixed+seats*c.unit+ad, profit=turnover-costs;
    const goal=seats>=c.minPeople && profit>=c.minProfit;
    return {i,price,ad,interested,seats,turnover,costs,profit,goal,cover:Math.ceil((c.fixed+ad)/(price-c.unit))};
  }
  function options(i) {
    return Array.from({length:19},(_,j)=>(i?budgets:[0]).map(b=>concert(i,6+j,b))).flat();
  }

  const campaigns=[
    {title:'Milline plakat tõi rohkem ostjaid?',line:'Mõlemad plakatid olid väljas ühe nädala. Pilet maksis mõlemal juhul 12 €. Vali plakat, mille lingi kaudu ostis rohkem inimesi.',
      labels:['Külastajaid','Ostjaid külastajatest'], data:[[1000,3],[600,6]], options:['Plakat A','Plakat B','Täpselt sama palju'],answer:1,unit:'ostjat',
      calc:'buyers', why:'A tõi rohkem inimesi piletilehele. B lehel ostis aga kaks korda suurem osa külastajatest, nii et lõpuks võitis B kuue ostjaga. Siin näed ostude arvu, mitte tõendit selle kohta, mis vahe põhjustas.',
      lesson:'teekond'},
    {title:'Kumb reklaam tasus end paremini ära?',line:'Iga lisapilet jätab pärast kuulajaga seotud kulu alles 9 €. Võta need lisaostud mängus teadaoleva mõjuna. Kumb reklaam jättis pärast reklaamikulu rohkem raha alles?',
      labels:['Lisaoste','Reklaamikulu'],data:[[12,30],[20,120]],options:['Reklaam A','Reklaam B','Mõju on võrdne'],answer:0,unit:'€',
      calc:'gain',why:'B toob kaheksa lisapiletit rohkem, mis annavad 72 € lisakatet. Reklaam ise maksab aga 90 € rohkem. Nii jääb B puhul lõpuks 18 € vähem kätte. Püsikulu on mõlemal juhul sama.',
      lesson:'kasum'},
    {title:'Kas uus pealkiri võitis?',line:'Esmaspäeval nägid piletilehe külastajad pealkirja A. Reedel nägid nad pealkirja B ja samal päeval jagas solist linki. Mida saad tulemuse põhjal väita?',
      labels:['Külastajaid','Ostjaid'],data:[[200,10],[200,16]],options:['B tõi kindlasti 6 lisaostu','A sobib alati paremini','B päeval oli ostumäär kõrgem, põhjus on lahtine'],answer:2,unit:'%',
      calc:'rate',why:'Reedel oli ostumäär 3 protsendipunkti kõrgem. Vahe võis tulla ka solisti jälgijatest või nädalapäevast. Järgmises katses näita mõlemat pealkirja samal ajal juhuslikult jaotatud külastajatele ning hoia muu sama.',
      lesson:'katse'},
    {title:'Kust tuleb kõige rohkem uusi ostjaid?',line:'Praegu alustab 1000 külastajast ostu 10% ja alustajatest maksab 40%. Eelarve lubab teha ühe muudatuse. Oleta, et prognoos täitub ja ülejäänud määrad püsivad. Kumb muudatus tooks rohkem oste?',
      labels:['Muudatus','Uus tase'],data:[['Rohkem külastajaid','1200 külastajat'],['Lühem maksevorm','50% alustajatest maksab']],options:['Rohkem külastajaid','Lühem maksevorm','Mõlema tulemus oleks 48'],answer:1,unit:'ostu',
      calc:'funnel',why:'Praegu tuleb 40 ostu. 200 uut külastajat tooks 8 ostu juurde. Kui maksmiseni jõuaks pool senisest sajast alustajast, tuleks juurde 10 ostu. Edasi tasub mõõta, kas lühem vorm seda päriselt teeb.',
      lesson:'teekond'}
  ];
  function campaign(c) {
    return c.data.map(([a,b],i)=>{
      if(c.calc==='buyers') return {value:a*b/100,formula:`${a} × ${b}%`};
      if(c.calc==='gain') return {value:a*9-b,formula:`${a} × 9 € − ${b} €`};
      if(c.calc==='rate') return {value:100*b/a,formula:`${b} / ${a} × 100%`};
      return i?{value:1000*.1*.5,formula:'1000 × 10% × 50%'}:{value:1200*.1*.4,formula:'1200 × 10% × 40%'};
    });
  }

  const taxpayers=[
    {name:'Marie',title:'Kas 100 € tuleb tagasi?',income:24000,paid:3432,training:0,gift:100,eligible:true,options:[100,0,22],
      why:'Marie maksis enne annetuse arvestamist täpselt õige summa tulumaksu. Kogu 100 € saab tulust maha arvata. 22% sellest on 22 €, seega jääb talle annetuse kuluks 78 €.'},
    {name:'Rasmus',title:'Kui osa maksu on veel tasumata',income:24000,paid:3400,training:0,gift:100,eligible:true,options:[22,-10,-32],
      why:'Enne annetust jäi Rasmusel tasuda 32 €. Annetus vähendab tema aastast maksu 22 € võrra. Alles jääb 10 € juurdemakset. Kasu on olemas ka siis, kui kontole ei laeku sentigi.'},
    {name:'Kadri',title:'Õppemaks võtab osa piirist',income:24000,paid:3179,training:1150,gift:100,eligible:true,options:[11,22,0],
      why:'Koolituskulu on juba kasutanud 1150 € ühisest 1200 € piirist. Annetusest mahub veel 50 € mahaarvamiste hulka. 50 € × 22% annab 11 €.'},
    {name:'Uku',title:'Abi sõbrale',income:18000,paid:2112,training:0,gift:200,eligible:false,options:[44,0,200],
      why:'Uku kandis raha otse sõbrale. See isiklik ülekanne ei lähe Eestis soodustusega ühingule tehtud annetusena arvesse. Juba makstud tulumaks kattis täpselt aastase maksu.'},
    {name:'Lea',title:'Kui maksustatavat tulu jääb vähe',income:8450,paid:11,training:0,gift:200,eligible:true,options:[44,0,11],
      why:'Pärast 8400 € maksuvaba tulu jäi Leal maksustamiseks ainult 50 €. Sellelt arvestati 11 € tulumaksu. Annetus viib kohustuse nulli ja enammakse on 11 €.'}
  ];
  function tax(t,gift=t.gift,training=t.training,paid=t.paid,eligible=t.eligible) {
    const d=M.donation(gift,t.income,training,eligible);
    return {...d, before:M.settlement(paid,d.taxBefore).delta, after:M.settlement(paid,d.taxAfter).delta};
  }

  // Distinct from the end-of-lesson quizzes. A wrong prediction leads to a second, reasoned attempt.
  const warmups={
    valikud:['Sul on üks vaba õhtu. Saad valida proovi, 30 € tööotsa või 18 € tööotsa. Kui muidu valiksid 30 € tööotsa, kui palju töötasu proovi tõttu saamata jääb?',['18 €','30 €','48 €'],1,'Mõlemat tööd samal õhtul teha ei saa. Võrdle proovi parima võimaliku alternatiiviga.'],
    turg:['Festival toob Tartusse 5000 külalist. Kohv maksab endiselt 3 €, aga ostjaid on rohkem. Mis muutus?',['Nõudlus kasvas','Kohvi hind langes','Pakkumine kadus'],0,'Sama hinnaga soovib nüüd kohvi osta rohkem inimesi. Muutus nõudlus.'],
    hinnatundlikkus:['10 € eest müüd 60 piletit. Hinnaga 12 € ostab pileti 50 inimest. Kummal juhul on käive suurem?',['10 € puhul','12 € puhul','Mõlemal 600 €'],2,'10 × 60 ja 12 × 50 annavad mõlemad 600 €. Kasumi võrdlemiseks vajad veel kulusid.'],
    kasum:['Müüsid 50 piletit hinnaga 12 €. Ruum maksis 360 € ja iga osaleja lisas 3 € kulu. Kui palju jäi üle?',['90 €','240 €','600 €'],0,'600 € piletitulust kulus 360 € ruumile ja 150 € osalejatele. Alles jäi 90 €.'],
    inflatsioon:['Palk kasvab 4%, sinu ostukorv kallineb 6%. Mitu sama korvi saad uue palga eest?',['Rohkem','Vähem','Sama palju'],1,'Palk tuleb jagada uue hinnaga. 1,04 / 1,06 on umbes 0,981 ehk ostujõud väheneb ligi 1,9%.'],
    intress:['Paned hoiusele 1000 €. Aastane intress on 5% ja jätad selle hoiusele. Mitu eurot lisandub ainult teisel aastal enne makse?',['50 €','102,50 €','52,50 €'],2,'Teise aasta alguses on hoiuse jääk 1050 €. Sellelt arvestatud 5% on 52,50 €.'],
    vajadus:['Kolm külastajat lahkusid piletilehelt enne maksmist. Millest alustaksid põhjuste uurimist?',['Palu neil kirjeldada viimast ostukatset','Küsi, kas nad armastavad muusikat','Muuda korraga hinda ja kujundust'],0,'Konkreetne kirjeldus võib paljastada segase tasu või katkise makseviisi. Kolme vastust tasub hiljem suurema rühmaga kontrollida.'],
    vaartus:['Õhtul on viimane buss kell 21.15. Kontsert lõpeb plaani järgi kell 20.45 ja peatus on viie minuti kaugusel. Milline lause aitab bussiga tulijal otsustada?',['Tartu parim elamus','Kavas on 12 lugu','Lõpetame kell 20.45, peatuseni on 5 minutit'],2,'Lause seob kontrollitava kellaaja ja vahemaa külastaja konkreetse vajadusega.'],
    teekond:['400 külastajast 80 alustas ostu ja 20 maksis. Kui suur osa alustajatest jõudis makseni?',['5%','25%','20%'],1,'20 / 80 on 25%. Kõigist 400 külastajast maksis 5%. Võrdlusrühm muudab vastust.'],
    katse:['Kas uus pealkiri suurendab ostumäära? Milline katse eraldab paremini pealkirja mõju?',['Kaks pealkirja juhuslikele rühmadele samal ajal','A ainult tudengitele, B ainult vilistlastele','A jaanuaris, B juunis'],0,'Näita mõlemat versiooni samal ajal võrreldavatele juhuslikult moodustatud rühmadele. Hind, sisu ja ostunupp jäävad samaks.'],
    palgaleht:['Brutopalk on 2000 €. Töötuskindlustuseks peetakse kinni 32 €, II sambasse 40 € ja tulumaksuks 270,16 €. Mis jõuab kontole?',['1729,84 €','1657,84 €','2000 €'],1,'Lahuta brutopalgast kõik kolm töötaja makset. Tööandja sotsiaalmaksu sa sellest summast enam maha ei võta.'],
    deklaratsioon:['Aasta jooksul peeti kinni 3100 € tulumaksu. Lõplik kohustus on 3060 €. Mis seis on enne võimalike muude nõuete tasaarvestust?',['40 € juurde maksta','Täpselt tasutud','40 € enammakset'],2,'Juba makstud summast lahuta lõplik maks. 3100 − 3060 = 40 €.'],
    maksuvaba:['Tööandja jättis ühel kuul kasutamata 200 € lubatud maksuvaba tulu. Palgast piisab kogu summa rakendamiseks. Mitu eurot peeti 22% määra juures seetõttu rohkem kinni?',['44 €','200 €','22 €'],0,'200 € × 22% = 44 €. Aasta lõplik maks selgub kõigi tulude ja mahaarvamiste põhjal.'],
    annetus:['Sobivat koolituskulu on 1100 €, tõendatud annetus nimekirja kuuluvale ühingule 300 €. Tulu ja tulumaksu on piisavalt. Kui palju vähendab just annetus 2026. aasta tulumaksu?',['66 €','22 €','100 €'],1,'1200 € ühispiirist jäi vabaks 100 €. Sellest 22% on 22 €.'],
    kulud:['Ostad eraisikuna õpiku ja tasud nõuetele vastava koolituse õppemaksu. Millist neist saad tavaliselt koolituskuluna arvestada?',['Mõlemat','Ainult õpikut','Nõuetele vastavat õppemaksu'],2,'Iseseisvalt ostetud õpik ei kvalifitseeru selle tõttu veel koolituskuluks. Kontrolli õppemaksu saajat ja koolituse tingimusi.'],
    kontrollnimekiri:['Sama 100 € annetus on eeltäidetud deklaratsioonil ja sinu pangaväljavõttel. Mitu korda peab see arvestusse jõudma?',['Ühe korra','Kaks korda','Üldse mitte'],0,'Võrdle saajat, aastat ja summat. Kui need ühtivad, on pangaväljavõte sama tehingu tõend. Teist rida pole vaja lisada.']
  };
  const practice={concerts,budgets,concert,options,campaigns,campaign,taxpayers,tax,warmups};
  root.AcademyPracticeData=practice;
  if(typeof module!=='undefined')module.exports=practice;
})(typeof window!=='undefined'?window:globalThis);
