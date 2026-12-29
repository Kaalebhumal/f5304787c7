Object.assign(window.ACADEMY_DEPTH, {
  alused: {
    title: 'Kelle tööaeg tasub ümber jagada?',
    lead: 'Trükikoda tahab võtta vastu plakatitellimuse ja täita võimalikult palju menüütellimusi. Koosta kolme töötaja ühist tootmisvõimaluste piiri kirjeldav graafik ning leia hind, mille juures tasub tööjaotust muuta.',
    time: 90,
    sections: [
      ['Alusta kahest äärmusest', 'Tabelis on iga töötaja päevatoodang, kui ta teeb kogu päeva üht tööd. Aega saab vabalt jagada ja töötempo on püsiv. Kõik oskavad mõlemat tööd ning kvaliteet on ühesugune. Ainult menüüsid trükkides valmib neid 18 + 20 + 16 = 54. Ainult plakateid trükkides valmib neid 12. Telgedele märgi plakatite arv x ja menüüde arv y.'],
      ['Järjesta töötajad alternatiivkulu järgi', 'Ühe plakati tegemine võtab Anul kuuendiku päevast. Sama ajaga teeks ta 18 / 6 = 3 menüüd. Peetril maksab plakat 5 ja Liinal 8 menüüd. Kui Liina teeks plakati ajal, mil Anu trükib veel menüüsid, saaksid ühe plakati Anule üle anda. Liina vabanenud ajaga võidaksid 8 menüüd ja Anu ajast kaotaksid 3. See viie menüü suurune võit põhjendab tööde järjekorda.'],
      ['Joonista kolm sirglõiku', 'Ühenda punktid (0, 54), (6, 36), (10, 16) ja (12, 0). Esimesel lõigul on y = 54 − 3x. Teisel lõigul alusta esimesest murdepunktist ja lahuta viis menüüd iga järgneva plakati eest. Saad y = 36 − 5(x − 6). Kaheksa plakati kõrvale mahub 26 menüüd. Piirkulu kasvab siin töötajate vahetumise tõttu, kuigi igaüks eraldi töötab ühtlase tempoga.'],
      ['Seo piir müügituluga', 'Oletame, et kogu toodang müüakse ära ja muud kulud on kõigis plaanides võrdsed. Kui plakati hind on kuus korda menüü hind, kasvatab iga Peetri tehtud plakat tulu ühe menüü hinna võrra. Liina plakat vähendaks tulu kahe menüü hinna võrra. Seega tasub teha kümme plakatit. Viiekordse hinnasuhte korral annaksid kõik kogused kuuest kümneni sama tulu.']
    ],
    table: [['Töötaja', 'Plakateid päevas', 'Menüüsid päevas'], ['Anu', '6', '18'], ['Peeter', '4', '20'], ['Liina', '2', '16']],
    task: 'Teises trükikojas teeb Helgi päevas 4 plakatit või 8 menüüd, Arvo 3 plakatit või 12 menüüd ja Maris 2 plakatit või 14 menüüd. Plakat maksab 5 eurot ja menüü ühe euro. Kõik müüakse ära, lisakulusid esialgu pole.',
    checks: [
      ['Mitu menüüd saab kõige rohkem trükkida koos kuue plakatiga?', 18, 0.01, 'menüüd', 'Helgi teeb neli ja Arvo kaks plakatit. Arvol jääb kolmandik päevast nelja menüü jaoks. Koos Marise 14 menüüga valmib 18 menüüd.'],
      ['Kui tellimuste arvu saab vabalt valida, siis kui suur on suurim päevakäive?', 49, 0.01, '€', 'Alternatiivkulud on 2, 4 ja 7 menüüd plakati kohta. Helgi ja Arvo teevad seitse plakatit, Maris 14 menüüd. Käive on 7 × 5 + 14 = 49 eurot.']
    ],
    defend: 'Arvo plakatiprinteri käivitamine maksab nüüd neli eurot päevas. Soovita tööjaotus ja leia plakati hind, mille juures käivitamine hakkaks end ära tasuma.',
    model: 'Nelja plakatiga jääb 20 + 12 + 14 = 46 eurot. Seitsme plakatiga jääb 49 − 4 = 45 eurot. Valin neli. Arvo kolm plakatit peavad katma 12 eurot saamata jäävat tulu ja neli eurot käivituskulu. Võrdsus tekib hinnaga 16 / 3 eurot, senditäpsusega annab esimese võidu 5,34 eurot.',
    criteria: ['Järjestad kõik kolm töötajat alternatiivkulu järgi.', 'Võrdled kahe tervikliku tööplaani tulemust.', 'Arvestad käivituskulu üks kord ja põhjendad piirhinda.'],
    reading: [['Victoria ülikool · 2.3 Trade, suhteline eelis ja tööjaotus', 'https://pressbooks.bccampus.ca/uvicecon103/chapter/33-1-absolute-and-comparative-advantage/']]
  },
  mikro: {
    title: 'Kui palju tasub maksta soodsama tunnihinna eest?',
    lead: 'Rattalaenutus pakub kuukaardi ostjatele odavamat sõidutundi. Tuleta sõitja nõudlus tema eelistustest ja leia kaardi suurim mõistlik hind. Seejärel kontrolli, mida muudab napp kuueelarve.',
    time: 90,
    sections: [
      ['Kirjuta välja ostja valik', 'Olgu q sõidutundide arv kuus ja m muuks tarbimiseks jääv summa eurodes. Osatunnid on lubatud. Sõitja hindab sõite rahas funktsiooniga B(q) = aq − bq² / 2. Esimeste minutite väärtus tunniks ümber arvestatuna on a. Iga lisatund vähendab järgmise tunni väärtust b võrra, kus b on positiivne. Kogu kasulikkus on B(q) + m. Selliseid eelistusi nimetatakse kvaasilineaarseteks. Iga muuks tarbimiseks jääv euro lisab täpselt ühe kasulikkusühiku.'],
      ['Asenda eelarvepiirang', 'Kuueelarve on M, tunnihind p ja kuutasu F. Kui valid paketi, jääb muuks tarbimiseks m = M − F − pq. Võrdle seega väärtusi M − F + (a − p)q − bq² / 2. Tuletis näitab, kui kiiresti muutub kasulikkus sõiduaja pikenemisel. Konstantide tuletis on null, q tuletis on 1 ja q² tuletis 2q. Seega on täiendava sõidu netokasu tunnis a − p − bq. See kahaneb koos sõiduajaga ja jõuab nulli kohal q = (a − p) / b. Sellest punktist edasi vähendab lisasõit kogukasulikkust.'],
      ['Kontrolli võimalikke piire', 'Kui p on vähemalt a, vali null tundi. Kui kuutasu ületab eelarvet, pole pakett jõukohane. Positiivse hinna korral piirab sõiduaega ka (M − F) / p, sest m peab jääma vähemalt nulliks. Vali arvutatud soovitud kogusest ja jõukohasest ülempiirist väiksem. Pakettide võrdlusse lisa võimalus rattast loobuda ja jätta kogu raha muuks tarbimiseks.'],
      ['Mõõda hinnavõitu', 'Tabelis on a = 18, b = 2 ja eelarve 150 eurot. Tavahinnaga sõidab ostja neli tundi. Tema hinnavõit on B(4) − 10 × 4 = 16 eurot. Graafikul on see kolmnurk kõrgusega 18 − 10 ja alusega 4. Kaardiga kasvab sõiduaeg kuue tunnini ja hinnavõit enne kuutasu 36 euroni. Kaardi piirhind on seega 36 − 16 = 20 eurot. Vanade sõidutundide hinnasääst annaks ainult 16 eurot ja jätaks lisasõitude kasu välja.']
    ],
    table: [['Pakett', 'Tunnihind', 'Tunde kuus', 'Võit enne kuutasu'], ['Tavahind', '10 €', '4', '16 €'], ['Kuukaart', '6 €', '6', '36 €']],
    task: 'Teise sõitja hinnang on B(q) = 24q − q² ning kuueelarve on 200 eurot. Tavahind on 8 eurot tunnis ja kuutasu puudub. Kaardiga maksab tund 4 eurot. Aega saab jagada ka tunni murdosadeks.',
    checks: [
      ['Mitu tundi sõidab ostja tavahinnaga?', 8, 0.01, 'tundi', 'Piirkasu on 24 − 2q. Võrdsustades selle kaheksa euroga, saad 2q = 16. Kaheksa tunni kulu 64 eurot mahub eelarvesse.'],
      ['Kui suur kuutasu muudaks mõlemad paketid ostjale võrdväärseks?', 36, 0.01, '€', 'Kaardiga sõidaks ta kümme tundi. Hinnavõidud enne kuutasu on ½ × 20 × 10 = 100 ja ½ × 16 × 8 = 64 eurot. Vahe on 36 eurot.']
    ],
    defend: 'Eelarve langeb 50 eurole ja kuukaart maksab 28 eurot. Vali pakett ning selgita, miks varem saadud piirhind võib siin eksitada.',
    model: 'Tavahinnaga saab sõita kuni 50 / 8 = 6,25 tundi, kaardiga kuni 22 / 4 = 5,5 tundi. Mõlemal juhul tahaks ostja sõita kauem ja kulutab seetõttu kõik 50 eurot. Kasulikkused on B(6,25) ≈ 110,94 ja B(5,5) = 101,75. Rattast loobudes jääks 50. Tavahind võidab, sest kuutasu piirab jõukohast sõiduaega.',
    criteria: ['Leiad piirkasu ja kontrollid selle kahanemist.', 'Arvutad mõlema paketi jõukohase sõiduaja.', 'Võrdled kogukasulikkust ka sõidust loobumisega.'],
    reading: [['Victoria ülikool · 3.2 Building Demand and Consumer Surplus', 'https://pressbooks.bccampus.ca/uvicecon103/chapter/3-2-building-demand-and-consumer-surplus/']]
  },
  turud: {
    title: 'Kuidas kaks tootjat teineteise müügimahtu mõjutavad?',
    lead: 'Kaks kruusakarjääri otsustavad hommikul, kui palju kruusa samale oksjonile tuua. Leia kummagi parim vastus konkurendi kogusele ning hinda, mis juhtub ühe karjääri veovõimsuse vähenedes.',
    time: 90,
    sections: [
      ['Miks otsustamise järjekord loeb?', 'Cournot’ mudelis valivad tootjad kogused korraga. Kumbki ei näe teise sama päeva otsust. Kruus on ühesugune, mõlemad teavad nõudlust ja kulusid ning oksjonil müüakse kogu pakutud kogus ühe hinnaga. Tähista koguseid tonnides tähtedega x ja y. Kui turuhind eurodes tonni kohta on P = 90 − x − y, vähendab lisatonn hinda ühe euro võrra ka tootja kõigil teistel tonnidel. Vaatleme positiivse hinnaga tehinguid.'],
      ['Tuleta esimese tootja parim vastus', 'Mõlema tootja piirkulu on 12 eurot tonni kohta ja püsikulu puudub. Esimese kasum on (P − 12)x = (78 − y)x − x². Hoia y paigal. Kasumi tuletis x järgi on 78 − y − 2x. See väheneb iga tonniga kahe euro võrra, seega annab nullkoht maksimumi. Saad x = (78 − y) / 2. Kui tulemus on negatiivne, vali null. Tabelist näed, et konkurendi kümme lisatonni vähendavad sinu parimat kogust viie tonni võrra.'],
      ['Leia kahe plaani ühine lahend', 'Teise tootja jaoks kehtib samal põhjusel y = (78 − x) / 2. Kirjuta võrrandid kujul 2x + y = 78 ja x + 2y = 78. Lahutades saad x − y = 0. Järelikult 3x = 78 ning kumbki pakub 26 tonni. Hind on 38 eurot ja kummagi kasum (38 − 12) × 26 = 676 eurot. Kumbki ei saa üksinda kogust muutes võita. See on Nashi tasakaal.'],
      ['Kontrolli tulemust turu ülesehituse järgi', 'Kui üks ettevõte haldaks mõlemat karjääri, maksimeeriks ta kogukasumit (78 − Q)Q, kus Q on kogutoodang. Tuletis 78 − 2Q on null 39 tonni juures ja hind oleks 51 eurot. Üks omanik arvestaks iga lisatonni mõju mõlema karjääri müügitulule. Kui ettevõtted saavad enne tootmist hindu pakkuda ja ostjad saavad tarnijat vahetada, vajab järeldus uut mudelit.']
    ],
    table: [['Teise kogus y', 'Esimese parim x', 'Hind tonni kohta'], ['16 t', '31 t', '43 €'], ['26 t', '26 t', '38 €'], ['36 t', '21 t', '33 €']],
    task: 'Teisel oksjonil on P = 114 − x − y. Karjääri A kogus on x ja piirkulu 18 eurot tonni kohta. Karjääri B kogus on y ja piirkulu 30 eurot tonni kohta. Püsikulusid ega mahupiiranguid pole. Mõlemad otsustavad samaaegselt.',
    checks: [
      ['Mitu tonni pakub A tasakaalus?', 36, 0.01, 't', 'Parimad vastused annavad 2x + y = 96 ja x + 2y = 84. Kahekordista esimene võrrand ja lahuta teine. Saad 3x = 108, seega x = 36.'],
      ['Kui suur on tasakaaluhind tonni kohta?', 54, 0.01, '€/t', 'Esimesest võrrandist saad y = 96 − 72 = 24. Hind on 114 − 36 − 24 = 54 eurot tonni kohta.']
    ],
    defend: 'Mõlemad saavad enne otsust teada, et B saab vedada kuni 18 tonni. Leia uus tasakaal. Hinda väidet, et iga ära jäänud tonn tõstab turuhinda ühe euro võrra.',
    model: 'Kui B veab 18 tonni, valib A koguse (96 − 18) / 2 = 39. B sooviks siis pakkuda (84 − 39) / 2 = 22,5 tonni, seega piirang tõesti seob. Uus hind on 57 eurot. B kuuest kaotatud tonnist asendab A kolm, nii et hinnatõus on kolm eurot tonni kohta.',
    criteria: ['Tuletad eri kuludega ettevõtete parimad vastused.', 'Kontrollid, kas B kasutab kogu veovõimsuse.', 'Seletad hinnamuutust mõlema tootja kogusega.'],
    reading: [['MIT OpenCourseWare · Notes on Oligopoly, Cournot Duopoly, lk 6–12', 'https://ocw.mit.edu/courses/11-203-microeconomics-fall-2010/16ad6301068afedf1c3a179c357d4d6b_MIT11_203F10_oligopoly1.pdf#page=6']]
  },
  avalik: {
    title: 'Kuidas võib kasulik projekt rahvahääletusel kaotada?',
    lead: 'Küla otsustab, kas rajada üleujutusi ennetav kaitsevall. Hinda projekti kogukasu ja hääletustulemust eraldi ning koosta rahastamisplaan, mis arvestab eri piirkondade elanikega.',
    time: 90,
    sections: [
      ['Määra võrdlusolukord', 'Tabelis on viie majapidamise hinnang valli aastasele kasule. Igaüks nimetab suurima summa, mille ta maksaks riskide vähenemise eest võrreldes senise kaitsega. Näiteks kui üleujutuse aastane tõenäosus langeb 5 protsendilt 2 protsendile ja kahju oleks 4000 eurot, väheneb oodatav kahju 0,03 × 4000 = 120 eurot. Riskikartlik pere võib turvalisust hinnata sellest kõrgemalt. Kasuta arvutuses iga pere kohta ühte hinnangut, et sama välditud kahju kaks korda ei loetaks.'],
      ['Liida kasu ja erista makseid', 'Valli aastakulu C on 300 eurot. Eeldame, et ehituse aastakulu ja hooldus on selles summas ning teisi mõjusid pole. Iga pere kasu on b ja tema makse t. Tabeli viie pere kasu kokku on 2 × 150 + 3 × 20 = 360 eurot. Ühine puhaskasu on 360 − 300 = 60 eurot. Kui maksed katavad täpselt kulud, annab sama tulemuse kõigi perede vahede b − t liitmine. Sel juhul on ehituskulu juba maha arvatud.'],
      ['Tuleta hääletustulemus', 'Igal perel on üks hääl. Kõik osalevad ja toetavad projekti ainult siis, kui b ületab nende makse. Võrdse jaotuse puhul maksab igaüks 300 / 5 = 60 eurot. Kaks peret võidavad kumbki 90 ja kolm kaotavad igaüks 40 eurot. Ettepanek langeb läbi. Viie järjestatud hinnangu keskmine liige ehk mediaan on 20 eurot. Võrdse maksega ettepanek saab selles mudelis enamuse täpselt siis, kui mediaanhinnang ületab makse.'],
      ['Muuda kulude jaotust', 'Kui jõekalda pered maksavad kumbki 135 ja kõrgema ala pered igaüks 10 eurot, laekub 300 eurot. Kõik võidavad. Selline jaotus eeldab usaldusväärset infot perede kasu kohta. Kui küsitluses nimetatud suurem kasu toob kaasa kõrgema makse, võib pere oma hinnangut vähendada. Lisaks sõltub maksevalmidus sissetulekust. Ühe euro võrdne kaal kõigi perede arvestuses on seetõttu sisuline väärtusvalik.']
    ],
    table: [['Elukoht', 'Peresid', 'Kasu pere kohta aastas', 'Võrdne makse'], ['Jõekallas', '2', '150 €', '60 €'], ['Kõrgem ala', '3', '20 €', '60 €']],
    task: 'Teises külas on seitse peret. Kahe jõeäärse pere aastane kasu on kummalgi 210 eurot, viie kaugema pere oma igaühel 40 eurot. Aastakulu on 490 eurot. Hääletatakse samadel tingimustel. Esialgu jaotatakse kulu võrdselt.',
    checks: [
      ['Kui suur on valli aastane puhaskasu kogu külale?', 130, 0.01, '€', 'Kasu kokku on 2 × 210 + 5 × 40 = 620 eurot. Pärast aastakulu jääb 620 − 490 = 130 eurot.'],
      ['Mitu poolthäält saab võrdsete maksete ettepanek?', 2, 0.01, 'häält', 'Igaüks maksaks 490 / 7 = 70 eurot. Kaks peret võidaksid kumbki 140 ning viis kaotaksid igaüks 30 eurot.']
    ],
    defend: 'Koosta mõlemale rühmale erineva maksega eelarve, mille puhul kõik võidavad. Kas sama eesmärk on saavutatav ka siis, kui jõeäärse pere makse ei tohi ületada 145 eurot?',
    model: 'Näiteks 170 eurot jõekaldal ja 30 mujal annavad 2 × 170 + 5 × 30 = 490 eurot. Perede võidud on vastavalt 40 ja 10 eurot. Piirmääraga saaks jõekaldalt kuni 290 eurot. Teistelt oleks vaja vähemalt 200 eurot ehk keskmiselt 40 eurot pere kohta. Parimal juhul oleksid nad ükskõiksed ja ranget võitu kõigile ei jaguks.',
    criteria: ['Eristad ühise puhaskasu ja poolthäälte arvu.', 'Näed ette kogu kulu katmise ja kontrollid mõlema rühma võitu.', 'Põhjendad piirmäära mõju arvulise ülempiiriga.'],
    reading: [['MIT OpenCourseWare · Principles of Microeconomics, The Public Choice Perspective, lk 826–828', 'https://ocw.mit.edu/ans7870/14/14.01SC/MIT14_01SCF11_rttext.pdf#page=826']]
  },
  makro: {
    title: 'Kas suurem säästmine tagab suurema tarbimise?',
    lead: 'Jälgi, kuidas tänased investeeringud muudavad homset tootmisvõimet. Tuleta Solow’ kasvumudeli lihtsast versioonist pikaajaline tarbimistase ja leia säästumäär, mille korral see on suurim.',
    time: 90,
    sections: [
      ['Erista varu ja voogu', 'Suletud majanduses on töötajate arv ja tehnoloogia püsivad. Kõiki suurusi mõõdame töötaja kohta. Aasta alguse kapitalivaru k koosneb tootmises kasutatavatest seadmetest. Aasta jooksul valmib toodang y = √k. Näiteks kapitali kasv ühelt ühikult neljale kahekordistab toodangut. Järgmised kolm kapitaliühikut kasvatavad seda ainult √7 − 2 ehk umbes 0,65 ühikut. Lisakapitali tootlikkus kahaneb.'],
      ['Arvuta järgmise aasta algseis', 'Ühe ja sama toote saab kas ära tarbida või uueks kapitaliks muuta. Säästuosa s investeeritakse täies ulatuses ning osa δ aasta alguse kapitalist kulub ära. Aasta lõpuks jääb vanast kapitalist (1 − δ)k ja lisandub s√k. Kapitali muutus on seega Δk = s√k − δk. Tabelis on s = 0,2 ja δ = 0,1. Loe ridu kolme eri lähteolukorrana. Ühe kapitaliühikuga lisandub aastas 0,1 ühikut. Üheksa ühiku korral varu väheneb.'],
      ['Leia püsiseisund', 'Kui kapital töötaja kohta enam ei muutu, katavad investeeringud täpselt kulumi. Võrrandis s√k = δk jaga mõlemad pooled positiivse ruutjuurega √k. Saad √k = s / δ ning püsiseisundi kapitali k* = (s / δ)². Näites on k* = 4 ja toodang 2. Sellest kulub 0,4 ühikut kapitali asendamiseks ja 1,6 jääb tarbimiseks. Väiksema positiivse algvaru korral ületavad investeeringud kulumit ja kapital läheneb püsiseisundile altpoolt.'],
      ['Tuleta kuldreegel', 'Püsiseisundi tarbimine on c* = (1 − s)√k* = (s − s²) / δ. Kirjuta lugeja kujul 0,25 − (s − 0,5)². Ruut on kõige väiksem nulli kohal, seega annab just siin suurima püsiva tarbimise säästuosa 0,5. Püsiseisundi tarbimist maksimeerivat kapitalitaset kirjeldab kapitali kogumise kuldreegel. Teistsuguse tootmisfunktsiooniga muutub ka vastus. Säästuosa tõstmisel väheneb tarbimine kohe ja suurem kapital annab lisatoodangut alles hiljem.']
    ],
    table: [['Algvaru k', 'Toodang', 'Investeering', 'Kulum', 'Lõppvaru'], ['1', '1', '0,2', '0,1', '1,1'], ['4', '2', '0,4', '0,4', '4'], ['9', '3', '0,6', '0,9', '8,7']],
    task: 'Majandus alustab nelja kapitaliühikuga töötaja kohta. Toodang on √k, aastane kulumimäär 10% ja senine säästuosa 20%. Esimese aasta alguses tõuseb säästuosa püsivalt 30 protsendini. Tehnoloogia ja töötajate arv jäävad samaks.',
    checks: [
      ['Kui suur on kapitalivaru töötaja kohta esimese aasta lõpus?', 4.2, 0.001, 'ühikut', 'Toodang on 2, investeering 0,3 × 2 = 0,6 ja kulum 0,1 × 4 = 0,4. Aasta lõpus on varu 4 + 0,6 − 0,4 = 4,2.'],
      ['Kui palju tarbitakse töötaja kohta aastas uues positiivses püsiseisundis?', 2.1, 0.001, 'ühikut', 'Kapital läheneb tasemele (0,3 / 0,1)² = 9 ja toodang tasemele 3. Tarbimiseks jääb 0,7 × 3 = 2,1 ühikut aastas.']
    ],
    defend: 'Võrdle 30% ja 70% säästumäära esimesel aastal ja püsiseisundis. Kas suurema tulevase toodangu põhjal saab väita, et inimesed elavad paremini?',
    model: 'Esimesel aastal jääb tarbimiseks vastavalt 1,4 ja 0,6 ühikut. Püsiseisundi toodang on 3 või 7, kuid tarbimine on mõlemal juhul 2,1. Suurema kapitalivaru hoidmine nõuab rohkem asendusinvesteeringuid. Heaolu võrdlemiseks vajaksin ka vahepealsete aastate tarbimist ja hinnangut sellele, kui palju väärtustatakse tulevast tarbimist.',
    criteria: ['Eristad esimese aasta ja püsiseisundi toodangut.', 'Arvutad mõlema säästumäära korral tarbimise.', 'Selgitad kulumi ja tarbimise ajastuse tähtsust.'],
    reading: [['MIT OpenCourseWare · The Solow Growth Model, püsiseisund ja kuldreegel, lk 32–35', 'https://ocw.mit.edu/courses/14-452-economic-growth-fall-2016/2b68057aa4e74410d00ae89a0c49752f_MIT14_452F16_Lec2and3.pdf#page=32']]
  },
  rahandus: {
    title: 'Kui palju ostujõudu jääb aasta pärast alles?',
    lead: 'Üks inflatsiooniprognoos võib varjata väga erinevaid tulemusi. Arvuta sama nominaalse makse ostujõud kahe hinnastsenaariumi korral ja uuri, kuidas muudab otsust nende tõenäosus.',
    time: 90,
    sections: [
      ['Vali ühine mõõdupuu', 'Kujutle, et üks kindel ostukorv maksab täna 100 eurot. Üheks aastaks sõlmitud leping annab iga tänase 100 euro eest aasta lõpus 110 eurot. Nominaalintressimäär i on seega 10%. Eeldame kindlat tagasimakset ning jätame maksud ja teenustasud kõrvale. Ainus teadmata suurus on sama ostukorvi hind aasta pärast. Tabelis on kaks võrdselt tõenäolist võimalikku tulemust.'],
      ['Teisenda eurod ostukorvideks', 'Kui hinnatõus on π, maksab ostukorv aasta lõpus 100 × (1 + π) eurot. Laekub 100 × (1 + i) eurot. Jaga laekumine korvi hinnaga ja lahuta tänane üks korv. Saad reaalse tootluse r = (1 + i) / (1 + π) − 1. Määrad kirjuta kümnendmurdudena. Muutumatute hindadega saab osta 1,1 korvi. Kümneprotsendilise hinnatõusuga saab täpselt ühe.'],
      ['Kuidas keskmist arvutada?', 'Enne lepingu lõppu kaalub otsustaja mõlema tulemuse reaalset tootlust selle tõenäosusega. Tabeli korral on keskmine 0,5 × 10% + 0,5 × 0% = 5%. Keskmine hinnatõus on samuti 5%, kuid üksnes selle prognoosi järgi arvutades saad 1,10 / 1,05 − 1 ≈ 4,76%. Vahe tekib jagamisest. Kui 105-eurone korv odavneb viis eurot, suureneb 110 euro ostujõud ligikaudu 0,052 korvi võrra. Sama korvi kallinemine viis eurot vähendab ostujõudu ligikaudu 0,048 korvi võrra.'],
      ['Seo arvutus rahapoliitikaga', 'Kui nominaalintress püsib ning suure hinnatõusu tõenäosus kahaneb, kasvab kindla tagasimakse oodatav ostujõud. Laenuvõtja jaoks võib see tähendada suuremat reaalset koormust. Kui keskpank muudab lühiajalist intressi, võivad koos sellega muutuda ka inflatsiooniootused ja panga riskihinnang. Mõju uurides võrdle sama tähtajaga lepinguid ning erista otsuse ajal teada olnud prognoose hiljem mõõdetud hinnatõusust.']
    ],
    table: [['Hinnatõus', 'Tõenäosus', 'Korvi hind', '110 euro ostujõud'], ['0%', '50%', '100 €', '1,10 korvi'], ['10%', '50%', '110 €', '1,00 korvi']],
    task: 'Uus aastane leping maksab tänase 100 euro eest kindlalt 107,10 eurot. Täna 100 eurot maksev korv kallineb 75% tõenäosusega 2% ja 25% tõenäosusega 19%. Muid kulusid pole. Arvuta tootlused protsentides ning kasuta jagamistehet.',
    checks: [
      ['Milline on reaalne tootlus suurema hinnatõusu korral? Märgi ka tulemuse märk.', -10, 0.01, '%', 'Korv maksab 119 eurot. Laekumise eest saab 107,10 / 119 = 0,90 korvi. Ostujõu muutus on (0,90 − 1) × 100 = −10%.'],
      ['Kui suur on kahe stsenaariumi tõenäosustega kaalutud keskmine reaaltootlus?', 1.25, 0.01, '%', 'Odavama korvi korral on tootlus 107,10 / 102 − 1 = 0,05. Kaalutud tulemus on 0,75 × 5 + 0,25 × (−10) = 1,25%.']
    ],
    defend: 'Leia suure hinnatõusu tõenäosus, mille juures keskmine ostujõud säilib täpselt. Selgita, kas see leping sobib inimesele, kellel tuleb aasta lõpus kindlasti üks korv osta ja kellel puuduvad muud vahendid.',
    model: 'Kui suure hinnatõusu tõenäosus on p, annab 5(1 − p) − 10p = 0 lahendiks p = 1/3. Isegi algse 25% tõenäosuse korral jääks halvemas olukorras puudu 119 − 107,10 = 11,90 eurot. Keskmine võit ei taga vajaliku ostu võimalikkust igas olukorras.',
    criteria: ['Arvutad enne kaalumist kummagi lõpptulemuse ostujõu.', 'Tuletad kriitilise tõenäosuse võrrandist.', 'Mõõdad võimaliku puudujäägi eurodes ja seod selle ostuvajadusega.'],
    reading: [['Euroopa Keskpank · Mille poolest erinevad nominaalne ja reaalne intressimäär?', 'https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me/html/nominal_and_real_interest_rates.et.html'], ['St. Louisi Föderaalreservi pank · Constructing “ex ante” real interest rates on FRED', 'https://fred.stlouisfed.org/blog/2022/05/constructing-ex-ante-real-interest-rates-on-fred/']]
  },
  maailm: {
    title: 'Millest koosneb tollimaksu heaolukulu?',
    lead: 'Impordimaks võib kasvatada ühtaegu riigi maksutulu ja kodumaist tootmist. Hinda ostjate, tootjate ja riigi tulemusi ning leia hind, millest kõrgem toll peataks impordi täielikult.',
    time: 90,
    sections: [
      ['Leia väliskaubanduseta hind', 'Väikeriigis on ühe kauba päevane nõudlus D = 100 − 2P ja pakkumine S = P, kus P on hind eurodes ühiku kohta. Väliskaubanduseta peaksid kohalik tootmine ja tarbimine olema võrdsed. Võrrandist 100 − 2P = P saad hinnaks 100 / 3 ehk ligikaudu 33,33 eurot. Maailmaturult saab sama kaupa osta hinnaga 20 eurot. Eeldame, et riigi ostud maailmaturuhinda ei mõjuta ning vedu ja piiriületus on esialgu tasuta.'],
      ['Arvuta impordivajadus', 'Vaba kaubanduse korral ei saa kohalik müüja küsida kõrgemat hinda, sest ostja saab kauba välismaalt. Hinnaga 20 soovitakse osta 60 ühikut ja kohalikud ettevõtted pakuvad 20. Import M = D − S on 40 ühikut. Viieeurone ühikutoll tõstab hinna 25 euroni. Tabelis on näha, kuidas import väheneb tarbimise kahanemise ja kodumaise tootmise kasvu tõttu. Tollitulu on 5 × 25 = 125 eurot päevas.'],
      ['Jälgi, kuhu läheb ostjate kaotus', 'Sirgjoonelise nõudluse puhul võrdub tarbija ülejäägi vähenemine hinnatõusu ja keskmise ostukoguse korrutisega. Graafikul on see kahe hinna vahele jääv trapets. Ostjad kaotavad 5 × (60 + 50) / 2 = 275 eurot. Tootjate ülejääk kasvab samal põhimõttel 5 × (20 + 25) / 2 = 112,50 eurot. Kui iga euro saab võrdse kaalu ja muid mõjusid pole, jääb pärast tollitulu arvestamist kodumaine puhaskadu 275 − 112,50 − 125 = 37,50 eurot.'],
      ['Selgita kahte kolmnurka', 'Viie uue kodumaise ühiku tootmine maksab rohkem kui import. Lisakulu kasvab nullist viie euroni, kokku 5 × 5 / 2 = 12,50 eurot. Kümme ostu jäävad ära, kuigi ostjate maksevalmidus ületab maailmaturuhinda. Selle kolmnurga pindala on 5 × 10 / 2 = 25 eurot. Kahe kao summa kinnitab eelmist vastust. Kui toll tõstab impordihinna vähemalt väliskaubanduseta hinnani, kaob import ja kodumaine hind jääb kohaliku tasakaalu juurde.']
    ],
    table: [['Toll ühikult', 'Kodumaine hind', 'Nõudlus', 'Pakkumine', 'Import'], ['0 €', '20 €', '60', '20', '40'], ['5 €', '25 €', '50', '25', '25']],
    task: 'Teine väikeriik ostab kaupa maailmaturult 30 euroga ühiku kohta. Päevane nõudlus on D = 150 − 2P ja kodumaine pakkumine S = P − 10. Ühikutoll tõuseb nullist kümne euroni. Kaup on ühesugune ja muid kaubanduskulusid ega välismõjusid pole.',
    checks: [
      ['Kui suur on tollitulu päevas pärast maksu kehtestamist?', 400, 0.01, '€', 'Hinnaga 40 eurot nõutakse 70 ja pakutakse 30 ühikut. Imporditakse 40 ühikut. Riik saab 10 × 40 = 400 eurot.'],
      ['Kui suur on päevane kodumaine heaolu puhaskadu võrreldes vaba kaubandusega?', 150, 0.01, '€', 'Hinnaga 30 osteti 90 ja toodeti 20 ühikut. Tootmise kasv annab kao 10 × 10 / 2 = 50 ja tarbimise vähenemine 10 × 20 / 2 = 100 eurot. Kokku kaob 150 eurot.']
    ],
    defend: 'Ministeerium prognoosib 30-eurose tolli korral kolmekordset maksutulu. Leia impordi lõppemise piir ja selgita, millise hinnaga kaubeldaks sellise tolli korral.',
    model: 'Võrdsus 150 − 2P = P − 10 annab kohaliku tasakaaluhinna 160 / 3 ≈ 53,33 eurot. Import kaob juba tolliga 160 / 3 − 30 = 70 / 3 eurot ühikult. Kolmekümneeurose tolliga maksaks importkaup 60 eurot. Ostjad saavad kõik soovitud ühikud kohalikelt tootjatelt umbes 53,33 euroga ja tollitulu on null.',
    criteria: ['Leiad impordi nii enne kui ka pärast maksu.', 'Arvutad eraldi tootmise kasvu ja tarbimise vähenemisega kaasneva kao.', 'Kontrollid enne tuluprognoosi, kas import üldse jätkub.'],
    reading: [['Victoria ülikool · 4.9 Tariffs, tollitulu ja heaolu puhaskadu', 'https://pressbooks.bccampus.ca/uvicecon103/chapter/4-7-tariffs/']]
  }
});
