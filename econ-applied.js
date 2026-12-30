/* Chapters 5–8 continue the fictional Puiduring case. All estimates are teaching examples. */
window.ECON.push(
{
  title: 'Millal tasub reklaamieelarvet suurendada?',
  question: 'Puiduringil on sada eurot. Kas kasutada see tavalisel nädalal või hoida jõulueelseks ajaks?',
  lead: 'Esimese viie nädala põhjal seostus sada reklaamieurot kolme lisatellimusega. Kui võtsime eelmises peatükis arvesse kingihooaega, langes hinnang kahele. Ühe tellimuse kate enne reklaamikulu oli 40 eurot. Kolm lisatellimust jätaksid pärast reklaami eest tasumist 20 eurot üle, kahe puhul jääks 20 eurot puudu. Mõlemas mudelis peitus aga sama eeldus. Lisaraha annaks ühesuguse tulemuse nii tavalisel nädalal kui ka vahetult enne jõule. Millest see eeldus tuli?',
  sections: [
    {title: 'Mida lubab sirge?',
     paragraphs: [
       'Meie esimene sirge oli ŷ = 10 + 3x. Reklaamikulu x mõõdame endiselt sadades eurodes ja ŷ on mudeli järgi oodatav tasutud tellimuste arv nädalas. Kui kulu suureneb 100 eurolt 200 euroni, liigub ennustus 13 tellimuselt 16-le. Kui kulu suureneb 400 eurolt 500 euroni, liigub ennustus 22-lt 25-le.',
       'Mõlemal korral lisandus kolm tellimust, sest valisime sirge. Reklaam võib aga alguses jõuda inimesteni, kes juba otsivad kingitust. Eelarvet kasvatades näeb osa neist sama kuulutust lihtsalt veel korra. Sel juhul võiks iga järgmine sada eurot seostuda järjest väiksema tellimuste kasvuga.',
       'Valikut sirge ja eri kujuga kõverate vahel nimetatakse mudeli funktsionaalse kuju valikuks. Puiduringil on nüüd pikem müügiajalugu. Uurime kaht võimalikku täpsustust. Järgmised arvud illustreerivad uusi mudeleid ja neid ei saa tuletada ainuüksi esimesest viiest nädalast.'
     ]},
    {title: 'Kui tähtis on see, kui palju raha juba kulutati?',
     paragraphs: [
       'Esimene võimalus on võrrelda suhtelisi muutusi. Kui senine eelarve on sada eurot, siis veel sada eurot kahekordistab selle. Kui senine eelarve on tuhat eurot, kasvatab sama summa seda kõigest 10%. Võib-olla kirjeldab ostuhuvi muutust paremini just eelarve kasv protsentides.',
       'Selle idee katsetamiseks võtame nii tasutud tellimuste arvust y kui ka kulust x naturaallogaritmi ehk kasutame kalkulaatori klahvi ln. Logaritm muudab jagatise vaheks. Kui eelarve kahekordistub, muutub ln(x) alati ln(2) võrra, olenemata algsummast. Nüüd saame sobitada sirge kahele logaritmitud tunnusele.',
       'Oletame, et selle sirge kalle on 0,5. Seda nimetatakse elastsuseks. Üks protsent suurema reklaamikuluga kaasneb mudeli järgi ligikaudu pool protsenti suurem tellimuste arv, kui ülejäänud tingimused jäävad samaks.'
     ],
     formula: 'ln(y) = a + 0,5 × ln(x) + u',
     caption: 'a on vabaliige ja u tähistab selgitamata osa. Tavaline logaritm eeldab positiivseid väärtusi. Reklaamita või müügita nädalate väljajätmine muudaks uuritavat nädalate hulka.'},
    {title: 'Arvuta suurem muutus täpselt',
     paragraphs: [
       'Eelarve kasvab 300 eurolt 363 euroni. Jagatis 363 / 300 on 1,21. Et liikuda logaritmidest tagasi tellimusteni, tõstame selle suhte astmesse 0,5 ehk võtame ruutjuure. Saame 1,10. Seega kasvab mudeli järgi tüüpiline tellimuste arv täpselt 10%. Väikese muutuse lähend annaks 0,5 × 21% ehk 10,5%.',
       'Miks räägime tüüpilisest arvust? Logaritmide keskmise tagasiteisendamisel saame geomeetrilise keskmise. Näiteks 10 ja 40 tellimuse geomeetriline keskmine on √(10 × 40) = 20, aritmeetiline keskmine aga 25. Kui omanik tahab arvutada keskmist müügitulu eurodes, tuleb arvestada ka logaritmitud mudeli vigade jaotusega.'
     ]},
    {title: 'Kuidas eristada ajastuse ja eelarve mõju?',
     paragraphs: [
       'Omaniku algne küsimus ootab endiselt vastust. Kas just enne pühi on lisaraha kasulikum? Pöördume tagasi tellimuste arvu juurde. Kasutame eelmise peatüki kingihooaja tunnust. Pühade eel on z = 1 ja tavalisel nädalal z = 0. Sellist kahe väärtusega tunnust nimetatakse indikaatoriks.',
       'Võtame võrdluskohaks tavapärase 300 euro suuruse eelarve. Kirjutame v = x − 3. Nüüd tähendab v = 0 kolmesadat ja v = 1 neljasadat eurot. Allolevas mudelis suurendab liige 8z pühade-eelse nädala ennustust võrdluskohas kaheksa tellimuse võrra.',
       'Kui piirduksime avaldisega 19 + 2v + 8z, lisaks sada eurot mõlemal nädalal kaks tellimust. Korrutis v × z lubab ka kaldel muutuda. Seda nimetatakse koosmõjuks. Asenda valemis z esmalt nulliga ja siis ühega. Saad tavalisel nädalal 19 + 2v ja pühade eel 27 + 4v.'
     ],
     formula: 'ŷ = 19 + 2v + 8z + 2v × z',
     table: [['Nädal', '300 €', '400 €', 'Kasv'], ['Tavaline', '19', '21', '2 tellimust'], ['Pühade eel', '27', '31', '4 tellimust']],
     caption: 'Pühade-eelne eelis suureneb kaheksalt tellimuselt kümnele. Kahe tellimuse suurune lisavahe ongi siin koosmõju.'},
    {title: 'Mida omanikule soovitada?',
     paragraphs: [
       'Kui hinnangud kirjeldaksid reklaami tegelikku mõju, annaks lisakulu tavalisel nädalal 2 × 40 − 100 = −20 eurot ja pühade eel 4 × 40 − 100 = 60 eurot. Esimese mudeli järgi paistsid mõlemad ajad ühtviisi head.',
       'Enne raha kulutamist vaata, kas mõlemat tüüpi nädalatel prooviti nii 300- kui ka 400-eurost eelarvet. Kui pühade eel kulutati alati täpselt 400 eurot, puudub meil info selle kohta, kuidas tellimused pühade eel eri eelarvete puhul erinevad. Ka sobivate võrdlusnädalate olemasolul võis omanik suurendada eelarvet just siis, kui ta ootas head müüki. Järgmises peatükis uurime, kui kindel on hinnang ise.'
     ]}
  ],
  takeaway: 'Sirge eeldab püsivat muutust ühikutes, kahele logaritmile sobitatud sirge püsivat elastsust. Koosmõju võimaldab hinnata, kas eelarve ja müügi seos sõltub nädalast.',
  calc: ['Kasuta mudelit ŷ = 19 + 2v + 8z + 2v × z, kus v = x − 3. Kui palju tellimusi ennustab see pühade-eelsele nädalale 500-eurose reklaamikuluga?',35,'tellimust','x = 5, v = 2 ja z = 1. Seega 19 + 2 × 2 + 8 + 2 × 2 = 35.'],
  quiz: ['Mis jääb mudelis võimalikuks, kui eemaldad ainult liikme 2v × z?', ['Pühade-eelne nädal võib anda igal eelarvetasemel kaheksa tellimust rohkem.', 'Reklaamikulu kalle on pühade eel kaks korda suurem.', 'Tavalisel nädalal kaob seos reklaamikuluga.'],0,'Liige 8z jääb alles. Mõlema sirge kalle on nüüd kaks tellimust saja euro kohta.'],
  apply: 'Omanik arvab, et kaks korda suurem reklaamieelarve kahekordistab müügi. Mida ennustab logaritmitud mudel elastsusega 0,5? Millist lisainfot küsiksid enne eelarve muutmist?',
  model: 'Eelarvete suhe on 2. Tüüpilise müügimahu suhe on √2 ehk ligikaudu 1,414. Kasv oleks umbes 41,4%. Küsiksin, kas nii suurt summat on võrreldavatel nädalatel kasutatud, kuidas eelarve määrati ja milline on lisatellimuste kate.',
  reading: [
    ['Introduction to Econometrics with R, 8.2 · Funktsionaalne kuju ja elastsus','https://www.econometrics-with-r.org/8.2-nfoasiv.html'],
    ['Introduction to Econometrics with R, 8.3 · Tunnuste koosmõju','https://www.econometrics-with-r.org/8.3-interactions-between-independent-variables.html']
  ]
},
{
  title: 'Kui palju saab müügihinnangut usaldada?',
  question: 'Kuidas saavad kaks analüütikut sama müügitabeli ja sama sirge põhjal eelarve kohta erinevale järeldusele jõuda?',
  lead: 'Omanik palub kahel analüütikul hinnata tavaliste nädalate pikema andmerea põhjal, kas lisakate kataks reklaamikulu. Mõlemad saavad kaldeks kolm tellimust saja euro kohta. Üks peab tulemust piisavalt kindlaks, teine tahab enne otsust näha rohkem andmeid. Vaatame, mis nende arvutustes lahku läks.',
  sections: [
    {title: 'Leia piir, mille juures otsus muutub',
     paragraphs: [
       'Iga lisatellimus annab Puiduringile enne reklaamikulu 40 eurot. Saja euro tagasiteenimiseks kulub keskmiselt 100 / 40 = 2,5 lisatellimust. Poolikut tellimust pole vaja müüa. Näiteks kümnel nädalal kokku 25 lisatellimust kataksid 1000 euro suuruse lisakulu.',
       'Hinnang kolm ületab seda piiri poole tellimuse võrra. Kas poole tellimuse suurune vahe on suur või väike? Selle hindamiseks vajame kalde standardviga. See kirjeldab, kui palju võiks kalde hinnang sama andmekogumise kordamisel valimist valimisse kõikuda. Meid huvitab siin eelkõige see, kuidas standardviga saadakse.'
     ]},
    {title: 'Leia nädalad, mil mudel eksib',
     paragraphs: [
       'Lahuta iga nädala tegelikust tellimuste arvust mudeli ennustus. Saad jäägi. All on kuus näitlikku rida pikemast tabelist. Ennustuse leidsime sirgelt ŷ = 10 + 3x. Mõlemal eelarvetasemel on keskmine jääk null.',
       'Kui vaataksime ainult keskmist jääki, paistaks mudel mõlemal juhul sama hea. Kuid 100 euro juures eksib ta kõige rohkem ühe tellimusega, 500 euro juures kuuega. Suurema eelarvega nädalatel on müük palju ettearvamatum.'
     ],
     table: [['Kulu', 'Ennustus', 'Tegelik müük kolmel nädalal', 'Jäägid'], ['100 €', '13', '12, 13, 14', '−1, 0, 1'], ['500 €', '25', '19, 25, 31', '−6, 0, 6']],
     caption: 'Iga rida koondab kolm eri nädalat. Näiteks 19 − 25 = −6 tähendab, et tasutud tellimusi oli kuue võrra vähem, kui mudel ennustas.'},
    {title: 'Kas suurtel eelarvetel on lihtsalt suurem risk?',
     paragraphs: [
       'Tee hajuvusdiagramm, kus iga punkt kujutab üht nädalat. Märgi rõhtteljele reklaamikulu ja püstteljele jääk. Otsi kõigepealt korrapärast kõverat. Kui väikeste ja suurte eelarvete jäägid on enamasti negatiivsed ning keskmiste omad positiivsed, kipub sirge mõlemas otsas müüki üle hindama. Sel juhul tasub uuesti mõelda seose kuju peale.',
       'Nüüd kujutle, et punktid püsivad keskmiselt nulljoone ümber, kuid moodustavad paremale laieneva lehviku. See viitab võimalusele, et mudeli vea hajuvus sõltub reklaamikulust. Nähtust nimetatakse heteroskedastiivsuseks. Kuus näidisnädalat aitavad mustrit näha, kindlama otsuse jaoks vajame rohkem andmeid.',
       'Miks see kallet mõjutab? Meenuta teise peatüki viit nädalat. Eelarve keskmine oli 300 eurot. Kui lisada täpselt selle eelarvega nädalale üks tellimus, jääb kalle samaks. Selle nädala kaugus keskmisest eelarvest on null ning nulliga korrutamisel on ka tulemus null.',
       'Lisa see üks tellimus hoopis 500-eurosele nädalale. Kalde valemi lugeja kasvab nüüd kahe võrra, sest 5 − 3 = 2. Nimetaja on endiselt 10, nii et kalle kasvab 0,2 võrra. Kui just keskmisest kaugel asuvatel nädalatel müük tugevasti kõigub, võib ühtlast hajuvust eeldav arvutus jätta kalde täpsusest liiga hea mulje.'
     ]},
    {title: 'Sama kalle, kaks erinevat usaldusvahemikku',
     paragraphs: [
       'Esimene analüütik eeldas, et vea hajuvus on sama igal eelarvetasemel. Teine kasutas heteroskedastiivsuse suhtes robustset standardviga. Selle arvutuses saab iga nädala jäägi ruut arvesse minna vastavalt sellele, kui palju selle nädala eelarve aitab kallet määrata. Mõlemad analüütikud jätsid sirge endiseks.',
       'Oletame, et meil on palju sõltumatuid nädalaid ja standardvea hinnangud vastavalt 0,20 ja 0,50. Ligikaudse 95% usaldusvahemiku saame, kui liigume kalde hinnangust mõlemale poole 1,96 standardvea võrra. Need standardvead on eraldi õppenäide.',
       'Esimene vahemik jääb tervenisti üle 2,5. Teine sisaldab ka väärtusi, mille korral reklaamikulu ei tasuks ära. Robustne standardviga võib teises andmestikus olla ka väiksem. Kui järjestikuste nädalate vead on seotud, vajame omakorda ajasõltuvust arvestavat meetodit.'
     ],
     table: [['Arvutus', 'Standardviga', '95% usaldusvahemik'], ['Ühtlane hajuvus', '0,20', '2,61 kuni 3,39'], ['Robustne', '0,50', '2,02 kuni 3,98']],
     caption: 'Piir 2,5 puudutab reklaami tasuvust ainult eeldusel, et mõõdetud seos väljendab lisaraha tegelikku mõju.'},
    {title: 'Mida teha ühe erakordse nädalaga?',
     paragraphs: [
       'Ühel nädalal ilmus ajalehes Puiduringist artikkel ja pood sai sada tellimust. Kui müük ületab mudeli ennustust ebatavaliselt palju, on tegemist erindiga. Kui aga poe tavalise 100–500 euro asemel kulutati ühel nädalal reklaamile 2000 eurot, on sellel nädalal suur potentsiaal sirget enda poole tõmmata. Seda omadust nimetatakse võimenduseks.',
       'Võrdle kallet koos selle nädalaga ja ilma. Kui kalle palju muutub, on nädal mõjukas. Kontrolli esmalt arveid ning ühikuid. Paranda sisestusviga. Tegeliku müügihüppe puhul näita mõlemat tulemust ja selgita, kas sellist meediatähelepanu võib oodata ka järgmisel nädalal.',
       'Ka täiuslikult arvutatud standardviga ei lahenda küsimust, kas reklaam põhjustas müügikasvu. Järgmiseks vajab omanik võrdlust, mis aitaks hinnata, mis oleks juhtunud reklaamita.'
     ]}
  ],
  takeaway: 'Jääkide muster aitab eristada sobimatut mudelikuju muutuvast hajuvusest. Otsuse tegemisel võrdle hinnangu usaldusvahemikku majandusliku tasuvuspiiriga.',
  calc: ['Uue hinnangu kalle on 3,2 ja robustne standardviga 0,5. Leia 95% usaldusvahemiku alumine piir, kasutades kordajat 1,96. Anna vastus kahe komakohaga.',2.22,'tellimust 100 € kohta','3,2 − 1,96 × 0,5 = 2,22. See on alla tasuvuspiiri 2,5.'],
  quiz: ['Mis muutub, kui jätad sama andmestiku ja vähimruutude mudeli alles, kuid kasutad robustseid standardvigu?', ['Mõjukad nädalad kustutatakse.', 'Muutuda võivad usaldusvahemikud ja testide tulemused.', 'Reklaamieelarve valikust tulenev võimalik kallutatus kaob.'],1,'Koefitsiendid ja mudeli ennustused jäävad samaks. Muutub hinnang koefitsientide määramatusele.'],
  apply: 'Koos artikli ilmumise nädalaga on kalle 3,1 ja ilma selleta 1,9. Kuidas seda omanikule selgitaksid?',
  model: 'Tasuvuspiir 2,5 jääb kahe hinnangu vahele. Üks nädal muudab soovituse suunda. Kontrolliksin, kas artikkel seostus sama kampaaniaga ja kas sellist kajastust on põhjust uuesti oodata. Esitaksin mõlemad arvutused ning küsiksin korduva müügi kohta lisatõendeid.',
  reading: [
    ['Introduction to Econometrics with R, 5.4 · Vigade hajuvus ja robustsed standardvead','https://www.econometrics-with-r.org/5.4-hah.html'],
    ['Penn State, STAT 501, 11 · Erindid ja mõjukad vaatlused','https://online.stat.psu.edu/stat501/Lesson11']
  ]
},
{
  title: 'Mis oleks juhtunud ilma kampaaniata?',
  question: 'Puiduringi Tartu tellimused kasvasid kampaania ajal 20-lt 29-le. Kas kõik üheksa lisatellimust tõi reklaam?',
  lead: 'Reklaamiagentuur tahaks kampaaniat kohe korrata. Omanik aga teab, et samal nädalal kasvas müük ka seal, kus uut reklaami ei näidatud. Kui inimesed hakkasid üle Eesti kingitusi otsima, oleks osa Tartu müügikasvust võinud tulla ka tavapärase eelarvega.',
  sections: [
    {title: 'Üks rida iga piirkonna ja nädala kohta',
     paragraphs: [
       'Seni liitsime iga nädala lõpuks kogu poe tellimused kokku. Seekord on oluline, kuhu kaup saadeti. Puiduring määrab iga tellimuse tarneaadressi järgi ühte piirkonda ja liidab iga piirkonna tasutud tellimused nädalate kaupa. Kui mõnel nädalal ühes piirkonnas tellimusi ei olnud, märgib ta sinna nulli. Puuduvad aruanded jätab ta eraldi tähisega, kuni nende sisu on selge.',
       'Jälgime samu piirkondi korduvalt. Sellist andmestikku nimetatakse paneeliks. Kahest piirkonnast ja neljast nädalast saame kaheksa vaatlust. Võrdlemise hõlbustamiseks paigutame ühe nädala kaks vaatlust allpool kõrvuti.',
       'Tavapärased reklaamid jätkuvad mõlemas piirkonnas. Neljandal nädalal ostab pood ainult Tartu piirkonnas 200 euro eest lisareklaami. Pärnu jääb võrdluspiirkonnaks.'
     ],
     table: [['Nädal', 'Tartu', 'Pärnu', 'Tartu edumaa'], ['1', '16', '8', '8'], ['2', '18', '10', '8'], ['3', '20', '12', '8'], ['4 · kampaania', '29', '15', '14']],
     caption: 'Arvud on tasutud tellimused nädalas. Lisareklaam algas neljanda nädala esimesel päeval.'},
    {title: 'Miks kumbki lihtne võrdlus ei sobi?',
     paragraphs: [
       'Neljandal nädalal oli Tartus 29 − 15 = 14 tellimust rohkem kui Pärnus. Ent juba enne kampaaniat oli vahe igal nädalal kaheksa. Puiduringil võis Tartus olla algusest peale rohkem püsikliente. Oleks üllatav anda uuele reklaamile au ka aastate jooksul tekkinud kliendibaasi eest.',
       'Kui võrdleme Tartut iseendaga, saame 29 − 20 = 9. Nii kaob piirkondade püsiv erinevus arvutusest. Alles jääb probleem, et kolmanda ja neljanda nädala vahel muutus ka muu maailm. Pärnus tuli samal ajal juurde 15 − 12 = 3 tellimust.'
     ]},
    {title: 'Ehita Tartule usutav võrdlus',
     paragraphs: [
       'Oletame hetkeks, et ilma lisareklaamita oleks Tartus müük kasvanud täpselt sama palju kui Pärnus. Siis ootaksime Tartus 20 + 3 = 23 tellimust. Tegelikult tuli 29. Vahe 29 − 23 = 6 on meie hinnang kampaania mõjule.',
       'Sama tulemuse saad, kui lahutad Tartu kasvust Pärnu kasvu. Siit tuleb meetodi nimi „erinevuste erinevus“ ehk DiD. Veel üks kontrollvõimalus on lugeda tabeli viimast veergu. Kahe piirkonna vahe kasvas kaheksalt neljateistkümnele.',
       'Kuus lisatellimust annaksid 6 × 40 = 240 eurot katet. Pärast lisareklaami kulu jääks kampaaniast üle 40 eurot. Üheksa tellimuse arvestamine oleks andnud 160 eurot. Sobiva võrdluse valik muutis hinnangut 120 euro võrra.'
     ],
     formula: 'Hinnang = (29 − 20) − (15 − 12) = 9 − 3 = 6 tellimust'},
    {title: 'Kuidas sobib see regressiooniga?',
     paragraphs: [
       'Kasuta esialgu ainult kolmanda ja neljanda nädala andmeid. Tähista Tartut väärtusega T = 1 ja Pärnut arvuga T = 0. Tunnus J on neljandal nädalal üks ja kolmandal null. Korrutis T × J on üks täpselt selles lahtris, kus näidati uut reklaami. See on sama koosmõju, mida kasutasime pühade-eelse eelarve uurimisel.',
       'Alustame Pärnu 12 tellimusest. Tartu jaoks lisame kaheksa. Neljandal nädalal lisame mõlemas piirkonnas kolm. Ainult Tartu neljanda nädala ennustusse läheb veel kuus. Proovi järele, kas saad kõik neli tabeliarvu tagasi.',
       'Rohkemate piirkondade ja nädalatega saame arvestada iga piirkonna püsivat müügitaset ning iga nädala kõigile ühist muutust. Neid nimetatakse piirkonna ja aja fikseeritud efektideks. Need jätavad lahtiseks näiteks võimaluse, et ainult Tartus muutus samal nädalal kohaletoimetamise hind.'
     ],
     formula: 'ŷ = 12 + 8T + 3J + 6 × T × J',
     caption: 'Nelja vaatluse ja nelja parameetriga sobitub mudel täpselt. Nende nelja arvu põhjal ei saa usaldusväärselt hinnata mõju statistilist täpsust.'},
    {title: 'Milline eeldus võiks soovituse ümber pöörata?',
     paragraphs: [
       'Eeldust, et ilma kampaaniata oleks tellimuste arv muutunud mõlemas piirkonnas keskmiselt sama palju, nimetatakse paralleelsete trendide eelduseks. Panime tähele, et enne reklaami kasvas müük kummaski piirkonnas kaks tellimust nädalas. See tähelepanek toetab eeldust. Neljanda nädala reklaamita Tartut ei näe me aga kunagi.',
       'Valitud mõõtühik on oluline. Pärnu kasv 12-lt 15-le oli 25%. Kui peame usutavamaks sama protsentuaalset kasvu, saaksime Tartule kampaaniata 20 × 1,25 = 25 tellimust. Siis jääks reklaami arvele neli ja tulemus oleks 4 × 40 − 200 = −40 eurot.',
       'Enne otsust uuriksin pikemat müügiajalugu, kohalikke sündmusi ning seda, kas Pärnu kliendid võisid samuti reklaami näha. Järgmise kampaania jaoks prooviksin valida paljude sarnaste piirkondade seast loosi teel need, kus lisareklaami näidata. Nii väheneks oht, et valime teadmatult just niigi kasvavad turud.'
     ]}
  ],
  takeaway: 'Erinevuste erinevus kasutab teise piirkonna muutust, et hinnata müüki kampaaniata. Kõige olulisem otsus on põhjendada, miks just selle piirkonna muutus sobib võrdluseks.',
  calc: ['Järgmisel katsel kasvab müük kampaaniapiirkonnas 25-lt 37-le ja võrdluspiirkonnas 15-lt 20-le. Eelda ilma kampaaniata võrdset kasvu tellimuste arvus. Kui palju jääks lisakattest üle pärast 200 euro suurust reklaamikulu, kui tellimuse kate on 40 eurot?',80,'€','Hinnang on (37 − 25) − (20 − 15) = 7 tellimust. Pärast lisakulu jääb 7 × 40 − 200 = 80 eurot.'],
  quiz: ['Mis ohustab Tartu ja Pärnu võrdlust kõige otsesemalt?', ['Tartus oli algusest peale kaheksa tellimust rohkem.', 'Mõlemas piirkonnas lisandus samal nädalal pühade tõttu kolm tellimust.', 'Ainult Tartus algas kampaaniaga samal ajal tasuta kohaletoimetamine.'],2,'Tartu muutuses sisalduks siis ka kohaletoimetamise mõju. Pärnus toimunud muutuse lahutamine jätaks selle alles.'],
  apply: 'Agentuur näitab kolme varasemat nädalat, mil piirkondade müügivahe oli võrdne. Kas sellest piisab kampaania mõju tõendamiseks? Koosta kaks kontrollküsimust.',
  model: 'Varasem püsiv vahe teeb võrdluse usutavamaks. Küsiksin, kas just Tartus toimus kampaanianädalal mõni müüki mõjutav sündmus ja kas Pärnu kliendid võisid Tartu reklaami näha. Kontrolliksin ka, kas varasematel pühadel püsis pigem tellimuste arvu vahe või nende suhe.',
  reading: [
    ['Introduction to Econometrics with R, 10.3 · Fikseeritud efektid','https://www.econometrics-with-r.org/10.3-fixed-effects-regression.html'],
    ['Scott Cunningham, Causal Inference: The Remix, 9. peatükk · Erinevuste erinevus','https://mixtape.scunning.com/09-difference_in_differences']
  ]
},
{
  title: 'Kui palju lõikelaudu järgmiseks kuuks valmistada?',
  question: 'Kuidas kontrollida müügiprognoosi enne, kui selle põhjal puitu tellida?',
  lead: 'Puiduring ostab kuivatatud puitu kuu aega ette. Liiga väike varu tähendab, et osa jõulukinke jääb saatmata. Ülejääk seob raha, mida oleks vaja palkadeks. Töökoja juhile on kasulik ka selline nõudluse ennustaja, mis müüki ise kuidagi ei mõjuta. Näiteks jõuludeni jäänud nädalate arv on talle teada juba praegu.',
  sections: [
    {title: 'Kõigepealt otsusta, mida tahad ennustada',
     paragraphs: [
       'Senine tabel sisaldas ühe nädala tasutud tellimusi. Töökoja jaoks on tähtis laudade arv. Ühe tellimusega võib klient osta mitu lõikelauda. Puiduring võtab tellimusridadelt kogused, jätab tühistatud ostud välja ja liidab kogu poe müüdud lauad kalendrikuude kaupa kokku.',
       'Saadud arvud moodustavad aegrea. Igale kuule vastab üks arv ning kuude järjekord kannab infot. Kui detsembris müüdi ladu tühjaks juba 15. kuupäeval, näitab selle kuu müük ainult täidetud nõudlust. Pane laoseisu piirang eraldi kirja, muidu võib korduv kaubapuudus paista püsivalt väikese nõudlusena.',
       'Ennustame korraga ühe kuu ette. Septembri lõpus koostatud oktoobriprognoosi tohib panna juba kinnitatud reklaamiplaani. Oktoobri tegelik reklaamikulu selgub hiljem. Selle kasutamine annaks tagantjärele tehtud katses mudelile ebaausa eelise.'
     ]},
    {title: 'Mis kordub ja mis aegamisi muutub?',
     paragraphs: [
       'Joonista vähemalt paari aasta müük kuude kaupa välja. Kui müük kasvab mitme aasta vältel, on see pikaajaline suund ehk trend. Kui müük tõuseb igal aastal enne jõule ja langeb jaanuaris, on tegemist kalendriga seotud hooajalisusega. Ühe detsembri hüpe võib olla ka juhuslik suurtellimus.',
       'Lihtsaim võrdlusprognoos on võtta järgmise kuu müügiks mulluse sama kuu müük. Seda nimetatakse hooajaliseks naiivprognoosiks. See võtab kohe arvesse detsembri eripära, aga jääb kasvavale poele tõenäoliselt väikeseks.',
       'Pakume kõrvale teise reegli. Leiame, kui palju rohkem müüdi viimasel kolmel lõppenud kuul võrreldes eelmise aasta samade kuudega. Liidame nende kolme vahe keskmise prognoositava kuu mullusele müügile. Nii arvestame hiljutist kasvu, eeldades, et see püsib veel ühe kuu.'
     ],
     table: [['Septembri lõpuks teada', 'Mullu', 'Tänavu', 'Vahe'], ['Juuli', '70', '76', '+6'], ['August', '80', '88', '+8'], ['September', '90', '100', '+10'], ['Oktoober', '100', '?', '?']],
     formula: 'Oktoobri prognoos = 100 + (6 + 8 + 10) / 3 = 108 lauda'},
    {title: 'Kas eelmise kuu eksimus ütleb midagi järgmise kohta?',
     paragraphs: [
       'Vahel võib ühe kuu müüki aidata ennustada eelmise kuu tulemus. Kui mõni sisulooja mainib lõikelaudu oma videos, võib huvi püsida mitu kuud. Seetõttu tasub võrrelda aegrea väärtusi sama rea ühe kuu võrra nihutatud väärtustega.',
       'Nende kahe arvurea vahelist lineaarset seost mõõdab esimese järgu autokorrelatsioon. Kui seos on tugevalt positiivne, kipub keskmisest suuremale väärtusele järgnema samuti keskmisest suurem väärtus. Ka ühine kasvutrend võib tekitada sellise mustri.',
       'Prognoosi parandamiseks vaata eraldi prognoosivigu. Kui mudel alahindab müüki kuude kaupa järjest, võib varasem viga järgmise kuu kohta infot anda. Kui vead korduvad iga kaheteistkümne kuu järel, vaata üle hooajalisus. Muster pakub uue mudeli idee, mille väärtust tuleb omakorda kontrollida.'
     ]},
    {title: 'Mängi minevik läbi ühe kuu kaupa',
     paragraphs: [
       'Peida kõigepealt kogu müük alates oktoobrist. Tee mõlemad oktoobriprognoosid ja salvesta need. Nüüd ava oktoobri tegelik tulemus, 112 lauda. Esimene reegel eksis 12 lauaga ja teine neljaga. Arvutame veaks tegeliku müügi miinus prognoosi. Positiivne viga tähendab seega liiga väikest prognoosi.',
       'Novembri ennustamisel võtame kolme viimase kuu vahed 8, 10 ja 12. Nende keskmine on 10. Mullusele 140 lauale lisades saame 150. Pärast novembri tegeliku müügi selgumist on uus vahe 148 − 140 = 8. Detsembriks lisame mullusele 200 lauale (10 + 12 + 8) / 3 = 10 lauda.',
       'Iga kord liigub prognoosi koostamise hetk ühe kuu võrra edasi. Seda nimetatakse libiseva alguspunktiga hindamiseks. Kuude juhuslikul jagamisel treeningu- ja kontrollandmeteks võiks mudel kasutada kevade ennustamiseks juba järgmise talve andmeid.'
     ],
     table: [['Kuu', 'Mullu', 'Kasvu arvestav prognoos', 'Tegelik', 'Kahe reegli vead'], ['Oktoober', '100', '108', '112', '+12 ja +4'], ['November', '140', '150', '148', '+8 ja −2'], ['Detsember', '200', '210', '216', '+16 ja +6']],
     caption: 'Esimese reegli ennustus on täpselt mullune müük. Mõlemad ennustused on tehtud enne vastava kuu algust.'},
    {title: 'Vali mõõdik, mis vastab töökoja murele',
     paragraphs: [
       'Kui liidame lihtsalt prognoosivead 4, −2 ja 6, jääb mulje, et puudu oli kaheksa lauda. Tegelikult jäi oktoobris ja detsembris puudu kokku kümme lauda ning novembris oli kaks üle. Novembris müümata jäänud laud ei korva aga oktoobris täitmata tellimust. Võtame igast veast absoluutväärtuse ehk jätame märgi kõrvale. Nende keskmine on keskmine absoluutviga, lühidalt MAE.',
       'Mullusele müügile tuginedes on MAE (12 + 8 + 16) / 3 = 12 lauda. Kasvu arvestades on MAE (4 + 2 + 6) / 3 = 4 lauda. Kui väga suured vead on eriti kulukad, võime vead enne keskmistamist ruutu võtta ja lõpuks keskmisest ruutjuure leida. Seda mõõdikut tähistatakse lühendiga RMSE.',
       'Puudujäägil ja ülejäägil võib olla erinev hind. Kui puuduva laua tõttu kaob 15 eurot ja liigse laua hoidmine maksab 3 eurot kuus, on teise reegli kolme kuu lihtsustatud veakulu 4 × 15 + 2 × 3 + 6 × 15 = 156 eurot. Siin arvestame iga kuud eraldi. Tegelikus laoplaanis tuleb maha arvata ka eelmisest kuust alles olevad lauad.'
     ],
     formula: 'Kasvu arvestava prognoosi RMSE = √((4² + (−2)² + 6²) / 3) ≈ 4,32 lauda'},
    {title: 'Nüüd tee oma prognoos',
     paragraphs: [
       'Nende kolme kuu põhjal võid valida järgmise katse jaoks kasvu arvestava mudeli. Enne kogu tootmise selle järgi planeerimist korda hindamist vähemalt ühe terve hooajatsükli ulatuses. Kui oled neid tulemusi kasutades mudelit juba muutnud, jäta lõpphinnangu jaoks kõrvale veel uus, seni kasutamata ajavahemik.',
       'Iseseisvaks andmeprojektiks vali vähemalt kolme aasta kuised müügiandmed või mõni avalik kuine majandusnäitaja. Kirjuta enne arvutamist üles otsus, prognoosi tähtaeg ja vea hind. Lisa tööle algandmete allikas, taastatav arvutustabel, mõlema reegli tulemused ning ühe eriti suure vea seletus. Lõpuks nimeta üks otsus, mille tegemiseks sinu prognoosist üksi ei piisa.'
     ]}
  ],
  takeaway: 'Prognoosi väärtust näitab see, kui hästi ta ennustab veel teadmata tulemusi võrreldes lihtsa alternatiiviga. Hoia katse ajal info kättesaadavus samasugune nagu tegelikul otsustushetkel.',
  calc: ['Mullu jaanuaris müüdi 80 lauda. Tänavuse jaanuari prognoosiks on teada kolme viimase kuu müügi muutused võrreldes aasta varasemaga +12, +8 ja +16 lauda. Kui palju laudu ennustab kasvu arvestav reegel?',92,'lauda','Kolme vahe keskmine on (12 + 8 + 16) / 3 = 12. Lisa see mullusele jaanuarile. Saad 80 + 12 = 92.'],
  quiz: ['Millise katse valiksid, kui tootja peab puitu tellima kaks kuud ette?', ['Hindan mudelit ainult kuudel, mida mudel juba õppis.', 'Hindan järjest mitmel varasemal kuupäeval tehtud kahe kuu prognoose tolleks hetkeks teada olnud andmetega.', 'Kasutan ühe kuu prognoose, sest need eksivad tõenäoliselt vähem.'],1,'Hindamise ajavahemik peab vastama sellele, kui varakult peab ettevõte otsuse tegema.'],
  apply: 'Mudelite keskmine absoluutviga on sama. Üks prognoosib sageli veidi liiga palju, teine mõnel korral palju liiga vähe. Kuidas koostaksid omanikule soovituse?',
  model: 'Arvutaksin iga kuu puudujäägi ja ülejäägi eraldi ning korrutaksin need ettevõtte tegelike kuludega. Arvestaksin, kui kaua saab ülejääki hoida ja kui kiiresti saab lisakaupa valmistada. Näitaksin kõrvuti kogukulu ja kõige halvema kuu puudujääki. Kordaksin võrdlust teise kuluhinnanguga, et näha, millal soovitus muutub.',
  reading: [
    ['Hyndman ja Athanasopoulos, Forecasting: Principles and Practice, 2. peatükk · Trend, hooajalisus ja autokorrelatsioon','https://otexts.com/fpp3/graphics.html'],
    ['Hyndman ja Athanasopoulos, Forecasting: Principles and Practice, 5. peatükk · Võrdlusprognoosid, veamõõdikud ja hindamine','https://otexts.com/fpp3/toolbox.html']
  ]
});
