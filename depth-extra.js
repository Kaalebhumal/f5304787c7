Object.assign(window.ACADEMY_DEPTH,{
 intervjuu:{
  title:'Miks ost jäi ära? Kaks uurijat loevad samu intervjuusid',
  lead:'Tartu koolitaja teab, et inimesed jõuavad registreerimislehele ja lahkuvad. Enne hinna langetamist proovi eristada rahapuudust, usalduse puudust ja ebasobivat aega. Tabeli kuus väljamõeldud vastust pärinevad eri inimestelt.',
  time:80,
  table:[['Väljavõte','Uurija A','Uurija B'],['1. Olin tol õhtul tööl.','Aeg','Aeg'],['2. Enne palgapäeva ei jätkunud raha.','Raha','Raha'],['3. 90 eurot tundmatu juhendaja eest?','Raha','Usaldus'],['4. Ma ei leidnud ühtki näidist.','Usaldus','Usaldus'],['5. Tahtsin enne otsust ühe korra proovida.','Usaldus','Usaldus'],['6. Õhtune lapsehoid maksaks sama palju kui kursus.','Aeg','Raha']],
  sections:[
   ['Mis on sinu vaatlusühik?', 'Üks rida kirjeldab üht konkreetset ostuotsust. Kui ühele osalejale kuuluks kolm väljavõtet, annaks ridade loendamine talle kolm häält. Erista inimese, otsuse ja tekstikatke tasand. Küsi intervjueeritavalt, mis juhtus vahetult enne lehe sulgemist. Küsimus „Kas hind oli liiga kõrge?“ pakub talle juba seletuse ette.'],
   ['Kirjuta otsustusreegel', 'Koosta kodeerimisjuhend. „Raha“ hõlmab selgelt nimetatud eelarvepiirangut, „aeg“ graafiku sobimatust ja „usaldus“ kahtlust teenuse väärtuses. Kolmandas reas võib klient suuta maksta, kuid kahelda kvaliteedis. Märgi selline koht eraldi üles ja säilita algne sõnastus. Uurijad kodeerivad kõigepealt sõltumatult. Võrdle seejärel, kus nende otsustusreeglid lahknesid.'],
   ['Mõõda kokkulangevust', 'Kui kaks hindajat annavad kahekümnest vastusest kaheksateistkümnele sama koodi, on nähtav kooskõla 90%. Kui mõlemad kasutavad üht koodi 90% ja teist 10% juhtudel, oleks sõltumatute otsuste korral oodatav kooskõla 0,9² + 0,1² = 0,82. Coheni kapa on (0,90 − 0,82) / (1 − 0,82) ≈ 0,44. Kasuta seda arvutust ühe vastastikku välistava sildi puhul. Kapa ei ütle, kas valitud kategooriad tabasid tegelikku põhjust.'],
   ['Otsi vastunäidet', 'Valimisse sattusid ainult need, kes olid nõus ostust loobumist selgitama. Võrdle ka sama hinna juures ostnud inimestega. Küsi, millist infot nad enne maksmist said. Kui ka ostjad kahtlesid juhendajas, uuri, kuidas nad kõhklusest üle said. Loo alternatiivne pakkumine alles pärast seda võrdlust.']
  ],
  task:'Kasuta tabelis esialgu kummagi uurija üht põhikoodi. Leia nähtav kooskõla ja seejärel kapa. Juhusliku kokkulangevuse jaoks korruta iga koodi osakaal A vastustes selle osakaaluga B vastustes ning liida korrutised.',
  checks:[['Mitu protsenti kuuest koodipaarist langeb kokku?',66.66667,0.01,'%', 'Uurijad nõustusid ridades 1, 2, 4 ja 5. Nelja ja kuue jagatis on umbes 66,67%.'],['Kui suur on Coheni kapa skaalal −1 kuni 1?',0.5,0.001,'kapa','A kasutab iga koodi kaks korda. B sagedused on 1, 2 ja 3. Oodatav kooskõla on (2 × 1 + 2 × 2 + 2 × 3) / 36 = 1/3. Kapa on (2/3 − 1/3) / (1 − 1/3) = 0,5.']],
  defend:'Kirjuta kaks täpsustavat küsimust kuuenda vastuse jaoks. Kujunda järgmiseks nädalaks katse, mis eristab ajapiirangut ja rahalist takistust. Põhjenda, kuidas tagad vabatahtliku osalemise.',
  model:'Küsiksin, kuidas ta tavaliselt koolituse ajaks lapsehoiu korraldab ja milliseid võimalusi ta tookord kaalus. Võrdleksin loa andnud huviliste seas juhuslikult pakutud kellaaegu ja eraldi soodustust. Sisu ja juhendaja jääksid samaks. Mõõdaksin tasulisi registreerumisi. Ajamuutus võib samuti lapsehoiu hinda muuta, mistõttu küsiksin jätkuvestluses, kuidas valik tegelikult sündis.',
  criteria:['Seletad kaht erinevat tõlgendust sama katke põhjal.','Küsimused jätavad vastajale võimaluse mõlemad hüpoteesid ümber lükata.','Kirjeldad nõusolekut, anonüümseid märkmeid ja valimi piire.'],
  reading:[['TÜ õpibaas · kvalitatiivne sisuanalüüs','https://samm.ut.ee/kvalitatiivne-sisuanalyys/'],['TÜ õpibaas · intervjuu','https://samm.ut.ee/intervjuu/']]
 },
 matemaatika:{
  title:'Kumb lisatund on väärtuslikum? Tootmisplaan kahe piiranguga',
  lead:'Kaks toodet vajavad samu seadmeid ja inimesi eri vahekorras. Otsusta, kui palju toota ning kas tasub osta üks tund lisavõimsust. Harjutad lineaarvõrrandeid, maatriksit, optimeerimist ja varihinda.',
  time:100,
  table:[['Ressurss','Toode X','Toode Y','Saadaval'],['Masinatunnid','2','1','100 h'],['Töötunnid','1','2','80 h'],['Kate ühikult','30 €','24 €','—']],
  sections:[
   ['Esmalt mudel', 'Olgu x ja y nädalas toodetud kogused. Kõik toodetu müüakse ära, kate ühikult on püsiv ja toota võib ka murdosades, näiteks tonnides. Maksimeeri katet 30x + 24y tingimustel 2x + y ≤ 100, x + 2y ≤ 80 ning x ja y ≥ 0. Eesmärgi ja piirangute ühikud peavad kummaski võrrandis klappima.'],
   ['Lõikepunkt', 'Kui mõlemad ressursid kasutatakse ära, on mõlemad piirangud võrdused. Korruta esimene võrrand kahega ja lahuta sellest teine. Saad 3x = 120, seega x = 40 ja y = 20. Maatriksi A esimene rida on (2, 1) ja teine (1, 2). Determinant 2 × 2 − 1 × 1 = 3 on nullist erinev, nii et võrdustel on üksainus ühine lahend.'],
   ['Tõesta, et leidsid parima plaani', 'Teostatav hulk on hulknurk. Lineaarse eesmärgi maksimum on saavutatav mõnes selle tipus. Arvuta kõigi tippude katted. Tootmata jätmine annab 0 eurot, ainult X annab 50 × 30 = 1500 eurot ja ainult Y annab 40 × 24 = 960 eurot. Lõikepunktis on kate 40 × 30 + 20 × 24 = 1680 eurot. Kui mõne külje siht oleks samasugune nagu võrdse katte joonel, võiks parimaid plaane olla mitu.'],
   ['Tuleta varihind', 'Kirjuta masinatundide arvuks M ja töötundide arvuks T. Lahendades sama süsteemi saad x = (2M − T) / 3 ja y = (2T − M) / 3. Asenda need katte valemisse. Pärast koondamist on kate 12M + 6T. Kui mõlemad piirangud jäävad siduvaks, kasvatab täiendav masinatund katet 12 euro ja töötund 6 euro võrra. Vaata ka vastupidist suunda. Ühe X jaoks kulub ressursse väärtusega 2 × 12 + 6 = 30 eurot.'],
   ['Kus arvutus enam ei kehti?', 'Kui M kasvab üle 160 tunni ja T jääb 80 juurde, annab võrrand negatiivse y. Siis on tööjõud üksi kitsaskohaks. Kontrolli mudelit ka siis, kui müük on piiratud, lisavahetus toob püsikulu või toota saab ainult terveid seadmeid.']
  ],
  task:'Masinatunde saab ühekordselt juurde osta 15 tundi hinnaga 9 eurot tunnis. Töötunde on endiselt 80. Leia uus optimum ja tehingu netovõit.',
  checks:[['Kui palju toodet X teeksid uues optimumis?',50,0.001,'ühikut','M = 115 ja T = 80. Seega x = (230 − 80) / 3 = 50 ja y = (160 − 115) / 3 = 15.'],['Kui palju kasvab tulemus pärast lisatundide eest tasumist?',45,0.01,'€','Kate kasvab 15 × 12 = 180 eurot ja lisakulu on 15 × 9 = 135 eurot. Võit on 45 eurot. Kontrolli otse tehtega 50 × 30 + 15 × 24 − 1680 − 135.']],
  defend:'Tarnija müüb nüüd ainult 90 lisatunni paketti sama tunnihinnaga. Kas võtad pakkumise vastu? Tee uus plaan ja selgita, millise eelduseni varihind kehtis.',
  model:'Töötunde jagub kuni 80 ühiku X jaoks. X annab töötunni kohta 30 eurot ja Y 12 eurot. Parim kate on seega 2400 eurot, kasutusel on 160 masinatundi. Algtasemest lisandub 720 eurot, kuid pakett maksab 810 eurot. Loobun, sest viimase 30 tunni jaoks ei jätku töötunde.',
  criteria:['Mudel eristab saadaval olevat ja kasutatud võimsust.','Kontrollid ka ühe tootega plaane.','Seod pakkumise hinna katte juurdekasvuga ning tuvastad piiri.'],
  reading:[['MIT · kahe lineaarvõrrandi geomeetria','https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/b75b75a77749292f4bb34d709e91379d_MIT18_02SC_notes_7.pdf']]
 },
 uurimus:{
  title:'Kas Eesti jaekaubandus jõudis langusest välja?',
  lead:'Ajalehe pealkiri ütleb, et turg kasvas. Jaeketi juhatus tahab teada, kas varasem müügimaht taastus ja kas avada järgmine pood. Kasuta allolevaid ümardatud aastamuutusi ning kontrolli pärast viimaseid avalikke andmeid.',
  time:120,
  table:[['Ajavahemik','Mida võrreldakse?','Mahu muutus'],['2024 vs 2023','Terve aasta','−3%'],['2025 vs 2024','Terve aasta','+2%'],['Dets 2024 vs dets 2023','Üks kuu','+1%'],['Dets 2025 vs dets 2024','Üks kuu','0%']],
  sections:[
   ['Täpsusta väide enne arvutamist', 'Aastakasv, endise taseme taastumine ja ühe ettevõtte tasuvus on kolm erinevat küsimust. Esimesele vastab aastamuutus. Teise jaoks vajad ühise alguspunktiga indeksit. Kolmas eeldab vähemalt piirkondlikku nõudlust, võimalikku turuosa, ühikukatete ja püsikulude hinnangut. Kirjuta üles, mille kohta iga näitaja tõendit annab.'],
   ['Ahelda võrreldavad perioodid', 'Kui esimese perioodi muutus on g ja teise oma h kümnendmurruna, siis algtasemest 100 saab 100 × (1 + g) × (1 + h). Korrutades sulud lahti näed liiget g × h, mis protsente lihtsalt liites kaob. Näiteks 20% languse järel vajab turg taastumiseks 25% kasvu, sest 80 × 1,25 = 100.'],
   ['Miks võib detsember anda teise vastuse?', 'Alusta detsembrit eraldi indeksist 100. Kaks kuuvõrdlust annavad 100 × 1,01 × 1,00 = 101. See järeldus puudutab kolme aasta detsembreid. Jõulumüük ja kampaaniate ajastus võivad kuu tulemust tugevalt muuta. Ära ühenda detsembri kasvumäära terve aasta indeksiga.'],
   ['Erista käivet ja mahtu', 'Kui samal perioodil suureneb jooksevhinnas käive 6% ja võrreldav müügimaht kasvab 2%, siis nende kasvutegurite suhe on 1,06 / 1,02 ≈ 1,0392. Vahe vastab ligikaudu 3,92% kaudsele hinnamuutusele. Siin on tegemist arvutusnäitega. Kontrolli enne rakendamist, kas andmed hõlmavad samu ettevõtteid, samu perioode ja sama tegevusala.'],
   ['Tee tulemus korratavaks', 'Tabel kasutab Statistikaameti aastakokkuvõtetes avaldatud ümardatud määrasid. Laadi KM020 tabelist võrreldav püsiva alusega aegrida. Hoia algfail ja arvutus eraldi. Salvesta väljavõtte kuupäev, filtri valik ja ühikud. Kui taasarvutus erineb, kontrolli ümardamist ja andmete hilisemat täpsustamist. Ära muuda arve vanema pressiteate järgi.']
  ],
  task:'Võta 2023. aasta keskmiseks müügimahu indeksiks 100. Ahelda tabeli kaks tervet aastat. Ümarda mõlemad vastused kahe komakohani.',
  checks:[['Milline on 2025. aasta ligikaudne mahuindeks?',98.94,0.005,'indeksipunkti','100 × 0,97 × 1,02 = 98,94. Aastane kasv kattis ainult osa varasemast langusest.'],['Kui suurt kasvu vajab see indeks algtasemele jõudmiseks?',1.07,0.005,'%','Kasv arvutatakse tasemelt 98,94. Tehe 100 × (100 / 98,94 − 1) annab ligikaudu 1,07%.']],
  defend:'Koosta jaeketi juhatusele 150-sõnaline otsus. Selgita kahe näitaja erinevust, nimeta üks kohalik lisatõend ning määratle tulemus, mille korral muudaksid oma soovitust.',
  model:'Aastane kasv pöördus positiivseks, kuid ümardatud andmete põhjal jäi aasta maht alla 2023. aasta taseme. Detsembri võrdlus oli tugevam. Enne püsivat rendikohustust mõõdaksin kavandatud asukohas ajutise müügipunkti lisakatet, arvestades müügi võimalikku vähenemist lähimas olemasolevas poes. Kui ettevaatlik lisakatte hinnang katab rendi, personali ja kapitalikulu ka nõrgemal kuul, kaaluksin avamist.',
  criteria:['Kaks ajavahemikku ja nende võrdlusbaasid on selgelt eristatud.','Tähistad ümardamise ja eristad Eesti üldnäitajat kohalikust nõudlusest.','Soovitus sisaldab kontrollitavat tingimust, mille täitumisel otsus muutub.'],
  reading:[['Statistikaamet · 2024. aasta kokkuvõte','https://stat.ee/et/uudised/jaekaubandusettevotete-muugimaht-kahanes-eelmisel-aastal-3'],['Statistikaamet · 2025. aasta kokkuvõte','https://stat.ee/et/uudised/jaekaubandusettevotete-muugimaht-suurenes-mullu-2'],['Statistikaamet · tabel KM020','https://andmed.stat.ee/et/stat/majandus__sisekaubandus__jaemuugi-mahuindeksid/KM020']]
 }
});
