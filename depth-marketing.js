Object.assign(window.ACADEMY_DEPTH, {
  klient: {
    title: 'Kuidas hinnata nõudlust, kui väike sihtrühm on valimis ülekaalus?',
    lead: 'Linnaliini vedaja katsetab õhtust lisaväljumist. Üliõpilasi on lihtne küsitleda, aga väljumine peab end ära tasuma kogu liini peale. Koosta reisijate nimekirjast valim ja hinda, mitu piletit võiks tegelikult müüa.',
    time: 90,
    sections: [
      ['Määra kõigepealt, keda loendad', 'Võta aluseks möödunud kuu 1000 eri sõitjat. Igaüks saab osta ühe pileti kindlale väljumisele. Jaota nimekiri enne loosimist kaheks teineteist välistavaks kihiks, üliõpilasteks ja ülejäänuteks. Loosi kummastki kihist tagasipanekuta 100 inimest ja tee kõigile sama hinnaga pakkumine. Registreeri igaühe kohta ost või ostmata jätmine. Sellist uuringut nimetatakse kihtvalikuks. Väikese kihi suurem esindatus võimaldab selle rühma käitumist täpsemalt uurida.'],
      ['Taasta sihtrühmade tegelikud kaalud', 'Tabelis moodustavad üliõpilased valimist poole ja kogu nimekirjast viiendiku. Tähista kihi inimeste arvu tähega N ja loositud inimeste arvu tähega n. Igaühe valimisse sattumise tõenäosus on n/N. Selle pöördväärtus N/n on kaal ehk inimeste arv, keda üks loositud inimene hinnangus esindab. Üks üliõpilane esindab kaht ja üks muu sõitja kaheksat inimest.'],
      ['Kontrolli tulemust kahel viisil', 'Kaalumata ostumäär oleks (40 + 10) / 200 = 25%. Kaale kasutades saad 40 × 2 + 10 × 8 = 160 ostjat ehk 16% nimekirjast. Sama tulemuseni jõuad, kui korrutad kummagi kihi ostumäära selle kihi osaga kogu nimekirjas. Nii saad 0,20 × 40% + 0,80 × 10% = 16%. Kui telliksid bussid 250 inimese jaoks, kavandaksid selle hinnangu järgi 90 üleliigset kohta.'],
      ['Kuidas prognoos võib eksida', 'Loosimine jätab alles juhusliku valimivea. Vanas nimekirjas puuduvad ka täiesti uued sõitjad. Kui pakkumist nägid üksnes rakenduse kasutajad, ei pruugi sama kihi ülejäänud liikmete käitumine mõõdetuga sarnaneda. Kaalu arvutamine eeldab teadaolevat valikumehhanismi. Pane enne prognoosi kirja, kellele pakkumine päriselt kohale jõudis ja millise kogumi kohta hinnang kehtib.']
    ],
    table: [
      ['Reisijad', 'Nimekirjas', 'Loositud', 'Ostsid'],
      ['Üliõpilased', '200', '100', '40'],
      ['Teised sõitjad', '800', '100', '10']
    ],
    task: 'Teater kavandab lisaseanssi. Nimekirjas on 300 püsiostjat ja 1200 juhuostjat. Mõlemast rühmast loositakse 60 inimest. Sama hinnaga piletit broneerib vastavalt 24 ja 9 inimest. Kõik loositud said pakkumise. Iga broneerija on tasunud ühe pileti eest. Hinda tulemust, kui pakkumine jõuab kogu nimekirjani, proovipakkumise saanud inimesed kaasa arvatud. Kohti jätkub. Pileti kate on 12 € ja seansi lisapüsikulu 3300 €.',
    checks: [
      ['Kui suur on kaalutud ostumäär kogu nimekirjas?', 20, 0.01, '%', 'Kaalud on 300 / 60 = 5 ja 1200 / 60 = 20. Ostjate hinnang on 24 × 5 + 9 × 20 = 300. See on 300 / 1500 = 20%.'],
      ['Kui suur on seansi hinnanguline tulemus pärast lisapüsikulu?', 300, 0.01, '€', '300 pileti kate on 300 × 12 = 3600 €. Pärast lisapüsikulu jääb 3600 − 3300 = 300 €.']
    ],
    defend: 'Kirjuta teatrijuhile soovitus. Kui palju võib juhuostjate ostumäär langeda, enne kui seanss toob kahju? Paku üks võimalus otsustusriski vähendada.',
    model: 'Kulud katab 3300 / 12 = 275 piletit. Kui püsiostjaid tuleb 120, peab juhuostjaid tulema vähemalt 155 ehk 12,92% nende nimekirjast. Hinnang 15% jätab varu ligikaudu 2,08 protsendipunkti. Ühe juhuostja võrra väiksem tulemus valimis vähendaks prognoosi juba 20 pileti võrra. Lepiksin saaliga kokku broneeringu kinnitamise tähtaja ning seoksin otsuse selleks ajaks tasutud piletite arvuga.',
    criteria: ['Põhjendad eri kaale valimisse sattumise tõenäosusega.', 'Leiad tasuvuspiiri ja hoiad püsiostjate arvu selle arvutamisel samana.', 'Nimetad prognoosi ühe nõrkuse ja seod selle kontrollitava otsusega.'],
    reading: [['Statistics Canada · 3.5.1 Weighting · valimikaalud ja osakaalu hindamine', 'https://www150.statcan.gc.ca/n1/edu/power-pouvoir/ch6/5214809-eng.htm']]
  },
  pakkumine: {
    title: 'Millisel hinnal valib kumbki klient talle mõeldud paketi?',
    lead: 'Helistuudio tahab pakkuda sama salvestusaega iseseisvalt ja helirežissööri abiga. Tuleta ostjate valikutest hinnavahemik, mis hoiab mõlemad paketid kasutuses. Uuri, mis juhtub, kui müüja püüab kogu lisakasu endale jätta.',
    time: 90,
    sections: [
      ['Kliendi valik paljastab tema eelistuse', 'Stuudio ei tea, kes abi vajab. Kui ta avaldab mõlema paketi hinna, saavad ostjad oma eelistuste järgi jaguneda. Seda nimetatakse enesevalikuks. Tabelis on kahe ostjatüübi suurim maksevalmidus kummagi tervikpaketi eest. Iga inimene saab valida ühe paketi või loobuda. Loobumise netokasu on null. Eeldame, et paketid on isiklikud ja kõigile jätkub aega.'],
      ['Kas klient üldse ostab?', 'Kliendi netokasu on tema maksevalmidus miinus hind. Tähista iseseisva salvestuse hinda tähega P ja abiga salvestuse hinda tähega H. Kui P = 30 €, jääb kogenud kliendile iseseisvalt salvestades 34 − 30 = 4 € kasu. Algajale jääks 36 − 30 = 6 €. Mõlemad täidavad osalemistingimuse, sest vähemalt üks pakett annab kummalegi positiivse kasu.'],
      ['Kumb pakett võidab?', 'Kogenud klient eelistab iseseisvat tööd, kui 34 − P > 40 − H. Lisa mõlemale poole H ja lahuta mõlemalt poolelt 34. Saad H − P > 6. Algaja eelistab abi, kui 61 − H > 36 − P ehk H − P < 25. Need on stiimulite kooskõla tingimused. Kui P = 30 €, peab abiga pakett maksma üle 36 € ja alla 55 €. Piiridel tekib ühel tüübil viik.'],
      ['Kui palju peab müüja kliendile jätma?', 'Hinnaga 54 € jääb algajale 7 € netokasu, üks euro rohkem kui iseseisva töö korral. Hinnaga 60 € saaks algaja abiga euro kasu ning valiks iseseisva töö. Odavama paketi olemasolu piirab kallima hinda. Müüja peab veel võrdlema abiga teenuse lisatulu helirežissööri ajakuluga. Kui abi tõrjub välja teise tellimuse, kuulub ka selle saamata jäänud kate otsuse juurde.']
    ],
    table: [
      ['Klient', 'Iseseisvalt', 'Helirežissööri abiga'],
      ['Kogenud', '34 €', '40 €'],
      ['Algaja', '36 €', '61 €']
    ],
    task: 'Keelekoolil on 50 iseseisvat ja 30 juhendamist soovivat õppijat. Esimeste maksevalmidus on põhipaketi eest 45 € ja tagasisidega paketi eest 53 €. Teiste vastavad hinnangud on 48 € ja 78 €. Põhipaketi hind on 40 €. Hinnad on täiseurodes. Kõik valivad suurima netokasu ja kool tahab vältida viike. Põhipaketi muutuvkulu on 12 €, tagasisidega paketi oma kokku 27 €. Õpetajal jätkub aega ja püsikulud on samad.',
    checks: [
      ['Mis on kõrgeim täiseurodes hind, mille korral üksnes juhendamist soovivad õppijad eelistavad rangelt tagasisidega paketti?', 69, 0.000001, '€', 'Lisaväärtused on 53 − 45 = 8 € ja 78 − 48 = 30 €. Hinnavahe peab olema üle 8 € ja alla 30 €. Piirid on seega 48 € ja 70 €. Suurim sobiv täisarv on 69.'],
      ['Kui palju kasvab kogukate selle hinnaga võrreldes üksnes 40 € põhipaketi müügiga?', 420, 0.01, '€', 'Kõik 80 saaksid põhipaketist positiivset netokasu. Üleminekul suureneb kate 30 õppija puhul igaühel (69 − 27) − (40 − 12) = 14 €. Kokku lisandub 30 × 14 = 420 €.']
    ],
    defend: 'Juhendamise lisakasu võib rühmas kõikuda 27–30 € vahel. Mis hinnaga valiksid nad kõik tagasiside? Hinda ettevaatuse maksumust ja kirjelda sobivat hinnakatset.',
    model: 'Valiksin 66 €. Hinnavahe 26 € jääb ka väikseimast võimalikust lisakasust euro võrra allapoole. Kui kõik oleksid valinud ka 69 € paketi, loobuksin 30 × 3 = 90 € kattest. Võrdleksin sarnaste kursuste juhuslikult määratud hinnapakkumisi. Mõõdaksin katet kõigi pakkumise saanute kohta ja õpetaja tegelikku ajakulu.',
    criteria: ['Kontrollid mõlema rühma valikut ja loobumisvõimalust.', 'Tuletad viiki vältiva hinna kõige väiksemast lisakasust.', 'Arvutad katte muutuse ning määrad katsele otsustamiseks vajaliku mõõdiku.'],
    reading: [['MIT OpenCourseWare · 14.271, loeng 3 · Second-Degree Discrimination', 'https://ocw.mit.edu/courses/14-271-industrial-organization-i-fall-2022/mit14_271_f22_lec3slides.pdf']]
  },
  turundus: {
    title: 'Kas ostumäära tõus katab kampaania kulu?',
    lead: 'Uus reklaam suurendas katses ostumäära. Finantsjuht tahab enne järgmist tellimust teada, kui suurt kasvu on vaja kulude katmiseks ja kui täpselt katse seda kasvu mõõtis.',
    time: 90,
    sections: [
      ['Vali võrdluseks kaks läve', 'Tabelis on juhuslikult kahte rühma määratud lugejate ostud ühe nädala jooksul. Igaüks saab osta ühe raamatu. Ostumäär on kontrollrühmas 500 / 5000 = 0,10 ja reklaamirühmas 600 / 5000 = 0,12. Nende vahe d on 0,02 ehk kaks protsendipunkti. Nullist suurem vahe viitab lisaostudele. Kui raamatu kate on 20 € ja reklaam maksis 1500 €, vajame kulu katmiseks 75 lisaostu. Seega on teine lävi 75 / 5000 = 0,015 ehk 1,5 protsendipunkti.'],
      ['Kui täpselt on vahe mõõdetud?', 'Tähista ühe rühma ostumäära tähega p ja rühma suurust tähega n. Ühe vaatluse väärtus on ostu korral üks ja muidu null. Niisuguse tunnuse hajuvust kirjeldab dispersioon p × (1 − p). Sõltumatute vaatluste keskmise dispersiooni hindamiseks jaga see arv n-iga. Kahe sõltumatu rühma vahe leidmisel dispersioonid liituvad, sest kummagi rühma juhuslik kõikumine lisab ebakindlust. Liida hinnangud ja võta ruutjuur. Saad vahe standardvea ehk hinnangu tüüpilisele kõikumisele korduvates katsetes.'],
      ['Tõlgi vahemik eurodesse', 'Tabeli põhjal on standardviga √((0,10 × 0,90 + 0,12 × 0,88) / 5000) ≈ 0,00625. Ligikaudse 95% usaldusvahemiku piirid on d ± 1,96 × standardviga ehk 0,77 ja 3,23 protsendipunkti. Tegur 1,96 pärineb normaaljaotusest. Korruta mõlemad ümardamata piirid kümnendmurruna 5000 lugeja ja 20 € kattega ning lahuta 1500 €. Tulemuse vahemik ulatub ligikaudu −726 eurost 1726 euroni. Punkthinnang on 500 €.'],
      ['Kontrolli eeldusi', 'Sama meetodiga paljusid katseid korrates kataks umbes 95% nii leitud vahemikest tegeliku mõju. Lähendus sobib suurtele rühmadele, kus kummaski leidub vähemalt kümme ostjat ja kümme ostmata jätnut. Kui otsuse teeb terve pere ühiselt, tuleks juba loosida peresid ja arvestada sõltuvust pere sees. Eurodesse teisendus eeldab teadaolevat püsivat ühikukatet ja reklaamikulu. Uue hooaja nõudluse muutus lisab eraldi riski.']
    ],
    table: [
      ['Rühm', 'Määratud lugejad', 'Ostjad', 'Ostuta'],
      ['Kontroll', '5000', '500', '4500'],
      ['Reklaam', '5000', '600', '4400']
    ],
    task: 'Muuseumi juhuslikus katses on kummaski rühmas 2500 sõltumatut inimest. Kontrollrühmas ostis 200 ja teavituse rühmas 275 inimest. Pileti kate on 20 €, iga ostja soetab ühe pileti ja teadete saatmine maksis 1000 €. Kasuta kahe ostumäära vahe standardviga kummagi rühma enda ostumääraga ja tegurit 1,96. Ümarda alles lõpus.',
    checks: [
      ['Kui suur on teavituse rühma tasuvuseks vajalik ostumäära tõus protsendipunktides?', 2, 0.01, 'protsendipunkti', 'Vaja on 1000 / 20 = 50 lisaostjat. Rühmas on 2500 inimest, seega lävi on 100 × 50 / 2500 = 2 protsendipunkti.'],
      ['Kui suur on ostumäärade vahe ligikaudse 95% usaldusvahemiku alumine piir protsendipunktides? Ümarda sajandikuni.', 1.38, 0.005, 'protsendipunkti', 'Määrad on 0,08 ja 0,11. Standardviga on √((0,08 × 0,92 + 0,11 × 0,89) / 2500) ≈ 0,008283. Alumine piir on 100 × (0,03 − 1,96 × 0,008283) ≈ 1,38 protsendipunkti.']
    ],
    defend: 'Juhatus laiendab kampaaniat siis, kui 95% usaldusvahemiku alumine piir ületab tasuvusläve. Põhjenda otsust nii ostjate arvu kui ka eurode kaudu. Kuidas võiks järgmine katse ebakindlust vähendada?',
    model: 'Hinnanguliselt lisandus 75 ostjat ja tulemus oli 75 × 20 − 1000 = 500 €. Alumine piir vastab umbes 34 lisaostjale ja ümardamata arvudega ligikaudu 312 € kahjumile. Ostumäärade vahe usaldusvahemik jääb nullist kõrgemale, kuid sisaldab tasuvusläve. Juhatuse reegli järgi jätaksin laienduse ootele. Kavandaksin ette suurema valimi. Samade määrade juures vähendaks rühmade neljakordistamine standardviga poole võrra.',
    criteria: ['Eristad nullmõju ja tasuvusläve.', 'Teisendad mõjuhinnangu ja alumise piiri samale inimeste arvule ning rahasse.', 'Seod soovituse juhatuse reegliga ja selgitad valimimahu mõju.'],
    reading: [['OpenIntro Statistics · 6.2 Difference of two proportions · usaldusvahemik', 'https://stats.libretexts.org/Bookshelves/Introductory_Statistics/Introduction_to_Statistics_4e_%28Diez_et_al.%29/06%3A_Inference_for_Numerical_Data/6.02%3A_Difference_of_two_proportions']]
  },
  strateegia: {
    title: 'Kui palju tasub maksta turukatse eest?',
    lead: 'Väike tootja kaalub püsivat müügikohta. Nädalavahetuse proovimüük annaks vihje nõudluse kohta. Arvuta, kui sageli muudaks see vihje otsust ning kui kallist katset tasub tellida.',
    time: 90,
    sections: [
      ['Leia parim valik enne katset', 'Tugeva nõudluse korral teeniks müügikoht 12 000 €, nõrga korral kaotaks 6000 €. Tõenäosused on vastavalt 40% ja 60%. Loobumine annaks nulli. Summad on tänases rahas. Oodatava väärtuse leidmiseks korruta tulemused nende tõenäosustega ja liida korrutised. Avamise väärtus on 0,40 × 12 000 − 0,60 × 6000 = 1200 €. Riski suhtes neutraalne juht valiks avamise.'],
      ['Loe tabelit mõlemas suunas', 'Varasemates katsetes andis proovimüük hea märgi 75% tugeva ja 25% nõrga nõudlusega turgudel. Kujutle sadat võrreldavat turgu. Tabelis jaguneb 40 tugevat turgu kahte rühma. Hea märgi annab neist 30 ja halva 10. Nõrkadest turgudest annaks hea märgi veel 15. Hea märgi saanud 45 turust oleksid seega 30 tugevad. Tugeva nõudluse uuendatud tõenäosus on 30 / 45 ehk kaks kolmandikku. See on Bayesi reegli rakendus.'],
      ['Lahenda otsustuspuu lõpust algusse', 'Hea märgi järel annaks avamine keskmiselt (30 × 12 000 − 15 × 6000) / 45 = 6000 €. Halva märgi järel oleks vastav arv (10 × 12 000 − 45 × 6000) / 55 ≈ −2727 €. Viimasel juhul valiks juht loobumise. Kaalu nüüd mõlema haru parimat tulemust märgi saamise tõenäosusega. Enne katsekulu on tulemus 0,45 × 6000 + 0,55 × 0 = 2700 €.'],
      ['Hinda teabe väärtust', 'Katse võimaldab vältida osa valesid otsuseid. Teabe eest tasub maksta kuni 2700 − 1200 = 1500 €. Täiusliku ennustusega avataks müügikoht ainult tugeval turul. Oodatav kasum oleks 4800 € ja teabe väärtus 3600 €. Mõlemad võrdlused eeldavad, et katse ajal jääb müügikoht vabaks ja proovimüük ise ei muuda hilisemat nõudlust.']
    ],
    table: [
      ['Nõudlus', 'Hea märk', 'Halb märk', 'Kokku'],
      ['Tugev', '30', '10', '40'],
      ['Nõrk', '15', '45', '60'],
      ['Kokku', '45', '55', '100']
    ],
    task: 'Kirjastaja hindab tugeva nõudluse tõenäosuseks 40%. Tõlkeõiguste ost annaks siis 9000 € puhaskasu, nõrga nõudlusega 4000 € kahju. Loobumine annaks nulli. Katkendit saab enne otsust testida 700 € eest. Hea vastuvõtu tõenäosus on tugeva nõudluse korral 80% ning nõrga korral 20%. Katse hinda pole summades arvestatud. Kirjastaja maksimeerib oodatavat rahalist tulemust.',
    checks: [
      ['Kui suur on tugeva nõudluse tõenäosus protsentides pärast head vastuvõttu? Ümarda sajandikuni.', 72.73, 0.005, '%', 'Sajast juhtumist annavad hea märgi 40 × 0,80 = 32 tugevat ja 60 × 0,20 = 12 nõrka turgu. Neist 44 juhtumist 32 ehk 72,73% tähendavad tugevat nõudlust.'],
      ['Mitu eurot võidab kirjastaja katsetades võrreldes parima kohese otsusega? Arvesta katsekulu.', 500, 0.01, '€', 'Ilma katseta annab ost 0,40 × 9000 − 0,60 × 4000 = 1200 €. Halva märgiga 8 tugeva ja 48 nõrga turu puhul on oodatav tulemus negatiivne. Osta tasub ainult hea märgi järel. Selle strateegia väärtus on (32 × 9000 − 12 × 4000) / 100 = 2400 €. Eelis on 2400 − 700 − 1200 = 500 €.']
    ],
    defend: 'Testi korral tahab autor lisaks 600 € tagastamatut tasu õiguste hoidmise eest. Koosta soovitus, leia selle lisatasu ülempiir ja selgita, millal isegi üsna täpne katse oleks väärtusetu.',
    model: 'Teabe väärtus on 2400 − 1200 = 1200 €. Pärast 700 € katsekulu jääb lisatasu ülempiiriks 500 €. Kui lisatasu on 600 €, ostaksin õigused kohe, sest oodatav eelis katsetamise ees on 100 €. Kui kirjastaja ostaks õigused mõlema tulemuse korral, oleks teabe väärtus siin null.',
    criteria: ['Eristad hea märgi tõenäosust tugeva nõudluse tõenäosusest pärast head märki.', 'Valid kummaski harus eraldi parima tegevuse ja kontrollid valikut arvudega.', 'Võrdled parima kohe tehtava otsusega ja arvestad mõlemad tasud üks kord.'],
    reading: [['MIT OpenCourseWare · 15.053, loeng 19 · Decision trees 2, the value of information', 'https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/resources/mit15_053s13_lec19/']]
  },
  juhtimine: {
    title: 'Kuidas kujundada tulemustasu, kui pingutust on raske jälgida?',
    lead: 'Hooldusfirma maksab tehnikule lisatasu, kui seade töötab pärast remonti tõrgeteta. Milline preemia muudaks töövõtet ja tasuks end ettevõttele ära?',
    time: 90,
    sections: [
      ['Miks leping jääb ebatäielikuks?', 'Tööandja delegeerib otsuse töötajale. Majandusteoorias nimetatakse ülesande andjat käsundiandjaks ehk printsipaaliks ja täitjat agendiks. Tehnik teab, kas ta kontrollis kõiki võimalikke rikkeallikaid. Juht näeb hiljem ainult seda, kas rike kordus. Tulemust mõjutab ka varuosa kvaliteet. Kui pärast lepingu sõlmimist tehtav varjatud valik mõjutab teise poole heaolu, tekib moraalirisk. Üks ebaõnnestumine ütleb töötaja hoolsuse kohta vähe.'],
      ['Leia töötaja valik', 'Tabelis on põhjalik kontroll töötajale koormavam. Lisapingutuse ebamugavuse rahaline väärtus on 12 €. Olgu kindel tasu S ja õnnestumisel makstav lisatasu B. Riski suhtes neutraalne töötaja võrdleb oodatavat tasu pärast pingutuskulu. Tavalise kontrolli korral saab ta S + 0,60 × B ja põhjaliku korral S + 0,80 × B − 12. Lahuta mõlemast avaldisest ühine kindel tasu S. Põhjalik töö on rangelt eelistatud, kui 0,20 × B > 12 ehk B > 60 €.'],
      ['Kontrolli, kas töötaja võtab töö vastu', 'Valitud töövõtte oodatav netokasu peab ulatuma vähemalt parima muu töö väärtuseni. Seda nimetatakse osalemistingimuseks. Kui kindel tasu on 100 € ja preemia 65 €, annab põhjalik kontroll 100 + 52 − 12 = 140 € ning tavaline 139 €. Kui mujal saaks töötaja pärast pingutuskulu arvestamist kindlalt 145 €, valiks ta teise töö.'],
      ['Arvuta tööandja tegelik kulu', 'Kui muu töö väärtus on 95 €, piisaks palkamiseks 100 € kindlast tasust. Õnnestumine annab firmale võrreldes ebaõnnestumisega 300 € lisakatet enne töötasu. Preemia tõstab õnnestumise tõenäosust 0,20 võrra ja annab juurde 60 € oodatavat katet. Ettevõte premeerib ka juhtumeid, mis oleksid niigi hästi lõppenud. Oodatav kulu on 0,80 × 65 = 52 €, seega jääb juurde 8 €.']
    ],
    table: [
      ['Töövõte', 'Õnnestumise tõenäosus', 'Töötaja pingutuskulu'],
      ['Tavaline kontroll', '60%', '0 €'],
      ['Põhjalik kontroll', '80%', '12 €']
    ],
    task: 'Klienditoe spetsialist saab ühe juhtumi eest kindlalt 120 €. Alternatiivse töö netokasu oleks 115 €. Tavalise töö korral laheneb probleem esimese kontaktiga 50% tõenäosusega. Põhjalikum eeltöö tõstab tõenäosuse 75%-ni ja toob töötajale 15 € lisapingutuskulu. Esimese kontaktiga lahendamine säästab ettevõttele 220 €. Mõlemad pooled on riski suhtes neutraalsed. Preemiat makstakse iga esimesel kontaktil lahendatud juhtumi eest. Muud kulud jäävad samaks.',
    checks: [
      ['Milline on väikseim täiseurodes preemia, millega töötaja eelistab rangelt põhjalikumat eeltööd?', 61, 0.000001, '€', 'Lisapingutuse tasuks on (0,75 − 0,50) × B. See peab ületama 15 €. Täpselt 60 € annaks viigi. Esimene sobiv preemia on 61 €.'],
      ['Kui preemia on 64 €, kui palju paraneb ettevõtte oodatav tulemus juhtumi kohta võrreldes sama kindla tasuga ilma preemiata?', 7, 0.01, '€', 'Töötaja netokasu on 120 + 0,75 × 64 − 15 = 153 €, tavavõttega 152 €. Mõlemad ületavad 115 €. Ettevõtte lisasääst on 0,25 × 220 = 55 € ja preemiakulu 0,75 × 64 = 48 €. Jääb 7 €.']
    ],
    defend: 'Pärast preemia kehtestamist sulgevad töötajad rohkem juhtumeid, aga kliendid helistavad tagasi. Kavanda üks muudatus mõõdikus ja üks muudatus töökorralduses. Nimeta ka nende võimalik kõrvalmõju.',
    model: 'Loeksin juhtumi lahendatuks, kui sama viga seitsme päeva jooksul uuesti ei ilmne. Jagaksin võrreldava raskusega juhtumeid töötajate vahel loosiga ning kontrolliksin valimit koos meeskonnaga. See vähendab lihtsate tööde väljavalimist. Hilisem tasumine suurendab töötaja ebakindlust ning korduv viga võib tuleneda tootest. Vaidluste lahendamiseks jätaksin võimaluse juhtum eraldi läbi vaadata.',
    criteria: ['Eristad töötaja osalemist ja töövõtte valikut.', 'Arvestad lisasäästu ja kõigi õnnestumiste preemiakulu.', 'Seod mõõdiku tegeliku kvaliteediga ja selgitad, kes kannab juhuslike ebaõnnestumiste riski.'],
    reading: [['CORE Econ · Economy, Society, and Public Policy 6.15 · Principals and agents', 'https://books.core-econ.org/espp/book/text/06.html']]
  }
});
