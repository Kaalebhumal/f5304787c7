window.STUDY.push(...[
  {
    id: "klient",
    title: "Kliendi valik ja turu uurimine",
    goal: "Uuri koos jaamakohviku omanikuga, miks osa reisijaid lahkub ostuta. Kasuta ostjate kirjeldusi ja müügiandmeid, et valida, keda teenindada ja mida neile lubada.",
    reading: [
      ["OpenStax · Turundus 3.2 · Kuidas olukord ostu mõjutab?", "https://openstax.org/books/principles-marketing/pages/3-2-factors-that-influence-consumer-buying-behavior"],
      ["OpenStax · Turundus 6.3 · Turu-uuringu kavandamine", "https://openstax.org/books/principles-marketing/pages/6-3-steps-in-a-successful-marketing-research-plan"],
      ["OpenStax · Turundus 5.1 · Ostjate rühmitamine", "https://openstax.org/books/principles-marketing/pages/5-1-market-segmentation-and-consumer-markets"],
      ["OpenStax · Turundus 5.5 · Sihtturu valik", "https://openstax.org/books/principles-marketing/pages/5-5-selecting-target-markets"],
      ["OpenStax · Juhtimisarvestus 10.6 · Piiratud tootmisaja kasutamine", "https://openstax.org/books/principles-managerial-accounting/pages/10-6-evaluate-and-determine-how-to-make-decisions-when-resources-are-constrained"],
      ["OpenStax · Turundus 5.6 · Positsioneerimine ja tajukaart", "https://openstax.org/books/principles-marketing/pages/5-6-product-positioning"]
    ],
    lessons: [
      {
        title: "Miks maksab reisija sama lõuna eest rohkem?",
        question: "Jaamakohviku omanik Mari kaalub lõuna hinna langetamist üheksalt eurolt seitsmele. Kõrvaltänavas saab sama eine juba praegu seitsme euroga. Kas Mari peaks hinda alandama?",
        parts: [
          ["Ostuotsus reisija pilgu läbi", "Jaamakohvikusse postkaarte pakkuma tulnud Liis märkab, et reisijad vaatavad kõigepealt kella ja alles siis menüüd. Miks?\n\nKujutle, et ootad rongi ja tahad lõuna kaasa osta. Jaamas saad toidu kätte viie minutiga. Kõrvaltänava kohvikusse kõndimiseks, ostmiseks ja jaama naasmiseks kulub kokku 20 minutit. Toit maitseb mõlemas kohas ühtviisi hästi ja kummastki jõuaksid praegu rongile.\n\nKui valid jaamakohviku, maksad kaks eurot rohkem ja saad 15 minutit oma aega tagasi. Kui palju need minutid sulle väärt on? Esimeses tunnis sõltus Liisi laupäeva väärtus sellest, mida ta jõuaks selle ajaga teha. Sama küsimus aitab siin mõista ostjat."],
          ["Kui palju maksab veerand tundi?", "Oletame, et saad enne sõitu lõpetada ühe vajaliku töö. Selleks vajaliku veerandtunni eest oleksid valmis maksma kuni kolm eurot. Üks minut on sulle sel ajavahemikul väärt 3 / 15 = 0,20 eurot. Sama hinnangu järgi oleks tunni väärtus 12 eurot.\n\nViis minutit jaamakohvikus maksab sulle ajas ühe euro, 20 minutit teise kohviku külastamiseks neli eurot. Koos einega on sinu kogukulu jaamas 9 + 1 = 10 eurot ja kõrvaltänavas 7 + 4 = 11 eurot. Kahe euro võrra kallim eine annab sulle kokku ühe euro jagu võitu."],
          ["Mis juhtub, kui rong väljub kümne minuti pärast?", "Nüüd jääb kaugem kohvik üldse valikust välja. Jaamas võtab teenindus tavaliselt viis minutit, kuid vahel ka kaksteist. Kui sul kulub perroonile jõudmiseks kolm minutit, saad oodata kõige rohkem seitse. Hinnalangusest oleks vähe abi, kui kardad, et toit ei jõua õigeks ajaks valmis.\n\nMari vajab seega infot selle kohta, mis juhtub vahetult enne ostust loobumist. Kui reisijad kõhklevad just ooteaja pärast, tasub tal katsetada, kas juba enne tellimist nähtav valmimisaeg aitab müüki suurendada. Kuidas seda uurida, selgub järgmises tunnis."]
        ],
        formula: "Ostu kogukulu kindla ooteaja korral = rahaline hind + kulunud minutid × ühe tunni väärtus / 60",
        example: "Kui palju peab reisija oma aega hindama, et mõlemad lõunad tunduksid võrdsed? Kahe euro eest säästab ta veerand tundi. Tunni kohta teeb see 2 / 0,25 = 8 eurot. Kui ta hindab oma aega neljale eurole tunnis, säästab jaamas ostmine vaid ühe euro jagu aega. Siis tasub tal piisava ajavaru korral minna kõrvaltänavasse.",
        trap: "Ära võta reisija tunnipalka automaatselt tema aja väärtuseks. Kui rong hilineb terve tunni võrra, võib jalutuskäik osutuda talle meeldivaks ajaviiteks. Sama inimese jaoks võib mõni minut teisel päeval määrata, kas ta jõuab üldse rongile.",
        calc: ["Lõuna maksab 8 eurot ja selle ost võtab 12 minutit. Kui tund on ostjale väärt 15 eurot, mitu eurot on ostu kogukulu?", 11, "€", "12 minutit on viiendik tunnist. Viiendik 15 eurost on 3 eurot. Koos toiduga on kogukulu 8 + 3 = 11 eurot."],
        quiz: ["Milline muudatus võiks aidata just rongile kiirustajat, kui keskmine ooteaeg jääb samaks?", ["Suurem portsjon", "Enne ostu kinnitatud kindel kättesaamisaeg", "Menüüs esimesena näidatud kallim eine"], 1, "Kui köök suudab lubadust pidada, saab reisija võrrelda lubatud kellaaega rongi väljumisega. Keskmise ooteaja järgi võib ta kergesti hilineda."],
        apply: "Mõtle ostule, mille puhul valisid kahe müügikoha vahel. Kui suur peaks olema sinu tunni väärtus, et ajavõit kataks hinnavahe?",
        model: "Lähipoes maksis kaup kaks eurot rohkem ja säästsin kümme minutit. Kümme minutit on kuuendik tunnist, seega peaks tund olema väärt vähemalt 2 × 6 = 12 eurot. Kui kumbagi poodi jõudmiseks kuluks sama kaua, kaoks lähipoe ajaeelis."
      },
      {
        title: "Miks lahkub reisija järjekorrast ostuta?",
        question: "Mari saab sel kuul kas palgata tipptunniks lisatöötaja või paigaldada ekraani, mis näitab toidu valmimisaega. Kuidas välja uurida, kumb kulutus aitaks rohkem?",
        parts: [
          ["Ühel teol võib olla mitu põhjust", "Hommikul näeb Mari, kuidas kolm inimest järjekorrast lahkuvad. Oletame, et ta saab nendega hiljem rääkida. Ühe arvates võtab teenindus liiga kaua aega. Teine ootaks hea meelega viis minutit, kui vaid teaks, et sellest piisab. Kolmas märkas menüüd lugedes, et tema lemmiksupp on otsas. Järjekorra pikkust mõõtes jääksid need erinevused varju.\n\nEt need põhjused välja selgitada, alustab Mari küsimusest „Mis juhtus vahetult enne seda, kui otsustasid ära minna?“ ja palub kirjeldada, mida inimene seejärel tegi. Selline kvalitatiivne uuring aitab leida võimalikke seletusi. Kolme jutu põhjal oleks liiga vara hinnata, kui sageli iga põhjust esineb."],
          ["Kuidas kahtlust kontrollida?", "Ühe vestluse põhjal sõnastab Mari hüpoteesi ehk oletuse, mida saab andmetega kontrollida. Kui klient näeb enne tellimist oodatavat valmimisaega, lahkub väiksem osa järjekorda astunutest ostuta. Nüüd tuleb kokku leppida, millised juhtumid arvesse lähevad.\n\nMari märgib iga järjekorda astumise kohta, kas see lõppes tellimusega või lahkus inimene enne tellimist. Kui sama reisija naaseb õhtul, tekib uus juhtum. Vaatlusaja lõpus veel ootavaid inimesi tuleb jälgida otsuseni. Muidu võiks viimaste minutite pikad ootamised andmetest välja jääda."],
          ["Kelle kohta saab Mari järeldusi teha?", "Ainult ostutšekile trükitud küsitlusele vastaksid need, kes tellisid. Loobujad jääksid kõrvale. Ka hommikusi reisijaid jälgides ei saa Mari kindlalt teada, kuidas käituvad õhtused reisijad. Eelmise tunni järgi võib sama ooteaeg eri olukordades tähendada väga erinevat kulu.\n\nMari valib vaatlusajad nii tööpäevade kui ka nädalavahetuste hommikuteks ja õhtuteks. Ta tahab enne muudatuste katsetamist teada saada, kui sageli praegu loobutakse. Vaatame ühe päeva märkmeid.",
            [["Aeg", "Astus järjekorda", "Tellis", "Loobus"], ["Hommik", "80", "68", "12"], ["Õhtu", "20", "16", "4"]],
            "Hommikul lahkus rohkem inimesi. Kummal ajal oli suurem loobujate osakaal?"]
        ],
        formula: "Loobumise määr = loobumiste arv / järjekorda astumiste arv × 100%",
        example: "Hommikul loobus 80 järjekorda astunust 12 ehk 15%. Õhtul loobus 20 inimesest 4 ehk 20%. Kokku loobus 16 inimest sajast ehk 16%. Viiendas tunnis nähtud kaalumise põhimõte annab sama tulemuse. Hommikule langeb 80% juhtumitest, seega 0,8 × 15% + 0,2 × 20% = 16%. Lihtkeskmine 17,5% annaks vaiksele õhtule sama suure kaalu kui hommikule.",
        trap: "Need arvud kirjeldavad järjekorda astunuid. Inimene, kes vaatab pikka saba juba ukselt ja lahkub, ei satu Mari andmetesse. Kui ekraan muudab ka järjekorda astujate arvu, tuleb jälgida, mitu tellimust kohvik kokku saab.",
        calc: ["Esimeses vaatlusvahemikus lahkub 9 inimest 60-st ja teises 3 inimest 40-st. Mitu protsenti kõigist järjekorda astunutest lahkub ostuta?", 12, "%", "Loobumisi on 9 + 3 = 12 ja järjekorda astumisi 60 + 40 = 100. Osakaal on 12 / 100 × 100% = 12%."],
        quiz: ["Milline küsimus jätab lahkujale kõige rohkem võimalusi oma otsuse põhjust kirjeldada?", ["Kas parem teenindus meeldiks sulle?", "Kas sa nõustud, et ooteaeg oli pikk?", "Mis juhtus viimasel korral vahetult enne seda, kui järjekorrast lahkusid?"], 2, "Viimane küsimus palub meenutada konkreetset sündmust ja jätab põhjuse lahtiseks. Nii võib selguda, et ost jäi ära hoopis otsa saanud supi pärast."],
        apply: "Kas loobumiste osakaalust 16% piisab, et otsustada ekraani ja lisatöötaja vahel? Kavanda katse, mis annaks Marile otsustamiseks vajalikku infot.",
        model: "Praegune osakaal ei ütle, kumb lahendus aitaks. Jagaksin võrreldavad tipptunnid juhuslikult kolme rühma. Ühes prooviksin ajutist ajanäitu, teises lisatöötajat ja kolmandas jätkaksin senisel viisil. Võrdleksin loobumisi ja tellimuste arvu tunnis. Seejärel hindaksin, kui palju jääb lisatellimustest alles pärast kummagi lahenduse kulusid."
      },
      {
        title: "Kelle tellimusele anda lõunatunnil eelis?",
        question: "Jaama vastas asuv kontor tahab korraga kümmet lõunat. Kas Mari peaks tellimuse vastu võtma, kui selle tõttu jõuab köök teenindada vähem reisijaid?",
        parts: [
          ["Kaks klienti vajavad eri teenust", "Mari uuris seni reisijaid, kes tahavad rongile jõuda. Naabermaja töötaja võtaks sama toitu, aga ta vajab täpselt kell 12.30 korraga kümmet portsjonit. Reisijale on tähtis lühike ooteaeg, büroole terve tellimuse korraga valmimine.\n\nSarnase vajadusega ostjate rühma nimetatakse turusegmendiks. Mari saab nii otsustada, kellele pakkuda kiiret teenindust ja kellelt küsida ettetellimust. Hommikul rongile kiirustav inimene võib lõuna ajal oma kolleegidele toitu tellides esindada hoopis teist segmenti."],
          ["Kui palju jääb müügist alles?", "Reisija maksab eine eest 9 eurot. Toidule ja pakendile kulub 5 eurot, seega jääb ühelt einelt alles 4 eurot katet. Bürootellimuse eest saab Mari 80 eurot. Muutuvkulu koos kulleritasuga on 56 eurot. Kümne eine peale jääb kokku 24 eurot katet.\n\nKas 24 eurot on parem tulemus kui 4? Vastus sõltub sellest, mitu reisijat jääks bürootellimuse tõttu teenindamata. Lõuna ajal on köök terve tunni hõivatud. Veel ühe tellimuse saaks Mari täita ainult siis, kui vabastaks selle jaoks aega mõne teise arvelt. Köögi tööaeg on seega kitsaskoht."],
          ["Võrdle kaht viisi sama poole tunni kasutamiseks", "Ühe reisija eine nõuab kuus minutit köögi tööd. Kümmet ühesugust portsjonit saab korraga valmistada ja bürootellimusele kulub 30 minutit. Sama ajaga jõuaks köök valmistada viis reisijaeinet. Need jätaksid kokku 5 × 4 = 20 eurot katet.",
            [["30 minutiga", "Müügitulu", "Muutuvkulu", "Kate"], ["5 reisijaeinet", "45 €", "25 €", "20 €"], ["1 bürootellimus", "80 €", "56 €", "24 €"]],
            "Bürootellimuse alternatiivkulu on viis müümata jäänud einet ehk 20 eurot katet. Bürootellimus annab sama ajaga 24 eurot. Kui tööde vahetamine aega ei võta, teenib Mari neli eurot rohkem."]
        ],
        formula: "Kate ühe köögitunni kohta = (tellimuse hind − tellimusega kaasnev muutuvkulu) × 60 / tellimusele kuluvad minutid",
        example: "Kuuekümne minutiga saaks köök teenindada kümmet reisijat ja teenida 40 eurot katet. Kahe bürootellimusega teeniks ta 48 eurot. Praegu on Maril ainult üks büroo, kes soovib tellida. Kui ta võtab selle töö vastu ja teenindab vaba poole tunni jooksul viit reisijat, jääb talle 24 + 20 = 44 eurot katet. Nii kasutab ta terve tunni ära.",
        trap: "Kui büroo vajaks toitu kell kolm, kui köök seisab jõude, ei jääks ükski reisija selle pärast teenindamata. Sel juhul oleks alternatiivkulu väiksem. Enne lepingu sõlmimist tuleks arvestada ka võimaliku lisavarustuse ja juba lubatud teenindusaegadega.",
        calc: ["Peolaua hind on 150 eurot, muutuvkulu 102 eurot ja ettevalmistus kestab 45 minutit. Kui suur on kate ühe köögitunni kohta?", 64, "€/h", "45 minutiga jääb 150 − 102 = 48 eurot katet. Tunni kohta teeb see 48 × 60 / 45 = 64 eurot. Üks selline tellimus annab endiselt 48 eurot katet."],
        quiz: ["Miks ei pruugi Mari ühe tipptunniga büroosid teenindades 48 eurot katet saada?", ["Tellimusi jätkub ainult pooleks tunniks.", "Bürood tellivad alati ette.", "Bürood valivad kõik sama menüü."], 0, "48 eurot tunnis on arvutuslik võrdlus. Ilma teise tellimuseta jääb büroode teenindamisest sel tunnil alles 24 eurot. Ülejäänud pool tundi tuleb eraldi planeerida."],
        apply: "Büroo palub tellimuselt viis eurot soodustust. Mis hinnani saab Mari tipptunnil vastu tulla, kui tal on endiselt võimalik müüa viis reisijaeinet?",
        model: "Mari peab saama tagasi 56 eurot tellimusega kaasnevaid kulusid ja 20 eurot katet, millest ta reisijate teenindamisel loobub. Võrdne tulemus tekib hinnaga 76 eurot. Viieeurose soodustusega langeks hind 75 eurole. Sel juhul jääks reisijaid teenindades euro rohkem alles."
      },
      {
        title: "Millal meenub reisijale just Mari kohvik?",
        question: "Mari tahab tuua kohvikusse rohkem hommikusi rongireisijaid. Kas ta peaks reklaamima värsket toitu või võimalust saada eine kätte kindlal kellaajal?",
        parts: [
          ["Mille järgi reisija oma valiku teeb?", "Lõunatunnist erinevalt on hommikul köögis vaba aega. Mari võiks enne rongide väljumist rohkem eineid müüa. Ta meenutab reisijat, kes lahkus järjekorrast, sest ei teadnud, millal toit valmis saab. Kui teistelgi on sama mure, võiks just kättesaamise kindlus anda neile põhjuse Mari kohvikut eelistada.\n\nKõigepealt uurib Mari, mida reisijad praegu teevad. Mõni käib kõrvaltänava kohvikus, mõni ostab jaama kioskist võileiva, mõni võtab söögi kodust kaasa. Kõik kolm on Mari konkurendid selles mõttes, et igaüks neist lahendab sama hommikuse probleemi."],
          ["Kus asub kohvik ostjate silmis?", "Mari palub reisijatel hinnata tuttavaid söögikohti viiepalliskaalal kahe tunnuse järgi. Kui taskukohane on sealne eine? Kui kindel võib olla, et selle õigeks ajaks kätte saab? Mari kannab mõlema hinnangu keskmised joonisele. Paremale jäävad taskukohasemad ja kõrgemale ajaliselt kindlamad valikud. Sellist joonist nimetatakse tajukaardiks.\n\nOletame, et kiosk saab kättesaamise kindluse eest viis punkti ja Mari kohvik kaks. Sõna „värske“ üksi ei aitaks reisijal hinnata, kas ta jõuab rongile. Mari tahab, et reisijal meenuks tema kohvik just siis, kui rongini on vähe aega ja ta soovib sooja einet. Sellise eristuva koha kujundamist ostja mõtetes nimetatakse positsioneerimiseks."],
          ["Kuidas eristada lubadust ja selle tulemust?", "Mari katsetab ettetellimist. Reisija valib näiteks kella 7.45 ja saab kinnituse, kui köögis on selleks ajaks vaba koht. Mari võrdleb iga tellimuse puhul lubatud aega hetkega, mil eine oli üleandmiseks valmis. Nii saab ta teada, kas köök suudab lubadust täita.\n\nSeejärel uurib ta, kas reisijad ka teavad sellest võimalusest. Ta küsib jaamas eri hommikutel rongile minejatelt „Kust saaksid enne rongi sooja eine kindlaks kellaajaks?“ Ta ei näita ette kohvikute nimesid ning märgib üles esimese vastuse. Kui inimene ei oska kedagi nimetada, läheb seegi vastus arvesse."]
        ],
        formula: "Esmamainimise osakaal = kohvikut esimesena nimetanud vastajate arv / kõigi küsimusele vastanute arv × 100%",
        example: "Küsitletud 120 reisijast nimetavad 30 esimesena Mari kohvikut, 70 nimetavad mõnd muud kohta ja 20 ei oska ühtki kohta nimetada. Seega meenub Mari kohvik esimesena 30 / 120 = 25% vastanutest. Kui jätaksime viimased 20 välja, saaksime 30%. See kirjeldaks ainult reisijaid, kellele mõni koht üldse meenus.",
        trap: "Kui 98 einet sajast said õigeks ajaks valmis, aga vaid veerand vastanutest nimetas Mari kohvikut esimesena, võivad mõlemad tulemused paika pidada. Mari võiks nüüd katsetada kahte reklaami. Üks tutvustaks värsket toitu, teine ettetellimist kindlaks ajaks. Et valida, peaks ta võrdlema lisamüüki ja selle katet, nagu Liis tegi neljandas tunnis.",
        calc: ["Enne muudatust mainib kohvikut esimesena 18 inimest 100-st, hiljem 52 inimest 200-st. Mitme protsendipunkti võrra kasvas esmamainimise osakaal?", 8, "protsendipunkti", "Vastajate arv on muutunud. Võrdleme seetõttu osakaale. Enne oli osakaal 18% ja hiljem 52 / 200 = 26%. Vahe on 26 − 18 = 8 protsendipunkti."],
        quiz: ["Milline tõend toetab kõige otsesemalt lubadust, et ettetellitud eine on valitud ajaks valmis?", ["Tuttav logo ja suur jälgijate arv", "Kõigi eelmise kuu ettetellimuste lubatud ja tegelike valmimisaegade võrdlus", "Ümbruskonna odavaim eine"], 1, "Valmimisajad lubavad hinnata hilinemisi ka kiiretel hommikutel. Ainult rahulolevate klientide lugude põhjal jääks hilinemiste sagedus teadmata."],
        apply: "Vali kohalik teenus. Kirjelda üht ostuolukorda, sõnasta lubadus ning paku välja, kuidas eraldi mõõta selle täitmist ja meeldejäämist.",
        model: "Rattatöökoda võiks lubada, et tööle sõites enne üheksat toodud ratta saab õhtul viieks kätte. Kontrolliksin iga sellise remondi valmimisaega. Seejärel küsiksin rattaga tööle sõitjatelt, kus nad laseksid ratta sama tööpäeva jooksul korda teha, ja vaataksin, kui sageli nad seda töökoda esimesena nimetavad."
      }
    ]
  },
  {
    id: "pakkumine",
    title: "Toode, kaubamärk, hind ja müügikanalid",
    goal: "Kujunda pakkumine, mille eeliseid klient oskab hinnata, ning võrdle hinnapakettide ja müügikanalite mõju ettevõtte tulemusele.",
    reading: [
      ["OpenStax · Principles of Marketing 9.5 · Kaubamärgi arendamine", "https://openstax.org/books/principles-marketing/pages/9-5-branding-and-brand-development"],
      ["OpenStax · Principles of Marketing 12.2 · Hinnakujunduse tegurid", "https://openstax.org/books/principles-marketing/pages/12-2-the-five-critical-cs-of-pricing"],
      ["OpenStax · Principles of Marketing 17.2 · Turustuskanalite liigid", "https://openstax.org/books/principles-marketing/pages/17-2-types-of-marketing-channels"]
    ],
    lessons: [
      {
        title: "Mida klient tootega saavutab?",
        question: "Kui palju võiks maksta rattatuli, mille akut peab harvem laadima?",
        parts: [
          ["Toote kolm tasandit", "Ratturi põhivajadus on olla pimedas nähtav. Füüsiline toode koosneb muu hulgas lambist, akust ja kinnitusest. Vahetusaku, paigaldus ja remont laiendavad pakkumist ning muudavad selle kasutamise mugavamaks."],
          ["Omadusest majandusliku kasuni", "Suurem aku võib tähendada vähem laadimisi, kuid ka rohkem kaalu. Selgita välja, milline tagajärg mõjutab ostja igapäevaelu. Kullerile võib katkestatud töö väärtus olla mõõdetav saamata jäänud teenistuses, pühapäevasõitja jaoks võib vahe olla tühine."],
          ["Võrdle järgmise parima valikuga", "Ostja saab hinnata uut toodet võrreldes praeguse lahendusega. Liida alternatiivi hinnale lisakasu ja lahuta uued kasutuskulud sama ajavahemiku jooksul. Tulemuseks on võrdlushind, mille juures täielikult informeeritud ostja saaks kummastki lahendusest võrdse netokasu."]
        ],
        formula: "Võrdlushind = alternatiivi hind + lisakasu rahas − täiendav kasutuskulu",
        example: "Tavaline tuli maksab 28 €. Uus tuli hoiaks hooajal ära kuus töökatkestust, igaüks väärt 3 €. Eraldi laadija maksab 4 €. Kui järgmisi hooaegu ja jääkväärtust ei arvestata, on võrdlushind 28 + 6 × 3 − 4 = 42 €. Kui ostjal on tavaline tuli juba olemas ja selle saab alles hoida, lähtu uue ostu võrdluses olemasoleva tule edasise kasutamise kulust.",
        trap: "Arvutatud kasu ei taga samas suuruses maksevalmidust. Ostja võib kahelda aku kestuses või vajada vaba raha mõne olulisema ostu jaoks.",
        calc: ["Tavaline kinnitus maksab 16 €. Kiirkinnitus säästab hooajal 30 minutit. Aja väärtus on 18 €/h. Lisaks vajab see 3 € adapterit. Kui suur on võrdlushind?", 22, "€", "Pool tundi on väärt 9 €. Võrdlushind on 16 + 9 − 3 = 22 €."],
        quiz: ["Milline teave aitaks kõige paremini hinnata suurema aku lisakasu kullerile?", ["Aku pakendi mõõtmed", "Poe keskmine ostukorv", "Kui sageli laadimine tööd katkestab ja kui palju tulu seetõttu kaob"], 2, "Sagedus ja ühe katkestuse tagajärg seovad aku omaduse kulleri majandusliku tulemusega."],
        apply: "Vali mõni enda kasutatav töövahend. Võrdle ühe lisafunktsiooni väärtust harva ja iga päev kasutavale ostjale.",
        model: "Automaatne arveimport säästab viis minutit arve kohta. Kui töötund maksab 24 €, on sääst 2 € arvelt. Kahe arvega kuus tasuks maksta kuni 4 €, viiekümne arvega kuni 100 €, kui kontrollitöö ei lisandu."
      },
      {
        title: "Kaubamärgi väärtus ja eristumine",
        question: "Miks võib ostja valida tuttava nimega rattatule isegi siis, kui odavama mudeli tehnilised andmed on samad?",
        parts: [
          ["Teadmised jagunevad ebaühtlaselt", "Müüja teab tootest tavaliselt rohkem kui esmakordne ostja. Seda nimetatakse info asümmeetriaks. Kui vastupidavust on enne ostu raske hinnata, võivad varasem kogemus ja tuttava kaubamärgi maine vähendada ostja ebakindlust."],
          ["Usutav erinevus", "Nimi ja kujundus aitavad toodet ära tunda. Maine kujuneb siis, kui kogemus vastab korduvalt ootusele. Lubadus riknenud lamp kiiresti asendada võib olla usutav kvaliteedisignaal, sest sageli puruneva toote müüjale läheks selle täitmine kalliks."],
          ["Mõõda nime mõju", "Hinnalisa hindamiseks näita kahele juhuslikult moodustatud ostjarühmale ühesugust toodet, ühele nähtava ja teisele varjatud nimega. Hoia kirjeldus ja müügitingimused samad. Keskmise maksevalmiduse erinevus annab hinnangu nime mõjule selles katses. Küsimusele vastates võib inimene lubada rohkem, kui ta kassas maksaks. Kontrolliks sobib katse, kus eri hindadega pakkumisi saab ka päriselt vastu võtta."]
        ],
        formula: "Suhteline hinnalisa = (keskmine maksevalmidus nimega − keskmine maksevalmidus nimeta) / keskmine maksevalmidus nimeta × 100%",
        example: "Nähtava nimega lambi eest pakutakse keskmiselt 36 € ja varjatud nimega lambi eest 30 €. Vahe on 6 € ehk 6 / 30 × 100 = 20%. Kui müüja tõstab hinda kuus eurot, võivad väiksema maksevalmidusega ostjad siiski loobuda.",
        trap: "Poes nähtav hinnavahe sisaldab sageli ka erinevusi materjalides, lisateenustes ja müügikohas. Nime mõju on siis raske eristada.",
        calc: ["Sama katse kahes rühmas on keskmine maksevalmidus nähtava nimega 46 € ja varjatud nimega 40 €. Kui suur on suhteline hinnalisa?", 15, "%", "Vahe on 6 €. Jagame selle varjatud nimega toote hinnanguga 40 €. Tulemuseks on 15%."],
        quiz: ["Miks peaks katses kauba tagastamise tingimused mõlemas rühmas samaks jätma?", ["Muidu võivad erinevad tingimused ise maksevalmidust mõjutada.", "Siis muutuvad kõigi ostjate eelarved võrdseks.", "Siis kaob juhuslik valimiviga."], 0, "Sama tagastamisvõimalus aitab eraldada nime mõju teenuse mõjust. Rühmade mõõtmistulemused võivad siiski juhuslikult erineda."],
        apply: "Leia ühe kohaliku tootja tootelehelt kvaliteediväide. Paku välja tõend, mille abil esmakordne ostja saaks seda kontrollida.",
        model: "Kui kotitootja rõhutab parandatavust, võiks ta avaldada varuosade hinnakirja, remondi tüüpilise kestuse ja eri aastakäikude sobivustabeli. Ostja saaks enne ostu hinnata ühe purunenud luku tagajärge."
      },
      {
        title: "Üks hind või kaks paketti?",
        question: "Kas kallim hooldusega pakett toob juurde katet, kui osa ostjaid tahab ainult lampi?",
        parts: [
          ["Maksevalmidus erineb", "Maksevalmidus on kõrgeim hind, mille juures inimene on veel valmis ostma. Ühe hinnaga müües loobuvad osa ostjaid liiga kõrge hinna tõttu. Madalama hinnaga võib aga ettevõte kaotada katet ostjatelt, kes oleksid maksnud rohkem."],
          ["Lase ostjal valida", "Paketid võimaldavad ostjatel ise valida, millised lisad on neile raha väärt. Kui põhipakett maksab 30 € ja hooldusega pakett 45 €, peab hooldus olema ostjale väärt vähemalt 15 €, et kallim variant üldse kõne alla tuleks. Kogu pakkumise väärtus peab samuti katma selle hinna. Kui hooldus on väärt täpselt 15 €, on netokasu mõlema variandi puhul võrdne. Sellise ostja valik vajab prognoosis eraldi eeldust."],
          ["Võrdle kogu sortimenti", "Ühe müügi kate on hind miinus muutuvkulu. Korruta kummagi paketi kate selle tegeliku müügikogusega ja liida tulemused. Võrdle saadud summat ühe hinnaga müügi kattega ning lahuta uue paketi eraldi püsikulud."]
        ],
        formula: "Kogukate = põhipaketi kate × selle kogus + lisadega paketi kate × selle kogus",
        example: "Sada lampi hinnaga 30 € ja kuluga 18 € annavad 1200 € katet. Kahest paketist valib 70 ostjat põhipaketi ja 30 hooldusega variandi hinnaga 45 € ning kuluga 24 €. Kogukate on 70 × 12 + 30 × 21 = 1470 €. Täiendav püsikulu peab jääma alla 270 €, et muudatus kasumit kasvataks.",
        trap: "Kallima paketi iga ostja võis varem osta odavama variandi. Arvesta tema üleminekul vaid kahe paketi katte vahet.",
        calc: ["40 klienti ostavad 25 € paketi muutuvkuluga 15 € ja 20 klienti 42 € paketi muutuvkuluga 24 €. Kui suur on kogukate?", 760, "€", "Esimesest paketist tuleb 40 × 10 = 400 € ja teisest 20 × 18 = 360 €. Kokku on kate 760 €."],
        quiz: ["Ostjale on põhitoode väärt 38 € ja hooldus veel 9 €. Kumb pakett hinnaga 30 € või 45 € annab talle suurima netokasu?", ["Hooldusega pakett, sest 47 € ületab hinda", "Põhipakett, sest see annab 8 € netokasu", "Mõlemad annavad võrdse kasu"], 1, "Põhipaketi netokasu on 38 − 30 = 8 €. Hooldusega paketi netokasu on 47 − 45 = 2 €. Lisateenus maksab rohkem, kui ostja seda väärtustab."],
        apply: "Vali üks tegelik kahe paketiga teenus. Leia pakettide hinnavahe ja kirjelda ostjat, kelle jaoks kallim pakett ennast õigustaks.",
        model: "Kui üksikpilet maksab 8 € ja kuukaart 36 €, on nelja külastuse kulu 32 €. Viienda külastusega kasvab see 40 euroni. Regulaarne viies käik muudab kuukaardi soodsamaks."
      },
      {
        title: "Müük oma e-poes või edasimüüja kaudu",
        question: "Millal võib tootja teenida rattapoe kaudu kuus rohkem kui oma e-poes, ehkki ühelt lambilt jääb talle vähem katet?",
        parts: [
          ["Mida vahendaja teeb?", "Turustuskanal hõlmab kõiki samme, millega toode kasutajani jõuab. Kohalik pood koondab eri tootjate kaubad, hoiab varu ning aitab ostjal sobivust kontrollida. Tootja säästab seeläbi aega, mis muidu kuluks üksikutele saadetistele ja nõustamisele."],
          ["Too kulud ühele alusele", "Võta mõlema kanali puhul aluseks summa, mis jääb tootjale enne tema enda kulusid. Lahuta tootmise muutuvkulu ning kanali vahendustasud, pakkimine, vedu ja tagastuste keskmine kulu, kui neid pole juba maha arvatud. Võrdle hindu samal maksualusel."],
          ["Müügimaht võib valiku pöörata", "Oma poes võib ühe ühiku kate olla suurem, kuid veebipoe pidamisega kaasneb igakuine püsikulu. Võrdse müügikoguse korral saad arvutada mahu, millest alates suurem ühikukate katab lisapüsikulu. Kui kanalid jõuavad eri klientideni, koosta kummalegi oma müügiprognoos."]
        ],
        formula: "Kanali tulemus = müügikogus × (tootjale laekuv ühikuhind − ühiku muutuvkulud) − kanali püsikulu",
        example: "E-poes jääb lambist pärast kõiki muutuvkulusid 14 €, rattapoe kaudu 9 €. Veebipood maksab kuus lisaks 300 €. Võrdse mahu korral on tulemused võrdsed, kui 5 € × kogus = 300 €, seega 60 lambi juures. Kui kumbki kanal müüks 80 lampi, võidaks e-pood 100 €. Kui e-pood müüks 80 ja rattapood 100, teeniks e-pood 80 × 14 − 300 = 820 € ning rattapood tooks tootjale 900 €.",
        trap: "Kauba saatmine edasimüüjale ei pruugi veel olla lõplik müük. Tagastusõigusega partii puhul uuri, kelle kanda jääb müümata kauba kulu.",
        calc: ["Müüd e-poes 75 toodet. Ühiku hind on 38 €, tootmiskulu 19 € ning saatmise ja maksete kulu 7 €. Kanali kuine püsikulu on 240 €. Milline on kuu tulemus enne ühiseid üldkulusid?", 660, "€", "Ühikukate on 38 − 19 − 7 = 12 €. Kuu tulemus on 75 × 12 − 240 = 660 €."],
        quiz: ["Miks võiks suurema ühikukattega e-pood anda väiksema kuutulemuse?", ["Edasimüüja müüb ka konkurentide kaupa.", "E-poes tasutakse kohe.", "E-poe väiksem müügimaht ei kata selle püsikulu."], 2, "Ühikukatte eelisest piisab püsikulu katmiseks alles piisava müügimahu juures."],
        apply: "Vali üks kaup, mida saab tellida tootjalt ja osta poest. Koosta nimekiri kolmest kulust, mille kohta küsiksid tootjalt enne müügikanali soovitamist.",
        model: "Keraamikatootjalt küsiksin ühe kruusi turvalise pakendi maksumust, purunemiste keskmist kulu saadetise kohta ja terve kastitäie poodi viimise hinda. Jagaksin kastiveo kulu müüdud kruuside arvuga."
      }
    ]
  },
  {
    id: "turundus",
    title: "Turunduse tulemuslikkus ja katsed",
    goal: "Jälgi teekonda esimesest kontaktist kordusostuni, kõrvuta kliendi hankekulu tema oodatava väärtusega ning mõõda kampaania lisamõju.",
    reading: [
      ["OpenStax · Principles of Marketing 16.3 · Digiturunduse mõõdikud", "https://openstax.org/books/principles-marketing/pages/16-3-metrics-used-to-evaluate-the-success-of-online-marketing"],
      ["OpenStax · Principles of Marketing 2.4 · Turundusplaani tulemused", "https://openstax.org/books/principles-marketing/pages/2-4-marketing-plan-progress-using-metrics"],
      ["OpenStax · Introductory Statistics 2e, 1.4 · Katse kavandamine", "https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics"]
    ],
    lessons: [
      {
        title: "Ostuteekond ja sõnumi ülesanne",
        question: "Pärnu keraamikatöökoja reklaami vaadatakse palju, kuid kursusele jõuab vähe inimesi. Kust alustada?",
        parts: [
          ["Jälgi samu inimesi", "Turunduslehter kirjeldab, kui paljud inimesed liiguvad ühest ostuteekonna etapist järgmisse. Töökoja puhul võivad etapid olla kursuse lehe avamine, sobiva aja valik ja tasumine. Jälgi üht külastajate rühma sama kaua ning loe iga inimest igas etapis ühe korra."],
          ["Leia takistus", "Konversioonimäär näitab, kui suur osa ühe etapi läbinutest jõuab järgmisse. Kui külastaja vaatab kuupäevi ja lahkub, võivad põhjuseks olla ebasobiv aeg, välja müüdud kohad või teadmatus töökäigu kohta. Arvud aitavad valida, kust selgitust otsida."],
          ["Anna otsuseks vajalik teave", "Esimeses reklaamis näita, millise eseme saab algaja ise valmis teha. Aja valimisel ütle, kui kaua tund kestab ja millal põletatud esemele järele tulla. Enne makset näita koguhinda ja seda, mis hinna sisse kuulub."]
        ],
        formula: "Ostjate arv = eri külastajate arv × aja valimise määr × tasumise määr valijate seas",
        example: "Kursuse lehte vaatab 800 inimest. Neist 25% ehk 200 valib aja ja valijatest 30% ehk 60 tasub. Kokku ostab 7,5% külastajatest. See korrutis kehtib ka siis, kui eri etappide läbimine on omavahel seotud, sest viimane määr on arvutatud üksnes aja valinute seas. Kui tasumise määr tõuseks 40%-ni ning teised tingimused jääksid samaks, tuleks juurde 20 ostjat.",
        trap: "Kõige suurema väljalangemisega etappi ei pruugi olla kõige odavam parandada. Täis rühmade korral võib lisareklaam suurendada vaid pettunud huviliste arvu.",
        calc: ["Lehel käib 1500 inimest. Aja valib 20% külastajatest ning neist tasub 35%. Mitu ostjat saad?", 105, "ostjat", "Aja valib 1500 × 0,20 = 300 inimest. Tasub 300 × 0,35 = 105 inimest."],
        quiz: ["Aja valib sama palju inimesi kui varem, kuid maksed vähenevad pärast uut hinnakirja. Mida uuriksid esimesena?", ["Millist lõpphinda näeb klient maksevaates ja kas see vastab varem nähtule?", "Kas logo tuleks muuta suuremaks?", "Mitu korda näeb inimene reklaami?"], 0, "Muutus ilmnes aja valimise ja makse vahel. Ootamatu lisatasu oleks üks kontrollitav seletus, samuti tasub kontrollida makselahenduse toimimist."],
        apply: "Ava ühe avaliku kursuse registreerimisleht. Peatu enne andmete saatmist ja sõnasta vastus ühele küsimusele, mis võib ostu takistada.",
        model: "Töötuppa tulija tahab teada, kas peab ise materjali ostma. Kui kõik vajalik sisaldub hinnas, kirjutaksin kuupäeva juurde „Osalustasu sisaldab savi, glasuuri ja kahte põletust”."
      },
      {
        title: "Meediaplaan ja uue kliendi hind",
        question: "Kas soodsaima klõpsuga reklaamikanal toob ka kõige odavamalt uusi maksvaid kliente?",
        parts: [
          ["Jõudmine ja kordus", "Katvus näitab, kui paljude eri inimesteni reklaam jõudis. Keskmine sagedus on näitamiste arv jagatud katvusega. Tuhande näitamise hind ehk CPM aitab eelarvest leida näitamiste arvu, kuid sama inimene võib reklaami näha mitu korda."],
          ["Seo reklaam uue ostjaga", "Kliendi hankekulu ehk CAC näitab, kui palju kulub keskmiselt ühe uue maksva kliendi saamiseks. Liida sama perioodi reklaami, kujunduse ja müügitöö asjakohased kulud. Jaga kogukulu selle tegevusega seostatud uute klientide arvuga, lugedes iga klienti ühe korra."],
          ["Järgmise euro tootlus", "Esimesed ostjad võivad olla kõige huvitatumad. Kui eelarvet kasvatad, arvuta iga järgmise kulusammu kohta, mitu uut ostjat juurde tuli. Jaga lisakulu selle sammu tõttu lisandunud klientide arvuga. Võrdle saadud piirkulu just nende klientide oodatava kattega. Võrreldavaid piirkondi juhuslikult eri eelarvetele määrates saad vähendada hooajaliste muutuste mõju hinnangule."]
        ],
        formula: "Näitamised = meediakulu / CPM × 1000. CAC = kõik hankekulud / uued maksvad kliendid",
        example: "Töökoda ostab 360 € eest näitamisi hinnaga 6 € tuhande kohta. Kokku saab ta 60 000 näitamist. Kui katvus on 20 000, nägi inimene reklaami keskmiselt kolm korda. Koos 120 € kujunduskuluga maksab 24 uue kliendi hankimine 480 €, seega CAC on 20 €.",
        trap: "Reklaamiplatvorm võib arvestada enda teeneks ka ostu, mis oleks toimunud reklaamita. Mõõdetud hankekulu täpsustamiseks tuleb hinnata, mitu ostu reklaam tõesti juurde tõi.",
        calc: ["Reklaam maksab 450 €, kujundus 90 € ja müügitöö 60 €. Saad 36 eri ostjat, kellest 12 on varem ostnud. Kui suur on CAC?", 25, "€/klient", "Uusi kliente on 36 − 12 = 24. Kulud on kokku 600 €. Ühe uue kliendi hankekulu on 600 / 24 = 25 €."],
        quiz: ["Kulu kasvab 400 eurolt 600 euroni ja uusi kliente tuleb 20 asemel 24. Mis on lisandunud nelja kliendi keskmine hankekulu?", ["20 €", "25 €", "50 €"], 2, "Lisakulu on 200 € ja lisandub neli klienti. Igaüks maksab keskmiselt 50 €, kuigi kõigi 24 kliendi keskmine on 25 €."],
        apply: "Koosta 300 € suuruse proovikampaania meediaplaan. Kirjuta välja üks eeldus, mille muutumine teeks plaani kahjumlikuks.",
        model: "Jätan kujunduseks 60 € ja ostan 240 € eest näitamisi. Kui saan 15 uut klienti, on CAC 20 €. Kui ühe kliendi kate on 25 €, tekitaks alla 12 uue kliendi saamine kahjumi."
      },
      {
        title: "Kordusost ja kliendi eluea väärtus",
        question: "Millal tasub esimese töötoa pileti müügiks kulutada rohkem, kui sellelt piletilt katet jääb?",
        parts: [
          ["Võrdle sama vanu kliendisuhteid", "Kohort on ühel ajal alustanud klientide rühm. Kui jaanuaris alustas 50 inimest ja neist 30 ostis ka järgmisel perioodil, on selle perioodi kordusostumäär 60%. Ühe perioodi vahele jätnud klient võib hiljem naasta. Võrdle eri kohorte sama pika jälgimisaja järel, et vanematel ei oleks rohkem võimalusi kordusostuks."],
          ["Hinda tulevast katet", "Kliendi eluea väärtus ehk CLV näitab, kui palju on kliendisuhtest oodatav kasu täna väärt. Siin arvutame katte enne hankekulu, lahutades müügitulust ka teenindamise ja kliendi hoidmisega kaasnevad kulud. Kui ostuvõimalusi on kaks, kaalu teist katet selle ostu tõenäosusega."],
          ["Rahal on ajaväärtus", "Tulevikus laekuv raha on vähem väärt, kui praegust raha saaks vahepeal tootlikult kasutada. Aasta pärast oodatava katte tänase väärtuse leidmiseks jaga see ühe ja aastase diskontomäära summaga. Kui tahad leida kliendisuhte netotulemust, lahuta saadud CLV-st hankekulu üks kord."]
        ],
        formula: "Kahe ostuvõimaluse CLV = tänane kate + kordusostu tõenäosus × järgmise aasta kate / (1 + diskontomäär)",
        example: "Esimene töötuba annab 18 € katet. Pooled kliendid ostavad aasta pärast jätkukursuse kattega 44 €. Diskontomääraga 10% on CLV 18 + 0,50 × 44 / 1,10 = 38 €. Kui CAC on 26 €, jääb kliendi kohta oodatavalt 12 € ühiste püsikulude katmiseks ja kasumiks.",
        trap: "Positiivne oodatav tulemus võib peita rahapuudust. Näites tuleb ettevõttel esimese ostu ajal leida iga kliendi kohta 8 € mujalt.",
        calc: ["Esimene ost jätab 22 € katet. Aasta pärast teeb 40% klientidest kordusostu kattega 55 €. Diskontomäär on 10%. Kui suur on kahe ostuvõimaluse CLV enne hankekulu?", 42, "€", "Tulevase katte oodatav väärtus on 0,40 × 55 = 22 €. Tänases rahas on see 22 / 1,10 = 20 €. Koos esimese ostuga saad 42 €."],
        quiz: ["Milline muutus võib vähendada CLV-d isegi siis, kui kordusoste tehakse sagedamini?", ["Esimese ostu kate suureneb.", "Soodustus vähendab iga kordusostu katet rohkem, kui sagedasem ostmine juurde annab.", "Jätkukursuse otsene kulu langeb."], 1, "Tähtis on kordusostude oodatav kogukate. Allahindlus võib muuta ka seniste püsiklientide ostud vähem tulusaks."],
        apply: "Vali korduvostuga teenus. Pane kirja, milliseid koondandmeid vajaksid, et hinnata uue kliendi väärtust järgmisel kaheteistkümnel kuul.",
        model: "Kohviröstijalt küsiksin iga alustamiskuu klientide arvu, järgnevate kuude tellimuste arvu ja katet pärast pakendit, vedu ning soodustusi. Diskonteeriksin iga kuu katte alustamiskuusse, liidaksin tulemused ja jagaksin summa kohordi algse klientide arvuga, kaasates ka ühekordsed ostjad."
      },
      {
        title: "A/B-katse ja kampaania lisamõju",
        question: "Sada inimest ostis pärast reklaami nägemist pileti. Mitu piletit oleks müümata jäänud reklaamita?",
        parts: [
          ["Loo võrdlus", "Ühe inimese puhul ei saa korraga jälgida ostu reklaamiga ja reklaamita. Jaga sobivad inimesed juhuslikult kahte rühma. Kontrollrühm A kampaaniat ei saa, katserühm B saab ning mõlema oste mõõdad ühepikkuse aja jooksul."],
          ["Mõõda rühmade vahet", "Jaga kummaski rühmas ostjate arv kõigi sinna määratud inimeste arvuga. Ostumäärade vahe näitab hinnangulist lisamõju protsendipunktides. Et leida lisandunud ostjate arv katserühmas, korruta määrade vahe kümnendmurruna katserühma suurusega."],
          ["Erista tulemus juhusest", "Vali enne katset põhimõõdik, valimi suurus ja lõppaeg. Juhuslik erinevus võib olla päris mõjust suurem, eriti väheste ostude korral. Usaldusvahemik kirjeldab hinnangu ebakindlust ning aitab näha, kas andmed sobivad kokku ka nullmõjuga."]
        ],
        formula: "Lisandunud ostjate hinnang = (B ostumäär − A ostumäär) × B rühma suurus",
        example: "Kontrollrühma 2000 inimesest ostab 80 ehk 4%. Katserühma 2000 inimesest ostab 120 ehk 6%. Vahe on 2 protsendipunkti, suhteline kasv 2 / 4 = 50%. Hinnanguliselt lisandub 40 ostjat. Kui iga ostja annab mõlemas rühmas 15 € katet ja kampaania maksab 480 €, on lisatulemus 40 × 15 − 480 = 120 €. Kui reklaam sisaldab soodustust, jaga kummagi rühma kogukate kõigi sellesse rühma määratud inimeste arvuga ja võrdle tulemusi. Nii arvestad ka väiksemat katet ostudelt, mis toimunuks niigi.",
        trap: "Kahe reklaamteksti võrdlus mõõdab nende omavahelist erinevust. Kogu reklaamikampaania mõju leidmiseks vajad ka rühma, kes kumbagi teksti ei saa.",
        calc: ["Kontrollrühmas ostab 45 inimest 1500-st ning katserühmas 100 inimest 2000-st. Mitu ostjat lisandus hinnanguliselt katserühmas tänu kampaaniale?", 40, "ostjat", "Kontrollrühma ostumäär on 3% ja katserühma oma 5%. Võrreldava baastaseme korral lisandus (0,05 − 0,03) × 2000 = 40 ostjat."],
        quiz: ["Miks tuleks analüüsi kaasata ka katserühma liikmed, kes pakkumist ei avanud?", ["Avajad võivad olla juba algul ostust rohkem huvitatud.", "See tagab alati võrdse ostjate arvu.", "Siis muutuvad tulemused automaatselt statistiliselt oluliseks."], 0, "Avamise alusel valimine lõhub juhusliku jaotuse eelise. Kõigi määratud osalejate võrdlus hindab pakkumise saatmise mõju."],
        apply: "Kavanda ühe kohaliku ettevõtte jaoks katse, mis eristaks teavituse mõju soodustuse mõjust. Kirjelda rühmi ja põhimõõdikut.",
        model: "Jagaksin nõusoleku andnud kliendid juhuslikult kolmeks. Esimene rühm teadet ei saa, teine saab meeldetuletuse ja kolmas sama teate koos soodustusega. Võrdleksin 14 päeva katet rühma liikme kohta pärast soodustusi ja saatmiskulu. Teise ja esimese rühma vahe hindab meeldetuletuse mõju, kolmanda ja teise vahe soodustuse lisamõju teates."
      }
    ]
  },
  {
    id: "strateegia",
    title: "Konkurents, läbirääkimised ja kasv",
    goal: "Tee põhjendatud valik konkurentsieelise, ärikliendi lepingu, uue turu ja turunduseelarve üle ning arvesta otsuse kõrvalmõjudega.",
    reading: [
      ["OpenStax · Principles of Marketing 2.2 · Turundus strateegilises planeerimises", "https://openstax.org/books/principles-marketing/pages/2-2-the-role-of-marketing-in-the-strategic-planning-process"],
      ["OpenStax · Principles of Marketing 15.3 · Müügiprotsess", "https://openstax.org/books/principles-marketing/pages/15-3-steps-in-the-personal-selling-process"],
      ["OpenStax · Principles of Marketing 19.1 · Kestlik turundus", "https://openstax.org/books/principles-marketing/pages/19-1-sustainable-marketing"]
    ],
    lessons: [
      {
        title: "Konkurentsieelis ja hinnasõja hind",
        question: "Suurem konkurent langetab korduskasutatavate nõude rendihinda. Kas väike rendiettevõte peaks kohe vastama?",
        parts: [
          ["Kes kellega konkureerib?", "Ürituse korraldaja saab nõud rentida, osta või tellida toitlustuse koos nõudega. Need valikud on asenduskaubad või asendusteenused, sest lahendavad sama probleemi. Konkurentsi hindamiseks uuri, millise võimaluse klient sinu pakkumise puudumisel valiks."],
          ["Kust tuleb eelis?", "Kulueelis võib tekkida tihedast veoringist, mis vähendab ühe tarne maksumust. Eristumine võib tugineda võimele tuua samal õhtul lisakogus. Mõlemat korraga lubades tuleb uurida, kui palju häirivad erakorralised sõidud säästlikku veograafikut."],
          ["Arvuta hinnalanguse lävi", "Ühikukate on rendihind miinus ühe ühikuga seotud muutuvkulud. Kui hind langeb ja kulu jääb samaks, pead endise kogukatte saavutamiseks rohkem müüma. Kontrolli, kas nõudlust, puhtaid nõusid ja veovõimsust selleks jätkub."]
        ],
        formula: "Vajalik müügikogus = senine kogukate / uus ühikukate, kui uus ühikukate on positiivne",
        example: "Rendikasti hind on 20 € ja muutuvkulu 12 €. Sada kasti annab 800 € katet. Uue hinnaga 17 € jääks kastilt 5 €, seega tuleb rentida 800 / 5 = 160 kasti. Hinnalangus 15% nõuab 60% suuremat mahtu, kui püsikulud ei muutu. Järgmise kuu otsuseks prognoosi ka seda, kui palju müüksid senise hinnaga pärast konkurendi hinnalangust. Kui müüksid vaid 75 kasti, piisaks selle 600 € katte saavutamiseks uue hinnaga 120 kastist.",
        trap: "Konkurent võib hinnalangusele omakorda vastata. Ennusta eraldi müügimahtu olukorras, kus teised hinnad jäävad paigale, ja olukorras, kus kõik pakkujad hinda langetavad.",
        calc: ["Rendid 90 kasti hinnaga 25 € kast ning muutuvkulu on 15 € kastilt. Mitu kasti pead rentima hinnaga 21 €, et säilitada senine kogukate?", 150, "kasti", "Senine kate on 90 × (25 − 15) = 900 €. Uus ühikukate on 6 €. Vaja on 900 / 6 = 150 kasti."],
        quiz: ["Milline asjaolu muudab üleriigilise hinnalanguse eriti küsitavaks?", ["Muutuvkulu on langenud.", "Mitmel veoringil on vabu kohti.", "Tipphooajal töötavad kõik pesuliinid juba täisvõimsusel."], 2, "Kui mahtu suurendada ei saa, vähendab väiksem hind katet olemasolevatelt tehingutelt. Uue võimsuse kulu tuleks samuti läbi arvutada."],
        apply: "Leia ühe kohaliku teenuse kolm alternatiivi, sealhulgas üks, mille puhul klient teeb töö ise. Kirjelda eelist, mida oleks konkurendil kulukas jäljendada.",
        model: "Peonõusid saab rentida, laenata tuttavatelt või kasutada oma nõusid ja need ise pesta. Tihe piirkondlik veovõrk võimaldaks rendiettevõttel pakkuda hilist tagastust väikese lisakuluga. Uuel tulijal kuluks sarnase võrgustiku loomiseks aega."
      },
      {
        title: "Ärikliendi ostuotsus ja läbirääkimised",
        question: "Festival soovib mahusoodustust. Mis hinnani võib rendiettevõte läbirääkimistel minna?",
        parts: [
          ["Tunne ostuotsuse tegijaid", "Ettevõtetevahelises müügis ehk B2B-müügis võivad teenuse kasutaja, ostujuht ja lõpliku otsuse kinnitaja olla eri inimesed. Festivali toitlustaja hindab kiiret nõudevahetust, ostujuht võrreldavaid hindu ja korraldaja kogu ürituse eelarvet. Pakkumises näita, kuidas igaüks saab tulemust kontrollida."],
          ["Tee selgeks oma alternatiiv", "Parim võimalus kokkuleppe ärajäämisel kannab läbirääkimiste teoorias nime BATNA. Kui festivali teenindamine välistab teise tellimuse, on loobutud tellimuse kate alternatiivkulu. Lisa see festivali tellimusega kaasnevatele välditavatele kuludele, et leida lühiajaline piirhind."],
          ["Vaheta tingimusi", "Kokkuleppeks on ruumi, kui ostja kõrgeim vastuvõetav hind on vähemalt müüja piirhind. Hinnast kaugemale vaadates võid leida mõlemale kasuliku muudatuse. Näiteks üks tagastuspunkt võib vähendada vedaja kulu rohkem, kui see korraldajale lisatööd tekitab."]
        ],
        formula: "Lepingu piirhind = tellimuse tõttu tekkivad lisakulud + parima kõrvale jääva alternatiivi kate",
        example: "Festivali teenindamise lisakulud on 1800 €. Sama veok teeniks mujal 450 € katet. Piirhind on 2250 €. Kui ostja ülempiir on 2500 €, jääb kokkuleppeks 250 € ruumi. Üks tagastuspunkt säästaks veel 120 €, langetades piirhinna 2130 euroni. Kui see tekitab ostjale 50 € lisatööd, väheneb tema ülempiir 2450 euroni. Kokkulepperuum kasvab 320 euroni.",
        trap: "Kui veok jõuab teenindada mõlemat tellimust, pole teise tellimuse kate kaotatud. Alternatiivkuluks läheb üksnes tegelikult loovutatav võimalus.",
        calc: ["Lepinguga kaasneb 1450 € lisakulu. Ära jääva töö tulu oleks 800 € ja välditav kulu 500 €. Mis on uue lepingu piirhind?", 1750, "€", "Loobutud töö kate on 800 − 500 = 300 €. Uue lepingu piirhind on 1450 + 300 = 1750 €."],
        quiz: ["Ostja soovib hinda 100 € võrra alandada. Milline vastupakkumine säilitab müüja senise tulemuse kõige kindlamalt?", ["Ostja korraldab äraveo, mis säästab müüjal 100 €.", "Ostja lubab kaaluda järgmisel aastal uut tellimust.", "Ostja tasub arve kuu hiljem."], 0, "Kindel 100 € kulusääst tasakaalustab hinnalanguse. Võimaliku tulevase tellimuse väärtus sõltub selle tõenäosusest ja kattest."],
        apply: "Koosta ühele teenusele kaks läbirääkimispakkumist. Kirjelda mõlema puhul, millise kohustuse võtab klient ja kui palju see müüjale säästab.",
        model: "Tavahind koos kahe tarnega on 900 €. Kui klient võtab kõik korraga vastu, säästan 80 € sõidukulu. Pakuksin ühe tarnega hinda 850 €, nii et kliendile jääb 50 € ja mulle 30 € säästu."
      },
      {
        title: "Kasvada koduturul või siseneda uude linna?",
        question: "Millal tasub Tartu rendiettevõttel alustada regulaarset veoringi Viljandisse?",
        parts: [
          ["Neli kasvusuunda", "Ansoffi maatriks eristab olemasolevaid ja uusi tooteid ning turge. Praeguste klientide sagedasemad tellimused tähendavad turule sügavamat tungimist. Sama teenus uues linnas on turu arendamine, uus teenus senistele klientidele tootearendus ning uus teenus uuele turule mitmekesistamine."],
          ["Koosta turuhinnang alt üles", "Alusta korraldajatest, kelle üritusi suudad päriselt teenindada. Korruta nende arv võimalike tellimuste sagedusega ja usutava osaga, mille võiksid võita. Uuri eraldi hooaega, sest samale nädalavahetusele langenud tellimused võivad ületada veoki mahutavuse."],
          ["Katseta enne püsikulu võtmist", "Tasuvuspunktis katab müügist jääv kate täpselt uue turu lisapüsikulud. Kasuta selle leidmiseks ühe tellimuse hinnangulist katet pärast veokulu lahutamist. Ajutine veoring või renditud ladu annab teavet nõudluse kohta enne pika lepingu sõlmimist."]
        ],
        formula: "Tasuvuspunkt tellimustes = turule sisenemise lisapüsikulu / ühe tellimuse positiivne kate, ümardatuna üles",
        example: "Aasta lisapüsikulu oleks 5400 € ja keskmine kate 90 € tellimuselt. Vaja on 60 tellimust. Kui 40 korraldajat tellivad aastas kolm korda ning ettevõte võidab 35% tellimustest, saab ta 40 × 3 × 0,35 = 42 tellimust. Tulemuseks jääb 42 × 90 − 5400 = −1620 €. Tasuvus nõuaks 60 tellimust 120-st ehk 50% kõigist võimalikest tellimustest. See ületab prognoosi 15 protsendipunkti võrra.",
        trap: "Kui proovisõite tehakse ainult suvefestivalide ajal, võib nende põhjal arvutatud aastane nõudlus osutuda liiga suureks. Koosta eraldi talvine ja suvine prognoos.",
        calc: ["Uue turu aastane lisapüsikulu on 4100 €. Ühe tellimuse hind on 260 € ja muutuvkulu koos veoga 180 €. Mitu tervet tellimust on vähemalt vaja? Ümarda üles.", 52, "tellimust", "Kate on 260 − 180 = 80 €. Jagatis 4100 / 80 = 51,25. Kui saad 51 tellimust, jääb puudu 20 €. 52 tellimust katavad kulud."],
        quiz: ["Milline katse annaks kõige kasulikumat teavet uue linna maksevalmis nõudluse kohta?", ["Küsida kodulinna klientidelt, kas kasv neile meeldib.", "Pakkuda uues linnas kindlatel kuupäevadel teenust kavandatud hinnaga ja mõõta tasulisi tellimusi.", "Loendada piirkonna kõik elanikud."], 1, "Tegelik tellimus kavandatud hinnaga annab infot nii ostuhuvi kui ka teenindamise kulu kohta."],
        apply: "Vali kaks Eesti linna ja üks teenus. Kirjelda, kuidas hindaksid avaliku teabe abil võimalike äriklientide arvu ning millist eeldust tuleks veel katsetada.",
        model: "Võrdleksin mõlema linna avalikes ürituskalendrites eri korraldajate arvu samadel kuudel. Korduvad kuulutused loeksin üheks sündmuseks. Katsetaksin, kui paljud korraldajad telliksid teenuse koos tegeliku veotasuga."
      },
      {
        title: "Turunduseelarve, oma müügi asendumine ja vastutus",
        question: "Uus rendipakett müüb hästi. Kas kampaania väärib järgmisel kuul suuremat eelarvet?",
        parts: [
          ["Alusta eesmärgist ja tegevustest", "Eelarve koostamisel määra esmalt soovitud lisatulemus, seejärel vajalikud tegevused ja nende maksumus. Võrdle järgmise eelarveosa oodatavat lisakatet selle kuluga. Varasem hea keskmine tulemus võib peita asjaolu, et viimased reklaamieurod tõid juurde väga vähe tellimusi."],
          ["Arvesta oma toodete konkurentsi", "Kannibaliseerimiseks nimetatakse olukorda, kus uus pakkumine võtab ära osa ettevõtte senisest müügist. Sellisel juhul tuleb uue paketi kattest lahutada vana paketi saamata jäänud kate. Hinda asendumist võrreldava kampaaniata rühma põhjal, sest vana toote müük võis muutuda ka muul põhjusel."],
          ["Kontrolli mõju väljaspool ettevõtet", "Vedude müra ja pesemise veekulu võivad mõjutada inimesi, kes tehingus ei osale. Selliseid kõrvalmõjusid nimetatakse välismõjudeks, kui tehingu hind neid täielikult ei kajasta. Keskkonnaväite puhul täpsusta võrdlusalus, mõõdetud näitaja ja süsteemi piirid, sealhulgas vedu ning pesemine."]
        ],
        formula: "Lisatulemus = kampaania mõjul lisandunud uute pakettide kate − asendatud müügi kate − kampaania lisakulu",
        example: "Uus pakett on saadaval ainult proovikampaania ajal. Müüakse 100 paketti kattega 18 € igaühelt. Võrdlusrühma järgi oleks 40 ostjat valinud endise paketi kattega 15 €. Kampaania maksab 900 €. Lisatulemus on 100 × 18 − 40 × 15 − 900 = 300 €. Kui asendatud oste oleks 60, oleks lisatulemus null.",
        trap: "Väiksem ühekordsete topside arv on üks mõõdetav tulemus. Kogu keskkonnamõju hindamiseks tuleb arvestada ka kasutuskordade arvu, tagastusvedusid ja pesemist.",
        calc: ["Kampaania toob juurde 80 uue paketi ostu kattega 24 € igaühelt. Neist 30 asendavad vana paketi ostu kattega 20 €. Kampaania kulu on 950 €. Kui suur on lisatulemus?", 370, "€", "Uue paketi kate on 80 × 24 = 1920 €. Saamata jääb 30 × 20 = 600 €. Lisatulemus on 1920 − 600 − 950 = 370 €."],
        quiz: ["Mis õigustaks kampaania eelarve suurendamist veel 500 € võrra, kui muud piirangud on täidetud?", ["Esimene kampaania andis 300 € kasu.", "Uut paketti müüakse rohkem kui vana.", "Järgmine kulusamm tooks pärast asendatud müügi arvestamist hinnanguliselt 650 € lisakatet."], 2, "Järgmise kulusammu hinnanguline netomõju on 650 − 500 = 150 €. Varasem tulemus üksi ei näita täiendava kulu tootlust."],
        apply: "Vali üks keskkonnaeelisega reklaamitav toode. Kirjuta juhile lühike soovitus, millal kampaaniat laiendada ja millist väidet enne kasutamist kontrollida.",
        model: "Laiendaksin kordustopside kampaaniat, kui lisakate katab reklaamikulu ka suurema asendumise korral. Avaldaksin loendatud tagastuste osakaalu. Väiksema süsinikujalajälje väidet kasutaksin pärast võrdlust sama arvu jookide serveerimisel, kaasates pesu ja veo."
      }
    ]
  }
]);
