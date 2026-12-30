// The shop and the weekly records form a fictional teaching dataset.
window.ECON.push(
{
  title: 'Kas reklaamile tasub kulutada veel sada eurot?',
  question: 'Mida peaksid teadma enne, kui soovitad e-poel reklaamieelarvet suurendada?',
  lead: 'Kujutle, et aitad sõbral pidada väikest e-poodi Puiduring. Müüte puidust lõikelaudu. Pühapäeva õhtul palub sõber sul kinnitada järgmise nädala reklaamieelarve. Kas jääte kavandatud 300 euro juurde või tõstate summa 400 euroni? Sõber näitab sulle viimase viie nädala müügiaruannet. Suurema reklaamikuluga nädalatel tuli keskmiselt rohkem tellimusi. Kas sellest teadmisest piisab?',
  sections: [
    {
      title: 'Kui palju peaks juurde müüma?',
      paragraphs: [
        'Kõigepealt uurid, kui palju raha ühest tellimusest poodi jääb. Klient maksab 70 eurot. Puit, valmistamine, pakend ja saatmine lähevad kokku maksma 30 eurot. Arvutuse lihtsustamiseks on kõik summad käibemaksuta ja eeldame, et tellimusi ei tagastata. Vaba tootmisvõimsust on piisavalt.',
        'Vahe, 40 eurot, on ühe tellimuse kate enne reklaamikulu. Sellest peab jätkuma ka töökoja üüriks. Üür on mõlema reklaamieelarve puhul sama, nii et eelarvete võrdlemisel võib selle kõrvale jätta.',
        'Kui sada eurot lisaraha toob kaks uut tellimust, teenid katet 80 eurot ja kaotad kokku 20 eurot. Kolme lisatellimuse korral jääb aga 20 eurot üle. Pikas plaanis tasub lisakulu end täpselt ära siis, kui iga reklaamile lisatud sada eurot toob keskmiselt kaks ja pool täiendavat tellimust. Näiteks kahe nädala peale kokku viis.'
      ],
      formula: 'Tasuvuspiir = 100 € lisakulu ÷ 40 € katet tellimuse kohta = 2,5 lisatellimust'
    },
    {
      title: 'Kuidas panna kaks aruannet omavahel kokku?',
      paragraphs: [
        'Reklaamiplatvorm näitab kulusid päevade kaupa. Poe aruandes on iga tellimuse juures tasumise kuupäev. Kuna otsustate eelarve üle kord nädalas, liidad kulud esmaspäevast pühapäevani ja otsid kõrvale sama nädala tasutud tellimuste arvu. Proovime seda viie väljamõeldud nädala andmetega.',
        'Loe esmalt ainult rida B. Sel nädalal kulutas pood reklaamile 200 eurot ja sai kokku 14 tasutud tellimust. Osa ostjaid võis leida poe sõbra soovitusel. Tabelisse lähevad ka need ostud, sest sind huvitab kogu poe tulemus. Kui reklaam lihtsalt suunab senise kliendi teist teed pidi kassasse, ei ole pood veel uut tellimust võitnud.'
      ],
      table: [
        ['Nädal', 'Reklaamikulu', 'Tasutud tellimusi'],
        ['A', '100 €', '14'], ['B', '200 €', '14'], ['C', '300 €', '19'],
        ['D', '400 €', '24'], ['E', '500 €', '24']
      ],
      caption: 'Üks rida kirjeldab üht nädalat. Viie nädala jooksul sai pood kokku 95 tellimust.'
    },
    {
      title: 'Miks meil on viis vaatlust, kuigi tellimusi on 95?',
      paragraphs: [
        'Nädala B kõigi 14 tellimuse juurde võiks kirjutada sama reklaamikulu, 200 eurot. Kui need read nüüd kokku liita, saaksid kuluks 2800 eurot. Viga tekib sellest, et üks ja sama nädala väljaminek läks arvesse 14 korda.',
        'Meie võrdluse ühik ehk vaatlusühik on nädal. Ühe nädala kohta kirja pandud andmed moodustavad ühe vaatluse. Omadusi, mida iga nädala kohta mõõdame, nimetatakse tunnusteks. Reklaamikuluga püüame selgitada, miks tasutud tellimuste arv nädalati erineb. Seetõttu on reklaamikulu siin selgitav tunnus ja tellimuste arv sõltuv muutuja.'
      ]
    },
    {
      title: 'Sama tabel, kolm eri küsimust',
      paragraphs: [
        'Kirjeldamine. Mitu tellimust oli nädalal D rohkem kui nädalal C? Vastuse saad otse tabelist. Vahe oli 24 − 19 ehk viis tellimust.',
        'Ennustamine. Kui kavandad 400 euro suurust reklaamikulu, mitu pakendit võiksid aegsasti valmis panna? Ühel sellisel nädalal läks vaja 24 pakendit. Ainult ühe nädala peale on aga riskantne lootma jääda. Järgmises peatükis kasutame ennustamiseks kõiki viit nädalat.',
        'Põhjuse uurimine. Mitu tellimust oleks samal nädalal D tulnud siis, kui oleksid kulutanud ainult 300 eurot? Seda arvu tabelis ei ole. Võib-olla oleks kingituste ostuhooajal tulnud ka väiksema eelarvega 23 tellimust. Sellisel juhul lisas suurem eelarve ainult ühe tellimuse ja tõi 60 eurot kahju.'
      ]
    },
    {
      title: 'Mida sõbrale pühapäeva õhtul vastata?',
      paragraphs: [
        'Sa tead nüüd, millal oleks kulutuse suurendamine tulus. Endiselt on lahtine, kui palju müüki just lisaraha juurde tooks. Küsi sõbralt, mille järgi ta varasematel nädalatel eelarve valis. Kui ta teadis juba ette, millal on rohkem ostjaid oodata, võib osa tabelis nähtavast seosest tulla sellest otsusest.',
        'Siit algab ökonomeetria. Majanduslik arutlus andis meile tasuvuspiiri. Andmetega saame hinnata, kui tugev on reklaamikulu ja tellimuste seos. Seejärel tuleb uurida, millistel tingimustel saab seda seost kasutada eelarve muutmise mõju hindamiseks.'
      ]
    }
  ],
  takeaway: 'Puiduringi jaoks loevad need ostud, mis väiksema eelarve korral oleksid jäänud tegemata. Nende väärtust tuleb võrrelda reklaami lisakuluga.',
  calc: ['Ühel nädalal tõsteti eelarvet 120 euro võrra. Oletame, et just tänu sellele lisandus neli tellimust. Kui palju suurenes kasum, kui iga tellimuse kate enne reklaamikulu oli 40 € ja muud kulud ei muutunud?', 40, '€', 'Neli lisatellimust andsid 4 × 40 € = 160 € katet. Pärast lisakulu mahaarvamist jäi alles 160 € − 120 € = 40 €.'],
  quiz: ['Millise väite saad teha ainuüksi tabeli põhjal?', ['Suurem eelarve tõi nädalal D juurde viis tellimust.', 'Nädalal D sai pood viis tasutud tellimust rohkem kui nädalal C.', 'Järgmine 400-eurose eelarvega nädal toob täpselt 24 tellimust.'], 1, 'Kaht tegelikult toimunud nädalat saad võrrelda otse. Kulutuse mõju ja järgmise nädala müügi üle otsustamiseks on vaja lisateavet.'],
  apply: 'Sõber uurib makseandmeid. Ostjad tasuvad tihti alles nädal pärast reklaami nägemist. Mis võib juhtuda sinu võrdlusega? Kuidas andmestikku täiendaksid?',
  model: 'Nädala C reklaam võib tuua osa oste alles nädalal D. Seepärast paneksin iga nädala juurde kirja ka eelmise nädala reklaamikulu. Hoiaksin maksete arvestuse ühesugusena ja jätaksin viimase kampaania järel aega hilisemate ostude laekumiseks. Ka nii ei tea ma veel, millised ostud oleksid reklaamita ära jäänud.',
  reading: [
    ['Nick Huntington-Klein, The Effect, 2. peatükk · Uurimisküsimuse valik', 'https://www.theeffectbook.net/ch-ResearchQuestions.html'],
    ['The Effect, 3. peatükk · Vaatlused ja tunnused', 'https://www.theeffectbook.net/ch-DescribingVariables.html']
  ]
},
{
  title: 'Viis nädalat ja üks regressioonisirge',
  question: 'Miks ennustada 400-eurose reklaamikulu korral 22 tellimust, kui tegelikult tuli 24?',
  lead: 'Puiduringi pakenditarnija palub juba täna teada anda, mitu karpi teil järgmisel nädalal vaja läheb. Igasse karpi mahub ühe kliendi tellimus. Eelarvet pole veel kinnitatud. Sõber pakub välja lihtsa reegli. Kui tõsta eelarvet sada eurot, tuleb viis tellimust rohkem, sest nii juhtus nädalate C ja D vahel. Vaatad tabelist ka muutust nädalast A nädalasse B ning nädalast D nädalasse E. Mõlemal korral kasvas kulu saja euro võrra, tellimuste arv jäi aga samaks. Kuidas võtta arvesse ka neid nädalaid?',
  sections: [
    {
      title: 'Alustame ennustusest, mis ei arvesta reklaami',
      paragraphs: [
        'Kui teaksid ainult viie nädala tellimuste arve, võiksid ennustada iga nädala kohta nende aritmeetilist keskmist. Kokku tuli 14 + 14 + 19 + 24 + 24 = 95 tellimust. Jaga see viiega ja saad 19 tellimust nädalas.',
        'Selline ennustus on esimese kahe nädala jaoks viis tellimust liiga suur ja viimase kahe jaoks viis liiga väike. Paned tähele, et mõlemal korral, kui ennustus oli liiga optimistlik, oli reklaamikulu alla 300 euro. Proovime ennustust kuluga koos tõsta.'
      ]
    },
    {
      title: 'Kuidas võrrelda kahte võimalikku sirget?',
      paragraphs: [
        'Mõõdame nüüdsest reklaamikulu sadades eurodes ja tähistame seda tähega x. Nädala D puhul on x = 4. Tegelik tellimuste arv on y = 24. Sellist ühe selgitava tunnuse ja tulemuse vahelise seose kirjeldamist sirge abil nimetatakse lihtsaks lineaarseks regressiooniks. Kui kanname iga nädala kohta kulu rõhtteljele ja tellimuste arvu püstteljele, saame viis punkti. Nende vahelt tõmmatud sirge annab iga kulu jaoks ühe ennustuse. Seda tähistab ŷ ehk „y katusega“.',
        'Proovi kõigepealt sirget ŷ = 13 + 2x. Nädalal D ennustab see 13 + 2 × 4 = 21 tellimust. Tegeliku tulemuse ja ennustuse vahet nimetatakse jäägiks. Siin on jääk 24 − 21 = 3. Nädalal A on see 14 − 15 = −1.',
        'Lihtsalt liites kustutaksid vastasmärgilised jäägid üksteist. Kui tõstad kõik jäägid ruutu ehk korrutad iga jäägi iseendaga, annavad nii kolm tellimust liiga palju kui ka kolm liiga vähe summasse üheksa. Suured eksimused saavad eriti suure kaalu. Vähimruutude meetod valib võimalike sirgete seast selle, mille jääkide ruutude summa on kõige väiksem.'
      ],
      table: [
        ['Katse', 'Jäägid A–E', 'Ruutude summa'],
        ['Alati 19', '−5, −5, 0, 5, 5', '100'],
        ['13 + 2x', '−1, −3, 0, 3, 1', '20'],
        ['10 + 3x', '1, −2, 0, 2, −1', '10']
      ],
      caption: 'Kolmas sirge sobib neist kõige paremini. Järgmisena leiame, miks just selle sirge kalle on kõigi võimalike kallete seas parim.'
    },
    {
      title: 'Kust tuleb kalle 3?',
      paragraphs: [
        'Sirge võrrand on ŷ = a + bx. Kalle b ütleb, kui palju muutub ennustus, kui x kasvab ühe võrra. Vabaliige a määrab, kui kõrgel sirge asub. Kui kalle on valitud, saab vabaliiget muutes sirget veel üles või alla nihutada. Vähima ruutvea korral on keskmine ennustus võrdne tegeliku keskmisega. Muidu saaksime keskmise vea võrra nihutades ruutude summat vähendada.',
        'Keskmine kulu on (1 + 2 + 3 + 4 + 5) ÷ 5 = 3 ja keskmine tellimuste arv 19. Seega peab sirge läbima punkti (3, 19). Mõõdame nüüd iga punkti kaugust sellest keskpunktist. Tähistame kuluerinevust tähisega Δx ja tellimuste erinevust tähisega Δy. Kreeka täht Δ ehk delta tähistab siin vahet keskmisega.',
        'Nädala A kulu jäi keskmisest kaks ühikut ja müük viis tellimust allapoole. Kahe negatiivse arvu korrutis on positiivne. Nädal E oli mõlemal teljel üle keskmise ja annab samuti positiivse korrutise. Kui müük oleks suurema kuluga hoopis väiksem, kisuks selle nädala korrutis kallet allapoole.'
      ],
      table: [
        ['Nädal', 'Δx', 'Δy', 'Δx × Δy', '(Δx)²'],
        ['A', '−2', '−5', '10', '4'], ['B', '−1', '−5', '5', '1'],
        ['C', '0', '0', '0', '0'], ['D', '1', '5', '5', '1'], ['E', '2', '5', '10', '4'],
        ['Kokku', '0', '0', '30', '10']
      ],
      formula: 'Kalle b = korrutiste summa ÷ kuluerinevuste ruutude summa = 30 ÷ 10 = 3',
      caption: 'Kalle on kolm tellimust saja euro kohta. Kui oleksime kasutanud eurosid, oleks sama kalle 0,03 tellimust euro kohta.'
    },
    {
      title: 'Kontrollime, et paremat sirget tõesti ei ole',
      paragraphs: [
        'Keskpunkti läbival sirgel on iga jääk Δy − b × Δx. Ruudu avamisel saad (Δy)² − 2b × Δx × Δy + b² × (Δx)². Liida nüüd viie nädala vastavad arvud kokku. Esimeste liikmete summa on (−5)² + (−5)² + 0² + 5² + 5² = 100 ja ülejäänud kaks summat leiad tabelist.',
        'Saad 100 − 60b + 10b². Sama avaldise saab kirjutada kujul 10 + 10 × (b − 3)². Ükski ruut ei saa olla negatiivne. Seega on vähim võimalik summa 10 ning selle saad täpselt siis, kui b = 3.',
        'Kuna sirge läbib keskpunkti, peab kehtima 19 = a + 3 × 3. Siit saad vabaliikme a = 10. Ettevaatust selle tõlgendamisel. Meil polnud ainsatki reklaamita nädalat, nii et kümme tellimust nullkulu korral on sirge pikendus väljapoole vaadeldud andmeid.'
      ],
      formula: 'Prognoos 400 € juures on ŷ = 10 + 3 × 4 = 22 tellimust.'
    },
    {
      title: 'Kui palju paremaks ennustus läks?',
      paragraphs: [
        'Võrreldes esialgse 19 tellimuse reegliga kahanes jääkide ruutude summa sajalt kümnele ehk 90%. Seda suhtelist paranemist mõõdab determinatsioonikordaja R². Meie näites on R² = 1 − 10 ÷ 100 = 0,90.',
        'Arvutasime sobivuse samade nädalate põhjal, millega sirge leidsime. Uute nädalate ennustamiseks katsetaksin mõlemat reeglit ka hilisemate nädalate peal. Tarnijale ütleksin, et 22 on mudeli keskne prognoos. Mitu varupakendit juurde tellida, sõltub juba sellest, kui kulukaks läheb pakendite puudujääk võrreldes ülejäägiga.'
      ]
    }
  ],
  takeaway: 'Selle valimi sirge järgi kaasnes saja euro võrra suurema reklaamikuluga keskmiselt kolm tellimust rohkem. R² näitab sirge sobivust nende viie nädala andmetega. Reklaami põhjustatud tellimuste osa on endiselt lahtine.',
  calc: ['Uuel nädalal kulutas pood reklaamile 200 € ja sai 18 tellimust. Leia selle nädala jääk. Kasutad sirget ŷ = 10 + 3x ja mõõdad reklaamikulu sadades eurodes.', 2, 'tellimust', 'Kulu 200 € tähendab x = 2. Prognoos on 10 + 3 × 2 = 16. Jääk on tegelik tulemus miinus ennustus ehk 18 − 16 = 2.'],
  quiz: ['Mis muutub, kui kirjutad reklaamikulu sadade eurode asemel eurodesse ja hindad sirge uuesti?', ['Kalle saab väärtuseks 0,03 ning sama eelarve ennustus jääb samaks.', 'Kalle saab väärtuseks 300 ning ennustus kasvab sada korda.', 'R² muutub sada korda väiksemaks.'], 0, '400 eurot saab kirjutada kas 4 sajana või 400 üksikeurona. Mõlemal juhul lisandub vabaliikmele 12 tellimust, sest 4 × 3 = 400 × 0,03.'],
  apply: 'Sõber eelistab sirget ŷ = 4 + 5x, sest see läbib täpselt nädalaid C ja D. Arvuta kõigi viie nädala jääkide ruutude summa. Kas see sirge sobib paremini?',
  model: 'Ennustused on 9, 14, 19, 24 ja 29. Jäägid on 5, 0, 0, 0 ja −5. Ruutude summa on 25 + 25 = 50. Kolm täpset tabamust ei kaalu üles kahte suurt möödalaskmist. Vähimruutude sirge vastav summa on 10.',
  reading: [
    ['Introduction to Econometrics with R, 4.1 · Punktidest sirgeni', 'https://www.econometrics-with-r.org/4.1-simple-linear-regression.html'],
    ['Sama õpik, 4.2 · Kordajate hindamine', 'https://www.econometrics-with-r.org/4.2-estimating-the-coefficients-of-the-linear-regression-model.html'],
    ['Sama õpik, 4.3 · Mudeli sobivus', 'https://www.econometrics-with-r.org/4.3-measures-of-fit.html']
  ]
},
{
  title: 'Kui palju saab viie nädala põhjal järeldada?',
  question: 'Kas kolm tellimust saja euro kohta on piisavalt täpne hinnang, et teha rahaotsus?',
  lead: 'Sõber teeb kiire arvutuse. Kolm lisatellimust annaksid 120 eurot katet. Pärast reklaamile kulunud saja euro mahaarvamist jääks 20 eurot kasumit. Isegi kui reklaam tõesti tellimusi juurde tooks, piisaks kogu selle kasu kadumiseks üsna väikesest eksimusest. Kui järgmised viis nädalat oleksid olnud veidi teistsugused, kas oleksid siis saanud sama kalde?',
  sections: [
    {
      title: 'Mõtle välja teine võimalik viisik',
      paragraphs: [
        'Oletame, et viimasel nädalal oleks 24 tellimuse asemel tulnud 21. Juba sellest piisab, et kalle langeks kolmelt 2,4 peale. Saad seda kontrollida eelmise peatüki tabeli järgi. Viimase nädala kulu on keskmisest kaks ühikut suurem, nii et kolm saamata jäänud tellimust vähendavad korrutiste summat 2 × 3 = 6 võrra. Uus kalle on (30 − 6) ÷ 10 = 2,4.',
        'Muutub ka tellimuste keskmine. Miks võisime seda arvutades eirata? Keskmise muutus nihutab kõiki viit müügierinevust ühepalju. Kui korrutad selle nihke läbi kõigi kuluerinevustega ja liidad tulemused, saad nulli, sest kuluerinevuste summa on null.',
        'Nii tulebki eristada kahte suurust. Valimis leitud kalle b = 3 on teada. Meid huvitab aga seos kõigi võrreldavate nädalate hulgas. Selle tundmatut kallet märgime kreeka tähega β ehk beeta. Valim annab meile β kohta hinnangu.'
      ]
    },
    {
      title: 'Kuidas mõõta kalde ebakindlust?',
      paragraphs: [
        'Kujutle, et kordame uuringut samade reklaamieelarvetega palju kordi ja leiame igal korral uue kalde. Korduvates uuringutes saadud kallete standardhälvet ehk tüüpilist kõikumist tegeliku kalde ümber nimetatakse kalde hinnangu standardveaks. Meil on ainult üks viisik, kuid mudeli eelduste abil saame standardviga hinnata.',
        'Alustame sellest, kui kaugele jäid tellimused sirgest. Jääkide ruutude summa oli 10. Jagame selle kolmega. Viie vaatluse põhjal oleme juba valinud vabaliikme ja kalde. Need seavad jääkidele kaks piirangut. Jääkide summa ja nende reklaamikuluga korrutatud väärtuste summa peavad mõlemad olema nullid. Sõltumatult saab muutuda veel kolm jääki. Seepärast öeldakse, et meil on 5 − 2 = 3 vabadusastet.',
        'Nii saame hinnanguks vigade dispersioonile ehk ruutudes mõõdetud hajuvusele 10 ÷ 3. Mida rohkem tulemused sirge ümber kõiguvad, seda raskem on kallet hinnata. Kui aga reklaamisummad erinevad üksteisest rohkem, on sama kõikumise juures tõusu kergem märgata. Seepärast jagame saadud arvu veel kuluerinevuste ruutude summaga 10 ja võtame ruutjuure.'
      ],
      formula: 'Kalde standardvea hinnang SE(b) = √((10 ÷ 3) ÷ 10) ≈ 0,577 tellimust 100 € kohta.'
    },
    {
      title: 'Millal see arvutus kehtib?',
      paragraphs: [
        'Klassikaline arvutus eeldab, et oodatav tellimuste arv muutub kuluga sirgjooneliselt. Erinevust tegeliku tulemuse ja selle tundmatu keskväärtuse vahel nimetame vealiikmeks. Eeldame, et iga kulutaseme juures on vea keskmine null, vigade hajuvus on sama ning nädalate vead on üksteisest sõltumatud. Jääk on seevastu erinevus tegeliku arvu ja meie hinnatud sirge vahel.',
        'Järgneva väikese valimi testi täpne matemaatiline põhjendus eeldab veel normaaljaotusega vigu. Tellimused on täisarvulised ja ühe nädala reklaami mõju võib kanduda teise nädalasse. Seega käsitle järgmisi tulemusi arvutusnäitena. Päris poe viiest nädalast jääks nende eelduste usaldusväärseks kontrollimiseks väheks.'
      ]
    },
    {
      title: 'Kas ka nullkalle võiks andmetega sobida?',
      paragraphs: [
        'Kontrollime esialgu väidet, et tegelik kalle on null. Sellist kontrollitavat lähteväidet nimetatakse nullhüpoteesiks. Arvutame, mitme standardvea kaugusel on sellest meie hinnang. Saame t-statistiku (3 − 0) ÷ 0,577 ≈ 5,20.',
        'Enne tulemuse vaatamist valisime kahepoolse testi, sest meid huvitaks nii tõus kui ka langus. Viieprotsendilise olulisuse nivoo korral on kolme vabadusastmega Studenti t-jaotuse tabelis piirid −3,182 ja 3,182. Kui nullhüpotees ja mudeli eeldused kehtivad, jääb korduvates uuringutes kummastki piirist väljapoole 2,5% tulemustest.',
        'Meie 5,20 ületab ülemist piiri. Selle mudeli korral lükkaksime nullhüpoteesi tagasi. Nii suure või veel suurema absoluutväärtusega t-statistiku saamise tõenäosus nullhüpoteesi kehtides on umbes 1,4%. Seda nimetatakse p-väärtuseks. Küsimusele, kui tõenäoline on nullhüpotees ise, see arv vastust ei anna.'
      ]
    },
    {
      title: 'Omaniku jaoks on tähtsam teine piir',
      paragraphs: [
        'Leiame nüüd kõik kalde väärtused, mida sama kahepoolne test tagasi ei lükkaks. Liigume hinnangust 3 mõlemas suunas 3,182 standardvea võrra. Nii saame 95% usaldusvahemiku. Kui kordaksime uuringut samadel eeldustel palju kordi, sisaldaks ligikaudu 95% niimoodi leitud vahemikest tegelikku kallet.',
        'Meie vahemikusse mahuvad nii 2 kui ka 4 tellimust saja euro kohta. Kui tegu oleks põhjusliku mõjuga, annaks esimene variant 20 eurot kahjumit ja teine 60 eurot kasumit. Nullist erinev seos võib seega olla statistiliselt oluline, kuigi rahaotsuse jaoks vajalik täpsus jääb saavutamata.',
        'Me pole veel uurinud üht kriitilist asjaolu. Mille järgi valis sõber eri nädalate reklaamikulud? Järgmises peatükis võtame appi poe müügikalendri.'
      ],
      formula: '95% usaldusvahemik kaldele on 3 ± 3,182 × 0,577 ehk ligikaudu 1,16 kuni 4,84 tellimust 100 € kohta.'
    }
  ],
  takeaway: 'Valimi kalle ületab tasuvuspiiri 2,5 vaid 0,5 tellimuse võrra. See vahe on väiksem kui üks standardviga. Lisaks tuleb eraldi põhjendada, miks peaks kalle mõõtma reklaami mõju.',
  calc: ['Suuremas uuringus on kalde hinnang 3,1 ja selle standardviga 0,2. Mitu standardviga on hinnang tasuvuspiirist 2,5 kõrgem?', 3, 'standardviga', 'Arvuta t-statistik. Lahuta hinnangust kontrollitav väärtus ja jaga standardveaga. (3,1 − 2,5) ÷ 0,2 = 3.'],
  quiz: ['Millise järelduse lubab viie nädala põhjal arvutatud 95% usaldusvahemik 1,16 kuni 4,84 mudeli eelduste korral?', ['95% nädalatest tuleb 1,16 kuni 4,84 tellimust.', 'Reklaami lisakulu teenib 95% tõenäosusega tagasi.', 'Null jääb vahemikust välja, tasuvuspiir 2,5 aga jääb sisse.'], 2, 'Vahemik käib tundmatu kalde kohta. Sellesse jäävad nii tasuvuspiirist väiksemad kui ka suuremad väärtused.'],
  apply: 'Sõber soovitab koguda andmeid terve aasta. Millist probleemi aitaks see leevendada ja milline probleem võib alles jääda?',
  model: 'Kui lisandub piisavalt sõltumatut teavet eri kulutasemete kohta ja seos on stabiilne, võib kalde standardviga väheneda. Kui sõber tõstab eelarvet alati just enne oodatavat müügitõusu, võib ka väga täpne hinnang segada omavahel reklaami ja hooaja mõju.',
  reading: [
    ['Penn State, STAT 501, 2. peatükk · Kalde test ja usaldusvahemik', 'https://online.stat.psu.edu/stat501/Lesson02'],
    ['OpenStax, Introductory Statistics 2e, 12.4 · Seose tugevus ja valimi suurus', 'https://openstax.org/books/introductory-statistics-2e/pages/12-4-testing-the-significance-of-the-correlation-coefficient']
  ]
},
{
  title: 'Kas ostjaid tõi reklaam või jõuluaeg?',
  question: 'Kuidas muutub reklaamikulu ja müügi seos, kui võrdled omavahel sarnaseid nädalaid?',
  lead: 'Sõber leiab üles Puiduringi müügikalendri. Esimesed kaks nädalat olid tavalised novembrinädalad. Kolm viimast langesid jõulukinkide ostuhooajale. Sõber oli eelmisel aastal samal ajal lõikelaudu hulgi müünud ja otsustas juba sügisel detsembriks rohkem reklaamiraha kõrvale panna. Nüüd tead, et koos reklaamikuluga muutus ka ostjate huvi.',
  sections: [
    {
      title: 'Milliseid nädalaid on mõistlik võrrelda?',
      paragraphs: [
        'Nädalast A nädalasse B kasvas reklaamikulu 100 eurolt 200 eurole, ent tellimusi tuli mõlemal korral 14. Nädalast C nädalasse D suurenes kulu samuti saja euro võrra ning tellimusi tuli viis juurde. Nädalast D nädalasse E müük jälle ei muutunud.',
        'Kõrvale jäi veel üks paar. Nädalate B ja C vahel suurenes reklaamikulu ning ühtlasi algas kingihooaeg. Viit lisandunud tellimust on selle võrdluse põhjal raske nende kahe muutuse vahel jagada. Proovime leida reklaamikulu ja müügi seose kummagi hooaja sees.',
        'Anname tavanädalale tähise z = 0 ning kingihooaja nädalale tähise z = 1. Sellist kahe väärtusega tunnust nimetatakse indikaatortunnuseks. Väärtused null ja üks võimaldavad sama võrrandiga kirjeldada kaht eri olukorda.'
      ],
      table: [
        ['Nädal', 'Kulu sadades eurodes (x)', 'Tellimusi (y)', 'Kingihooaeg (z)'],
        ['A', '1', '14', '0'], ['B', '2', '14', '0'], ['C', '3', '19', '1'],
        ['D', '4', '24', '1'], ['E', '5', '24', '1']
      ]
    },
    {
      title: 'Ühest sirgest saab kaks',
      paragraphs: [
        'Seni kirjutasime ennustuse kujul ŷ = a + bx. Lisame nüüd liikme cz. Tavanädalal on z null ja lisaliige kaob. Kingihooajal on z üks ja ennustusele lisandub c tellimust. Kui näiteks c oleks neli, ennustaks mudel sama reklaamikulu korral kingihooajaks neli tellimust rohkem.',
        'Oleme ehitanud mitmese regressiooni. Selles mudelis aitavad tellimuste arvu selgitada korraga nii reklaamikulu kui ka hooaeg. Praegu eeldame, et saja euro võrra suurema reklaamikuluga kaasnev tellimuste erinevus b on mõlemal hooajal sama. Seetõttu on kaks sirget paralleelsed. Tegelikult võiks kingiotsija reklaamile ka tugevamini reageerida. Sel juhul vajaksime eri kalletega mudelit.'
      ],
      formula: 'Tavanädalal ŷ = a + bx. Kingihooajal ŷ = (a + c) + bx.'
    },
    {
      title: 'Kuidas leida kalle, kui hooaeg jääb samaks?',
      paragraphs: [
        'Eelmises arvutuses võrdlesid iga nädalat kõigi nädalate keskmisega. Nüüd võrdle iga nädalat tema enda hooaja keskmisega. Nii kaob mõlemast võrdlusest see osa, mille võrra üks hooaeg tervikuna teisest erineb.',
        'Tavanädalate reklaamikulu keskmine on 150 eurot ehk x = 1,5 ja keskmine tellimuste arv on 14. Kingihooajal olid vastavad keskmised 400 eurot ehk x = 4 ja (19 + 24 + 24) ÷ 3 = 22⅓ tellimust. Näiteks nädalal C on kulu oma hooaja keskmisest ühe ühiku võrra väiksem ja tellimusi on 3⅓ võrra vähem.',
        'Kasutame täpselt sama kaldevalemit nagu teises peatükis. Ainus muutus on see, millise keskmise me iga nädala arvudest maha võtame.'
      ],
      table: [
        ['Nädal', 'Δx rühmas', 'Δy rühmas', 'Δx × Δy', '(Δx)²'],
        ['A', '−0,5', '0', '0', '0,25'], ['B', '0,5', '0', '0', '0,25'],
        ['C', '−1', '−3⅓', '3⅓', '1'], ['D', '0', '1⅔', '0', '0'], ['E', '1', '1⅔', '1⅔', '1'],
        ['Kokku', '0', '0', '5', '2,5']
      ],
      formula: 'Ühine kalle b = 5 ÷ 2,5 = 2 tellimust saja euro kohta.',
      caption: 'Sama hooaja piires seostub saja euro võrra suurem reklaamikulu mudeli järgi kahe täiendava tellimusega. Kõiki nädalaid varem kokku võttes saime kolm.'
    },
    {
      title: 'Kuhu kadus kolmas tellimus?',
      paragraphs: [
        'Mõlemad sirged peavad läbima oma rühma keskpunkti. Tavanädalate vabaliige on seega 14 − 2 × 1,5 = 11. Kingihooaja vabaliige on 22⅓ − 2 × 4 = 14⅓. Sirgete kõrguste vahe c on 3⅓ tellimust.',
        'Kingihooaeg jäi esimesest mudelist välja. See võib kallutada reklaami mõju hinnangut siis, kui hooaeg mõjutab müüki ka muul viisil kui reklaami kaudu ja on ühtlasi seotud reklaamikuluga. Puiduring kulutas rohkem just siis, kui kingitusi niigi otsiti. Seda probleemi nimetatakse väljajäetud muutuja nihkeks.',
        'Kahe hinnangu erinevuse saad siin täpselt lahti arvutada. Leia teise peatüki kaldevalemiga, kuidas seostub z reklaamikuluga. Hooaja tunnuse keskmine on 0,6. Kui korrutad iga x-i erinevuse keskmisest vastava z-i erinevusega keskmisest, saad summaks 1,2 + 0,6 + 0 + 0,4 + 0,8 = 3. Jaga see kuluerinevuste ruutude summaga 10 ja saad 0,3. Niisiis lisas hooaja väljajätmine lihtsa mudeli kaldele 3⅓ × 0,3 = 1 tellimuse saja euro kohta.'
      ],
      formula: 'Lihtsa mudeli kalle 3 = sama hooaja piires leitud kalle 2 + hooajaga seotud erinevus 1.'
    },
    {
      title: 'Kas nüüd peaks reklaamikulu vähendama?',
      paragraphs: [
        'Kui kaks lisatellimust oleksid reklaami tegelik mõju, annaksid need 80 eurot katet. Saja euro lisamine eelarvesse jätaks poe 20 euroga miinusesse. Esimese mudeli järgi oleks tulemus olnud 20 euroga plussis. Üksainus lisatud tunnus muutis otsuse suunda.',
        'Vaata aga esimest tabelit uuesti. Suurim tavahooaja kulu oli 200 eurot ja väikseim kingihooaja kulu 300 eurot. Ühegi eelarve juures pole meil mõlemat hooaega. Samal kulutasemel tehtud ennustuste vahe toetub seega eeldusele, et sirged jätkuvad paralleelselt. Kaks tavanädalat annavad selle kontrollimiseks väga vähe teavet. Ka eelmise peatüki usaldusvahemikku ei saa uuele kaldele üle kanda, sest muutsime mudelit ja meil on kolme kordaja hindamise järel alles ainult kaks vabadusastet.',
        'Enne püsivat eelarvemuudatust prooviksin mitmel võrreldaval nädalal samal hooajal juhuslikult kas 300 või 400 euro suurust eelarvet. Kui ostjad tellivad viivitusega, tuleb arvestada ka eelmise nädala reklaami järelmõjuga. Järgmiseks uurime, kas sama suur lisakulu võiks eri eelarvete juures anda erineva tulemuse.'
      ]
    }
  ],
  takeaway: 'Mitmene regressioon lubab võrrelda nädalaid, mille mõõdetud taustatunnused on samad. Kui selliseid kattuvaid nädalaid on vähe, sõltub järeldus rohkem sellest, millise kuju seosele ette anname.',
  calc: ['Kasuta mudelit ŷ = 11 + 2x + 3⅓z. Kui palju tellimusi ennustab see tavalisel nädalal, kui reklaamikulu on 150 € ehk x = 1,5?', 14, 'tellimust', 'Tavanädalal on z = 0. Seega on ennustus 11 + 2 × 1,5 = 14.'],
  quiz: ['Mis aitab selgitada, miks oli esimese mudeli kalle suurem?', ['Rohkem selgitavaid tunnuseid vähendab alati varasemaid kordajaid.', 'Hooaeg mõjutas ainult müüki ja eelarved olid mõlemal hooajal ühesugused.', 'Suurema ostuhuviga nädalatel oli pood otsustanud ka rohkem reklaamile kulutada.'], 2, 'Kui nii ostuhuvi kui ka eelarve kasvavad samal ajal, hõlmab lihtsa mudeli kalle ka nende koosmuutust. Teistsuguse eelarvepoliitika puhul võiks nihe olla vastassuunaline.'],
  apply: 'Sõber tahab lisada mudelisse reklaamil tehtud klikkide arvu, sest see ennustab tellimusi hästi. Kas lisaksid selle, kui uurid reklaamikulu kogumõju?',
  model: 'Esmalt joonistaksin välja võimaliku sündmuste ahela. Suurem eelarve toob rohkem reklaami näitamisi, rohkem klikke ja nende kaudu tellimusi. Kui nõuan võrdluses sama palju klikke, võin osa uuritavast mõjust kõrvale jätta. Enne reklaamiotsust teada olnud hooaeg ja pärast otsust toimunud klikid täidavad siin eri rolli.',
  reading: [
    ['Introduction to Econometrics with R, 6.1 · Millal tekib väljajäetud muutuja nihe?', 'https://www.econometrics-with-r.org/6.1-omitted-variable-bias.html'],
    ['Sama õpik, 6.2 · Mitmese regressiooni kordajate tõlgendamine', 'https://www.econometrics-with-r.org/6.2-tmrm.html']
  ]
}
);
