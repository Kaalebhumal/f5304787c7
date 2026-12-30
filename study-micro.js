window.STUDY.push(...[
{
  id: "alused",
  title: "Valikud ja alternatiivkulu",
  goal: "Otsusta koos fotostuudio omaniku Liisiga, kuidas kasutada üht tööpäeva, jagada tööd partneriga ja hinnata järgmise reklaami tasuvust.",
  reading: [
    ["OpenStax 2.1 · Valik piiratud võimaluste korral", "https://openstax.org/books/principles-economics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint"],
    ["OpenStax 2.2 · Tootmisvõimaluste piir", "https://openstax.org/books/principles-economics-3e/pages/2-2-the-production-possibilities-frontier-and-social-choices"],
    ["OpenStax 33.1 · Absoluutne ja suhteline eelis", "https://openstax.org/books/principles-economics-3e/pages/33-1-absolute-and-comparative-advantage"]
  ],
  lessons: [
    {
      title: "Millest sa valides loobud?",
      question: "Liisile pakutakse laupäevaks tasuta messiboksi. Kas tal tasub selle pärast ühe kliendi tellimusest loobuda?",
      parts: [
        ["Mida Liis messil teeniks?", "Liis peab väikest fotostuudiot. Messil saaks ta teha külastajatest portreesid ja need kohe paberile trükkida. Korraldaja annab talle koha tasuta. Eelmise aasta läbimüügi põhjal loodab Liis müüa päeva jooksul 30 pilti, igaüks 12 euro eest.\n\nKui plaan täitub, maksavad kliendid talle kokku 30 × 12 = 360 eurot. Ühe pildi trükk maksab Liisile 3 eurot ja sõit messile ning tagasi veel 50 eurot. Pärast nende kulude tasumist jääks talle 360 − 90 − 50 = 220 eurot."],
        ["Mis saab laupäevast, kui Liis messile ei lähe?", "Üks pood soovib laupäeval oma tooteid pildistada lasta. Sellest tööst jääks pärast kulusid alles 190 eurot. Samaks päevaks on Liisile pakutud ka võimalust korraldada fototöötuba, mis jätaks talle 150 eurot. Iga töö võtaks terve päeva ja ühtegi neist ei saa edasi lükata.\n\nSiin peitubki majandusteaduse üks lähtekohti. Võimalusi on rohkem, kui Liis jõuab kasutada. Seda nimetatakse nappuseks. Praegu on napp ressurss Liisi enda tööaeg. Kui mess jääks ära, valiks ta rahalise tulemuse põhjal tootefotod."],
        ["Tasuta koha eest maksab Liis oma ajaga", "Messile minnes loobub Liis võimalusest teenida tootefotodega 190 eurot. Parima kõrvale jääva võimaluse väärtust nimetatakse alternatiivkuluks. Liisi laupäeva alternatiivkulu on seega 190 eurot. Töötoa tasu sellele juurde liites eeldaksime, et ta saaks messist loobudes ühe päevaga teha kaks täispikka tööd.\n\nLiis saab nüüd vastata algsele küsimusele. Messil jääks talle 220 eurot, tellimust täites 190. Loodetud müügi korral annab mess talle 30 eurot rohkem. Kas see eelis peab vastu ka veidi kehvemal müügipäeval?"]
      ],
      formula: "Valiku rahaline eelis = müügitulu − valikuga kaasnevad lisaväljaminekud − parima muu võimaluse puhastulu",
      example: "Oletame, et Liis müüb 30 pildi asemel 26. Igast pildist jääb pärast trükikulu alles 12 − 3 = 9 eurot. Pärast sõitu on tal 26 × 9 − 50 = 184 eurot. Tootefotod tooksid nüüd 6 eurot rohkem. Juba 27 pildiga teeniks ta aga 193 eurot. Otsuse võti on seega küsimus, kui tõenäoliselt müüb ta vähemalt 27 pilti.",
      trap: "Liis maksis eile messiplakati eest 40 eurot. Seda raha ta enam tagasi ei saa. Niisugust väljaminekut nimetatakse pöördumatuks kuluks. Plakat läheb kogu ettevõtmise kuludesse, kuid tänast valikut see ei muuda, sest 40 eurot on läinud mõlemal juhul.",
      calc: ["Liis saaks järgmisel laupäeval reklaamivõtte eest 470 eurot. Võtte jaoks peab ta rentima 120 euro eest valgustid. Kahe teise sama pika tööga jääks pärast kulusid kätte vastavalt 260 ja 210 eurot. Kui palju teeniks Liis reklaamivõttega rohkem kui parima muu tööga?", 90, "€", "Valgustite eest tasumise järel jääb 350 eurot. Teistest töödest valiks Liis 260 eurot andva töö. Reklaamivõtte eelis on 350 − 260 = 90 eurot."],
      quiz: ["Milline muutus vähendaks messile mineku eelist?", ["Eile makstud tagastamatu plakatitasu oli arvatust suurem.", "Pood pakub samade tootefotode eest 30 eurot rohkem.", "Sõit messile läheb oodatust odavamaks."], 1, "Tootefotodest jääks nüüd 220 eurot. See võrdub messi oodatava tulemusega. Odavam sõit suurendaks messi eelist ja eilne tagastamatu makse on juba tehtud."],
      apply: "Liis ütleb, et saab stuudiot tasuta reklaamida, sest teeb postitused ise. Mida peaksid tema tööpäeva kohta teada saama, et väidet hinnata?",
      model: "Küsiksin, millele oleks Liis sama tunni muidu kulutanud. Kui selle tunniga jõuaks teha kliendile 35 euro eest pilditöötlust ja lisakulusid poleks, on tööaja alternatiivkulu 35 eurot. Kui tellimusi pole, võib ta väärtustada hoopis võimalust varem koju minna."
    },
    {
      title: "Mitu fotot maksab üks video?",
      question: "Stuudio on lubanud e-poele reedeks 80 tootefotot ja kaks videot. Klient palub veel kaht videot. Kas Liis saab nõustuda?",
      parts: [
        ["Milliseid lubadusi suudab stuudio täita?", "Laupäevaks sai Liis valida vaid ühe töö. Nüüd saavad Liis ja tema kolleeg jagada tööpäevad pildistamise ja videote tegemise vahel. Liis vaatab varasemate tellimuste tööaegade põhjal, mitu fotot nad eri plaanide korral kõige rohkem teha jõuaksid. Kvaliteet peab jääma samaks ja ületunde teha ei saa.",
          [["Nädalaplaan", "Videoid", "Fotosid kõige rohkem"], ["A", "0", "100"], ["B", "2", "88"], ["C", "4", "64"]],
          "Loe näiteks plaani B. Kahe video kõrvale mahub kõige rohkem 88 fotot."],
        ["Miks läheb järgmine videopaar kallimaks?", "Esimese kahe video tegemisel väheneb võimalik fotode arv sajalt 88-le. Kahe video peale jääb tegemata 12 fotot ehk keskmiselt 6 fotot video kohta. Kahelt videolt neljale liikudes jääb tegemata veel 88 − 64 = 24 fotot. Nüüd maksab lisavideo keskmiselt 12 fotot.\n\nÜks võimalik seletus peitub tööjaotuses. Esimesed videod monteerib kolleeg, kes saab sellega kiiresti hakkama. Kui tema aeg saab täis, peab appi tulema Liis. Liis töötleb sama ajaga palju fotosid, kuid monteerib aeglasemalt. Liisi iga montaažile kulunud tunni tõttu jääb rohkem fotosid tegemata."],
        ["Kuidas lugeda tootmisvõimaluste piiri?", "Märgi paberil rõhtteljele videote ja püstteljele fotode arv. Punkt (2, 88) tähendab kaht videot ja 88 fotot. Märgi ka (0, 100) ja (4, 64). Kui paneksid iga võimaliku videote arvu juurde suurima fotode arvu, saaksid stuudio tootmisvõimaluste piiri. Mida järsemalt piir paremale liikudes langeb, seda rohkem fotosid tuleb ühe lisavideo nimel loovutada.\n\nEsialgne tellimus (2, 80) jääb piirist allapoole. Stuudio jõuaks teha isegi kaheksa fotot rohkem. Kliendi uus soov (4, 80) jääb piirist ülespoole. Nelja video puhul jääks puudu 16 fotot. Liis saab pakkuda tähtaja pikendamist või leppida kokku, millised fotod võivad oodata."]
      ],
      formula: "Lisavideo keskmine alternatiivkulu = tegemata jäävate fotode arv / lisanduvate videote arv",
      example: "Klient saaks kahest lisavideost enda hinnangul 300 eurot tulu. Tema jaoks on iga õigeks ajaks valminud foto väärt 20 eurot. Algsest 80 lubatud fotost jääks hiljaks 16, mille väärtus on 320 eurot. Kui hilinenud fotod kaotavad kogu väärtuse ja muud kulud ei muutu, tasub kliendil jääda esialgse tellimuse juurde. Tema kaotus ületaks võidu 20 euro võrra.",
      trap: "Stuudio võimalik tootmismaht kahaneb 24 foto võrra, aga klient kaotab vaid 16 lubatud fotot. Vahe tuleb kaheksast fotost, mida meeskond oleks algul jõudnud teha lisaks tellimusele.",
      calc: ["Teine stuudio jõuab kolme video kõrvale teha kuni 96 fotot. Kuue video kõrvale jõuab ta teha kuni 51 fotot. Mitu fotot jääb iga lisavideo tõttu keskmiselt tegemata?", 15, "fotot", "Fotode arv väheneb 96 − 51 = 45 võrra ja videoid lisandub 6 − 3 = 3. Ühe lisavideo kohta jääb tegemata keskmiselt 45 / 3 = 15 fotot."],
      quiz: ["Milline muutus võimaldaks stuudiol ületada senist tootmisvõimaluste piiri?", ["Kliendid hakkavad eelistama portreefotosid.", "Seni jõude seisnud töökorras kaamera võetakse uuesti kasutusele.", "Uus töövõte lühendab nii fotode kui ka videote töötlusaega."], 2, "Kiirem töötlus vabastab iga tellimusega aega järgmiseks tööks. Nõudluse taastumine aitab varem vaba aega kasutada, kuid meeskonna suurim võimalik toodang jääb samaks."],
      apply: "Millal saaks Liis anda kliendile rohkem nii fotosid kui ka videoid ilma uut tehnikat ostmata? Too üks näide, kus piir jääb paigale, ja teine, kus see nihkub.",
      model: "Kui eelmisel nädalal telliti vaid üks video ja 50 fotot, mahub sel nädalal kaks videot ja 80 fotot seniste võimaluste piiresse. Kui Liis õpib töötlema terve fotoseeria korraga, võib ta sama ajaga kahe video kõrvale teha juba üle 88 foto. Siis on stuudio võimalused avardunud."
    },
    {
      title: "Mis kasu on kiiremal tegijal tööjaotusest?",
      question: "Liis tõlgib tekste ja lõikab heliklippe kiiremini kui tema kolleeg Karl. Kas Karl saab siiski aidata Liisil aega säästa?",
      parts: [
        ["Kellele anda tõlketöö?", "Stuudio teeb nüüd ka võõrkeelseid tootetutvustusi. Liisil on vaja oma projekti jaoks viit heliklippi. Karlil on vaja teise projekti jaoks tõlkida kaks lehekülge teksti. Kumbki võiks enda osa ise valmis teha. Karl aga pakub, et tema lõikab Liisi viis klippi, kui Liis tõlgib tema kaks lehekülge. Mõlemad saavad võrdselt hea tulemuse. Tabel näitab, kui palju kumbki tunniga valmis jõuab, kui ta teeb ainult üht tööd.",
          [["Tegija", "Lehekülgi tunnis", "Heliklippe tunnis"], ["Liis", "6", "12"], ["Karl", "2", "6"]],
          "Liis tõlgib tunniga kolm korda rohkem lehekülgi ja lõikab kaks korda rohkem klippe kui Karl. Seega on tal mõlemas töös absoluutne eelis."],
        ["Mitu klippi jääb kummalgi tõlkimise tõttu tegemata?", "Liis tõlgib ühe lehekülje 10 minutiga. Sama ajaga jõuaks ta lõigata kaks klippi. Karlil kulub ühe lehekülje peale 30 minutit, mille jooksul ta saaks lõigata kolm klippi. Eelmise tunni mõistet kasutades on lehekülje tõlkimise alternatiivkulu Liisil kaks ja Karlil kolm klippi.\n\nVäiksem alternatiivkulu annab Liisile tõlkimises suhtelise eelise. Vaatame ka vastupidist vahetust. Ühe klipi tegemiseks loobub Liis poole lehekülje tõlkimisest, Karl vaid kolmandikust. Seega on just Karlil suhteline eelis heliklippide tegemises."],
        ["Millise hinnaga oleksid mõlemad nõus?", "Liis kulutab kahe lehekülje tõlkimisele nelja klipi jagu aega. Et vahetusest võita, tahab ta saada üle nelja klipi. Karlil kuluks kahe lehekülje tõlkimisele kuue klipi jagu aega. Et ka tema võidaks, tahab ta ära anda vähem kui kuus klippi.\n\nKarli pakutud viis jääb nelja ja kuue vahele. Mõlema jaoks on vahetus kasulik, kui töötempo püsib ning failide jagamine ja kooskõlastamine aega ei võta. Sama loogika aitab mõista, miks eri tootlikkusega riigid võivad omavahel kaubelda."]
      ],
      formula: "Ühe lehekülje tõlkimise alternatiivkulu klippides = tunnis valmivad klipid / tunnis tõlgitavad leheküljed",
      example: "Kontrollime otsust minutites. Liis lõikaks ise viis klippi 25 minutiga. Kahe lehekülje tõlkimisele kulub tal 20 minutit. Ta võidab 5 minutit. Karl tõlgiks ise kaks lehekülge tunniga. Viie klipi tegemine võtab tal 50 minutit. Ta võidab 10 minutit. Kumbki võidab ühe klipi jagu aega, kuid minutites on võit erinev.",
      trap: "Kui ülesanne küsib lehekülje hinda klippides, peab vastuse ühik olema klippi lehekülje kohta. Jagatis 6 / 12 annab Liisi puhul hoopis poole lehekülje ühe klipi kohta.",
      calc: ["Stuudio teeb päevas kas 8 reklaamteksti või 36 fotot. Mitu fotot jääb ühe reklaamteksti tõttu keskmiselt tegemata, kui töötempo püsib?", 4.5, "fotot", "Üks tekst võtab kaheksandiku päevast. Selle ajaga saaks teha keskmiselt 36 / 8 = 4,5 fotot. Kahe teksti kohta jääks tegemata üheksa fotot."],
      quiz: ["Kaks stuudiot loobuvad kumbki ühe reklaamteksti tegemisel neljast fotost. Töötempo püsib. Kas leidub vahetushind, millest mõlemad võidaksid?", ["Ei, mõlema jaoks on piir neli fotot.", "Jah, kui üks töötab teisest kiiremini.", "Jah, viis fotot teksti eest."], 0, "Viis fotot oleks teksti müüjale soodne, aga ostja saaks ise teksti valmis nelja foto hinnaga. Täpselt nelja puhul ei võidaks kumbki."],
      apply: "Karlil kulub failide kooskõlastamisele veel 20 minutit. Kuidas muutub kummagi ajavõit, kui Liisile lisatööd ei teki?",
      model: "Liis säästab endiselt viis minutit. Karl kulutaks nüüd klippidele ja kooskõlastamisele kokku 70 minutit. Ise tõlkides kuluks tal 60 minutit. Kümneminutilise võidu asemel kaotaks Karl kümme minutit."
    },
    {
      title: "Kas osta veel üks reklaamipind?",
      question: "Liis müüb e-poes oma fotodega postkaardikomplekte. Kaks reklaamipinda on seni end ära tasunud. Kas järgmise kahe eest tasub maksta veel 200 eurot?",
      parts: [
        ["Mida peab üks reklaam tagasi teenima?", "Liisile pakutakse võimalust reklaamida oma postkaarte kahes järjestikuses uudiskirjas. Kumbki reklaamipind maksab 100 eurot. Liis võib osta reklaami esimesse kirja või mõlemasse. Kuidas otsustada, kas see raha tuleb lisamüügist tagasi?\n\nKlient maksab koos saatmisega 15 eurot. Ühe komplekti trükkimine, pakkimine ja saatmine maksab Liisile 6 eurot. Iga tellimusega lisandub seda kulu juurde, seepärast nimetatakse seda muutuvkuluks. Alles jäävat 9 eurot nimetatakse katteks. Sellest saab tasuda reklaami eest. Ühe lisapinna kulu katmiseks jääks 11 uuest tellimusest napiks, sest 11 × 9 = 99 eurot. Kaheteistkümnest piisaks."],
        ["Kuidas ära tunda lisatellimust?", "Kujutle, et kavatsed juba postkaarte tellida. Näed uudiskirjas Liisi reklaami, klõpsad sellel ja ostadki komplekti. Sinu ost läheb reklaami kaudu tehtud ostude hulka, kuigi oleksid ka muidu tellinud. Kuidas saaks Liis teada, kui palju oste lisandus tänu reklaamile?\n\nEsimese uudiskirja väljaandja jagab katseks 2000 lugejat juhuslikult kaheks võrdseks rühmaks. Vaid ühe rühma kirja lisab ta Liisi reklaami. Kõik muu jääb samaks. Nädala lõpuks tuleb sellest rühmast 54 tellimust ja teisest 40. Vahe on 14 tellimust. Kasutame seda esialgse hinnanguna sama suure, tuhande inimeseni jõudva lisapinna kohta."],
        ["Miks otsustada ühe pinna kaupa?", "Kolmanda pinna hinnanguline piirkasu ehk järgmise pinna toodud lisakate on 14 × 9 = 126 eurot. Selle piirkulu ehk lisanduv kulu on 100 eurot, kui ühtegi muud kulu juurde ei tule. Kasum suureneks seega 26 euro võrra.\n\nNeljanda pinna puhul jõuaks Liis osaliselt inimesteni, kes postkaarte juba nägid. Oletame, et eraldi katses saadi nelja pinnaga kaheksa tellimust rohkem kui kolmega. Neljanda pinna lisakate oleks siis vaid 72 eurot. Liisil tasuks praeguste hinnangute põhjal osta juurde kolmas pind ja neljandast loobuda. Sellist kõrvutiste valikute võrdlemist nimetatakse piiranalüüsiks."]
      ],
      formula: "Kasumi muutus = lisatellimuste arv × kate ühelt tellimuselt − reklaami lisakulu",
      example: "Kui Liis ostaks mõlemad pinnad korraga, saaks ta juurde hinnanguliselt 14 + 8 = 22 tellimust. Nendest jääks 22 × 9 = 198 eurot katet. Kahe pinna eest maksaks ta 200 eurot. Kasum oleks kahe senise pinnaga võrreldes 2 eurot väiksem ja kolme pinnaga võrreldes 28 eurot väiksem.",
      trap: "Ühe nädala katsetulemus võib juhuslikult kõikuda. Kui kolmas pind tooks 14 asemel vaid 11 lisatellimust, kaotaks Liis juba ühe euro. Valimi suuruse ja tulemuse ebakindluse juurde jõuame kaheksandas tunnis.",
      calc: ["Teise toote reklaam maksab 135 eurot. See annaks juurde 25 tellimust, igaühe müügihind on 20 eurot ning kauba ja tarne kulu 13 eurot. Mitme euro võrra kasum muutuks?", 40, "€", "Ühelt tellimuselt jääb 20 − 13 = 7 eurot. Kõigilt uutelt tellimustelt kokku jääb 175 eurot. Pärast reklaami eest tasumist suureneb kasum 40 eurot."],
      quiz: ["Millal võiks esimesest kahjumlikust pinnast loobudes jääda märkamata tulus võimalus?", ["Iga järgmine pind toob vähem juurde ja maksab sama palju.", "Kaks uut reklaami võimendavad teineteist tugevasti.", "Varasemate reklaamide kujundus on juba makstud."], 1, "Esimene reklaam võib toodet tutvustada ja teine näidata, kust seda osta. Kui nad töötavad hästi just koos, tuleb arvutada ka kahe pinna ühine tulemus."],
      apply: "Aprillis hakkab Liis katsetama ka videoreklaame. Ta näeb, et ostuga lõpeb väiksem osa e-poe külastustest. Kas võid sellest järeldada, et videoreklaam ebaõnnestus? Mida uuriksid kõigepealt?",
      model: "Vaataksin, kui palju tuli külastusi juurde ja kas lisandunud ostude kate õigustas kulu. Uuriksin ka, kust uued külastused tulid. Järgmises tunnis näed, kuidas saab ostuga lõppenud külastuste osakaal kogu poes langeda, kuigi nii telefonis kui ka arvutis ostetakse sagedamini."
    }
  ]
},
{
  id: "mikro",
  title: "Hinnad, nõudlus ja tarbija valik",
  goal: "Oskad leida turutasakaalu, hinnata hinnamuutuse mõju käibele ning selgitada, kuidas ostjad ja müüjad jagavad maksukoormust.",
  reading: [
    ["OpenStax 3.1 · Nõudlus, pakkumine ja turutasakaal", "https://openstax.org/books/principles-economics-3e/pages/3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services"],
    ["OpenStax 5.1 · Hinnaelastsus", "https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply"],
    ["OpenStax 6.1 · Tarbija valik", "https://openstax.org/books/principles-economics-3e/pages/6-1-consumption-choices"],
    ["OpenStax 3.5 · Turu tõhusus", "https://openstax.org/books/principles-economics-3e/pages/3-5-demand-supply-and-efficiency"],
    ["OpenStax 5.3 · Elastsus ja maksukoormus", "https://openstax.org/books/principles-economics-3e/pages/5-3-elasticity-and-pricing"]
  ],
  lessons: [
    {
      title: "Kuidas turg leiab hinna?",
      question: "Miks võib menuka reklaamikampaania järel tõusta hind ka müüjatel, kes reklaami ei ostnud?",
      parts: [
        ["Kaks plaani ühe hinna juures", "Nõudluskõver näitab, kui palju ostjad eri hindadega kindla aja jooksul osta soovivad ja suudavad. Pakkumiskõver kirjeldab samal turul müüjate plaane. Tähistame ühe ühiku hinna tähega P ning perioodi kogused tähistega Qd ja Qs."],
        ["Tasakaalu taastav surve", "Kui ostusoove on rohkem kui kaupa, tekib puudujääk. Vabalt kujuneva hinnaga konkurentsiturul annab see müüjaile võimaluse hinda tõsta. Kõrgem hind vähendab tavaliselt soovitud ostukogust ja suurendab pakutavat kogust, kuni plaanid ühtivad."],
        ["Liikumine ja nihe", "Kauba enda hinna muutus viib uude punkti samal nõudluskõveral. Kui reklaam kasvatab kogu tooterühma populaarsust, soovitakse iga hinna juures osta rohkem ja nõudluskõver nihkub paremale. Kasvava pakkumiskõvera korral tõusevad siis nii tasakaaluhind kui ka müügikogus."]
      ],
      formula: "Tasakaalus Qd(P) = Qs(P)",
      example: "Lillede päevane nõudlus on Qd = 120 − 4P ja pakkumine Qs = 20 + P. Võrdsustades saad 100 = 5P, seega P = 20 eurot ja Q = 40 kimpu. Kui hind oleks 18 eurot, soovitaks osta 48 kimpu ja pakutaks 38. Puudu jääks 10 kimpu.",
      trap: "Ühe kaubamärgi edu võib tulla konkurentide arvelt. Kogu turu nõudluse kasvu hindamiseks on vaja andmeid ka teiste müüjate kohta.",
      calc: ["Nädalane nõudlus on Qd = 150 − 3P ja pakkumine Qs = 30 + 2P. Mitu eurot on tasakaaluhind?", 24, "€", "Võrrandist 150 − 3P = 30 + 2P saad 120 = 5P ja P = 24. Mõlemad pooled kavandavad siis 78 ühikut."],
      quiz: ["Mis juhtub, kui tootmise piirkulu suureneb igal tootmismahul ja nõudlus püsib? Eelda langevat nõudlus- ja tõusvat pakkumiskõverat.", ["Hind langeb ja kogus kasvab.", "Hind ja kogus kasvavad.", "Hind tõuseb ja kogus kahaneb."], 2, "Sama hinna juures tasub pakkuda vähem. Uus tasakaal jääb nõudluskõveral kõrgema hinna ja väiksema koguse juurde."],
      apply: "Laat müüs tänavu rohkem lilli kõrgema keskmise hinnaga. Kas see tõestab, et reklaam töötas?",
      model: "Tulemus sobib nõudluse kasvuga, kuid samamoodi võis mõjuda lähedal toimunud lõpuaktus. Võrdleksin sarnaseid reklaamiga ja reklaamita turge ning kontrolliksin, kas müüdi samasuguseid kimpe."
    },
    {
      title: "Hinnaelastsus ja kampaania käive",
      question: "Kui palju peab müügimaht suurenema, et allahindlus kasvataks käivet?",
      parts: [
        ["Võrdle suhtelisi muutusi", "Nõudluse hinnaelastsus mõõdab, kui tugevasti muutub ostukogus hinna muutudes, kui muu jääb samaks. Mõõtühikud taanduvad, sest võrdled protsentuaalseid muutusi. Kasutame siin elastsuse absoluutväärtust, nii et vastus on positiivne või null."],
        ["Kasuta keskpunkti", "Kahe hinna võrdlemisel jaga hinnavahe vana ja uue hinna aritmeetilise keskmisega. Arvuta samamoodi koguse suhteline muutus ning jaga see hinna suhtelise muutusega. Nii saad sama suuruse sõltumata sellest, kumba olukorda nimetad alguseks."],
        ["Seo tundlikkus käibega", "Käive on hinna ja koguse korrutis. Langeva nõudluskõvera korral kasvatab hinnaalandus käivet siis, kui keskpunkti meetodil leitud elastsus ületab üht. Sel juhul nimetatakse nõudlust elastseks. Alla ühe jääva elastsuse korral käive kahaneb ja täpselt ühe korral püsib sama."]
      ],
      formula: "|E| = |(ΔQ / keskmine Q) / (ΔP / keskmine P)|",
      example: "Piletihind langeb 22 eurolt 18-le ning ostude arv kasvab 80-lt 120-le. Koguse muutus on 40 / 100 = 40% ja hinna muutus −4 / 20 = −20%. Elastsuse absoluutväärtus on 2. Käive kasvab 1760 eurolt 2160-le.",
      trap: "Lisamüük nõuab sageli lisakulutusi. Suurema käibega kampaania võib jätta ettevõttele varasemast vähem kasumit.",
      calc: ["Hind tõuseb 9 eurolt 11-le, ostukogus langeb 115-lt 85-le. Leia keskpunkti meetodil nõudluse hinnaelastsuse absoluutväärtus.", 1.5, "korda", "Keskmine kogus on 100 ja keskmine hind 10. Elastsus on |(−30 / 100) / (2 / 10)| = 1,5."],
      quiz: ["Millise ostjarühma soodustus suurendaks eeldatavalt selle rühma käivet, kui rühmad üksteist ei mõjuta?", ["Elastsus on 1,7.", "Elastsus on 0,6.", "Elastsus on täpselt 1."], 0, "Elastsuse 1,7 puhul on ostukoguse suhteline kasv suurem kui hinna suhteline langus."],
      apply: "Suve alguses langetas jäätisekohvik hinda ja läbimüük kahekordistus. Kuidas saaks hinna mõju ilmast eristada?",
      model: "Jagaksin võrreldavad müügikohad juhuslikult kahte rühma ja muudaksin samadel päevadel hinda ühes rühmas. Mõõdaksin mõlemas koguseid ja ilma. Nii saab hinnata, kui palju oleks müük kasvanud ka vana hinnaga."
    },
    {
      title: "Eelarvepiir ja tarbija optimum",
      question: "Kuidas otsustada, kas viimane euro kulutada puuviljale või pähklitele?",
      parts: [
        ["Millised ostukorvid on jõukohased?", "Olgu x ja y kahe kauba kogused, nende ühikuhinnad pₓ ja pᵧ ning eelarve M. Kahe koguse maksumus kokku saab olla kõige rohkem M. Eelarvesirgel on kogu raha kasutatud ja üks täiendav x nõuab pₓ / pᵧ ühikust y loobumist."],
        ["Kasulikkus annab eelistusjärjestuse", "Kasulikkusfunktsioon U omistab eelistatumale ostukorvile suurema arvu. Piirkasulikkus MU näitab, kui kiiresti kasulikkus ühe kauba kogust veidi suurendades kasvab. Jagades selle hinnaga, saad võrrelda järgmisest eurost saadavat kasu eri kaupade puhul."],
        ["Leia parim jaotus", "Kui ostad mõlemat kaupa ja üks annab viimase euro eest rohkem kasu, tasub veidi raha selle kasuks ümber paigutada. Jagatavate kaupade ja sujuvate kumerate eelistuste korral on siselahendis need suhted võrdsed. Kui U = xy, siis x suurendamine sammu Δx võrra lisab kasulikkust y × Δx. Seega MUₓ = y ja samal viisil MUᵧ = x. Seosest y / pₓ = x / pᵧ saad pₓx = pᵧy. Kummalegi kulub pool rahast."]
      ],
      formula: "pₓx + pᵧy = M  ja  MUₓ / pₓ = MUᵧ / pᵧ",
      example: "Puuviljakilo maksab 3 ja pähklikilo 12 eurot. Kui eelarve on 24 eurot ja U = xy, läheb mõlemale 12 eurot. Ostukorvi kuulub 4 kg puuvilju ja 1 kg pähkleid. Kontrolliks on 1 / 3 ja 4 / 12 võrdsed.",
      trap: "Pooleks jagamine tuleneb selle näite eelistustest. Kui üks kaup on igas jõukohases korvis euro kohta parem, võib optimaalne teise kauba kogus olla null.",
      calc: ["Olgu U = xy, eelarve 60 eurot, x hind 5 ja y hind 10 eurot kilo kohta. Mitu kilo x-i sisaldab parim ostukorv?", 6, "kg", "Kummalegi kaubale kulub 30 eurot. Kogused on x = 30 / 5 = 6 ja y = 30 / 10 = 3."],
      quiz: ["Mida teeb eelarvesirge, kui ainult x odavneb? Horisontaalteljel on x.", ["Mõlemad teljelõigud suurenevad.", "Sirge jääb paigale.", "Suurim jõukohane x kasvab, suurim y jääb samaks."], 2, "Sama raha eest saab rohkem x-i. Kui kogu raha kulub y-le, pole x-i hinnal tähtsust."],
      apply: "Miks võib pähklite sooduskupong olla tarbijale vähem väärt kui sama suur rahaline kingitus?",
      model: "Kupongi saab kasutada ainult ühe kauba ostuks. Kui tarbija eelistaks osa summast kulutada puuviljale, annab raha talle parema valiku. Piisavalt suure plaanitud pähkliostu korral võib kupongi väärtus võrduda rahaga."
    },
    {
      title: "Tehingukasu ja maksukoormus",
      question: "Kui müüja kannab iga pileti pealt maksu riigile, siis kui suure osa maksust kannab pileti ostja?",
      parts: [
        ["Mõõda tehingu kasu", "Tarbija hinnavõit ehk tarbija ülejääk ühe ühiku ostul on tema suurima maksevalmiduse ja ostuhinna vahe. Tootja hinnavõit ehk tootja ülejääk on saadud hinna ja ühiku pakkumiseks vajaliku vähima tasu vahe. Kogukasumi leidmisel tuleb tootja ülejäägist maha arvata ka püsikulud. Mõlemad võidud kokku näitavad, kui palju väärtust tehing osapooltele loob."],
        ["Jälgi kahte hinda", "Ühikumaks t tekitab vahe ostja makstava hinna Pₒ ja müüjale jääva hinna Pₘ vahele. Võrdle mõlemat maksueelse hinnaga. Suurema osa koormusest kannab üldjuhul vähem elastne turupool, sest tal on keerulisem kogust muutes maksust pääseda."],
        ["Mis saab kogukasust?", "Ühiskonna arvestuses liida hinnavõitudele maksutulu. Eeldame algul maksudeta konkurentsiturgu, kus välismõjud ja maksu kogumise kulud puuduvad. Ära jäävate tehingute kaotatud kasu nimetatakse heaolu puhaskaoks. Sirgjooneliste nõudlus- ja pakkumiskõverate korral on kaotatud kasu kolmnurga pindala, mille kõrgus on maks ja alus koguse vähenemine."]
      ],
      formula: "Pₒ − Pₘ = t  ja  puhaskadu = t × (Q₀ − Q₁) / 2",
      example: "Pileti hind oli 15 eurot. Pärast 4-eurost maksu maksab ostja 18 ja müüjale jääb 14 eurot. Ostja kanda jäi 3 eurot ja müüja kanda 1 euro. Müük langes 100-lt 80-le. Lineaarse nõudluse ja pakkumise korral on puhaskadu 4 × 20 / 2 = 40 eurot ja maksutulu 320 eurot.",
      trap: "Maksutulu ja puhaskao liitmine hindaks ühiskonna kaotust üle. Maksutulu saab avalike ülesannete täitmiseks kasutada.",
      calc: ["Ühikumaks on 6 eurot ja müük langeb 90 ühikult 72-le. Leia heaolu puhaskadu sirgjooneliste kõverate ja välismõjudeta konkurentsituru korral.", 54, "€", "Ära jääb 18 tehingut. Nende keskmine kaotatud kasu on pool maksust ehk 3 eurot. Puhaskadu on 18 × 3 = 54 eurot."],
      quiz: ["Pakkumine reageerib hinnale tugevalt, nõudlus väga vähe. Kes kannab tavaliselt suurema osa väikesest ühikumaksust?", ["Müüjad, sest nemad koguvad maksu.", "Ostjad, sest neil on raske ostukogust vähendada.", "Koormus jaguneb alati pooleks."], 1, "Tugevalt reageerivad müüjad vähendaksid pakkumist juba väikese netohinna languse korral. Tasakaalus muutub seetõttu rohkem ostuhind."],
      apply: "Müüja kuulutab, et ta tasub uue maksu täielikult ise. Milliseid hindu võrdleksid väite hindamiseks?",
      model: "Võrdleksin ostja lõpphinda ja müüjale pärast maksu jäävat summat hindadega, mis tõenäoliselt kehtiksid samal ajal maksuta. Arvestaksin ka samal ajal muutunud sisendihindade ja allahindlustega."
    }
  ]
},
{
  id: "turud",
  title: "Ettevõte, konkurents ja teave",
  goal: "Oskad põhjendada tootmismahtu ja hinnastamist eri turustruktuurides ning hinnata, kuidas konkurentide valikud ja varjatud teave muudavad tulemust.",
  reading: [
    ["OpenStax 8.2 · Konkurents ja ettevõtte toodang", "https://openstax.org/books/principles-economics-3e/pages/8-2-how-perfectly-competitive-firms-make-output-decisions"],
    ["OpenStax 9.2 · Monopoli kogus ja hind", "https://openstax.org/books/principles-economics-3e/pages/9-2-how-a-profit-maximizing-monopoly-chooses-output-and-price"],
    ["OpenStax 10.2 · Oligopol ja mänguteooria", "https://openstax.org/books/principles-economics-3e/pages/10-2-oligopoly"],
    ["OpenStax 16.1 · Asümmeetriline teave", "https://openstax.org/books/principles-economics-3e/pages/16-1-the-problem-of-imperfect-information-and-asymmetric-information"]
  ],
  lessons: [
    {
      title: "Toota või ajutiselt peatuda?",
      question: "Kuidas saab kahjumiga tegutsev pagarikoda ühe päeva kauem avatuna püsides oma kahjumit vähendada?",
      parts: [
        ["Jaga kulud otsuse järgi", "Lühikese aja jooksul tuleb mõni kulu kanda ka siis, kui toodang on null. Selline püsikulu F võib olla näiteks juba sõlmitud rendilepingu päevatasu. Muutuvkulu VC sõltub toodangust Q ja hõlmab muu hulgas jahu ning ahju kütmist."],
        ["Leia parim kogus", "Täieliku konkurentsi mudelis võtab väike müüja turuhinda P etteantuna. Järgmine müüdud ühik lisab tulule täpselt P. Kui piirkulu MC ehk järgmise ühiku lisakulu kasvab, tasub jätkata seni, kuni järgmine ühik maksaks saadavast hinnast rohkem."],
        ["Võrdle tootmist ja pausi", "Parima positiivse koguse juures võrdle kogutulu muutuvkuluga. Kui avamisel muid kulusid ei teki, võrdle hinda keskmise muutuvkuluga VC / Q. Kõrgem hind jätab raha ka vältimatu püsikulu katteks. Võrdsuse korral annavad tootmine ja paus sama tulemuse. Pikemas vaates saab ka ruumidest loobuda ja siis tuleb hinnata kõiki kulusid koos omaniku aja alternatiivkuluga."]
      ],
      formula: "Kasum = P × Q − VC − F  ja  pausil kasum = −F",
      example: "Päeva parim kogus on 100 saia hinnaga 2 eurot. Muutuvkulu on 150 ja vältimatu rent 80 eurot. Tootes on tulemus 200 − 150 − 80 = −30 eurot. Suletud uste korral oleks tulemus −80 eurot. Avamine vähendab kahjumit 50 euro võrra.",
      trap: "Keskmine kogukulu sisaldab ka renti. Kui hind jääb sellest allapoole, on ettevõte kahjumis, kuid kohene sulgemine võib kahjumit veel suurendada.",
      calc: ["Parim päevatoodang on 60 ühikut hinnaga 5 eurot. Muutuvkulu on 245 ja vältimatu püsikulu 90 eurot. Mitu eurot annab tootmine päevase pausiga võrreldes juurde?", 55, "€", "Tulu on 60 × 5 = 300 eurot. Mõlemal juhul makstav 90 eurot taandub võrdlusest välja. Tootmise eelis on 300 − 245 = 55 eurot."],
      quiz: ["Millal tasub tootmine päevaks peatada, kui seiskamine ja taaskäivitamine on tasuta?", ["Kui ühegi positiivse koguse tulu ei kata muutuvkulu.", "Kui rent on suurem kui päevakasum.", "Kui keskmine kogukulu ületab hinda ühe sendi võrra."], 0, "Sel juhul kasvataks iga positiivne tootmismaht vältimatule püsikulule lisanduvat kahjumit."],
      apply: "Pagarikoda saab homseks pinna teisele ettevõttele välja rentida. Kuidas muudab see avamisotsust?",
      model: "Avades loobub pagarikoda võimalikust renditulust. Võrdleksin tootmisest pärast muutuvkulusid alles jäävat summat väljarentimise puhastuluga. Varem mõlemale valikule ühine rendimakse taandub endiselt välja."
    },
    {
      title: "Monopoli hind ja piirtulu",
      question: "Miks võib saali ainus piletimüüja jätta osa kohtadest teadlikult tühjaks?",
      parts: [
        ["Ostjad seavad hinnale piiri", "Monopol on asjakohasel turul ainus müüja ja uute pakkujate sisenemist piirab mõni takistus. Kui kõigile kehtib sama hind, saab ettevõte tavaliselt müüa rohkem üksnes madalama hinnaga. Pöördnõudlus P(Q) näitab, mis hinnaga ostjad koguse Q ära ostaksid."],
        ["Üks lisamüük muudab kogu käivet", "Piirtulu MR mõõdab kogutulu muutust toodangu väikese kasvu korral. Madalam hind kehtib ka varasematele ühikutele, seetõttu jääb piirtulu hinnast väiksemaks. Kui P = a − bQ, näitab a kõrgeimat nõudlushinda ja b > 0 hinna langust ühe lisaühiku kohta. Käive on PQ = aQ − bQ². Selle tuletis on a − 2bQ, sest Q² tuletis on 2Q."],
        ["Esmalt kogus, siis hind", "Käsitle kogust pidevana ja eelda püsivat piirkulu MC ning positiivset siselahendit. Kuni piirtulu ületab piirkulu, suurendab lisamüük kasumit. Leia kogus võrrandist MR = MC ja loe selle koguse hind pöördnõudlusest."]
      ],
      formula: "P = a − bQ  →  MR = a − 2bQ  →  Q* = (a − MC) / (2b)",
      example: "Piletite pöördnõudlus on P = 80 − 2Q ja lisakülastaja kulu 8 eurot. Võrrand 80 − 4Q = 8 annab 18 külastajat. Hind on 80 − 2 × 18 = 44 eurot. Kui müüa 19 piletit hinnaga 42, kerkib käive vaid 6 eurot ja kasum väheneb 2 eurot.",
      trap: "Kui kasutad piirtulukõverat hinna leidmiseks, saad siin ekslikult hinnaks 8 eurot. Ostjate maksevalmidust kirjeldab nõudluskõver.",
      calc: ["Pöördnõudlus on P = 100 − 2Q ja piirkulu 20 eurot. Milline ühtne hind maksimeerib kasumit, kui mahupiirang puudub?", 60, "€", "Piirtulu on 100 − 4Q. Võrdsustades selle 20-ga saad Q = 20. Ostjad maksavad siis 100 − 2 × 20 = 60 eurot."],
      quiz: ["Miks jääb madalama ühtse hinnaga teenitud piirtulu hinnast väiksemaks?", ["Püsikulu kasvab iga kliendiga.", "Kõik ostjad maksavad täpselt oma maksimaalse maksevalmiduse.", "Hinnaalandus vähendab tulu ka varem müüdavaks osutunud ühikutelt."], 2, "Lisanduva ostja maksele vastandub väiksem laekumine kõigilt neilt, kes oleksid ostnud ka senise hinnaga."],
      apply: "Piletimüüja kaalub üliõpilashinda. Mis määrab, kas selle abil saab tühje kohti kasumlikult täita?",
      model: "Hindaksin tudengite hinnatundlikkust ja uute ostjate arvu. Lisanduvast kattest lahutaksin seniste ostjate odavamale piletile ülemineku tõttu saamata jääva tulu ning soodusõiguse kontrolli kulu."
    },
    {
      title: "Mänguteooria ja kampaaniavõistlus",
      question: "Miks võivad mõlemad konkureerivad poed osta reklaami, kuigi kumbki teeniks rohkem, kui mõlemad kampaaniast loobuksid?",
      parts: [
        ["Kirjelda mängu", "Strateegilises olukorras sõltub sinu tulemus ka kellegi teise otsusest. Ühekordses samaaegses mängus teeb kumbki pood valiku teise otsust nägemata. Kirjuta iga valikupaari juurde mõlema poe kasum pärast reklaamikulu."],
        ["Leia parim vastus", "Hoia teise poe valik mõttes paigal ja võrdle oma kahte võimalikku kasumit. Seejärel tee sama teise poe ülejäänud valiku korral. Kui üks tegevus annab vastase igal valikul rangelt suurema kasumi, on see rangelt domineeriv strateegia."],
        ["Kontrolli tasakaalu", "Nashi tasakaalus on mõlema mängija valik parim vastus teise valikule. Üksinda strateegiat muutes ei saa kumbki oma tulemust parandada. Tasakaal võib siiski anda mõlemale väiksema kasumi kui mõni teine valikupaar."]
      ],
      formula: "Ühepoolse muutuse võit = uus kasum − senine kasum, kui konkurendi valik jääb samaks",
      example: "Reklaamita teenivad mõlemad 90 eurot. Ainsana reklaamiv pood teenib 120 ja teine 40 eurot. Kui reklaamivad mõlemad, teenib kumbki 60 eurot. Teise loobumisel annab reklaam juurde 120 − 90 = 30 eurot ja reklaamimisel 60 − 40 = 20 eurot. Tasakaalus reklaamivad mõlemad.",
      trap: "Võrdlus 90 ja 60 vahel muudab korraga mõlema poe käitumist. Nashi tasakaalu kontrollimisel muuda ainult ühe poe valikut korraga.",
      calc: ["Mõlemad poed pakuvad tasuta tarnet ning teenivad kumbki 74 eurot. Üksinda tasulisele tarnele üle minnes teeniks pood 53 eurot. Mitu eurot kaotaks ta ühepoolselt valikut muutes?", 21, "€", "Konkurent jätkab tasuta tarnega. Muutust tegeva poe kasum väheneb 74 − 53 = 21 euro võrra."],
      quiz: ["Mida saab järeldada, kui kumbki mängija ei võida üksi oma valikut muutes?", ["Mängijate kogukasum on võimalikult suur.", "Valikupaar on Nashi tasakaal.", "Mõlemal on rangelt domineeriv strateegia."], 1, "Tasakaaluks piisab, et valikud sobivad teineteisega. Domineerimine nõuaks võrdlust vastase kõigi võimalike valikute puhul."],
      apply: "Näite reklaamipind kallineb 25 eurot iga reklaamiva poe kohta. Kuidas muutuvad poe parimad vastused, kui muu jääb samaks?",
      model: "Kui teine loobub, annab reklaam 120 − 25 = 95 eurot ja loobumine 90. Kui teine reklaamib, annab reklaam 60 − 25 = 35 ja loobumine 40. Nüüd on kaks puhastes strateegiates tasakaalu, kummaski reklaamib ainult üks pood."
    },
    {
      title: "Kvaliteet ja varjatud teave",
      question: "Miks võivad head kasutatud kaamerad müügiportaalist kaduda, kuigi ostjad oleksid valmis nende eest heldelt maksma?",
      parts: [
        ["Müüja teab rohkem", "Asümmeetrilise teabe korral teab üks pool tehingu seisukohalt midagi olulist, mida teine ei tea. Kui ostja ei erista korras kaamerat vigasest, peab ta hindama mõlema võimaluse tõenäosust. Riskineutraalse ostja suurim pakkumine võrdub tema jaoks kaamera oodatava väärtusega."],
        ["Hind muudab pakutavat valikut", "Kui keskmisel kvaliteedil põhinev pakkumine on hea kaamera omanikule liiga väike, võib ta müügist loobuda. Alles jäävate kaamerate keskmine kvaliteet langeb ja ostjad alandavad pakkumisi. Sellist tehingueelsest varjatud omadusest tingitud valikut nimetatakse ebasoodsaks valikuks."],
        ["Millist lubadust uskuda?", "Garantii võib anda kvaliteedi kohta usutava signaali, kui rikkis seadme müüjal läheks lubaduse täitmine kalliks. Ostja võib ka ise nõuda sõltumatut kontrolli. Kui pärast lepingu sõlmimist muutub raskesti jälgitav käitumine, näiteks ostja hoiab kindlustatud kaamerat hooletumalt, räägime moraaliriskist."]
      ],
      formula: "Oodatav väärtus = p × hea kaamera väärtus + (1 − p) × vigase kaamera väärtus",
      example: "Ostja hindab korras kaamera väärtuseks 500 ja vigase väärtuseks 100 eurot. Kui 75% seadmetest on korras, on hinnalagi 0,75 × 500 + 0,25 × 100 = 400 eurot. Kui kõigi korras kaamerate omanikud küsivad vähemalt 420 eurot, jäävad need seadmed müümata. Vigaste kaamerate eest pakutakse kuni 100 eurot. Tehinguid jääb alles vaid siis, kui mõni omanik on selle hinnaga nõus.",
      trap: "Esialgne kvaliteedijaotus võib pärast hinnapakkumist muutuda. Kontrolli, millised müüjad on selle hinnaga tegelikult nõus müüma.",
      calc: ["Veatu seade on ostjale väärt 800 ja vigane 200 eurot. Veatu seadme tõenäosus on 60%. Milline on riskineutraalse ostja suurim pakkumine enne kontrolli?", 560, "€", "Vigase seadme tõenäosus on 40%. Kaalutud väärtus on 0,6 × 800 + 0,4 × 200 = 560 eurot."],
      quiz: ["Milline olukord kirjeldab moraaliriski?", ["Pärast kindlustamist jätab omanik ratta sagedamini lukustamata.", "Müüja teab enne müüki raami praost rohkem.", "Ostja nõuab enne ostu tehniku arvamust."], 0, "Kindlustus muudab tehingujärgset käitumist. Varem teada olnud pragu on varjatud omadus."],
      apply: "Millal võiks väide „kontrollitud kvaliteet“ anda turunduses ostjale sisulist teavet?",
      model: "Otsiksin sõltumatu kontrollija nime, avalikke kriteeriume ja konkreetse seadmega seotud protokolli. Kui nõuetele mittevastavat toodet on kulukas samamoodi sertifitseerida, aitab märgis kvaliteediklasse eristada."
    }
  ]
},
{
  id: "avalik",
  title: "Avalik majandus ja heaolu",
  goal: "Oskad arvestada kõrvaliste inimeste kasu ja kahju, analüüsida tulude jaotust ning võrrelda avalikku projekti olukorraga, kus projekt jääks tegemata.",
  reading: [
    ["OpenStax 12.3 · Keskkonnapoliitika majanduslikud vahendid", "https://openstax.org/books/principles-economics-3e/pages/12-3-market-oriented-environmental-tools"],
    ["OpenStax 13.3 · Avalikud hüvised", "https://openstax.org/books/principles-economics-3e/pages/13-3-public-goods"],
    ["OpenStax 15.4 · Sissetulekute ebavõrdsus", "https://openstax.org/books/principles-economics-3e/pages/15-4-income-inequality-measurement-and-causes"],
    ["OpenStax 15.5 · Ümberjaotuspoliitika", "https://openstax.org/books/principles-economics-3e/pages/15-5-government-policies-to-reduce-income-inequality"],
    ["MIT OpenCourseWare · Avaliku projekti tasuvusanalüüs", "https://ocw.mit.edu/courses/14-41-public-finance-and-public-policy-fall-2024/pages/lecture-6-costbenefit-analysis/"]
  ],
  lessons: [
    {
      title: "Välismõju ja Pigou maks",
      question: "Öine kiirtarne sobib nii ostjale kui ka müüjale. Kui palju kaalub nende tehingus naabri kaotatud uni?",
      parts: [
        ["Too kõrvalised inimesed arvestusse", "Välismõju tekib siis, kui tegevus mõjutab tehingust väljapoole jäävate inimeste heaolu ning see mõju jääb otsustajal hinnas arvestamata. Kuller maksab kütuse eest. Vaiksel tänaval ärkavate elanike ebamugavus võib jääda tema kuludest välja."],
        ["Leia ühiskonna piirkulu", "Ühe lisasõidu ühiskondlik piirkulu koosneb ettevõtte enda piirkulust ja kõigile teistele tekitatud lisakahjust. Kui sõitude arvu mõõta pideva keskmisena, annab kahaneva piirkasu ja kasvava piirkulu lõikepunkt tõhusa mahu. Üksikute sõitude puhul võrdle iga lisasõidu kasu ja kulu. Arvestamata kahju tõttu võib vaba konkurentsi korral sündida liiga palju öiseid tehinguid."],
        ["Seo maks kahju põhjustajaga", "Pigou maksu siht on panna otsustaja arvestama lisakahju. Ideaalses mudelis võrdub ühikumaks tõhusa koguse juures tekkiva välise piirkahjuga. Kui müra sõltub ajast ja sõidukist, saab täpsem maks soodustada ühtaegu vaiksemat tehnikat ja tarnete ümberajastamist."]
      ],
      formula: "Ühiskondlik piirkulu = erapiirkulu + väline piirkahju",
      example: "Järgmise tarne väärtus ostjale on 12 eurot ja ettevõtte lisakulu 9 eurot. Kümne naabri unehäire kahju on igaühel 0,50 eurot. Ühiskonna lisakulu on 9 + 10 × 0,50 = 14 eurot. Püsiva 5-eurose väliskahju korral jätaks sama suur maks selle tarne ära.",
      trap: "Kogu senise kahju jagamine sõitude arvuga annab keskmise kahju. Viimase sõidu kahju võib olla suurem, eriti kui tänav on juba üle koormatud.",
      calc: ["Tõhusa mahu juures häirib lisasõit 24 inimest, igaühe hinnanguline kahju on 0,25 eurot. Muud välismõjud puuduvad. Kui suur on Pigou maks sõidu kohta?", 6, "€", "Liida kõigi mõjutatud inimeste lisakahju. Tulemuseks on 24 × 0,25 = 6 eurot."],
      quiz: ["Millal ülehindaks sõidupõhine ühtne müramaks mõne tarne kahju?", ["Kui iga sõit põhjustab täpselt sama kahju.", "Kui vaikse sõiduki kahju jääb maksust väiksemaks.", "Kui kõik sõidukid häirivad oodatust rohkem inimesi."], 1, "Ühtne maks annab väiksema müraga sõidukile liiga nõrga eelise võrreldes valju sõidukiga."],
      apply: "Toidupood pakub tasuta öist tarnet. Kuidas hindaksid kampaania mõju naabruskonnale?",
      model: "Mõõdaksin lisandunud sõitude arvu, kellaaegu ja mürataset ning võrdleksin sarnase kampaaniata piirkonnaga. Arvestaksin ka ära jäänud päevaseid sõite, sest osa ostjaid võis muuta ainult tarneaega."
    },
    {
      title: "Avalikud hüvised ja tasuta kaasasõit",
      question: "Miks võib küla üleujutushoiatus jääda rahastamata isegi siis, kui sellest saadav kasu ületab kulu?",
      parts: [
        ["Esita kaks küsimust", "Kas ühe inimese kasutus vähendab teiste võimalust sama hüvist kasutada? Kas maksmata jätnud inimest on võimalik mõistliku kuluga kasutusest kõrvale jätta? Puhta avaliku hüvise puhul on vastus mõlemale küsimusele eitav. Sama sireeni kuulevad korraga kõik lähedal viibijad."],
        ["Miks vabatahtlikku raha napib?", "Kui hoiatus jõuab inimeseni ka tema panuseta, võib tal olla kasulik loota teiste maksetele. Seda nimetatakse tasuta kaasasõitja probleemiks. Väike annetuste summa võib seetõttu anda hüvise tegelikust väärtusest eksitava pildi."],
        ["Liida sama ühiku väärtused", "Eraostu puhul saab igaüks valida oma koguse. Ühist häiresüsteemi parandades saavad kõik ühe ja sama lisaminuti jagu varasemat hoiatust. Liida inimeste suurimad maksevalmidused just selle lisaminuti eest ja võrdle summat paranduse lisakuluga."]
      ],
      formula: "Ühise lisaühiku piirkasu = kõigi kasutajate maksevalmiduste summa selle ühiku eest",
      example: "Kolme talu jaoks on üks lisaminut hoiatusaega väärt vastavalt 40, 35 ja 25 eurot aastas. Kokku on kasu 100 eurot. Kui hooldus kallineb 80 euro võrra aastas, on puhaskasu 20 eurot. Ükski talu ei sooviks siiski üksi kogu arvet tasuda.",
      trap: "Ka maksudest tasutud hüvis võib olla erahüvis. Ühe õpilase söödud koolilõunat ei saa teine õpilane enam süüa.",
      calc: ["Ühe lisasireeni aastane väärtus on neljale majapidamisele vastavalt 30, 45, 50 ja 25 eurot. Aastane lisakulu on 115 eurot. Kui suur on aastane puhaskasu?", 35, "€", "Ühine kasu on 30 + 45 + 50 + 25 = 150 eurot. Pärast lisakulu jääb 150 − 115 = 35 eurot."],
      quiz: ["Milline hüvis on kõigile kättesaadav, kuid selle kasutamine vähendab teistele jäävat kogust?", ["Vabalt kuulatav raadiosaade.", "Parooliga kaitstud salvestis.", "Piiramata püügiga järve kalavaru."], 2, "Väljapüütud kala jääb teistele kättesaamatuks. Sellist hüvist nimetatakse ühisressursiks."],
      apply: "Kas linnaväljaku tasuta kontsert on puhas avalik hüvis? Võrdle väljaku kasutamist ja raadioülekannet.",
      model: "Tühjal väljakul mahub üks kuulaja hõlpsasti juurde, kuid rahvahulgas jäävad vaated ja liikumisruum napiks. Vabalt leviva raadioülekande lisakuulaja teiste vastuvõttu ei halvenda. Ülekandel on selgemad avaliku hüvise tunnused."
    },
    {
      title: "Tulude jaotus ja ümberjaotamine",
      question: "Kuidas saab keskmine sissetulek kasvada nii, et enamikul inimestest ei jää sentigi rohkem kätte?",
      parts: [
        ["Keskmine ja tüüpiline tulu", "Aritmeetilise keskmise saamiseks jaga kogutulu inimeste arvuga. Mediaani leidmiseks järjestad tulud ja valid keskmise liikme või kahe keskmise liikme aritmeetilise keskmise. Suurima sissetuleku kasv võib tõsta keskmist, ilma et mediaan liiguks."],
        ["Vaata ka tulude osakaale", "Järjesta inimesed väikseimast tulust suurimani ja arvuta, millise osa kogutulust saab vaesem pool. Kui märgid iga elanike kumulatiivse osakaalu juurde nende kumulatiivse tuluosa, saad Lorenzi kõvera. Täieliku võrdsuse korral saaks näiteks alumine 40% inimestest täpselt 40% tulust."],
        ["Võrdle enne ja pärast", "Lihtsas mudelis saad kasutatava tulu, kui lahutad turutulust otsesed maksud ja lisad rahalised toetused. Järjesta inimesed pärast ümberjaotamist uuesti, sest väikseima sissetulekuga rühma koosseis võib muutuda. Seejärel arvuta kummagi jaotuse tuluosad. Esmane arvestus hoiab inimeste käitumise muutumatuna, kuigi toetuse vähenemine lisateenistuse korral võib mõjutada otsust töötunde juurde võtta."]
      ],
      formula: "Rühma tuluosa = rühma kogutulu / kõigi kogutulu × 100%",
      example: "Nelja inimese tulud on 10, 20, 30 ja 140 ühikut. Keskmine on 50, mediaan 25 ning alumise poole tuluosa 30 / 200 = 15%. Kui suurima tuluga inimene maksab 10 ühikut ja kaks väikseima tuluga inimest saavad kumbki 5, kasvab alumise poole osa 20%-ni. Keskmine püsib 50.",
      trap: "Tuluosa võib kahaneda ka siis, kui rühma enda sissetulek kasvab. See juhtub siis, kui teiste tulud kasvavad suhteliselt kiiremini.",
      calc: ["Nelja inimese kuised kasutatavad tulud on 600, 900, 1500 ja 3000 eurot. Mitu protsenti kogutulust saab väiksema tuluga pool?", 25, "%", "Kahe väiksema tuluga inimese tulu on 1500 eurot. Kõigi tulu on 6000 eurot. Osakaal on 1500 / 6000 × 100 = 25%."],
      quiz: ["Kõigi positiivsed sissetulekud kahekordistuvad. Mis juhtub Lorenzi kõveraga?", ["See jääb samaks.", "See liigub alati võrdsusjoonele.", "See eemaldub võrdsusjoonest."], 0, "Iga rühma tulu ja kogutulu kasvavad samas suhtes, seega jäävad kõik tuluosad samaks."],
      apply: "Linn väidab, et toetuse järel kasvanud alumise poole tuluosa tõestab vaesuse vähenemist. Mida veel kontrolliksid?",
      model: "Võrdleksin väikseimate tulude ostujõudu ja kindlast reaalsest vaesuspiirist allapoole jäävate inimeste arvu. Alumise poole osakaal võib suureneda ka seetõttu, et jõukamate tulud vähenevad."
    },
    {
      title: "Avaliku projekti tasuvusanalüüs",
      question: "Kas uus jalakäijate sild on linnale väärt oma hinda, kui selle ületamise eest tasu ei küsita?",
      parts: [
        ["Ehita võrdlusolukord", "Alusta sellest, kuidas inimesed liiguksid siis, kui silda ei ehitataks. Kui vana tee paraneks juba kavandatud remondi tõttu, arvesta seda mõlemas variandis. Projekti kasuks loe üksnes sillast endast lisanduv ajavõit, ohutuse paranemine ja muud mõjud."],
        ["Too eri aastad samale alusele", "Tänased ehituskulud ja tulevased ajavõidud tekivad eri hetkedel. Diskontomäär r väljendab, kuidas teisendada tulevikus saadav väärtus tänasesse väärtusse. Jaga aasta t lõpu puhaskasu ehk kasu ja kulude vahe teguriga (1 + r)ᵗ ning liida kõigi aastate tulemused. Kasuta püsihindades summadega reaalset ja jooksevhindades summadega nominaalset diskontomäära."],
        ["Hinda ka ebakindlust", "Kui lahutad summast algkulu, saad nüüdispuhasväärtuse ehk NPV. Positiivne tulemus tähendab, et antud eeldustel ületab hinnatud kasu kulusid. Kontrolli, kas tulemus püsib ka väiksema kasutajate arvu või kallima ehituse korral ja kes saab peamise kasu."]
      ],
      formula: "NPV = −algkulu + 1. aasta puhaskasu / (1 + r) + 2. aasta puhaskasu / (1 + r)² + …",
      example: "Ajutine sild maksab täna 19 000 eurot. Esimese ja teise aasta lõpus saadakse vastavalt 11 000 ja 12 100 eurot puhaskasu, hilisemaid mõjusid pole. Õppenäite 10% määra korral on tänane väärtus 11 000 / 1,1 + 12 100 / 1,21 = 20 000 eurot. NPV on 1000 eurot.",
      trap: "Kui lähedaste kinnistute hinnatõus peegeldab juba arvestatud ajavõitu, tähendaks mõlema liitmine sama kasu kahekordset arvestamist.",
      calc: ["Projekt maksab täna 7500 eurot ja annab aasta lõpus 8820 eurot puhaskasu. Muid mõjusid pole. Kui suur on nüüdispuhasväärtus 5% diskontomäära korral?", 900, "€", "Tulevase kasu praegune väärtus on 8820 / 1,05 = 8400 eurot. Lahuta algkulu 7500 eurot ja saad 900 eurot."],
      quiz: ["Kuidas mõjutab kõrgem diskontomäär projekti, mille ainus kulu on täna ja kogu positiivne kasu tulevikus?", ["Nüüdispuhasväärtus kasvab.", "Nüüdispuhasväärtus väheneb.", "Kasu tänane väärtus jääb samaks."], 1, "Suurem jagaja vähendab tulevase kasu tänast väärtust. Kohe makstav summa jääb samaks."],
      apply: "Linn reklaamib uut silda 20 000 ületusega kuus. Millist lisainfot vajad, et hinnata projekti tegelikku ajavõitu?",
      model: "Uuriksin, millise tee valiksid kasutajad sillata ja kui kaua see võtaks. Võrdleksin sama sihiga reiside kestust ning eristaksin uusi jalutuskäike varasemate marsruutide asendamisest. Uutele reisidele ei saa automaatselt omistada vana tee kogu ajakulu."
    }
  ]
}
]);
