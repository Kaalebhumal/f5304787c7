window.STUDY.push(
  {
    id: "andmed",
    title: "Matemaatika ja statistika",
    goal: "Jälgi ühe fotostuudio otsuseid. Kuidas hinnata e-poe tulemusi, valida hinda ja otsustada, kui palju võib küsitluse vastuseid usaldada?",
    reading: [["OpenIntro · Simpsoni paradoks, lk 52–53", "https://www.openintro.org/go/?id=biostat0#page=52"], ["Stanford Encyclopedia of Philosophy · Millal võrrelda rühmi ja millal tervikut?", "https://plato.stanford.edu/entries/paradox-simpson/"], ["OpenStax · Funktsiooni maksimum ja miinimum", "https://openstax.org/books/calculus-volume-1/pages/4-7-applied-optimization-problems"], ["OpenStax · Tõenäosuse põhimõisted", "https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology"], ["OpenStax · Osakaalu usaldusvahemik", "https://openstax.org/books/introductory-statistics-2e/pages/8-3-a-population-proportion"]],
    lessons: [
      {
        title: "Miks tuli aprillis 54 tellimust vähem?",
        question: "Liis tegi oma fotostuudio e-poes tellimise lihtsamaks. Märtsis sai ta 92 tellimust, aprillis ainult 38. Kas ta peaks vana ostuvormi tagasi panema?",
        parts: [
          [
            "Mida Liis oma poe aruandest näeb?",
            "Liis müüb enda tehtud fotodega postkaarte. Varem tuli ostjal täita kaks lehekülge lahtreid. Aprilli algul asendas Liis need ühe lühikese vormiga. Samal ajal hakkas ta postkaarte tutvustama telefonis vaadatavates videotes.\n\nKui tellimuste arv langes, oli Liisi esimene mõte, et äkki tuli aprillis poodi vähem rahvast. Ta vaatas külastuste arvu. Mõlemal kuul oli see täpselt 1000. Ta otsustab uurida, kui sageli lõppes üks poekülastus ostuga. Miks just külastus?\n\nKujuta ette, et avad lõunapausil telefonis Liisi poe, vaatad kaarte ja paned lehe kinni. Õhtul tuled arvutist tagasi ja tellid ühe komplekti. Liis teenindas üht ostjat, aga poe aruandes on kaks külastust. Neist üks lõppes ostuga. Külastustest lõppes ostuga seega 50%. Kui küsida hoopis, kui suur osa selle näite inimestest lõpuks ostis, oleks vastus 100%. Statistikas nimetatakse seda, mille kohta tabelisse üks rida kirjutatakse, vaatlusühikuks. Kui iga rida tähistab külastust, on sinu kohta kaks rida. Kui iga rida tähistab klienti, on sinu kohta üks rida.\n\nSelles näites saab ühe külastuse jooksul esitada ühe tellimuse. Liis jagab tellimuste arvu külastuste arvuga. Tulemust nimetab ta ostumääraks. Märtsis oli see 92 ÷ 1000 ehk 9,2%. Aprillis oli see 38 ÷ 1000 ehk 3,8%. Liis avab nüüd aruande, kus on kirjas ka külastuseks kasutatud seade.",
          ],
          [
            "Kas telefonis oli raskem tellida?",
            "Liis kahtlustab, et uus vorm ei tööta väiksel ekraanil. Selle kontrollimiseks jagab ta kummagi kuu külastused kaheks. Kõigepealt võrdleb ta arvutikasutajate märtsi ja aprilli, seejärel teeb sama telefoniga. Vaata tabeli esimest rida. Kui 900 külastusest lõppes ostuga 90, siis osteti igal kümnendal külastusel.",
            [
              ["Kuu ja seade", "Külastusi", "Tellimusi", "Ostumäär"],
              ["Märts · arvuti", "900", "90", "10%"],
              ["Aprill · arvuti", "100", "11", "11%"],
              ["Märts · telefon", "100", "2", "2%"],
              ["Aprill · telefon", "900", "27", "3%"],
            ],
            "Arvutis tõusis ostumäär 10%-lt 11%-le ning telefonis 2%-lt 3%-le. Mõlemal seadmel tähendas see üht ostu rohkem saja külastuse kohta.",
          ],
          [
            "Mis muutus siis, kui kõik külastused kokku liita?",
            "Vaata nüüd külastuste veergu. Märtsis tuli üheksa külastust kümnest arvutist, kus osteti üsna sageli. Aprillis tuli üheksa kümnest telefonist, kus osteti ka pärast paranemist palju harvemini.\n\nKujutle, et asendame aruandes sada arvutikülastust saja telefonikülastusega. Aprilli määrade juures annaks sada arvutikülastust 11 tellimust ja sada telefonikülastust 3. Vahe on 8 tellimust. Märtsiga võrreldes oli aprillis selliseid sajaseid rühmi kaheksa. Nii võib jaotuse muutus üksi tähendada 8 × 8 ehk 64 tellimust vähem. Kuidas saab see vahe olla suurem kui tegelik langus? Selle juurde tuleme kohe tagasi.\n\nAga miks ei võiks aprilli tulemuse leidmiseks lihtsalt võtta 11% ja 3% keskmist? Saaksime 7%. Sellega kujutaksime ette, et mõlemast seadmest tuli täpselt 500 külastust. Proovi allpool, mis juhtub, kui paned 500 asemele tegeliku arvu.",
            null,
            null,
            "mix",
          ],
          [
            "Miks annab üks seade tulemusse suurema panuse?",
            "Aprillis tuli arvutist kümnendik külastustest. Seepärast läheb kogu poe tulemusse kümnendik arvuti ostumäärast ehk 0,1 × 11% = 1,1 protsendipunkti. Telefonist tuli üheksa kümnendikku külastustest. Sealt lisandub 0,9 × 3% = 2,7 protsendipunkti. Kokku saamegi 3,8%.\n\nKümnendik ja üheksa kümnendikku on siin kaalud. Need näitavad, kui suure osa kõigist külastustest kumbki rühm moodustab. Sellist arvutust nimetatakse kaalutud keskmiseks. Sama tulemus tuli juba siis, kui jagasime kõik 38 tellimust tuhande külastusega.\n\nSiin paranes tulemus kummaski rühmas eraldi, kuid rühmade ühendamisel pöördus muutuse suund vastupidiseks. Seda nähtust nimetatakse Simpsoni paradoksiks.",
          ],
        ],
        formula: "Poe ostumäär = ostuga lõppenud külastuste arv ÷ kõigi külastuste arv. Protsendi saamiseks korruta jagatis sajaga.",
        example: "Mis oleks juhtunud, kui aprillis oleks endiselt tulnud 900 külastust arvutist ja 100 telefonist? Aprilli ostumääradega oleks arvutist tulnud 900 × 0,11 = 99 tellimust ning telefonist 100 × 0,03 = 3. Kokku 102. Märtsis sai Liis sama jaotusega 92 tellimust.\n\nNüüd saame kogu vahe lahti seletada. Kui jätta külastuste jaotus esialgu samaks, annavad paremad ostumäärad juurde 10 tellimust. Kui seejärel kasutada aprilli tegelikku jaotust, kaob neist arvestuslikult 64. Kokku 92 + 10 − 64 = 38. Esialgne küsimus 54 puuduva tellimuse kohta on vastatud.\n\nKas vana vorm tagasi panna? Liis jätab selle praegu tegemata. Ta näeb, et mõlemal seadmel osteti sagedamini, kuid aprillis võisid poodi tulla ka teistsuguste ostusoovidega külastajad. Vormi mõju hindamiseks saaks ta samal ajal juhuslikult osale külastajatest näidata vana ja osale uut vormi, hoida iga inimese puhul versiooni samana ning võrrelda tulemusi kummalgi seadmel eraldi.",
        trap: "Telefonis tõusis ostumäär 2%-lt 3%-le. Kahe protsendi vahet mõõdetakse protsendipunktides, nii et tõus oli üks protsendipunkt. Suhtelise kasvu leidmiseks jaga see muutus algse 2%-ga. Saad ½ ehk 50%. Väide „ostumäär kasvas 50%“ võib seega tähendada vaid üht lisatellimust saja külastuse kohta.",
        calc: ["Mais tuli 800 külastust uudiskirjast ja 200 reklaamist. Uudiskirjast tulnud külastustest lõppes ostuga 4%, reklaamist tulnutest 14%. Mitu protsenti kõigist külastustest lõppes ostuga?", 6, "%", "Uudiskirjast saadi 800 × 0,04 = 32 tellimust ja reklaamist 200 × 0,14 = 28. Kokku 60 tellimust 1000 külastuse kohta ehk 6%."],
        quiz: ["Liis tahab teada, kuidas oleks ostumäär muutunud, kui seadmete osakaal oleks jäänud märtsiga samaks. Mida ta peab tegema?", ["Võtma kummagi kuu kahe ostumäära lihtkeskmise.", "Arvutama mõlema kuu tulemuse nii, nagu oleks 90% külastusi tulnud arvutist ja 10% telefonist.", "Võrdlema ainult telefonist tehtud tellimuste arvu."], 1, "Märtsi jaotust kasutades jäävad rühmade suurused samaks. Arvutuses muutuvad üksnes kummagi seadme ostumäärad."],
        apply: "Liis sai aprillis vähem tellimusi. Kas sellest järeldub, et videoreklaam tekitas talle kahju? Kirjuta, mida sa juba tead ja millist võrdlust vajad.",
        model: "Tean, et aprillis tuli telefonist rohkem külastusi ja telefonis osteti harvem kui arvutis. Ma ei tea, kui palju oleks aprillis tellitud ilma reklaamita. Võrdleksin sarnaseid juhuslikult moodustatud rühmi, kellest vaid üks näeb reklaami. Lisatellimustest saadavast tulust lahutaksin nende täitmise kulud ja reklaamikulu. Järgmises tunnis vaatame, kui palju ühest müügist üldse üle jääb.",
      },
      {
        title: "Miks suurim müügitulu ei tähenda suurimat kasumit?",
        question: "Liis tahab pakkuda uut postkaardikomplekti. Kümneeurose hinnaga ostaksid seda rohkemad inimesed. Mis põhjusel võiks ta ikkagi küsida 12 eurot?",
        parts: [
          [
            "Mida iga müük Liisile annab?",
            "Eelmises tunnis luges Liis kokku tellimusi. Nüüd peab ta otsustama, mis hinnaga panna müüki uus, väiksem komplekt. Ühe komplekti trükkimine ja pakkimine maksab 4 eurot. Lisaks tuleb uue kujunduse eest maksta 50 eurot, olgu tellimusi kümme või sada. Teeme õppimiseks lihtsustuse ja jätame ülejäänud tulud ja kulud kõrvale.\n\nKümneeurosest müügist jääb pärast trükki ja pakkimist alles 6 eurot. Seda nimetatakse ühe komplekti katteks. Esmalt tuleb kattega tagasi teenida 50 eurot kujunduskulu. Alles pärast seda hakkab Liis kasumit teenima.\n\nOletame, et Liis on eri hindadega pakkumisi katsetanud. Ta prognoosib, et 10 euro juures ostetaks 50 komplekti ja iga lisanduv euro vähendaks müüki viie komplekti võrra. Esialgu võtame selle oletuse arvutuse aluseks.",
            [
              ["Hind", "Kogus", "Müügitulu", "Kasum"],
              ["10 €", "50", "500 €", "6 × 50 − 50 = 250 €"],
              ["11 €", "45", "495 €", "7 × 45 − 50 = 265 €"],
              ["12 €", "40", "480 €", "8 × 40 − 50 = 270 €"],
              ["13 €", "35", "455 €", "9 × 35 − 50 = 265 €"],
            ],
            "Hinnaga 12 € laekuks 20 € vähem kui hinnaga 10 €. Samas kuluks kümne komplekti võrra vähem trükile ja pakkimisele. Sääst oleks 40 €, nii et kasum kasvaks 20 €.",
          ],
          [
            "Kuidas saada sama vastus kõiki hindu läbi proovimata?",
            "Tabelis võitis 12 eurot. Ent Liis võiks küsida ka 11,90 või 12,20. Et võrrelda kõiki võimalusi korraga, kirjutame tabeli arvutuse lühidalt üles. Tähistame ühe komplekti hinda tähega p ja ostetavat kogust tähega q.\n\nMeie oletuse järgi kehtib q = 50 − 5 × (p − 10). Sulgudes on kirjas, kui palju küsitud hind kümnest eurost erineb. Kui p on 12, siis q = 50 − 5 × 2 = 40. Sulge avades saame sama seose lühemalt kujul q = 100 − 5p.\n\nÜhelt komplektilt jääb alles p − 4 eurot. Korrutame selle müüdava kogusega ja lahutame kujunduskulu. Kasum sõltub nüüd ainult hinnast. Sellist reeglit nimetatakse kasumifunktsiooniks ja kasumit tähistatakse sageli kreeka tähega π.\n\nπ(p) = (p − 4)(100 − 5p) − 50 = −5p² + 120p − 450.\n\nSama avaldise saab kirjutada kujul 270 − 5(p − 12)². Arvu ruut ei saa olla negatiivne. Seega ei saa tulemus olla üle 270 ja täpselt nii palju saab teenida siis, kui p = 12. Proovi näiteks hinnaga 11,90. Vahe ruut on 0,01 ja arvutuslik kasum on 269,95 eurot.",
          ],
          [
            "Mida näitab tuletis?",
            "Sama tippu saab otsida ka kasvu kiiruse järgi. Tabelis suurendas esimene hinnatõus kasumit 15 euro võrra, järgmine veel vaid 5 euro võrra. Ühel hetkel muutub kasv languseks. Kui vaatame järjest väiksemaid hinnasamme, saame mõõta kasumi muutumise kiirust ühe konkreetse hinna juures. Seda kirjeldab tuletis.\n\nOlgu hinnasamm h. Kui asendada kasumivalemis p arvuga p + h, lahutada senine kasum ja jagada vahe sammuga h, saame 120 − 10p − 5h. See tuleb sellest, et (p + h)² − p² = 2ph + h². Kui samm läheneb nullile, kaob viimane liige. Tuletis on seega π′(p) = 120 − 10p.\n\nHinnal 11 on see +10 ja hinnal 13 juba −10. Nende vahel, hinnal 12, on tuletis null. Et märk vahetub plussist miinuseks, ongi seal kasumi maksimum. Sama võtet saab kasutada ka keerulisema nõudluse puhul, kus sobivat ruutu ei paista kusagilt.",
          ],
        ],
        formula: "Kasum = (hind − ühe ühiku muutuvkulu) × müüdud kogus − püsikulu.",
        example: "Mis siis, kui Liis jõuab valmistada vaid 35 komplekti? Hinnaga 12 € soovitaks osta 40, aga müüa saab ainult 35. Kasum oleks 8 × 35 − 50 = 230 €. Hinnaga 13 € ostetakse täpselt 35 ja kasum on 265 €.\n\nMadalam hind enam mahtu ei kasvata, sest trükivõimsus on täis. Kõrgemal hinnal on kasum juba languses. Seega on uue piiranguga parim hind 13 €.",
        trap: "Mudel lubab müüa ka pool komplekti. Päris poes tuleb arvestada täisarvude, võimalike hindade ja sellega, kui hästi katsed nõudlust kirjeldavad. Kui kümne euro lähedal sobib lineaarne seos, ei pruugi see kehtida kõigi hindade korral.",
        calc: ["Teise komplekti puhul ostetaks q = 120 − 4p ühikut. Ühe ühiku muutuvkulu on 6 €. Leia kasumit maksimeeriv hind, kui hinnad jäävad 0 ja 30 € vahele ning tootmispiiri pole.", 18, "€", "(p − 6)(120 − 4p) = −4p² + 144p − 720. Tuletis 144 − 8p on null hinnal 18 € ja läheb seal positiivsest negatiivseks. Siis müüakse 48 ühikut."],
        quiz: ["Mis saab parimast hinnast, kui üksnes juba kokku lepitud kujunduskulu kasvab?", ["Hind tõuseb sama palju.", "Hind langeb.", "Sama nõudluse ja ühikukulu korral jääb parim hind samaks."], 2, "Igast hinnavalikust jääb sama palju vähem raha alles. Hindade paremusjärjestus sellest ei muutu."],
        apply: "Liis saab küsida kõige rohkem 11 eurot ja tootmispiirangut ei ole. Millise hinna valiksid algse komplekti jaoks?",
        model: "Kuni 12 euroni kasum kasvab. Suurim lubatud hind on 11 eurot ja prognoositud kasum 265 eurot. See eeldab, et Liisi prognoos ostjate käitumise kohta peab paika. Järgmises tunnis uurime, kui hästi saab ostu ette näha.",
      },
      {
        title: "Kas „tõenäoline ostja“ lõpuks ka ostab?",
        question: "Poe tarkvara tunneb ära 80% tulevastest ostjatest. Liis tahab saata pakkumise ainult neile, kelle tarkvara välja valib. Kuidas on võimalik, et neist ostab alla poole?",
        parts: [
          [
            "Millise lubaduse tarkvara müüja andis?",
            "Liisil on varasemast katsest tuhat uudiskirja tellijat. Ta teab, kes neist järgmise kuu jooksul ostis. Enne ostude toimumist andis tarkvara mõne nime juurde soovituse „Tõenäoline ostja“. Nüüd saab Liis vaadata, kui hästi soovitus paika pidas.\n\nSajast inimesest, kes lõpuks ostsid, oli tarkvara üles leidnud 80. Sellest tuleb müüja lubatud 80%. Kui Liis kavatseb aga pühendada igale märgitud inimesele paar minutit, tahab ta teada, kui palju on tööd kogu nimekirjaga. Seni pole me küsinud, kui sageli tarkvara eksis.\n\nÜlejäänud 900 inimest ei ostnud. Tarkvara märkis neist ekslikult iga kümnenda ehk 90 inimest. Nii sattus nimekirja rohkem inimesi, kes ei ostnud, kui neid, kes ostsid.",
            [
              ["Mis juhtus kuu jooksul?", "Sai märke", "Jäi märketa", "Kokku"],
              ["Ostis", "80", "20", "100"],
              ["Ei ostnud", "90", "810", "900"],
              ["Kokku", "170", "830", "1000"],
            ],
          ],
          [
            "Sama arv, kaks küsimust",
            "Loe kõigepealt tabeli esimest andmerida. Kui tead, et inimene ostis, siis kui sageli oli tal märge? Vastus on 80 inimest sajast ehk 80%.\n\nLoe nüüd esimest arvudega veergu ülevalt alla. Kui tead, et inimene sai märke, siis kui sageli ta ostis? Neid oli 80 inimest 170-st ehk ligikaudu 47%. See on Liisi jaoks oluline arv.\n\nMõlemas arvutuses on üleval 80. Jagaja muutus, sest muutus see, mida me inimese kohta juba teame. Tõenäosust, mis arvestab etteantud teadmist, nimetatakse tinglikuks tõenäosuseks. Kirjutises P(ost | märge) tähendab püstkriips „eeldusel, et“. Selles näites hindame tõenäosust varasema kuu osakaaluga.",
          ],
          [
            "Kas pakkumise saatmine tasub ära?",
            "Liis võib nüüd arvata, et iga saja märgitud inimese kohta toob tema kiri 47 ostu. Ent osa neist ostaks niikuinii. Seepärast jagab ta järgmises katses märgitud inimesed juhuslikult kahte rühma. Ühele saadab ta pakkumise, teisele jätab saatmata.\n\nOletame, et pakkumise saajatest ostab 51% ja ülejäänutest 47%. Kui katse on usaldusväärne, lisanduks iga saja pakkumise kohta keskmiselt neli ostu. Kui komplektilt jääb pärast trükki ja pakkimist 8 eurot, oleks sellest kasu 32 eurot saja kirja kohta ehk 32 senti ühe kirja kohta.\n\nSeda keskmist tulemust nimetatakse oodatavaks väärtuseks. Üks konkreetne kiri võib jääda vastuseta. Paljude sarnaste kirjade puhul annab keskmine Liisile piiri, millega võrrelda ühe pakkumise saatmise kulu.",
          ],
        ],
        formula: "P(ost | märge) = märke saanud ostjate arv ÷ kõigi märke saanud inimeste arv.",
        example: "Järgmisel kuul ostab tuhandest inimesest vaid 50. Tarkvara leiab endiselt 80% ostjatest ning eksib iga kümnenda mitteostjaga. Nimekirja saab 40 ostjat ja 95 inimest, kes ei osta. Seega ostab märgitutest 40 ÷ 135 ehk 29,6%. Tulemus halvenes, sest ostjaid oli algusest peale vähem.",
        trap: "Tarkvara oskus tulevast ostjat ära tunda ja kirja võime ostuotsust muuta on eri küsimused. Pakkumise tasuvuse jaoks tuleb hinnata teist.",
        calc: ["2000 huvilisest ostis 200. Tarkvara märkis pooled ostjad ja veel 300 inimest, kes ei ostnud. Mitu protsenti märgitutest ostis?", 25, "%", "Nimekirjas on 100 ostjat ja 300 teist inimest. 100 ÷ 400 = 0,25 ehk 25%."],
        quiz: ["Kellele on kasulikum teha personaalne pakkumine, kui tellimuse kate ja kirja saatmise kulu on samad?", ["Kelle ostutõenäosust pakkumine suurendab rohkem.", "Kelle ostutõenäosus oli juba varem suurem.", "Kelle ost on kindel isegi kirjata."], 0, "Tulu lisandub siis, kui pakkumine muudab käitumist. Kindel ostja võib osta ka ilma kirjata."],
        apply: "Personaalse kirja ettevalmistamine maksab 50 senti. Kas saadaksid selle näites kirjeldatud tulemuse põhjal? Mis muudaks sinu otsust?",
        model: "Lisakate on hinnanguliselt 32 senti. Praeguse hinnaga kaotaksin oodatavalt 18 senti kirja kohta. Kui kirja kulu langeks alla 32 sendi, võiks katset jätkata. Enne laiemat kasutamist uuriksin ka seda, kui kindel on mõõdetud neljaprotsendipunktiline vahe.",
      },
      {
        title: "Kui täpselt saab 400 vastuse põhjal nõudlust hinnata?",
        question: "Liis kaalub kohaliku vaatega postkaartide uut trükki. Ta küsis 400 linnaelanikult, kas nad ostaksid komplekti. Neist 48 vastas jah. Kui palju saab sellele tulemusele toetuda?",
        parts: [
          [
            "Kelle kohta tahab Liis midagi teada saada?",
            "Eelmises tunnis leidis Liis oma nimekirjast võimalikke ostjaid. Seekord tahab ta jõuda ka inimesteni, kes tema poest veel kuulnud ei ole. Ta kavatseb komplekte pakkuda linnas mitmes müügikohas ja tahab teada, kui suurt osa täiskasvanud linnaelanikest pakkumine huvitab.\n\nKõik linna täiskasvanud elanikud kokku moodustavad tema uuringu üldkogumi. Kõigilt küsida oleks kallis. Seetõttu valib Liis välja osa inimesi ehk valimi. Esimene mõte on saata küsimustik oma püsiklientidele. Kui suur võiks siis olla nende inimeste võimalus vastata, kes pole kunagi Liisi poest ostnud? Täpselt null.\n\nKa kümme korda suurem püsiklientide küsitlus jätaks samad inimesed kõrvale. Seda tüüpi viga nimetatakse valikunihkeks. Selle vältimiseks oletame edaspidi, et uuringufirma valib kõigi täiskasvanud linnaelanike hulgast juhuslikult 400 inimest, igaühel on ühesugune võimalus valituks osutuda ning kõik vastavad.",
          ],
          [
            "Miks teise neljasaja vastus veidi erineks?",
            "Kui 48 inimest vastas jah, oli huviliste osakaal valimis 48 ÷ 400 = 0,12 ehk 12%. Oletame, et homme valitaks uued 400 inimest. Võib sattuda mõni postkaartide koguja rohkem või mõni vähem. Seetõttu võiks uus tulemus olla näiteks 11% või 14%, kuigi linnaelanike eelistused pole üleöö muutunud.\n\nKui palju need tulemused tavaliselt kõiguksid? Seda kirjeldab standardviga. Üks võimalus sellest aru saada on asendada iga jah-vastus arvuga 1 ja iga ei-vastus arvuga 0. Nende keskmine ongi 48 ÷ 400. Kui kõik vastaks ühtemoodi, ei kõiguks keskmine üldse. Mida lähemal on osakaal poolele, seda ebakindlam on ühe juhuslikult valitud inimese vastus.\n\nTähistame mõõdetud osakaalu märgiga p̂ ja inimeste arvu tähega n. Suure üldkogumi ja sõltumatute vastuste korral on keskmise standardvea hinnang √(p̂ × (1 − p̂) ÷ n). Siin on see √(0,12 × 0,88 ÷ 400) ≈ 0,0162 ehk 1,62 protsendipunkti. Kui inimesi oleks neli korda rohkem, oleks standardviga sama osakaalu korral poole väiksem.",
          ],
          [
            "Kuidas tulemuse ebakindlust edasi anda?",
            "Ühe arvu kõrvale saame panna vahemiku. Kui jah- ja ei-vastuseid on piisavalt, kirjeldab korduvatest valimitest saadud osakaalude jaotust ligikaudu kellukakujuline normaaljaotus. Selle keskse 95% piirid asuvad keskmisest umbes 1,96 standardhälbe kaugusel. Siit tuleb alloleva valemi arv 1,96.\n\nKorruta 1,62 protsendipunkti arvuga 1,96. Saad ligikaudu 3,2 protsendipunkti. Lahuta see 12%-st ja liida 12%-le. Tulemuseks on ligikaudne 95% usaldusvahemik 8,8% kuni 15,2%.\n\nMida 95% kirjeldab? Kujutle, et paljud uurijad teeksid igaüks uue juhuvalimi ja arvutaksid oma vahemiku. Sobivatel eeldustel sisaldaks ligikaudu 95% neist vahemikest tegelikku osakaalu. Ühe uuringu puhul ei tea me, kas just meie vahemik selle tabas. Väga väheste jah- või ei-vastuste korral töötab see lihtne lähend halvasti.",
          ],
        ],
        formula: "Ligikaudse 95% usaldusvahemiku piirid saad, kui lahutad mõõdetud osakaalust 1,96 standardviga ja liidad sellele 1,96 standardviga.",
        example: "Liisil on kasumliku trüki jaoks vaja vähemalt kümmet ostu iga saja inimeseni jõudva pakkumise kohta. Isegi huvi hinnangu alumine piir jääb alla kümne. Pealegi ei pruugi kõik huvilised kaarti osta. Liis otsustab enne suure tiraaži tellimist proovida väikest tasulist eelmüüki ning võrrelda lubatud huvi ja tegelikke oste.",
        trap: "Kui Liis oleks küsitlenud ainult oma püsikliente, ei muudaks kitsas usaldusvahemik neid kõigi linnaelanike esindajaks. Samuti ei tee täpsem arvutus ostusoovist tasutud tellimust.",
        calc: ["Teises juhuvalimis on 400 inimest. Pooled vastavad jah. Mitu protsendipunkti tuleb osakaalule liita, et saada ligikaudse 95% usaldusvahemiku ülemine piir? Ümarda ühe komakohani.", 4.9, "protsendipunkti", "√(0,5 × 0,5 ÷ 400) = 0,025. Korruta 1,96 ja seejärel sajaga. Ülemine piir on 54,9%."],
        quiz: ["Kuidas vähendaksid linnaelanike huvi hindamisel valikunihet?", ["Küsiksin samas fänniklubis veel tuhandelt inimeselt.", "Võtaksin linnaelanikest juhuvalimi ja uuriksin, kes jättis vastamata.", "Näitaksin protsenti rohkemate komakohtadega."], 1, "Juhuvalim võimaldab kaasata ka neid, kes Liisi veel ei tunne. Kui just nemad jätavad sageli vastamata, võib kallutatus siiski alles jääda."],
        apply: "Üks võimalik müügikoht on jaamakohvik. Liis tahab teada, kas reisijad sealt postkaarte ostaksid. Keda peaks ta nüüd uurima ja mida võiks tegelikult mõõta?",
        model: "Uuriksin kohviku külastajaid eri nädalapäevadel ja kellaaegadel. Paljud reisijad elavad teistes linnades ning osa linnaelanikest ei satu kunagi jaama. Pakuksin komplekti kindla hinnaga ja loeksin kokku, mitu külastust sajast lõpeb ostuga. Järgmises peatükis vaatame lähemalt, miks inimene üldse jaamakohvikusse astub.",
      },
    ]
  },
  {
    id: "arvestus",
    title: "Majandusarvestus",
    goal: "Loe bilanssi, seo kasum rahaga ning leia tellimuse, laovaru ja reklaami tegelik kulu.",
    reading: [["OpenStax · Raamatupidamise põhiaruanded", "https://openstax.org/books/principles-financial-accounting/pages/2-summary"], ["OpenStax · Aruannete analüüs", "https://openstax.org/books/principles-financial-accounting/pages/a-financial-statement-analysis"], ["OpenStax · Tasuvuspunkt", "https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars"]],
    lessons: [
      {
        topic: "Bilanss ja kahekordne kirjendamine",
        title: "Kelle raha eest Liis kaamera ostis?",
        question: "Liis avab fotostuudio. Pärast pangast saadud 5000 eurot on ettevõtte kontol 7000 eurot. Kui suur on omaniku osa enne ja pärast kaamera ostmist?",
        parts: [
          [
            "Miks ei piisa konto väljavõttest?",
            "Liis kandis värskelt asutatud ettevõtte kontole 2000 eurot. See oli tema sissemakse omanikuna. Pank andis ettevõttele veel 5000 eurot laenu. Kujutle, et ettevõte maksab kogu laenu samal päeval tagasi ja intressi veel pole. Alles jääb täpselt Liisi sissemakse.\n\nRaamatupidaja vaatab olukorda ettevõtte seisukohalt. Ettevõtte käsutuses olev 7000 eurot kuulub tema varade hulka. Pangale tagastamisele kuuluv summa on kohustis. Kui kõigi varade väärtusest lahutada kõik kohustised, saame omakapitali. Tabelit, mis näitab neid kolme suurust kindla kuupäeva seisuga, nimetatakse bilansiks.",
          ],
          [
            "Mis muutub kaamera ostmise päeval?",
            "Liis valib 3000 eurot maksva kaamera ja tasub ettevõtte pangakontolt. Kui vaadata ainult pangakontot, näib stuudio nüüd palju vaesem. Ent kaamera on samuti vara. Sellega saab pildistada klientide tellimusi mitu aastat. Stuudio võtab selle ostuhinnas põhivarana arvele.",
            [
              ["Seis pärast tehingut", "Raha", "Kaamera", "Laen", "Omakapital"],
              ["Sissemakse", "2000 €", "0 €", "0 €", "2000 €"],
              ["Laen", "7000 €", "0 €", "5000 €", "2000 €"],
              ["Ost", "4000 €", "3000 €", "5000 €", "2000 €"],
            ],
            "Kontrolli iga rida. Raha ja kaamera väärtus kokku võrdub laenu ja omakapitali summaga. Pank on siin ettevõtte võlausaldaja.",
          ],
          [
            "Kuidas üks tehing kahte kohta kirja saab?",
            "Raamatupidaja peab raha, seadmete ja laenude kohta eraldi arvestust. Igal sellisel kontol on kaks poolt. Vasakut nimetatakse deebetiks ja paremat kreeditiks. Varakonto suurenemine kantakse deebetisse, vähenemine kreeditisse. Kohustiste ja omakapitali suurenemine läheb seevastu kreeditisse. Nii paiknevad suurenemised samadel pooltel nagu vastavad kirjed bilansi võrrandis.\n\nKaamera ostul suureneb seadmete konto deebetis 3000 euro võrra ja pangakonto väheneb sama summa võrra kreeditis. Laenu saamisel kasvasid korraga raha ja kohustis. Mõlema tehingu puhul on deebetisse ja kreeditisse kantud summad võrdsed. Seda nimetatakse kahekordseks kirjendamiseks.",
          ],
          [
            "Millal jõuab ostuhind kuludesse?",
            "Liis eeldab, et kasutab kaamerat kolm aastat ning selle aja möödudes kaameral müügiväärtust enam pole. Kui kaamerast on igal aastal võrdsel määral kasu, jaotab raamatupidaja selle 3000-eurose maksumuse kolme aasta vahel võrdselt. Sellist järkjärgulist kulusse kandmist nimetatakse lineaarseks amortisatsiooniks. Iga täisaasta kulum on 1000 eurot.",
          ],
        ],
        formula: "Varad = kohustised + omakapital. Seadme jääkmaksumus = soetusmaksumus − seni arvestatud kulum.",
        example: "Pärast esimest tervet kasutusaastat läheb 1000 eurot kuluna deebetisse ja sama summa akumuleeritud kulumi konto kreeditisse. See konto vähendab seadmete bilansilist väärtust. Kui muud tehingud ja intressid näitest välja jätta, on varasid nüüd 4000 + 2000 = 6000 eurot. Laen on endiselt 5000 eurot. Aasta kahjum vähendas omakapitali 1000 eurole.",
        trap: "Kaamera jääkmaksumus 2000 eurot sõltub hinnatud kasutusajast. Kasutatud kaamera eest pakutav hind võib sellest erineda. Samuti ei ütle omakapital üksinda, mis hinnaga õnnestuks stuudio müüa.",
        calc: ["Teisel stuudiol on kontol 2400 eurot, klientidelt saada 800 eurot ja seadmeid jääkmaksumusega 3800 eurot. Pangale võlgneb stuudio 2900 ja tarnijatele 600 eurot. Kui suur on omakapital?", 3500, "€", "Klientidelt saada olev raha on samuti vara. Varasid on kokku 2400 + 800 + 3800 = 7000 eurot. Kohustisi on 2900 + 600 = 3500 eurot. Vahe on 3500 eurot."],
        quiz: ["Stuudio võtab vastu edasimüügiks tellitud pildiraamid. Arve tuleb tasuda järgmisel kuul. Mis muutub kauba kättesaamisel?", ["Suurenevad varud ja võlg tarnijale.", "Suureneb müügitulu.", "Vähenevad raha ja omakapital."], 0, "Raamid on nüüd stuudio laos ja nende eest tuleb maksta. Raha liigub hiljem. Müügitulu tekib siis, kui stuudio raamid kliendile müüb."],
        apply: "Stuudio tasub pangale 550 eurot. Sellest 500 on laenu põhiosa ja 50 sama kuu intress. Kirjelda kannet ja mõju omakapitalile.",
        model: "Kannan laenukohustise deebetisse 500 ja intressikulu deebetisse 50 eurot. Pangakonto kreeditisse läheb 550 eurot. Põhiosa tagasimakse vähendab võlga, intressikulu vähendab kasumi kaudu omakapitali 50 euro võrra.",
        real: {
          title: "Apple’i bilansi kontroll kolme arvuga",
          bridge: "Ka maailma ühe suurema ettevõtte bilanssi saab esimesel lugemisel kontrollida samamoodi nagu Liisi kaameraostu. Proovi enne kolmanda arvu vaatamist leida omakapital.",
          text: "USA ettevõtte Apple üleilmse kontserni bilansis oli 28. septembril 2024 varasid 364 980 miljonit ja kohustisi 308 030 miljonit USA dollarit. Vahe on 56 950 miljonit dollarit. Täpselt sama summa näitas ettevõte omakapitalina. Kontrolli saab teha enne üksikutesse ridadesse süvenemist. Võrduse kehtimine üksi ei tõenda, et iga vara kasulik eluiga oleks õigesti hinnatud.",
          sources: [
            ["Apple’i 2024. aasta aruanne, USA väärtpaberijärelevalve andmebaas", "https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm?output=1"],
          ]
        },
      },
      {
        topic: "Kasumiaruanne ja rahavood",
        title: "Miks ei jätku kasumlikul stuudiol palgapäeval raha?",
        question: "Liis andis kliendile valmis fotod üle. Tellimus tõi 1000 eurot kasumit, aga reedel jääb arvete tasumiseks 800 eurot puudu. Kuidas saavad mõlemad arvud õiged olla?",
        parts: [
          [
            "Millal Liis tasu välja teenis?",
            "Juuni algul oli stuudio kontol 2000 eurot. Liis pildistas ühe kaupluse uut kollektsiooni. Pood võttis juunis kõik fotod vastu ja stuudio sai õiguse küsida kokkulepitud 4000 eurot. Leping annab poele maksmiseks aega juuli lõpuni.\n\nKui loeksime töö juulis tehtuks, kaoks juuni aruandest kogu selle kuu töö tulemus. Seepärast kajastab stuudio teenitud müügitulu juunis ja märgib bilanssi sama suure nõude ostja vastu. Nõue on summa, mida kliendil tuleb stuudiole veel tasuda. Tulude ja kulude kajastamist nende tekkimise ajal kutsutakse tekkepõhiseks arvestuseks.",
          ],
          [
            "Mis peab reedel kontolt välja minema?",
            "Abiliste töö eest tuleb juunis tasuda 2200 eurot ja selle töö jaoks renditud valgustite eest 600 eurot. Juuni osaks langeb ka 200 eurot stuudio varem soetatud seadmete kulumit. Jätame maksud ja muud tehingud kõrvale.",
            [
              ["Juuni tehing", "Mõju kasumile", "Raha liikumine"],
              ["Üle antud fotod", "+4000 €", "0 €"],
              ["Abiliste tasu", "−2200 €", "−2200 €"],
              ["Valgustite rent", "−600 €", "−600 €"],
              ["Seadmete kulum", "−200 €", "0 €"],
              ["Kokku", "+1000 €", "−2800 €"],
            ],
            "Keskmine veerg selgitab kasumit. Viimane näitab rahavoogu eeldusel, et stuudio tasub kõik arved tähtajaks.",
          ],
          [
            "Kuidas ühest veerust teise jõuda?",
            "Alustame 1000-eurosest kasumist. Kulumit arvestades vähendasime kasumit 200 euro võrra, kuigi raha seadmete eest läks välja juba varem. Seepärast liidame 200 tagasi. Saame 1200 eurot. Sellest lahutame müügitulu hulka võetud 4000 eurot, mida klient veel maksnud pole. Tulemuseks on −2800 eurot.\n\nSee on äritegevuse rahavoog ehk tavapärase tööga seotud laekumiste ja väljamaksete vahe. Algul oli kontol 2000 eurot, seega vajab Liis reedeks veel 800 eurot. Pangalaen tooks puuduva raha kontole finantseerimistegevuse kaudu. Uue kaamera ostuks makstud summa kuuluks omakorda investeerimistegevuse rahavoogu.",
          ],
          [
            "Mis siis, kui valgustite omanik annaks maksepikendust?",
            "Oletame, et valgustite omanik lubaks arve tasuda juulis. Juuni rendikulu oleks ikka 600 eurot, aga see raha jääks esialgu kontole. Kasumist rahavoogu tuletades liidame seetõttu tarnijavõla kasvu juurde. Kui Liis ostaks lisaks sularaha eest müügiks pildiraame ja need jääksid lattu, tuleks varude kasv maha arvata. Raha oleks juba välja läinud ja raamid alles müümata.",
          ],
        ],
        formula: "Kui muid korrigeerimisi pole, siis äritegevuse rahavoog = kasum + kulum − nõuete kasv − varude kasv + tarnijavõla kasv.",
        example: "Liis saab rendiarve tasumiseks pikendust. Juunis on äritegevuse rahavoog nüüd −2800 + 600 = −2200 eurot. Isegi pärast pikendust jääb reedel puudu 200 eurot. Juuli lõpus laekub kliendilt 4000 eurot ja sellest saab tasuda 600 eurot rendivõlga.",
        trap: "Arvutusse läheb nõuete muutus. Kui kuu algul oli klientidelt saada 1000 ja kuu lõpus 4000 eurot, on kasv 3000 eurot. Kogu lõppsaldo lahutamine arvestaks vana nõude uuesti maha.",
        calc: ["Stuudio järgmise kuu kasum on 1500 eurot ja kulum 300 eurot. Nõuded suurenevad 2200, varud 400 ja tarnijavõlad 200 euro võrra. Milline on äritegevuse rahavoog, kui muid korrigeerimisi pole?", -600, "€", "Kulumit tagasi liites saame 1800 eurot. Nõuetes ja varudes on täiendavalt kinni 2600 eurot. Tarnijatele jäi tasumata 200 eurot. Kokku 1800 − 2600 + 200 = −600 eurot."],
        quiz: ["Pood tasub juulis kõik 4000 eurot. Kuidas kajastub see stuudio raamatupidamises?", ["Stuudio teenib veel 4000 eurot müügitulu.", "Raha suureneb ja nõue väheneb.", "Võlg valgustite omanikule väheneb."], 1, "Pood täitis oma kohustuse. Stuudio vahetas ühe vara teise vastu. Valgustite arve maksmine on eraldi tehing."],
        apply: "Millise tingimuse võiks Liis järgmise samasuguse tellimuse puhul kokku leppida, et algse maksegraafikuga laenu ei vajataks?",
        model: "Küsiksin vähemalt 800 eurot ettemaksu enne palgapäeva. See kataks täpselt puudujäägi, aga varu ei jääks. Kui töö on veel üle andmata, on stuudiol ettemakse saamisel kohustus tellimus täita.",
        real: {
          title: "Apple’i kasumi ja rahavoo vahele jäi üle 24 miljardi dollari",
          bridge: "Liisil võis olla kasum, aga vähe raha. Kas ka vastupidine on võimalik? Vaata, kui suure osa Apple’i rahavoo ja kasumi erinevusest selgitab juba kulum.",
          text: "USA ettevõtte Apple üleilmse kontserni 2024. majandusaasta puhaskasum oli 93 736 miljonit ja äritegevuse rahavoog 118 254 miljonit USA dollarit. Vahe oli 24 518 miljonit. Kulumit ja amortisatsiooni liideti tagasi 11 445 miljonit, seega selgitas see alla poole vahest. Ülejäänu mõistmiseks tuleb vaadata ka nõuete, võlgade ja teiste kirjete muutusi.",
          sources: [
            ["Apple’i 2024. aasta aruanne, USA väärtpaberijärelevalve andmebaas", "https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm?output=1"],
          ]
        },
      },
      {
        topic: "Hinnaalanduse tegelik hind",
        title: "Kui palju peab kümneprotsendilise soodustusega rohkem müüma?",
        question: "Liis kaalub fotoraamatu hinna langetamist 50 eurolt 45 eurole. Reklaam maksab 250 eurot. Kas 30 lisatellimusest piisaks?",
        parts: [
          [
            "Mida kaotab Liis iga senise tellimusega?",
            "Liis trükib klientide piltidest fotoraamatuid. Senise müügi põhjal ootab ta järgmisel kuul sada tellimust hinnaga 50 eurot. Trükikoda küsib ühe raamatu eest 26 eurot. Pakend ja saatmine maksavad neli eurot. Tellimuseta jääksid mõlemad väljaminekud tegemata.\n\nNiisuguseid koos müügimahuga muutuvaid kulusid nimetatakse muutuvkuludeks. Iga müüdud raamat jätab Liisile 50 − 26 − 4 = 20 eurot stuudio üüri ja muude püsikulude katmiseks. Seda summat nimetatakse ühikukatteks. Kui püsikulud on tasutud, jääb ülejäänu kasumiks.",
          ],
          [
            "Miks viis eurot muudab tulemust nii palju?",
            "Ostja säästab viis eurot viiekümnest ehk kümnendiku hinnast. Trükikoda ja postiettevõte oma tasu ei muuda. Liis kaotab viis eurot kahekümnest ehk veerandi senisest kattest. Vaata kõigepealt, mis juhtuks siis, kui reklaam tooks juurde 30 tellimust.",
            [
              ["Kuus", "Tavahind", "Soodushind", "Soodushind"],
              ["Raamatuid", "100", "130", "150"],
              ["Müügitulu", "5000 €", "5850 €", "6750 €"],
              ["Muutuvkulud", "3000 €", "3900 €", "4500 €"],
              ["Kogukate", "2000 €", "1950 €", "2250 €"],
              ["Uus reklaamikulu", "0 €", "250 €", "250 €"],
              ["Jääb muudeks kuludeks ja kasumiks", "2000 €", "1700 €", "2000 €"],
            ],
            "130 müüdud raamatuga laekuks 850 eurot rohkem müügitulu. Pärast lisakulude arvestamist oleks tulemus siiski 300 eurot kehvem.",
          ],
          [
            "Mitu ostu teeks kaotuse tasa?",
            "Saja senise tellimuse pealt kaotaks Liis 100 × 5 = 500 eurot. Reklaamile läheks veel 250 eurot, olgu tellimusi palju tahes. See püsikulu tekib vaid kampaaniaga.\n\nKokku on vaja tagasi teenida 750 eurot. Iga uus tellimus annab 45 − 30 = 15 eurot katet. Seega on vaja 750 ÷ 15 = 50 lisatellimust. Alles 151. raamatu müük parandaks tulemust. Kontrolliks jagame vajaliku kogukatte 2250 eurot uue ühikukattega. Saamegi 150 raamatut.",
          ],
          [
            "Kas stuudio jõuaks nii palju tellimusi täita?",
            "Liisil kulub iga raamatu failide kontrollimiseks 12 minutit. Viiskümmend lisatellimust nõuavad 600 minutit ehk kümme tundi. Kui vabu tunde on ainult kuus, tuleb ülejäänud neljale tunnile leida asendaja või vähendada muud tööd. Mõlemad võivad muuta 150 raamatu piiri.",
          ],
        ],
        formula: "Senise kasumi hoidmiseks vajalik müügikogus = (senine kogukate + kampaania lisanduv püsikulu) ÷ uus ühikukate. Ühikukate peab olema positiivne.",
        example: "Trükikoda pakub teist võimalust. Vähemalt 140 raamatu tellimisel küsib ta kõigi raamatute eest euro vähem. Ühikukate kasvab 16 eurole. Jagatis 2250 ÷ 16 on 140,625. Terveid raamatuid on vaja 141. See kogus täidab ka trükikoja tingimuse.",
        trap: "Kui püsiklient tellib novembris soodushinnaga raamatu, mille ta oleks muidu ostnud detsembris, paisutab ta novembri tulemust. Kampaania mõju hindamiseks tasub vaadata mõlemat kuud koos.",
        calc: ["Teist toodet müüb Liis tavaliselt 80 tükki hinnaga 40 eurot. Ühiku muutuvkulu on 25 eurot. Soodushind oleks 35 eurot ja uus reklaamikulu 200 eurot. Mitu toodet peab Liis kokku müüma senise kasumi säilitamiseks?", 140, "tk", "Senine kogukate on 80 × (40 − 25) = 1200 eurot. Koos reklaamiga on vaja 1400 eurot. Ühelt tootelt jääb 35 − 25 = 10 eurot. Vaja on 1400 ÷ 10 = 140 toodet."],
        quiz: ["Milline väljaminek suurendab kampaania korral nõutavat kogukattet võrreldes senisega?", ["Juba lõpetatud turu-uuringu tasu.", "Mõlema valiku puhul sama stuudioüür.", "Üksnes kampaaniakuuks tellitava lisaveo kindel kuutasu."], 2, "Lisavedu tuleb tellida ainult kampaaniaga. Üür on mõlemal juhul sama ja uuringu eest on juba tasutud."],
        apply: "Liisil on viis vaba töötundi. Üks suur album annab 60 eurot katet ja võtab kaks tundi. Väike annab 36 eurot ja võtab tunni. Tellimusi jagub mõlemale. Millise valiku teeksid?",
        model: "Suure albumi kate töötunni kohta on 60 ÷ 2 = 30 eurot ja väikese oma 36 eurot. Viis väikest annavad 180 eurot. Üks suur ja kolm väikest annaksid 168 eurot, kaks suurt ja üks väike 156 eurot.",
        real: {
          title: "Nike’i kasvav käive ja kahanev brutomarginaal",
          bridge: "Fotoraamatu puhul teadsime täpselt, mida iga lisatellimus maksab. Mida saad allahindluste kohta teada börsiettevõtte aruandest, kus on koos tuhanded tooted?",
          text: "USA spordikaupade tootja Nike üleilmne müügitulu kasvas 2023. majandusaastal 10%. Brutokasumi osakaal müügitulust langes 46%-lt 43,5%-le. Sajalt USA dollarilt jäi pärast müüdud kaupade kulu mahaarvamist 2,50 dollarit vähem. Ettevõte nimetas põhjustena muu hulgas suuremaid allahindlusi ja kallinenud vedu. Brutokasumi arvutuses võivad sisalduda ka püsikulud, mistõttu ühe kampaania ühikukatet sellest aruandest välja lugeda ei saa.",
          sources: [
            ["Nike’i 2023. majandusaasta tulemused ja finantstabelid", "https://investors.nike.com/news-events/press-releases/detail/34/nike-inc-reports-fiscal-2023-fourth-quarter-and-full-year-results"],
          ]
        },
      },
      {
        topic: "Käibekapital ja kasvu rahastamine",
        title: "Kui kaua on poe raha kauba all kinni?",
        question: "Fotopood saab jaeketilt ettepaneku, mis kahekordistaks müügimahu. Miks läheb poel just nüüd vaja rohkem raha, kuigi iga tellimus jätab katet?",
        parts: [
          [
            "Jälgi ühe partii teekonda",
            "Fotopood müüb tootjalt ostetud pildiraame väikestele kauplustele. Tarnija lubab tasuda 20 päeva pärast kauba saabumist. Raamid leiavad ostja keskmiselt 45 päevaga. Ostjale annab fotopood omakorda 30 päeva makseaega.\n\nRaha laekub 45 + 30 = 75 päeva pärast raamide saabumist. Esimesed 20 päeva rahastab kaupa tootja. Ülejäänud 75 − 20 = 55 päeva peab ta raha leidma oma varust või laenama.",
            [
              ["Päev", "Mis juhtub?", "Kus on raha kinni?"],
              ["0", "Raamid saabuvad", "Lao kõrval on võlg tarnijale"],
              ["20", "Pood tasub tootjale", "Raamides"],
              ["45", "Ostja saab kauba ja arve", "Ostjalt saada olevas summas"],
              ["75", "Ostja maksab", "Raha on pangas"],
            ],
            "Maksmise ja laekumise vahe on raharingi pikkus. Selles näites koosneb see 25 päevast laos ja 30 päevast pärast müüki.",
          ],
          [
            "Kuidas muutuvad päevad eurodeks?",
            "Oletame lihtsuse mõttes, et pood ostab ja müüb iga päev ühepalju raame. Iga päev müüb pood keskmiselt 200 euro eest raame, mille ta ise ostis 120 euro eest. Et laoseis püsiks, ostab ta ka juurde keskmiselt 120 euro eest päevas.\n\nLaoriiulitel on keskmiselt 45 päeva kaup. Selle soetamiseks kulus 45 × 120 = 5400 eurot. Klientidel on tasumata viimase 30 päeva arved müügihinnas ehk 30 × 200 = 6000 eurot. Pood ise võlgneb tootjale viimase 20 päeva ostude eest 20 × 120 = 2400 eurot.",
          ],
          [
            "Mida peab pood ise rahastama?",
            "Liidame kauba väärtuse ja ostjatelt saada oleva raha ning lahutame summa, mida tootja lubab maksta hiljem. Saame 5400 + 6000 − 2400 = 9000 eurot. See on siin igapäevase tegevusega seotud käibekapitali vajadus. Laiemas bilansiarvestuses hõlmab puhaskäibekapital kogu käibevara ja lühiajaliste kohustiste vahet.\n\nKui kõik mahud kahekordistuvad ja tähtajad jäävad samaks, kahekordistub iga eelnev summa. Pood vajab püsivalt 18 000 eurot ehk senisest 9000 eurot rohkem. Millal seda raha vaja läheb, tuleb vaadata tegelike maksepäevade järgi.",
          ],
          [
            "Kuidas leida laopäevad aruandest?",
            "Raamide saabumisaegu teadmata võime jagada keskmise laovaru päevase kaubakuluga. Saame 5400 ÷ 120 = 45 päeva. Ostjate võla puhul jagame jäägi päevase krediitmüügiga ja tarnijavõla puhul päeva keskmiste krediitostudega. Krediidiga müük või ost tähendab siin kokkulepet, et arve tasutakse hiljem.",
          ],
        ],
        formula: "Raharing päevades = laopäevad + ostjatelt raha ootamise päevad − tarnijalt saadud makseaja päevad.",
        example: "Jaekett pakub, et tasub kümme päeva varem. Kui uuele ostjale müüakse päevas 200 eurot, väheneb nõuete jääk 10 × 200 = 2000 euro võrra. Lisaraha oleks vaja varasema 9000 euro asemel ligikaudu 7000 eurot.",
        trap: "Kui korrutad 55 päeva päevakäibega 200 eurot, saad 11 000 eurot. Nii oled kauba juba laos müügihinda ümber hinnanud. Hinnavahe 80 eurot läheb arvesse 25 päeva liiga vara.",
        calc: ["Pood kasutab arvutustes 360-päevast aastat. Keskmine laovaru on 6000 eurot ja aasta jooksul müüdud kauba soetusmaksumus 72 000 eurot. Ostjad tasuvad keskmiselt 28 päevaga, pood tarnijatele 18 päevaga. Kui pikk on raharing?", 40, "päeva", "Päevane kaubakulu on 72 000 ÷ 360 = 200 eurot. Laovaru jätkub 6000 ÷ 200 = 30 päevaks. Raharing kestab 30 + 28 − 18 = 40 päeva."],
        quiz: ["Milline muudatus lühendab raharingi, kui muu jääb samaks?", ["Pood hoiab suuremat laovaru.", "Ostja maksab pool arvest kohe kauba kättesaamisel.", "Pood maksab tootjale nädala varem."], 1, "Varem laekuv osamakse vähendab ostjatelt saada olevat keskmist summat. Tootjale varem makstes pikeneks aeg oma makse ja laekumise vahel."],
        apply: "Jaekett lubab tasuda 30 päeva jooksul. Millised üksikasjad selgitaksid enne suure partii tellimist välja?",
        model: "Küsiksin, kas tähtaeg algab tarnepäevast või alles kuu lõpus kinnitatud müügiaruandest. Kontrolliksin ka tagastusõigust. Märgiksin maksed ja laekumised nädalate kaupa tabelisse, et näha suurimat ajutist puudujääki.",
        real: {
          title: "Mitu päeva kaupa oli Nike’il varuks?",
          bridge: "Varude hoidmise aja hindamiseks vajad nii laoseisu kui ka aasta jooksul müüdud kauba kulu. Otsi Nike’i puhul üles, miks kasutatakse laoseisu kahel eri kuupäeval.",
          text: "USA ettevõtte Nike üleilmsed varud olid 2022. aasta mai lõpus 8420 miljonit ja aasta hiljem 8454 miljonit USA dollarit. Kahe kuupäeva keskmine on 8437 miljonit. 2023. majandusaasta müüdud kaupade kulu oli 28 925 miljonit dollarit. Nii saame hinnanguks 8437 ÷ 28 925 × 365 ehk umbes 106 laopäeva. Kahe päeva saldod ei näita hooajalisi tippe ega ühe jalatsimudeli müügikiirust.",
          sources: [
            ["Nike’i 2023. aasta aruanne, konsolideeritud bilanss ja varud", "https://investors.nike.com/sec-filings/all-sec-filings/content/0000320187-23-000039/nke-20230531.htm"],
            ["Nike’i 2023. majandusaasta tulemused ja finantstabelid", "https://investors.nike.com/news-events/press-releases/detail/34/nike-inc-reports-fiscal-2023-fourth-quarter-and-full-year-results"],
          ]
        },
      },
    ]
  },
  {
    id: "mootmine",
    title: "Ökonomeetria ja katseplaan",
    goal: "Hinda, kui suur osa müügist tekkis tänu sekkumisele. Õpi ära tundma kallutatud võrdlusi.",
    reading: [["OpenStax · Regressioonivõrrand", "https://openstax.org/books/introductory-statistics-2e/pages/12-3-the-regression-equation"], ["Nick Huntington-Klein · The Effect, 18. peatükk", "https://www.theeffectbook.net/ch-DifferenceinDifference.html"], ["CORE · magusajoogimaksu andmeprojekt", "https://books.core-econ.org/doing-economics/book/text/03-01.html"]],
    lessons: [
      {
        topic: "Lihtne lineaarne regressioon",
        title: "Mitu ostu võiks kassapidaja homme oodata?",
        question: "Rattapoodi on homme oodata 25 külastajat. Täpselt sellist päeva pole juhataja päevikus veel olnud. Kuidas teha prognoos kolme varasema päeva põhjal?",
        parts: [
          [
            "Mida peaks tabeli üks rida kirjeldama?",
            "Rattapoe juhataja Kärt peab otsustama, kui palju aega jätta homsel vahetusel kauba vastuvõtuks. Pika kassajärjekorraga päevadel jäävad kastid õhtuni avamata. Kärt otsib päevikust kolm sama pika lahtiolekuajaga argipäeva. Ukseloendur näitab sisenemiste arvu, kassaaruanne ostude arvu.\n\nKärt tähistab külastuste arvu tähega x ja ostude arvu tähega y. Üks rida vastab ühele päevale.",
            [
              ["Päev", "Külastusi x", "Oste y"],
              ["Esmaspäev", "10", "4"],
              ["Teisipäev", "20", "5"],
              ["Kolmapäev", "30", "9"],
              ["Keskmine", "20", "6"],
            ],
            "Kolme päeva jooksul oli kokku 60 külastust ja 18 ostu. Päeva keskmiste saamiseks jagame kumbagi arvu kolmega.",
          ],
          [
            "Miks tõmmata punktide vahele sirge?",
            "Märgi külastused rõhtteljele ja ostud püstteljele. Esimese kümne lisakülastusega kaasnes üks lisaost, järgmise kümnega juba neli. Kärt otsib kõigile kolmele päevale võimalikult hästi sobivat seost.\n\nLihtsas lineaarses regressioonis kirjeldab seda seost sirge. Selle tõus b ütleb, kui palju muutub prognoos ühe lisakülastuse kohta. Vabaliige a määrab, kust sirge püsttelge lõikab. Ennustust märgime ŷ, et seda tegelikust tulemusest eristada.",
          ],
          [
            "Kuidas saada tõusuks veerand ostu?",
            "Alusta tabeli keskmistest. Esmaspäeval oli külastusi keskmisest 10 vähem ja oste kaks vähem. Kahe kõrvalekalde korrutis on (−10) × (−2) = 20. Teisipäeval oli külastusi täpselt keskmisel hulgal, seega on korrutis null. Kolmapäeval annab sama arvutus 10 × 3 = 30.\n\nKorrutised on positiivsed siis, kui mõlemad arvud kalduvad keskmisest kõrvale samas suunas. Nende summa 50 sõltub ka sellest, kui palju külastuste arv kõigub. Ühe külastuse kohta käiva tõusu leidmiseks jagame 50 külastuste kõrvalekallete ruutude summaga. See on (−10)² + 0² + 10² = 200. Saame 50 ÷ 200 = 0,25.",
          ],
          [
            "Kuidas kontrollida sirge sobivust?",
            "Sirge peab läbima keskmiste punkti. Kahekümne külastuse juures annab 0,25 × 20 viis ostu. Keskmise kuue ostuni jõudmiseks lisame ühe. Saame prognoosi ŷ = 1 + 0,25x.\n\nTegelikust ostude arvust prognoosi lahutades leiame jäägi. Kolme päeva jäägid on 0,5, −1 ja 0,5. Nende summa on null, kuigi ükski ennustus pole täpne. Seepärast tõstetakse vead enne liitmist ruutu. Meie arvutuskäiguga valitud sirgel on kõigist võimalikest sirgetest väikseim jääkide ruutude summa. Seda võtet nimetatakse vähimruutude meetodiks.",
          ],
        ],
        formula: "Prognoos ŷ = a + bx. Tõus b = Σ[(x − x̄)(y − ȳ)] ÷ Σ(x − x̄)². Vabaliige a = ȳ − bx̄. Jääk = y − ŷ.",
        example: "Homse 25 külastuse korral ennustab sirge 1 + 0,25 × 25 = 7,25 ostu. Kassapidaja võiks oodata ligikaudu seitset ostu. Murdosa kirjeldab paljude sarnaste päevade keskmist. Tööplaani tehes jätaks Kärt aega ka kaheksanda ja üheksanda ostja jaoks.",
        trap: "Tähis Σ käsib vastava avaldise väärtused kokku liita. Kriips tähe kohal tähistab keskmist. Tõusu arvutamisel kasutame külastuste kõrvalekaldeid. Sirge sobivuse hindamisel kasutame ostude prognoosi vigu.",
        calc: ["Suuremas poes on prognoos ŷ = 3 + 0,15x. Päeva jooksul oli 100 külastust ja 16 ostu. Kui suur on selle päeva jääk?", -2, "ostu", "Prognoos on 3 + 0,15 × 100 = 18 ostu. Tegelik tulemus jäi kahe võrra alla prognoosi. Jääk on 16 − 18 = −2."],
        quiz: ["Igal vaatluspäeval loendas ukseandur täpselt sada külastust. Mis jääb andmetest leidmata?", ["Ostude keskmine arv.", "Ostude arvu muutus ühe lisakülastuse kohta.", "Ostude suurim päevane arv."], 1, "Iga päeva külastuste arv võrdub keskmisega. Tõusu arvutamisel oleks jagaja null."],
        apply: "Linnas algab rattaralli ja poodi oodatakse 500 külastust. Kas kasutaksid sama sirget?",
        model: "Sirge põhineb 10–30 külastusega päevadel. Ralli ajal võivad paljud inimesed tulla üksnes joogipudelit täitma. Uuriksin esmalt varasemate suurürituste kassaaruandeid ja seda, kui palju kliente teenindaja tunnis vastu võtta jõuab.",
        real: {
          title: "Kas jaanuari põhjal sai ennustada veebruari ööbimisi?",
          bridge: "Rattapood prognoosis oste külastajate arvu järgi. Proovi sama mõtet turismis ja jäta üks kuu teadlikult kõrvale, et kontrollida, kui hästi reegel uut kuud ennustab.",
          text: "Statistikaameti järgi peatus 2024. aasta jaanuaris Eesti majutusettevõtetes ligi 194 000 turisti. Sise- ja välisturistide peale kogunes umbes 354 000 ööbimist. Proovime lihtsat reeglit, mis eeldab sama pikka külastust ka veebruaris. Veebruari 225 000 turisti kohta saaksime 225 000 × 354 ÷ 194 ehk umbes 411 000 ööbimist. Tegelik arv oli ligikaudu 409 000. Ühe kuu põhjal tehtud prognoosi viga oli seega umbes −2000 ööbimist. Suveks võib külastuste pikkus muutuda.",
          sources: [
            ["Statistikaameti 2024. aasta jaanuari majutusandmed", "https://www.stat.ee/et/uudised/jaanuaris-peatus-majutusettevotetes-veidi-vahem-turiste-kui-aasta-eest"],
            ["Statistikaameti 2024. aasta veebruari majutusandmed", "https://www.stat.ee/et/uudised/veebruaris-peatus-majutusettevotetes-rohkem-valisturiste-kui-aasta-eest"],
          ]
        },
      },
      {
        topic: "Segavad tegurid ja sobiv võrdlus",
        title: "Kas allahindlus peletas ostjad eemale?",
        question: "Kärt leidis, et kampaaniapäevadel tehti keskmiselt 20 ostu vähem. Miks soovitab tema kolleeg enne allahindlustest loobumist kalendrisse vaadata?",
        parts: [
          [
            "Millega võrrelda üht teisipäeva?",
            "Külastuste arv aitab ostude arvu ennustada. Allahindluse mõju hindamiseks tuleb Kärdil vastata uuele küsimusele. Mitu ostu oleks samal päeval samas poes tehtud siis, kui kõik rattatuled oleksid jäänud täishinnaga müüki?\n\nÜhe ja sama teisipäeva kohta saab Kärt näha ainult üht tulemust. Puuduva tulemuse hindamiseks peab ta leidma võimalikult sarnased päevad. Ta alustab kümne varasema müügipäeva aruannetest. Viiel tehti allahindlust, viiel müüdi täishinnaga.",
          ],
          [
            "Kuidas päevad kampaaniasse sattusid?",
            "Kärt meenutab, et pühade ajal ostetakse rattatulesid kingituseks ka täishinnaga. Tavalisel nädalal tegi ta seepärast sooduspakkumisi palju sagedamini. Ta lisab aruandesse iga päeva kohta märke, kas päev langes pühadeaega. Nüüd saab ta võrrelda mõlemat hinda eraldi kummalgi ajal.",
            [
              ["Aeg", "Täishinnaga päevi", "Oste päevas", "Sooduspäevi", "Oste sooduspäeval"],
              ["Tavaline aeg", "1", "70", "4", "80"],
              ["Pühadeaeg", "4", "120", "1", "130"],
            ],
            "Tavalisel ajal oli sooduspäeval keskmiselt 80 − 70 = 10 ostu rohkem kui täishinnaga päeval. Pühade ajal oli vahe samuti 130 − 120 = 10 ostu.",
          ],
          [
            "Miks koondtulemus vastupidiseks pöördub?",
            "Sooduspäevadest neli olid tavalised ja vaid üks langes pühadeaega. Nende keskmine on (4 × 80 + 130) ÷ 5 = 90 ostu. Täishinnaga päevadest neli langesid kõige elavamale ajale. Nende keskmine on (70 + 4 × 120) ÷ 5 = 110 ostu.\n\nNii jõudiski Kärt kahekümne ostu suuruse languseni. Pühade lähedus mõjutab korraga nii tema otsust teha allahindlust kui ka klientide ostusoovi. Sellist asjaolu nimetatakse segavaks teguriks. Kui mõlema hinnaga oleks müüdud võrdselt tavapäevadel ja pühadel, kaoks rühmade koosseisust tekkinud vahe.",
          ],
          [
            "Kuidas kirjutada neli arvu ühte mudelisse?",
            "Võtame lähtekohaks täishinnaga tavapäeva 70 ostu. Kui hind on soodne, lisame kümme. Pühade ajal lisame veel 50, sest siis kasvab täishinnaga müük 70 ostult 120 ostule.\n\nArvutamiseks kasutab Kärt kaht tunnust. K on kampaaniapäeval 1 ja muul ajal 0. P on pühadeajal 1 ja muul ajal 0. Mitmeses regressioonis saab nii kirjeldada kampaania seost ostudega, kui pühade tunnus püsib samana. See mudel eeldab, et allahindlusega kaasneb mõlemal ajal ühepalju lisaoste.",
          ],
        ],
        formula: "Prognoositud ostude arv = 70 + 10 × K + 50 × P",
        example: "Kui järgmisel nädalal on kolm tavalist päeva ja kaks pühadepäeva, ennustaks Kärt täishinnaga müües 3 × 70 + 2 × 120 = 450 ostu. Kõigil viiel päeval soodustust tehes oleks prognoos 3 × 80 + 2 × 130 = 500 ostu. Mõlemad prognoosid käivad nüüd täpselt sama kalendri kohta.",
        trap: "Võrdluses on alles ainult üks täishinnaga tavapäev. Kui just siis oli poeuks pool päeva remondis, võib kogu kümne ostu suurune erinevus tavapäevadel olla eksitav.",
        calc: ["Teise poe prognoos on 90 + 8 × reklaam − 14 × vihm. Mõlemad tunnused on 1, kui vastav tingimus kehtib, ja muidu 0. Mitu ostu ootad vihmasel reklaamipäeval?", 84, "müüki", "Vihm vähendab lähteprognoosi 90 − 14 = 76 ostuni. Reklaamiga päeval lisandub mudeli järgi kaheksa ostu. Kokku on prognoos 84."],
        quiz: ["Pood reklaamib iga aasta kõigil detsembripäevadel ja ülejäänud ajal üldse mitte. Mida saab päevaaruannetest järeldada?", ["Detsembri ja reklaami eraldi mõju jääb teadmata.", "Kogu detsembri lisamüük tuleb reklaamist.", "Veel üks samasugune aasta eristab mõjud."], 0, "Reklaami ja detsembri tunnus on igas reas võrdsed. Puudu on näiteks detsembripäevad, mil reklaam ära jääb."],
        apply: "Kärt saadab sooduskoodi üksnes püsiklientidele ja võrdleb nende oste uute klientide omadega. Kuidas muudaksid katset?",
        model: "Püsikliendid võivad ostelda sagedamini ka ilma koodita. Loosiksin koodi saajad eraldi püsiklientide ja uute klientide hulgas. Siis leidub kummaski rühmas inimesi, kes koodi ei saanud. Järgmisena uurime, kui palju võivad ka loositud rühmad juhuslikult erineda.",
        real: {
          title: "Miks eBay vaatas teise otsingumootori tulemusi?",
          bridge: "Rattapoes muutsid nädalapäevad allahindluse mõju hindamist. Kust leiaks eBay võrdluse, mis näitaks, kas veebiliiklus oleks vähenenud ka reklaami jätkudes?",
          text: "2012. aasta märtsis peatas eBay USAs oma nimega seotud otsingureklaami muu hulgas Microsofti otsingumootoris MSN. Sealt eBaysse tulnud klõpsude arv langes esialgsel võrdlusel 5,6%. Google’is reklaam jätkus ja ka sealt tuli samal ajal vähem liiklust. Kui uurijad lisasid võrdlusse Google’i ja Yahoo liikluse ning arvestasid ka ajatrendidega, jäi MSNis reklaami peatamisega seotud languseks ligikaudu 0,5%. Võrdlus aitab hooajalisust arvestada eeldusel, et sama hooajaline muutus oleks mõjutanud võrreldavaid otsingumootoreid sarnaselt.",
          sources: [
            ["Blake, Nosko ja Tadelis eBay reklaamikatsetest, tabel 1", "https://conference.nber.org/confer/2013/EoDs13/Tadelis.pdf"],
          ]
        },
      },
      {
        topic: "Juhuslik katse ja statistiline tõend",
        title: "Kas 20 ostjat rohkem on piisav tõend?",
        question: "Reklaami saanud rühmas ostis 120 inimest ja võrdlusrühmas 100. Kas Kärt peaks selle tulemuse põhjal tellima reklaami terveks aastaks?",
        parts: [
          [
            "Kuidas saada võrreldavad rühmad?",
            "Varem korraldas Kärt kampaaniaid vaiksetel päevadel. Seekord tahab ta klientide oste võrrelda ühel ja samal nädalal. Rattapoe uudiskirja tellib 2000 inimest. Kärt loosib pooled neist katserühma ja saadab neile rattatulesid tutvustava kirja. Teine pool moodustab kontrollrühma, kes seda kirja ei saa. Mõlema jaoks jäävad hinnad samaks.\n\nEnne loosi otsustab Kärt lugeda ostjaks iga inimese, kes teeb järgmise seitsme päeva jooksul vähemalt ühe ostu. Ka kolme ostuga inimene läheb tabelisse üks kord. Nii on igaühe tulemus kas üks või null.",
          ],
          [
            "Mis on meie parim hinnang?",
            "Loosi tõttu on sagedastel ja harvadel ostjatel ühesugune võimalus kummassegi rühma sattuda. Üks konkreetne loos võib siiski jätta ühte rühma rohkem inimesi, kes juba eile rattatuld otsisid. Kõigepealt paneb Kärt kirja, kui suur erinevus tegelikult ilmnes.",
            [
              ["Rühm", "Inimesi", "Ostjaid", "Ostjate osakaal"],
              ["Kontrollrühm", "1000", "100", "10%"],
              ["Katserühm", "1000", "120", "12%"],
            ],
            "Kiri seostub 12% − 10% = 2 protsendipunkti võrra kõrgema ostumääraga. Tuhande inimese kohta teeb see 20 ostjat.",
          ],
          [
            "Kui palju võib vahe loosist sõltuda?",
            "Oletame, et saaksime korrata sama katset paljude sarnaste rühmadega. Iga kord tuleks veidi erinev ostumäärade vahe. Seda, kui palju need hinnangud tavaliselt ümber oma keskmise kõiguksid, kirjeldab standardviga.\n\nKui iga inimene otsustab teistest sõltumatult, saame ühe rühma ostumäära kõikumise hindamiseks korrutada ostjate ja mitteostjate osakaalu ning jagada tulemuse rühma suurusega. See annab osakaalu hinnangulise dispersiooni. Kontrollrühmas saame 0,10 × 0,90 ÷ 1000 = 0,00009. Katserühmas saame 0,12 × 0,88 ÷ 1000 = 0,0001056.\n\nMõlema rühma tulemus võib vahet suuremaks või väiksemaks muuta. Sõltumatute rühmade puhul liidame seepärast dispersioonid. Ruutjuur summast annab standardvea tagasi osakaalu ühikutes. Siin on see ligikaudu 0,014 ehk 1,4 protsendipunkti.",
          ],
          [
            "Mida tähendab 95%?",
            "Piisavalt suurtes rühmades saab niisuguse vahe kõikumist sageli lähendada normaaljaotusega. Selle jaotuse keskmest jääb ligikaudu 95% tulemustest kuni 1,96 standardhälbe kaugusele. Seepärast kasutamegi allpool kordajat 1,96.\n\nLahutame kahest protsendipunktist 1,96 × 1,4 ja seejärel liidame sama palju. Ligikaudne 95% usaldusvahemik ulatub −0,74 kuni +4,74 protsendipunktini. Kui kordaksime katset samadel eeldustel palju kordi, sisaldaks umbes 95% sel viisil koostatud vahemikest tegelikku mõju. Praeguste andmetega sobib ka võimalus, et kiri ei muutnud ostude tõenäosust.",
          ],
        ],
        formula: "Ostumäära vahe = katserühma ostumäär − kontrollrühma ostumäär. Ligikaudne 95% usaldusvahemik = vahe ± 1,96 × vahe standardviga.",
        example: "Kirjade koostamine ja saatmine maksis 240 eurot. Üks lisaostja jätab poele 15 eurot katet. Kulu katmiseks on vaja 240 ÷ 15 = 16 lisaostjat ehk 1,6 protsendipunkti kasvu. Parim hinnang ületab seda piiri, kuid vahemikku jääb ka palju väiksemaid tulemusi. Kärt kavandab enne aastase lepingu sõlmimist suurema katse.",
        trap: "Nulli sisaldava vahemiku põhjal oleks ennatlik öelda, et reklaamist pole kasu. Praegune katse jätab lahtiseks nii väikese kahju kui ka arvestatava kasu võimaluse.",
        calc: ["Mõlemasse rühma loositi 3000 inimest. A-rühmas ostis 150 ja B-rühmas 180 inimest. Mitme protsendipunkti võrra oli B ostumäär suurem?", 1, "pp", "Rühmas A oli ostumäär 150 ÷ 3000 = 5% ja rühmas B 180 ÷ 3000 = 6%. Vahe on üks protsendipunkt. Esialgse 5% suhtes kasvas määr viiendiku võrra."],
        quiz: ["Suurem katse annab üsna täpse hinnangu, et reklaam tõstab ostumäära. Mille põhjal otsustaksid reklaami laiendada?", ["Kas katserühmas oli vähemalt tuhat inimest?", "Kas klõps on konkurendi omast odavam?", "Kui palju lisakatet võib oodata uues sihtrühmas ning kas see katab kulu ka tagasihoidlikuma tulemuse korral?"], 2, "Väike muutus võib olla täpselt mõõdetud, ent sellest saadud tulu ei pruugi katta kampaaniakulu."],
        apply: "Rattaklubide liikmed saadavad kirju üksteisele edasi. Kuidas see katset muudab?",
        model: "Ka kontrollrühma liikmed võivad reklaami näha. Kui klubisid on piisavalt, loosiksin terved klubid eri rühmadesse. Arvutaksin määramatuse klubide kaupa, sest ühe klubi liikmete otsused võivad olla omavahel seotud.",
        real: {
          title: "Kas elektritarbimise võrdlusest oli abi?",
          bridge: "Rattapoes loosisime ühe inimese korraga. Kui korraga loositakse terve tänav, mitu sõltumatut loosimist on siis tegelikult tehtud?",
          text: "USAs alustas Opower aastatel 2008–2009 kolme katset, milles osales kokku ligikaudu 234 000 majapidamist. Osale majapidamistest saadeti ülevaateid, mis kõrvutasid nende elektrikulu naabrite omaga. Teisel aastal oli ülevaadete hinnanguline sääst olenevalt piirkonnast keskmiselt 0,7–1,0 kilovatt-tundi majapidamise kohta päevas. Ühes piirkonnas loositi korraga terveid naabruskondi. Seal ei saa iga majapidamist käsitada eraldi loosina.",
          sources: [
            ["Allcott ja Rogers majapidamiste elektritarbimise katsest", "https://www.povertyactionlab.org/sites/default/files/research-paper/899%20Allcott%20and%20Rogers%20AER2014%20The%20Short-Run%20and%20Long-Run%20Effects%20of%20Behavioral%20Interventions.pdf"],
          ]
        },
      },
      {
        topic: "Erinevuste erinevus",
        title: "Kui palju aitas müügile kaasa poe uus kujundus?",
        question: "Pärast riiulite ümbertõstmist müüb kesklinna rattapood päevas 300 euro eest rohkem. Kevad jõudis samal ajal ka teise kauplusse. Millise osa kasvust kirjutaksid uue kujunduse arvele?",
        parts: [
          [
            "Milline oleks kevad olnud vana paigutusega?",
            "Kärt lasi kesklinna poes rattatuled tagumisest riiulist sissepääsu kõrvale tõsta. Enne teise kauplusse samasuguste riiulite tellimist tahab omanik teada, kas päevamüük kasvas tänu uuele väljapanekule.\n\nEsimeste soojade ilmadega kasvab rattakaupade müük kogu linnas. Äärelinna poes jäid riiulid endisele kohale. Kärt valib mõlema poe aruandest samad neli nädalat enne ja neli nädalat pärast muudatust ning arvutab kummagi perioodi keskmise müügitulu avatud päeva kohta.",
          ],
          [
            "Miks lahutada kaks korda?",
            "Kui võrdleksime ainult kevadisi tulemusi, teeniks kesklinna pood päevas 1200 − 800 = 400 eurot rohkem. Osa sellest edumaast oli tal olemas juba talvel. Kui vaataksime ainult kesklinna poodi, võiksime omistada kevadise hooajakasvu riiulitele.",
            [
              ["Pood", "Enne päevas", "Pärast päevas", "Muutus päevas"],
              ["Kesklinn", "900 €", "1200 €", "+300 €"],
              ["Äärelinn", "600 €", "800 €", "+200 €"],
              ["Kesklinna edumaa", "300 €", "400 €", "+100 €"],
            ],
            "Kesklinna edumaa kasvas 400 − 300 = 100 eurot. Sama arvu saame viimase veeru kahe esimese rea vahena 300 − 200 = 100 eurot.",
          ],
          [
            "Mis peab võrdluse puhul paika pidama?",
            "Oletame, et ilma riiulite ümbertõstmiseta oleks kesklinna poe päevamüük kasvanud sama mitme euro võrra kui äärelinnas. Siis lisaksime talvisele 900 eurole kevade arvelt 200 ja saaksime 1100 eurot. Tegelik müük ületas seda hinnangut 100 euro võrra päevas.\n\nKahe muutuse vahet nimetatakse erinevuste erinevuseks. Väidet, et ilma sekkumiseta oleksid tulemused liikunud ajas ühtemoodi, nimetatakse paralleelsete trendide eelduseks. Poodide müügitase võib samal ajal olla erinev.",
          ],
          [
            "Kas mõlemad poed kasvavad võrdselt eurodes või protsentides?",
            "Kummaski poes kasvas müük tegelikult kolmandiku võrra. Kui kevad tooks tavaliselt mõlemasse poodi juurde kolmandiku senisest müügist, oleks kesklinna prognoos olnud 900 × (800 ÷ 600) = 1200 eurot. Sel juhul ei ületanud müük ootust üldse.\n\nKärt võtab välja eelmiste kevadete nädalaaruanded. Kas kaupluste vahe püsis enamasti 300 euro lähedal või teenis kesklinna pood pidevalt poolteist korda rohkem? Varasem käik aitab tal valida sobiva võrdluse. See ei taga, et tänavune kevad oleks uute riiuliteta kulgenud samamoodi.",
          ],
        ],
        formula: "Erinevuste erinevus = (muudetud poe hilisem müük − varasem müük) − (võrdluspoe hilisem müük − varasem müük)",
        example: "Oletame, et varasemad kevaded toetavad eurodes võrdlemist. Igast lisandunud müügieurost jääb kaubakulu järel alles 30 senti. Sada eurot lisamüüki annaks siis päevas 30 eurot lisakatet. Kui uued riiulid maksid 900 eurot, peaks samasugune kasv kestma vähemalt 900 ÷ 30 = 30 müügipäeva.",
        trap: "Kui kesklinna uus väljapanek tõmbas ostjaid just äärelinna poest ära, kasvab poodide vahe mõlemalt poolt. Keti peale kokku võib uusi oste olla palju vähem.",
        calc: ["Järgmisel sügisel langes muudetud poe päevamüük 500 eurolt 460 eurole. Teises poes langes see 400 eurolt 330 eurole. Kui suur on erinevuste erinevus eurodes päevas?", 30, "€", "Esimeses poes oli muutus −40 eurot, teises −70 eurot. Vahe on −40 − (−70) = +30 eurot. Esimese poe müük langes võrdluspoe omast vähem."],
        quiz: ["Milline tähelepanek seab hinnangu kõige tugevamalt kahtluse alla?", ["Talvel teenis kesklinna pood teisega võrreldes rohkem.", "Riiulite vahetuse päeval sulges kesklinna poe kõrval uksed teine rattapood.", "Soojad ilmad suurendasid kummagi poe müüki sama arvu eurode võrra."], 1, "Naaberpoe sulgemine võib tuua ostjaid just kesklinna poodi. Need neli keskmist ei võimalda tema sulgemise ja riiulite mõju lahutada."],
        apply: "Keti omanik kahtlustab, et uue väljapaneku korrashoid võtab müüjatel liiga kaua aega. Kuidas kontrolliksid, kas töö tasus ära?",
        model: "Koguksin mõlema poe töötunnid ja müügikatte samade nädalate kohta. Jagaksin kummagi perioodi katte töötundide arvuga ning võrdleksin selle näitaja muutusi. Lisaks kontrolliksin, kas lisakate katab lisatöö palgakulu ja riiulite hinna.",
        real: {
          title: "Alampalga muutus kahes naaberosariigis",
          bridge: "Kahe poe asemel võid kõrvutada ka kaht osariiki. Kontrolli, kui palju muutus tööhõive seal, kus alampalk jäi samaks. Just see arv muudab lõppjäreldust.",
          text: "USA New Jersey osariigis tõusis 1992. aasta aprillis tunnitasu alammäär 4,25 dollarilt 5,05 dollarile. Pennsylvanias jäi see 4,25 dollarile. David Cardi ja Alan Kruegeri küsitletud kiirtoidukohtades kasvas keskmine töötajate arv täistööajale taandatult New Jerseys 20,44-lt 21,03-le. Pennsylvanias langes see 23,33-lt 21,17-le. Ümardatud arvudest saame 0,59 − (−2,16) = 2,75 täistöökohta söögikoha kohta. Autorid said ümardamata andmetega 2,76. Tulemust ei saa eeldusi kontrollimata üle kanda teistele piirkondadele.",
          sources: [
            ["Cardi ja Kruegeri uurimus, tabel 3", "https://davidcard.berkeley.edu/papers/njmin-aer.pdf#page=9"],
            ["Princetoni ülikooli ülevaade uuringu ülesehitusest", "https://irs.princeton.edu/publications/working-papers/minimum-wages-and-employment-case-study-fast-food-industry-new-jersey"],
          ]
        },
      },
    ]
  },
  {
    id: "finants",
    title: "Ettevõtte rahandus",
    goal: "Võrdle projekte, leia kapitali hind ja hinda, mis saab siis, kui müügiplaan ei täitu.",
    reading: [["OpenStax · Projektide hindamine", "https://openstax.org/books/principles-finance/pages/16-summary"], ["OpenStax · Riski hajutamine", "https://openstax.org/books/principles-finance/pages/15-2-risk-and-return-to-multiple-assets"], ["OpenStax · Kapitali kaalutud keskmine hind", "https://openstax.org/books/principles-finance/pages/17-3-calculating-the-weighted-average-cost-of-capital"]],
    lessons: [
      {
        topic: "Raha ajaväärtus",
        title: "Kas võtta 2000 eurot täna või 2205 kahe aasta pärast?",
        question: "Teine kohvik ostab Mari vana masina. Ostja pakub kohe 2000 eurot või kahe aasta pärast 2205. Mari saab vahepeal raha investeerida. Kuidas panna mõlemad pakkumised samale ajajoonele?",
        parts: [
          [
            "Kui palju oleks Maril kahe aasta pärast?",
            "Oletame algul, et mõlemad lubadused on ühtviisi kindlad. Maril on võimalus teenida kohe saadud rahalt aastas 5%. Aasta pärast oleks tal 2000 × 1,05 = 2100 eurot. Kui ta jätab ka saadud sada eurot järgmiseks aastaks teenima, kasvab 2100 eurot omakorda 5% ehk 105 euro võrra.\n\nTeise aasta lõpuks on Maril 2205 eurot. Viis lisaeurot tulid esimese aasta intressilt. Seda nimetatakse liitintressiks. Kui raha pole vahepeal vaja ja kulusid ei kaasne, on pakkumised nende eelduste korral võrdsed.",
            [
              ["Valik", "Täna", "Ühe aasta pärast", "Kahe aasta pärast"],
              ["Kohe saadud raha kasvab", "2000 €", "2100 €", "2205 €"],
              ["Ostja maksab hiljem", "0 € laekunud", "0 € laekunud", "2205 € laekunud"],
            ],
            "Võrdleme esimeses reas kogunenud raha ja teises ostjalt seni laekunud raha.",
          ],
          [
            "Tee sama arvutus tagurpidi",
            "Masina müügist saadud raha läheks praegu sissemakseks. Seepärast tahab Mari võrrelda pakkumisi hoopis tänases rahas. Millisest summast saaks ühe aastaga 2205 eurot? Jaga 2205 kasvuteguriga 1,05 ja saad 2100 eurot. Too see raha veel aasta võrra tagasi ja saad 2000.\n\nTulevase laekumise tänast väärtust nimetatakse nüüdisväärtuseks. Ajas tagasi arvutamine on diskonteerimine. Diskontomäär kirjeldab tootlust, millest Mari loobub, kui nõustub ootama. Õige võrdlus on sama pika ja samaväärse riskiga alternatiiv.",
          ],
          [
            "Mis siis, kui ostja võib maksmata jätta?",
            "Pakkumised olid võrdsed ainult seni, kuni mõlema laekumise kindlus oli sama. Kui ostja on uus ettevõte, võib Mari küsida sissemakset, tagatist või suuremat hilisemat summat. Kui raha läheb vaja juba järgmisel kuul, võib talle olla oluline ka vahepealse laenu hind.\n\nMitme osamakse puhul on igal maksel oma ooteaeg. Aasta pärast laekuvat osa jagad kasvuteguriga ühe korra, kahe aasta pärast laekuvat osa kaks korda. Alles siis on mõlemad summad sama päeva rahas ja neid võib liita.",
          ],
        ],
        formula: "Nüüdisväärtus = tulevane makse ÷ (1 + aastane diskontomäär)ⁿ. Täht n näitab, mitu aastat tuleb makset oodata.",
        example: "Ostja pakub 1050 eurot aasta ja 1102,50 eurot kahe aasta pärast. Täna on esimene makse väärt 1050 ÷ 1,05 = 1000 eurot. Teine on väärt 1102,50 ÷ 1,05² = 1000 eurot. Kokku on tänane väärtus 2000 eurot.",
        trap: "Ära kasuta aastamäära iga kuu kohta. Kui maksed on igakuised, peavad ka diskontomäär ja perioodide arv olema kuudes.",
        calc: ["Ostja maksab korraga 2205 eurot täpselt kahe aasta pärast. Kui suur on selle makse nüüdisväärtus eurodes 5% aastamäära juures?", 2000, "€", "Jaga kaks korda 1,05-ga. Kõigepealt saad 2100 ja siis 2000 eurot."],
        quiz: ["Mis juhtub tulevase kindla makse tänase väärtusega, kui võrreldavate investeeringute tootlus tõuseb?", ["See tõuseb", "See langeb", "See jääb alati makse nimiväärtuseks"], 1, "Kõrgema tootluse juures piisab väiksemast algsummast, et jõuda sama tulevase makseni."],
        apply: "Millise pakkumise valiksid, kui võrreldav aastatootlus oleks 7%? Põhjenda tänases rahas.",
        model: "2205 ÷ 1,07² ≈ 1925,93 eurot. Kohe makstav 2000 on ligikaudu 74 eurot väärtuslikum. See võrdlus eeldab sama riski ja jätab tehingukulud kõrvale.",
        real: {
          title: "Eesti riigi kahe aasta võlakiri kahe maksena",
          bridge: "Kohvimasina ostja võis tasuda osade kaupa. Eesti riigi võlakirjaga ostis investor samuti õiguse eri aegadel saabuvatele maksetele. Kui palju oli kumbki makse väärt esimesel päeval?",
          text: "2024. aasta septembris emiteeris Eesti riik 200 miljoni euro eest võlakirju. Ühe 100-eurose võlakirja aastaintress oli 3,3% ja lõpptähtaeg 16. september 2026. Tingimustest saad taastada kaks makset. Esimesel aastal 3,30 eurot ja teisel koos põhiosaga 103,30 eurot.\n\nEmissiooni hetke arvutuses annab 3,3% diskontomäär maksete väärtuseks 100 eurot. Proovi sama 5% määraga. Saad ligikaudu 96,84 eurot. See teine summa on arvutuslik võrdlushind. Börsitehingu hinna teadasaamiseks tuleks vaadata kauplemisajalugu.",
          sources: [
            ["Rahandusministeerium · 2024. aasta emissiooni tingimused", "https://www.fin.ee/sites/default/files/documents/2024-09/EE1300001563_EST.pdf#page=1"],
            ["Rahandusministeerium · Kuidas võlakirju pakuti", "https://www.fin.ee/uudised/tanasest-saab-osta-riigivolakirju"],
          ]
        },
      },
      {
        topic: "Projekti puhasnüüdisväärtus",
        title: "Kas 6325 eurot tulu tasub ära 6000-eurose väljamineku?",
        question: "Mari võiks panna jaamahoonesse iseteenindusmasina. Müüja arvates teenib see kahe aastaga ostuhinna tagasi. Mis peab selle väite kontrollimiseks arvutustabelis olema?",
        parts: [
          [
            "Kirjuta kõrvuti kaks tulevikku",
            "Esimese aasta automaadimüügist jääks pärast ubade, topside, elektri ja hoolduse eest tasumist alles 4300 eurot. Aga osa rongisõitjaid ostab praegu joogi Mari leti äärest. Kui nad hakkavad kasutama automaati, jääb leti müügist pärast säästetud kulude arvestamist alles 1000 eurot vähem.\n\nMari ettevõttele lisandub seega 3300 eurot. Seda nimetatakse projekti täiendavaks rahavooks. Kõige kasulikum küsimus iga rea juures on „kas see raha liiguks ka siis, kui jätaksin masina ostmata?“. Kui vastus on jah ja summa on mõlemal juhul sama, võid rea võrdlusest välja jätta.",
          ],
          [
            "Millal raha liigub?",
            "Masin koos paigaldusega maksab täna 6000 eurot. Esimese aasta lõpus laekub juurde 3300 eurot. Teise aasta lõpus jääb tegevusest 2525 eurot ning kasutatud masina saab siis müüa veel 500 euroga. Oletame, et kõik muud kulud on arvestatud. Lihtsuse huvides koondame laekumised aasta lõppu.\n\nKui liidad eri aastate summad kohe kokku, jääb üle 325 eurot. Ent täna oleks Maril võimalus teenida sama riskiga alternatiivilt aastas 10%. Selle võrdlemiseks toome laekumised tänasesse päeva.",
            [
              ["Aeg", "Täiendav rahavoog", "Väärtus täna"],
              ["Ostupäev", "−6000 €", "−6000 €"],
              ["Aasta 1 lõpp", "3300 €", "3000 €"],
              ["Aasta 2 lõpp", "3025 €", "2500 €"],
            ],
            "Esimene laekumine jagatakse 1,10-ga, teine 1,10²-ga.",
          ],
          [
            "Kas otsus muutub, kui müüja hinda langetab?",
            "Kui liidad tulevaste maksete tänased väärtused ning võtad maha algkulu, saad projekti puhasnüüdisväärtuse ehk NPV. Laekumiste tänane väärtus on siin 5500 eurot. See on ühtlasi suurim hind, mille juures projekt pakuks valitud eeldustel nõutud tootlust.\n\nMüüjaga võiks nüüd arutada kas hinda või prooviperioodi. Kahe nädala katses tuleks võrrelda leti ja automaadi kogutulemust sarnaste rongide ja nädalapäevade lõikes. Kui letimüügist kaob arvatust vähem, võib masin väärt olla ka praegust hinda.",
          ],
        ],
        formula: "Puhasnüüdisväärtus (NPV) = kõigi tulevaste täiendavate rahavoogude nüüdisväärtuste summa − tänane algkulu.",
        example: "Kui ostuhind langeb 5300 euroni ja muud eeldused säilivad, on NPV 5500 − 5300 = 200 eurot. Juba 220 euro võrra väiksem esimese aasta rahavoog võtaks selle eelise ära, sest 220 ÷ 1,10 = 200.",
        trap: "Juba makstud tagastamatu uuringutasu ei muutu tänase otsusega. Seevastu enda tasuta pinna kasutamise kulu võib olla saamata jääv rent, kui pinnale on olemas üürnik.",
        calc: ["Masin maksab praegu 6000 eurot. Kahe aasta lõpu lisalaekumised on vastavalt 3300 ja 3025 eurot. Leia NPV 10% aastamäära juures koos õige märgiga.", -500, "€", "−6000 + 3300 ÷ 1,10 + 3025 ÷ 1,21 = −500 eurot. Võrreldava alternatiivi suhtes jääb tänases rahas 500 eurot puudu."],
        quiz: ["Millise rea peaksid automaadi rahavoost maha võtma?", ["Letis saamata jäänud müügitulu, millest on lahutatud säästetud kulud", "Kogu kohviku muutumatu senine üür", "Eelmisel aastal makstud tagastamatu uuringutasu"], 0, "Kliendi üleminek ühelt kanalilt teisele vähendab uue kanali tegelikku panust. Vana üür ja uuringutasu on kummagi valiku korral samad."],
        apply: "Kui palju peaks suurenema ainult viimase aasta laekumine, et praegune 6000-eurone ost jõuaks nulli?",
        model: "Tänane puudujääk on 500 eurot. Kahe aasta pärast peab juurde tulema 500 × 1,10² = 605 eurot. Teise aasta rahavoog peaks seega olema 3630 eurot.",
        real: {
          title: "Kui palju tasuks Inglismaal üleujutuste ärahoidmisse lisaks panna?",
          bridge: "Automaadi puhul mõõtsid kasu lisatuluga. Üleujutustõkke puhul võib kogu kasu seisneda kahjus, mis jääb tekkimata. Kas järgmine kulutatud miljard annab sama palju juurde kui eelmine?",
          text: "Inglismaa keskkonnaamet hindas 2026. aasta uuringus kolme investeerimistaseme mõju saja aasta jooksul. Põhistsenaariumis olid kulude nüüdisväärtused 41, 73 ja 116 miljardit naela. Vastavad puhasnüüdisväärtused olid 191, 282 ja 305 miljardit naela.\n\nEsimeselt tasemelt teisele liikumine lisas kulusid 32 ja puhaskasu 91 miljardit. Järgmine samm lisas kulusid 43 ja puhaskasu veel 23 miljardit. Lisainvesteeringu kasu kahanes, kuigi NPV suurenes. Need on mudeliga hinnatud ühiskondlikud mõjud, sealhulgas ära hoitud kahju. Raha pole sellises summas arvele laekunud.",
          sources: [
            ["Environment Agency · Inglismaa üleujutusriski stsenaariumid, tabel 1", "https://www.gov.uk/government/publications/flood-and-coastal-risk-management-in-england-long-term-investment/long-term-investment-scenarios-ltis-2026"],
          ]
        },
      },
      {
        topic: "Risk ja hajutamine",
        title: "Kas teine müügikoht kaitseb esimest halva päeva eest?",
        question: "Mari peab otsustama, kas avada teine välikiosk või pakkuda siseruumides toimuvatele koolitustele toitlustust. Mõlemad annaksid aasta peale sama oodatava tulu. Kumb vähendaks rahapuuduse ohtu?",
        parts: [
          [
            "Alusta päevast, mil kõik läheb viltu",
            "Mari senine kiosk teenib ilusa ilmaga pärast kulusid 400 eurot. Vihmaga jääb ta 200 euroga kahjumisse. Teine samas pargis asuv kiosk annaks lihtsuse mõttes täpselt sama tulemuse. Ilusal päeval on kahe peale kasu 800 eurot, vihmaga kahjum 400.\n\nToitlustusteenus teeniks ilusa ilmaga 100 ja vihmaga 500 eurot, sest osa väljasõite kolib vihmaga saali. Kui mõlemat ilma esineb võrdselt, teenib toitlustus keskmiselt 300 eurot ja teine kiosk ainult 100. Saali kasutamise eest tuleb aga maksta 200 eurot päevas ka ilusa ilmaga. Nii jääb toitlustusest pärast saalitasu keskmiselt sama palju kui teisest kioskist.",
            [
              ["Päeva tulemus", "Ilus ilm", "Vihm"],
              ["Senine kiosk", "400 €", "−200 €"],
              ["Teine kiosk", "400 €", "−200 €"],
              ["Toitlustus pärast saalitasu", "−100 €", "300 €"],
              ["Kaks kioskit kokku", "800 €", "−400 €"],
              ["Kiosk ja toitlustus", "300 €", "100 €"],
            ],
            "Mõlemad valikud lisavad keskmiselt 100 eurot päevas. Halva päeva tulemus erineb 500 euro võrra.",
          ],
          [
            "Mis kasu on kahest erinevast ärist?",
            "Kummagi lahenduse oodatav päevatulemus on 200 eurot. Kahe kioski tegelik tulemus jääb sellest mõlemal juhul 600 euro kaugusele. Kioski ja toitlustuse korral on erinevus ainult sada eurot. Kui mõlemad ilmastikuolud on võrdtõenäolised, on need arvud ka tulemuse standardhälbed ehk tüüpilise hajuvuse mõõdud.\n\nHajutamine toimib siin seepärast, et ühe äri nõrk päev on teise tugev päev. Seda, kas kahe tegevuse tulemused kalduvad oma keskmisest kõrvale samas või vastassuunas, kirjeldab kovariatsioon. Kahe kioski puhul on see positiivne, kioski ja toitlustuse puhul negatiivne.",
          ],
          [
            "Mis juhtub, kui mõlemad sõltuvad samast elektriliinist?",
            "Vihma vastu kaitseb teine tegevus hästi. Kui aga kiosk ja saal on samas hoones ning vool läheb ära, võib korraga katkeda mõlemast saadav tulu. See risk jäi kahe ilmaga tabelist välja. Enne otsust küsiksin, kas toitu saab valmistada ka mujal ja kui suur on ettemaksete tagastamise kohustus.\n\nKui eesmärk on katta kindlal kuupäeval palgad, kirjuta oodatava tulu kõrvale ka halva stsenaariumi rahavajadus. Keskmiselt kasumlik ettevõte võib enne järgmise ilusa päeva saabumist rahast tühjaks jääda.",
          ],
        ],
        formula: "Oodatav tulemus = iga võimaliku tulemuse ja selle tõenäosuse korrutiste summa. Kõigi üksteist välistavate võimaluste tõenäosused peavad kokku andma ühe.",
        example: "Kui mõlemad ilmad on võrdselt tõenäolised, saame kahe kioski puhul 0,5 × 800 + 0,5 × (−400) = 200 eurot. Teise lahenduse puhul 0,5 × 300 + 0,5 × 100 = 200 eurot.",
        trap: "Tõenäosuse muutudes arvuta uuesti läbi mõlemad valikud. Üht tuluallikat soosiv ilmaennustus võib muuta ka valikute keskmist tulemust.",
        calc: ["Homseks ennustatakse ilusa ilma tõenäosuseks 70% ja vihma tõenäosuseks 30%. Kahe kioski tulemused oleksid vastavalt 800 ja −400 eurot. Kui suur on oodatav tulemus?", 440, "€", "0,70 × 800 − 0,30 × 400 = 560 − 120 = 440 eurot. Tegelik tulemus on selles mudelis kas 800 või −400 eurot."],
        quiz: ["Millal annab uus tegevus kõige selgema kaitse vihmariski vastu?", ["Kui ta müüb sama jäätist samas pargis", "Kui tal on eraldi ärinimi", "Kui tema tulu kipub vihmaga suurenema"], 2, "Vastassuunaline liikumine tasandab kogutulemuse kõikumist. Kahe sama ilma pealt teeniva kioski eraldi firmadesse jagamine jätaks selle riski alles."],
        apply: "Mari vaba raha on 150 eurot ja rohkem laenata ei saa. Võrdle homse prognoosi korral valikute oodatavat tulu ja kahjumi katmise võimalust.",
        model: "Kiosk koos toitlustusega annab oodatavalt 0,7 × 300 + 0,3 × 100 = 240 eurot. Kaks kioskit annaksid keskmiselt rohkem, aga vihmaga jääks 400 euro suuruse kahjumi katmiseks 250 eurot puudu.",
        real: {
          title: "Southwest Airlines maksis kaitse eest neli senti galloni kohta",
          bridge: "Mari otsis vihmaseks päevaks teist tuluallikat. Lennufirma saab hinnariski ka lepinguga maandada. Kuidas kontrollida, kui palju kaitse pärast selle eest maksmist andis?",
          text: "USA lennufirma Southwest Airlines kirjeldas 2022. aasta tulemustes kütusehinna maandamise lepinguid. Lepingutest saadud soodsad rahalised arveldused olid 0,49 dollarit ja preemiakulu 0,04 dollarit galloni kohta. Nende kahe rea netomõju oli 0,45 dollarit galloni kohta.\n\nEttevõtte avaldatud 3,07-dollarine gallonikulu juba sisaldas seda mõju. Teist korda 45 senti maha lahutada oleks viga. Mari valis teise tuluallika, lennufirma sõlmis lepingu kütusehinna riski vähendamiseks. Kui kütuse hind liigub teisiti, võib lepingu kulu ületada saadud hüvitist.",
          sources: [
            ["Southwest Airlines · 2022. aasta tulemused USA väärtpaberijärelevalve arhiivis", "https://www.sec.gov/Archives/edgar/data/92380/000009238023000007/er-12312022xerdoc.htm"],
          ]
        },
      },
      {
        topic: "Kapitali hind ja võimendus",
        title: "Miks maksab ka omaniku enda raha?",
        question: "Mari saab uue müügikoha rajada 40 000 euroga. Pangast saaks ta veerandi 4% intressiga ja ülejäänu paneks ise. Kas projekt, mis teenib aastas 7%, on siis hea tehing?",
        parts: [
          [
            "Mida Mari oma 30 000 euroga muidu teeks?",
            "Kui Mari kasutab sääste kohvikus, jääb tal tegemata mõni teine investeering. Oletame, et sarnase riskiga ettevõttes ootaks ta oma rahalt aastas 12%. See on omakapitali hind. Omanikule ei saadeta intressiarvet, kuid tema loobutud võimalusel on väärtus.\n\nPank küsib 10 000 eurolt aastas 400 eurot intressi. Mari ootab 30 000 eurolt 3600 eurot. Kui ettevõtte väärtus aasta jooksul ei muutu, oleks mõlema rahastaja ootuste täitmiseks vaja kokku 4000 eurot aastas.",
            [
              ["Rahastaja", "Paigutus", "Aastamäär", "Nõutav tulu"],
              ["Pank", "10 000 €", "4%", "400 €"],
              ["Mari", "30 000 €", "12%", "3600 €"],
              ["Kokku", "40 000 €", "10%", "4000 €"],
            ],
            "Võrdluses pole makse ega tehingukulusid. Põhiosa ei tule sel aastal tagastada.",
          ],
          [
            "Millise määra järgi projekti hinnata?",
            "Jagame 4000 eurot kogu investeeritud 40 000 euroga. Saame kapitali kaalutud keskmise hinna ehk WACCi. Sama tulemuse annab kummagi rahastaja nõutava tootluse kaalumine tema osaga kogu kapitalis. Panga 4% saab ühe neljandiku kaalust ja Mari 12% kolm neljandikku.\n\nKui projekt teenib 7% ehk 2800 eurot, jääb pärast pangale tasumist omanikule 2400. See on tema 30 000 eurost 8%. Ettevõte teenib raha, aga Mari jääb oma võrreldava riskiga alternatiivile alla 1200 euroga aastas.",
          ],
          [
            "Miks mitte võtta siis kogu raha pangast?",
            "Pank tahab saada kokkulepitud intressi ka kehval aastal. Kui projekt teenib ainult 800 eurot, saab pank ikkagi 400 ja Marile jääb 400. Kui Mari laenaks poole summast sama intressiga, läheks pangale kogu 800 eurot. Omaniku tulu kõigub nüüd väiksema sissemakse suhtes rohkem. Seda mõju nimetatakse finantsvõimenduseks.\n\nVõlakoormuse kasvades võivad nii pank kui ka omanik küsida suurema riski eest rohkem. Tegeliku ettevõtte hindamisel kasutatakse võimalusel kapitali turuväärtusi ja arvestatakse kohalikke maksureegleid. Uue, palju riskantsema tegevuse rahavooge ei maksa automaatselt hinnata vana kohviku keskmise määraga.",
          ],
        ],
        formula: "Ilma maksukohanduseta WACC = laenu osakaal × laenu hind + omakapitali osakaal × omakapitali hind.",
        example: "Kui raha tuleks mõlemalt poolelt võrdselt ja määrad püsiksid endised, oleks kaalutud hind 0,5 × 4% + 0,5 × 12% = 8%. Kui laen maksaks nüüd 6% ja omanik nõuaks 16%, oleks tulemus hoopis 11%.",
        trap: "Kui diskonteerid kogu ettevõttele jäävat rahavoogu WACCiga, ära lahuta enne veel laenuintressi. Sel juhul läheks sama rahastamiskulu arvesse kaks korda.",
        calc: ["Laen katab 25% ja omakapital 75% investeeringust. Laenu hind on 4%, omakapitali hind 12%. Leia WACC protsentides maksukohanduseta.", 10, "%", "0,25 × 4% annab ühe protsendipunkti ja 0,75 × 12% üheksa. Kokku on kapitali hind 10%."],
        quiz: ["Miks võib omakapitali hind võla lisamisel tõusta?", ["Laen kustutab müügiriski", "Pank saab kokkulepitud makse enne omanikku ja omaniku tootlus kõigub rohkem", "Omanik saab alati täpselt 12%"], 1, "Kindel intressikulu jääb ka väikese äritulu korral. Järele jääv tulu jaguneb nüüd väiksema omakapitali peale."],
        apply: "Koosta Marile ühe lõigu pikkune otsus. Kui palju peaks 7% pakkuva projekti aastatulu suurenema ja mis vajab enne lepingu sõlmimist kontrolli?",
        model: "Vaja on vähemalt 4000 − 2800 = 1200 eurot lisatulu aastas, kui väärtus püsib. Kontrolliksin müüki kehval kuul, laenu tagasimaksegraafikut ning seda, kas 12% võrdlus puudutab tõesti sama riskiga tegevust.",
        real: {
          title: "Kuidas saadi Eestis elektri jaotusvõrgu kapitali hinnaks 6,13%?",
          bridge: "Mari näites valisime omaniku nõutava tootluse ise. Vaata nüüd, millised kaks määra ja kaalud valis Eesti järelevalveasutus ning kas saad nende põhjal sama tulemuse.",
          text: "Konkurentsiameti 30. oktoobril 2026 kinnitatud juhendi esimeses lisas on elektri jaotusvõrgu näites võõrkapitali hinnaks 4,58% ja omakapitali hinnaks 7,68%. Mõlema kaal on 50% ja tabeli maksukohandus null.\n\nPool 4,58%-st on 2,29% ja pool 7,68%-st 3,84%. Liites saad tabeliga sama 6,13%. Amet kasutab võrguettevõtete hindamiseks oma metoodikat. Ühe kohviku jaoks oleks selle protsendi ülevõtmine põhjendamatu, isegi kui laenu osakaal oleks täpselt sama.",
          sources: [
            ["Konkurentsiamet · Kapitali hinna arvutamise juhend, lisa 1, lk 26", "https://www.konkurentsiamet.ee/sites/default/files/documents/2026-10/Juhend%20kaalutud%20keskmise%20kapitali%20hinna%20arvutamiseks%20%28kinnitatud%2030.10.2026%29.pdf#page=26"],
          ]
        },
      },
    ]
  }
);
