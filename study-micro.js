window.STUDY.push(
  {
    id: "alused",
    title: "Valikud ja alternatiivkulu",
    goal: "Otsusta koos fotostuudio omaniku Liisiga, kuidas kasutada üht tööpäeva, jagada tööd partneriga ja hinnata järgmise reklaami tasuvust.",
    reading: [["OpenStax 2.1 · Valik piiratud võimaluste korral", "https://openstax.org/books/principles-economics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint"], ["OpenStax 2.2 · Tootmisvõimaluste piir", "https://openstax.org/books/principles-economics-3e/pages/2-2-the-production-possibilities-frontier-and-social-choices"], ["OpenStax 33.1 · Absoluutne ja suhteline eelis", "https://openstax.org/books/principles-economics-3e/pages/33-1-absolute-and-comparative-advantage"]],
    lessons: [
      {
        title: "Millest sa valides loobud?",
        question: "Liisile pakutakse laupäevaks tasuta messiboksi. Kas tal tasub selle pärast ühe kliendi tellimusest loobuda?",
        parts: [
          [
            "Mida Liis messil teeniks?",
            "Liis peab väikest fotostuudiot. Messil saaks ta teha külastajatest portreesid ja need kohe paberile trükkida. Korraldaja annab talle koha tasuta. Eelmise aasta läbimüügi põhjal loodab Liis müüa päeva jooksul 30 pilti, igaüks 12 euro eest.\n\nKui plaan täitub, maksavad kliendid talle kokku 30 × 12 = 360 eurot. Ühe pildi trükk maksab Liisile 3 eurot ja sõit messile ning tagasi veel 50 eurot. Pärast nende kulude tasumist jääks talle 360 − 90 − 50 = 220 eurot.",
          ],
          [
            "Mis saab laupäevast, kui Liis messile ei lähe?",
            "Üks pood soovib laupäeval oma tooteid pildistada lasta. Sellest tööst jääks pärast kulusid alles 190 eurot. Samaks päevaks on Liisile pakutud ka võimalust korraldada fototöötuba, mis jätaks talle 150 eurot. Iga töö võtaks terve päeva ja ühtegi neist ei saa edasi lükata.\n\nSiin peitubki majandusteaduse üks lähtekohti. Võimalusi on rohkem, kui Liis jõuab kasutada. Seda nimetatakse nappuseks. Praegu on napp ressurss Liisi enda tööaeg. Kui mess jääks ära, valiks ta rahalise tulemuse põhjal tootefotod.",
          ],
          [
            "Tasuta koha eest maksab Liis oma ajaga",
            "Messile minnes loobub Liis võimalusest teenida tootefotodega 190 eurot. Parima kõrvale jääva võimaluse väärtust nimetatakse alternatiivkuluks. Liisi laupäeva alternatiivkulu on seega 190 eurot. Töötoa tasu sellele juurde liites eeldaksime, et ta saaks messist loobudes ühe päevaga teha kaks täispikka tööd.\n\nLiis saab nüüd vastata algsele küsimusele. Messil jääks talle 220 eurot, tellimust täites 190. Loodetud müügi korral annab mess talle 30 eurot rohkem. Kas see eelis peab vastu ka veidi kehvemal müügipäeval?",
          ],
        ],
        formula: "Valiku rahaline eelis = müügitulu − valikuga kaasnevad lisaväljaminekud − parima muu võimaluse puhastulu",
        example: "Oletame, et Liis müüb 30 pildi asemel 26. Igast pildist jääb pärast trükikulu alles 12 − 3 = 9 eurot. Pärast sõitu on tal 26 × 9 − 50 = 184 eurot. Tootefotod tooksid nüüd 6 eurot rohkem. Juba 27 pildiga teeniks ta aga 193 eurot. Otsuse võti on seega küsimus, kui tõenäoliselt müüb ta vähemalt 27 pilti.",
        trap: "Liis maksis eile messiplakati eest 40 eurot. Seda raha ta enam tagasi ei saa. Niisugust väljaminekut nimetatakse pöördumatuks kuluks. Plakat läheb kogu ettevõtmise kuludesse, kuid tänast valikut see ei muuda, sest 40 eurot on läinud mõlemal juhul.",
        calc: ["Liis saaks järgmisel laupäeval reklaamivõtte eest 470 eurot. Võtte jaoks peab ta rentima 120 euro eest valgustid. Kahe teise sama pika tööga jääks pärast kulusid kätte vastavalt 260 ja 210 eurot. Kui palju teeniks Liis reklaamivõttega rohkem kui parima muu tööga?", 90, "€", "Valgustite eest tasumise järel jääb 350 eurot. Teistest töödest valiks Liis 260 eurot andva töö. Reklaamivõtte eelis on 350 − 260 = 90 eurot."],
        quiz: ["Milline muutus vähendaks messile mineku eelist?", ["Eile makstud tagastamatu plakatitasu oli arvatust suurem.", "Pood pakub samade tootefotode eest 30 eurot rohkem.", "Sõit messile läheb oodatust odavamaks."], 1, "Tootefotodest jääks nüüd 220 eurot. See võrdub messi oodatava tulemusega. Odavam sõit suurendaks messi eelist ja eilne tagastamatu makse on juba tehtud."],
        apply: "Liis ütleb, et saab stuudiot tasuta reklaamida, sest teeb postitused ise. Mida peaksid tema tööpäeva kohta teada saama, et väidet hinnata?",
        model: "Küsiksin, millele oleks Liis sama tunni muidu kulutanud. Kui selle tunniga jõuaks teha kliendile 35 euro eest pilditöötlust ja lisakulusid poleks, on tööaja alternatiivkulu 35 eurot. Kui tellimusi pole, võib ta väärtustada hoopis võimalust varem koju minna.",
      },
      {
        title: "Mitu fotot maksab üks video?",
        question: "Stuudio on lubanud e-poele reedeks 80 tootefotot ja kaks videot. Klient palub veel kaht videot. Kas Liis saab nõustuda?",
        parts: [
          [
            "Milliseid lubadusi suudab stuudio täita?",
            "Laupäevaks sai Liis valida vaid ühe töö. Nüüd saavad Liis ja tema kolleeg jagada tööpäevad pildistamise ja videote tegemise vahel. Liis vaatab varasemate tellimuste tööaegade põhjal, mitu fotot nad eri plaanide korral kõige rohkem teha jõuaksid. Kvaliteet peab jääma samaks ja ületunde teha ei saa.",
            [
              ["Nädalaplaan", "Videoid", "Fotosid kõige rohkem"],
              ["A", "0", "100"],
              ["B", "2", "88"],
              ["C", "4", "64"],
            ],
            "Loe näiteks plaani B. Kahe video kõrvale mahub kõige rohkem 88 fotot.",
          ],
          [
            "Miks läheb järgmine videopaar kallimaks?",
            "Esimese kahe video tegemisel väheneb võimalik fotode arv sajalt 88-le. Kahe video peale jääb tegemata 12 fotot ehk keskmiselt 6 fotot video kohta. Kahelt videolt neljale liikudes jääb tegemata veel 88 − 64 = 24 fotot. Nüüd maksab lisavideo keskmiselt 12 fotot.\n\nÜks võimalik seletus peitub tööjaotuses. Esimesed videod monteerib kolleeg, kes saab sellega kiiresti hakkama. Kui tema aeg saab täis, peab appi tulema Liis. Liis töötleb sama ajaga palju fotosid, kuid monteerib aeglasemalt. Liisi iga montaažile kulunud tunni tõttu jääb rohkem fotosid tegemata.",
          ],
          [
            "Kuidas lugeda tootmisvõimaluste piiri?",
            "Märgi paberil rõhtteljele videote ja püstteljele fotode arv. Punkt (2, 88) tähendab kaht videot ja 88 fotot. Märgi ka (0, 100) ja (4, 64). Kui paneksid iga võimaliku videote arvu juurde suurima fotode arvu, saaksid stuudio tootmisvõimaluste piiri. Mida järsemalt piir paremale liikudes langeb, seda rohkem fotosid tuleb ühe lisavideo nimel loovutada.\n\nEsialgne tellimus (2, 80) jääb piirist allapoole. Stuudio jõuaks teha isegi kaheksa fotot rohkem. Kliendi uus soov (4, 80) jääb piirist ülespoole. Nelja video puhul jääks puudu 16 fotot. Liis saab pakkuda tähtaja pikendamist või leppida kokku, millised fotod võivad oodata.",
          ],
        ],
        formula: "Lisavideo keskmine alternatiivkulu = tegemata jäävate fotode arv / lisanduvate videote arv",
        example: "Klient saaks kahest lisavideost enda hinnangul 300 eurot tulu. Tema jaoks on iga õigeks ajaks valminud foto väärt 20 eurot. Algsest 80 lubatud fotost jääks hiljaks 16, mille väärtus on 320 eurot. Kui hilinenud fotod kaotavad kogu väärtuse ja muud kulud ei muutu, tasub kliendil jääda esialgse tellimuse juurde. Tema kaotus ületaks võidu 20 euro võrra.",
        trap: "Stuudio võimalik tootmismaht kahaneb 24 foto võrra, aga klient kaotab vaid 16 lubatud fotot. Vahe tuleb kaheksast fotost, mida meeskond oleks algul jõudnud teha lisaks tellimusele.",
        calc: ["Teine stuudio jõuab kolme video kõrvale teha kuni 96 fotot. Kuue video kõrvale jõuab ta teha kuni 51 fotot. Mitu fotot jääb iga lisavideo tõttu keskmiselt tegemata?", 15, "fotot", "Fotode arv väheneb 96 − 51 = 45 võrra ja videoid lisandub 6 − 3 = 3. Ühe lisavideo kohta jääb tegemata keskmiselt 45 / 3 = 15 fotot."],
        quiz: ["Milline muutus võimaldaks stuudiol ületada senist tootmisvõimaluste piiri?", ["Kliendid hakkavad eelistama portreefotosid.", "Seni jõude seisnud töökorras kaamera võetakse uuesti kasutusele.", "Uus töövõte lühendab nii fotode kui ka videote töötlusaega."], 2, "Kiirem töötlus vabastab iga tellimusega aega järgmiseks tööks. Nõudluse taastumine aitab varem vaba aega kasutada, kuid meeskonna suurim võimalik toodang jääb samaks."],
        apply: "Millal saaks Liis anda kliendile rohkem nii fotosid kui ka videoid ilma uut tehnikat ostmata? Too üks näide, kus piir jääb paigale, ja teine, kus see nihkub.",
        model: "Kui eelmisel nädalal telliti vaid üks video ja 50 fotot, mahub sel nädalal kaks videot ja 80 fotot seniste võimaluste piiresse. Kui Liis õpib töötlema terve fotoseeria korraga, võib ta sama ajaga kahe video kõrvale teha juba üle 88 foto. Siis on stuudio võimalused avardunud.",
      },
      {
        title: "Mis kasu on kiiremal tegijal tööjaotusest?",
        question: "Liis tõlgib tekste ja lõikab heliklippe kiiremini kui tema kolleeg Karl. Kas Karl saab siiski aidata Liisil aega säästa?",
        parts: [
          [
            "Kellele anda tõlketöö?",
            "Stuudio teeb nüüd ka võõrkeelseid tootetutvustusi. Liisil on vaja oma projekti jaoks viit heliklippi. Karlil on vaja teise projekti jaoks tõlkida kaks lehekülge teksti. Kumbki võiks enda osa ise valmis teha. Karl aga pakub, et tema lõikab Liisi viis klippi, kui Liis tõlgib tema kaks lehekülge. Mõlemad saavad võrdselt hea tulemuse. Tabel näitab, kui palju kumbki tunniga valmis jõuab, kui ta teeb ainult üht tööd.",
            [
              ["Tegija", "Lehekülgi tunnis", "Heliklippe tunnis"],
              ["Liis", "6", "12"],
              ["Karl", "2", "6"],
            ],
            "Liis tõlgib tunniga kolm korda rohkem lehekülgi ja lõikab kaks korda rohkem klippe kui Karl. Seega on tal mõlemas töös absoluutne eelis.",
          ],
          [
            "Mitu klippi jääb kummalgi tõlkimise tõttu tegemata?",
            "Liis tõlgib ühe lehekülje 10 minutiga. Sama ajaga jõuaks ta lõigata kaks klippi. Karlil kulub ühe lehekülje peale 30 minutit, mille jooksul ta saaks lõigata kolm klippi. Eelmise tunni mõistet kasutades on lehekülje tõlkimise alternatiivkulu Liisil kaks ja Karlil kolm klippi.\n\nVäiksem alternatiivkulu annab Liisile tõlkimises suhtelise eelise. Vaatame ka vastupidist vahetust. Ühe klipi tegemiseks loobub Liis poole lehekülje tõlkimisest, Karl vaid kolmandikust. Seega on just Karlil suhteline eelis heliklippide tegemises.",
          ],
          [
            "Millise hinnaga oleksid mõlemad nõus?",
            "Liis kulutab kahe lehekülje tõlkimisele nelja klipi jagu aega. Et vahetusest võita, tahab ta saada üle nelja klipi. Karlil kuluks kahe lehekülje tõlkimisele kuue klipi jagu aega. Et ka tema võidaks, tahab ta ära anda vähem kui kuus klippi.\n\nKarli pakutud viis jääb nelja ja kuue vahele. Mõlema jaoks on vahetus kasulik, kui töötempo püsib ning failide jagamine ja kooskõlastamine aega ei võta. Sama loogika aitab mõista, miks eri tootlikkusega riigid võivad omavahel kaubelda.",
          ],
        ],
        formula: "Ühe lehekülje tõlkimise alternatiivkulu klippides = tunnis valmivad klipid / tunnis tõlgitavad leheküljed",
        example: "Kontrollime otsust minutites. Liis lõikaks ise viis klippi 25 minutiga. Kahe lehekülje tõlkimisele kulub tal 20 minutit. Ta võidab 5 minutit. Karl tõlgiks ise kaks lehekülge tunniga. Viie klipi tegemine võtab tal 50 minutit. Ta võidab 10 minutit. Kumbki võidab ühe klipi jagu aega, kuid minutites on võit erinev.",
        trap: "Kui ülesanne küsib lehekülje hinda klippides, peab vastuse ühik olema klippi lehekülje kohta. Jagatis 6 / 12 annab Liisi puhul hoopis poole lehekülje ühe klipi kohta.",
        calc: ["Stuudio teeb päevas kas 8 reklaamteksti või 36 fotot. Mitu fotot jääb ühe reklaamteksti tõttu keskmiselt tegemata, kui töötempo püsib?", 4.5, "fotot", "Üks tekst võtab kaheksandiku päevast. Selle ajaga saaks teha keskmiselt 36 / 8 = 4,5 fotot. Kahe teksti kohta jääks tegemata üheksa fotot."],
        quiz: ["Kaks stuudiot loobuvad kumbki ühe reklaamteksti tegemisel neljast fotost. Töötempo püsib. Kas leidub vahetushind, millest mõlemad võidaksid?", ["Ei, mõlema jaoks on piir neli fotot.", "Jah, kui üks töötab teisest kiiremini.", "Jah, viis fotot teksti eest."], 0, "Viis fotot oleks teksti müüjale soodne, aga ostja saaks ise teksti valmis nelja foto hinnaga. Täpselt nelja puhul ei võidaks kumbki."],
        apply: "Karlil kulub failide kooskõlastamisele veel 20 minutit. Kuidas muutub kummagi ajavõit, kui Liisile lisatööd ei teki?",
        model: "Liis säästab endiselt viis minutit. Karl kulutaks nüüd klippidele ja kooskõlastamisele kokku 70 minutit. Ise tõlkides kuluks tal 60 minutit. Kümneminutilise võidu asemel kaotaks Karl kümme minutit.",
      },
      {
        title: "Kas osta veel üks reklaamipind?",
        question: "Liis müüb e-poes oma fotodega postkaardikomplekte. Kaks reklaamipinda on seni end ära tasunud. Kas järgmise kahe eest tasub maksta veel 200 eurot?",
        parts: [
          [
            "Mida peab üks reklaam tagasi teenima?",
            "Liisile pakutakse võimalust reklaamida oma postkaarte kahes järjestikuses uudiskirjas. Kumbki reklaamipind maksab 100 eurot. Liis võib osta reklaami esimesse kirja või mõlemasse. Kuidas otsustada, kas see raha tuleb lisamüügist tagasi?\n\nKlient maksab koos saatmisega 15 eurot. Ühe komplekti trükkimine, pakkimine ja saatmine maksab Liisile 6 eurot. Iga tellimusega lisandub seda kulu juurde, seepärast nimetatakse seda muutuvkuluks. Alles jäävat 9 eurot nimetatakse katteks. Sellest saab tasuda reklaami eest. Ühe lisapinna kulu katmiseks jääks 11 uuest tellimusest napiks, sest 11 × 9 = 99 eurot. Kaheteistkümnest piisaks.",
          ],
          [
            "Kuidas ära tunda lisatellimust?",
            "Kujutle, et kavatsed juba postkaarte tellida. Näed uudiskirjas Liisi reklaami, klõpsad sellel ja ostadki komplekti. Sinu ost läheb reklaami kaudu tehtud ostude hulka, kuigi oleksid ka muidu tellinud. Kuidas saaks Liis teada, kui palju oste lisandus tänu reklaamile?\n\nEsimese uudiskirja väljaandja jagab katseks 2000 lugejat juhuslikult kaheks võrdseks rühmaks. Vaid ühe rühma kirja lisab ta Liisi reklaami. Kõik muu jääb samaks. Nädala lõpuks tuleb sellest rühmast 54 tellimust ja teisest 40. Vahe on 14 tellimust. Kasutame seda esialgse hinnanguna sama suure, tuhande inimeseni jõudva lisapinna kohta.",
          ],
          [
            "Miks otsustada ühe pinna kaupa?",
            "Kolmanda pinna hinnanguline piirkasu ehk järgmise pinna toodud lisakate on 14 × 9 = 126 eurot. Selle piirkulu ehk lisanduv kulu on 100 eurot, kui ühtegi muud kulu juurde ei tule. Kasum suureneks seega 26 euro võrra.\n\nNeljanda pinna puhul jõuaks Liis osaliselt inimesteni, kes postkaarte juba nägid. Oletame, et eraldi katses saadi nelja pinnaga kaheksa tellimust rohkem kui kolmega. Neljanda pinna lisakate oleks siis vaid 72 eurot. Liisil tasuks praeguste hinnangute põhjal osta juurde kolmas pind ja neljandast loobuda. Sellist kõrvutiste valikute võrdlemist nimetatakse piiranalüüsiks.",
          ],
        ],
        formula: "Kasumi muutus = lisatellimuste arv × kate ühelt tellimuselt − reklaami lisakulu",
        example: "Kui Liis ostaks mõlemad pinnad korraga, saaks ta juurde hinnanguliselt 14 + 8 = 22 tellimust. Nendest jääks 22 × 9 = 198 eurot katet. Kahe pinna eest maksaks ta 200 eurot. Kasum oleks kahe senise pinnaga võrreldes 2 eurot väiksem ja kolme pinnaga võrreldes 28 eurot väiksem.",
        trap: "Ühe nädala katsetulemus võib juhuslikult kõikuda. Kui kolmas pind tooks 14 asemel vaid 11 lisatellimust, kaotaks Liis juba ühe euro. Valimi suuruse ja tulemuse ebakindluse juurde jõuame kaheksandas tunnis.",
        calc: ["Teise toote reklaam maksab 135 eurot. See annaks juurde 25 tellimust, igaühe müügihind on 20 eurot ning kauba ja tarne kulu 13 eurot. Mitme euro võrra kasum muutuks?", 40, "€", "Ühelt tellimuselt jääb 20 − 13 = 7 eurot. Kõigilt uutelt tellimustelt kokku jääb 175 eurot. Pärast reklaami eest tasumist suureneb kasum 40 eurot."],
        quiz: ["Millal võiks esimesest kahjumlikust pinnast loobudes jääda märkamata tulus võimalus?", ["Iga järgmine pind toob vähem juurde ja maksab sama palju.", "Kaks uut reklaami võimendavad teineteist tugevasti.", "Varasemate reklaamide kujundus on juba makstud."], 1, "Esimene reklaam võib toodet tutvustada ja teine näidata, kust seda osta. Kui nad töötavad hästi just koos, tuleb arvutada ka kahe pinna ühine tulemus."],
        apply: "Aprillis hakkab Liis katsetama ka videoreklaame. Ta näeb, et ostuga lõpeb väiksem osa e-poe külastustest. Kas võid sellest järeldada, et videoreklaam ebaõnnestus? Mida uuriksid kõigepealt?",
        model: "Vaataksin, kui palju tuli külastusi juurde ja kas lisandunud ostude kate õigustas kulu. Uuriksin ka, kust uued külastused tulid. Järgmises tunnis näed, kuidas saab ostuga lõppenud külastuste osakaal kogu poes langeda, kuigi nii telefonis kui ka arvutis ostetakse sagedamini.",
      },
    ]
  },
  {
    id: "mikro",
    title: "Hinnad, nõudlus ja tarbija valik",
    goal: "Oskad leida turutasakaalu, hinnata hinnamuutuse mõju käibele ning selgitada, kuidas ostjad ja müüjad jagavad maksukoormust.",
    reading: [["OpenStax 3.1 · Nõudlus, pakkumine ja turutasakaal", "https://openstax.org/books/principles-economics-3e/pages/3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services"], ["OpenStax 5.1 · Hinnaelastsus", "https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply"], ["OpenStax 6.1 · Tarbija valik", "https://openstax.org/books/principles-economics-3e/pages/6-1-consumption-choices"], ["OpenStax 3.5 · Turu tõhusus", "https://openstax.org/books/principles-economics-3e/pages/3-5-demand-supply-and-efficiency"], ["OpenStax 5.3 · Elastsus ja maksukoormus", "https://openstax.org/books/principles-economics-3e/pages/5-3-elasticity-and-pricing"]],
    lessons: [
      {
        topic: "Kuidas turg leiab hinna?",
        title: "Mis hinnaga jätkub lillekimpe kõigile soovijatele?",
        question: "Koolide lõpetamise eel tellib üks lillelaada müüja raadioreklaami kogu laadale. Miks võiks pärast seda ka kõrvalleti müüja oma kimpude eest rohkem küsida?",
        parts: [
          [
            "Mida saab teada tühja leti järgi?",
            "Ühel kevadel müüdi lillelaadal kõik 38 samasugust tulbikimpu hinnaga 18 eurot tükk. Kas mõni klient jäi ka ilma? Kassaandmetest seda ei näe. Kui viimane kimp müüdi juba keskpäeval, võis soovijaid olla märksa rohkem.\n\nTänavu tahab laada korraldaja lasta lilli ette tellida. Ta küsib ostjatelt, mitu kimpu nad eri hindadega ostaksid. Kasvatajatelt uurib ta, mitu kimpu nad iga hinnaga laadale tooksid. Oletame, et kõik peavad sõna.",
            [
              ["Hind", "Soovitakse osta", "Pakutakse müüa", "Tulemus"],
              ["18 €", "48 kimpu", "38 kimpu", "10 puudu"],
              ["19 €", "44 kimpu", "39 kimpu", "5 puudu"],
              ["20 €", "40 kimpu", "40 kimpu", "Kõigile jätkub"],
              ["21 €", "36 kimpu", "41 kimpu", "5 jääb üle"],
            ],
            "Iga rida kirjeldab sama laadapäeva ühe võimaliku hinna korral. Ridu kokku liites loeksime samu ostjaid mitu korda.",
          ],
          [
            "Kuidas puudujääk kaob?",
            "Kui kimp kallineb 18 eurolt 19 eurole, loobub mõni ostja teisest kimbust. Kokku soovitakse osta neli kimpu vähem. Ühele kasvatajale tasub nüüd ära teha õhtul üks kimp lisaks. Puudujääk väheneb seega korraga viie kimbu võrra.\n\nPuudujääk annab müüjale põhjust hinda tõsta. 21 euro juures jääks seevastu viis kimpu müümata. Närtsivate lillede omanik võib hinna alla lasta. Ostjate ja müüjate plaanid sobivad siin kokku 20 euro juures. Seda nimetatakse turu tasakaaluhinnaks. Tegelikul laadal võivad mõned müüjad hinna muutmise asemel tellimuste vastuvõtu lihtsalt lõpetada.",
          ],
          [
            "Kuidas kirjutada tabel kahe lühikese tehtega?",
            "Nimetame eurodes väljendatud hinda tähega P. Alustame 20 euro reast. Iga hinnale lisatud euro vähendab ostusoovi nelja kimbu võrra, seega on nõutav kogus 40 − 4 × (P − 20). Sulgude avamisel saame 120 − 4P. Müüjad tooksid iga lisaeuro eest ühe kimbu rohkem. Nende pakutav kogus on 40 + (P − 20) ehk 20 + P.\n\nHindade ja neile vastavate ostukoguste seost nimetatakse nõudluseks. Müüjate puhul räägime pakkumisest. Sirgjooneline seos on meie lihtsustus vaadeldud hinnavahemikus. Me ei küsinud kelleltki, mitu kimpu ta tasuta võtaks.",
          ],
        ],
        formula: "Tasakaaluhinna juures on nõutav ja pakutav kogus võrdsed. Siin kehtib 120 − 4P = 20 + P.",
        example: "Oletame, et reklaami järel tahetakse igal hinnatasemel osta viis kimpu rohkem. Hinnaga 20 eurot soovitakse nüüd 45 kimpu, kuid müüjad tooksid 40. Hinna tõustes 21 euroni väheneb ostusoov nelja kimbu võrra ja pakkumisele tuleb üks juurde. Mõlemad pooled jõuavad 41 kimbuni. Reklaam nihutas kogu nõudluskõverat. Uue hinna peale tõid kasvatajad rohkem lilli, liikudes mööda senist pakkumiskõverat. Kui reklaam tõi ostjad kogu laadale ja kimbud on ostja silmis ühesugused, jõuab osa lisandunud nõudlusest ka kõrvalletini. Kui ostjad küsiksid nimepidi ainult reklaamija kimpe, ei pruugiks naabri hind muutuda.",
        trap: "Kui kõik uued tellijad ostsid varem kõrvalletist, muutus ostjate jaotus müüjate vahel. Kogu laada nõudlus võis jääda endiseks.",
        calc: ["Teisel laadal soovitakse hinnaga P osta 150 − 3P kimpu ning müüjad pakuvad 30 + 2P kimpu. Kui mitu eurot maksab kimp tasakaalu korral?", 24, "€", "Võrdsustame kogused. Liites mõlemale poolele 3P ja lahutades 30, saame 120 = 5P. Jagame viiega. Hinnaga 24 eurot soovitakse nii osta kui ka müüa 78 kimpu."],
        quiz: ["Külm kahjustas tulpe ja sama koguse kimpude valmistamine läheb nüüd kallimaks. Iga hinna korral pakutakse vähem. Kuidas muutub tabelis kirjeldatud turu tasakaal, kui ostusoovid jäävad samaks?", ["Hind langeb ja kogus kasvab.", "Hind ja kogus kasvavad.", "Hind tõuseb ja kogus kahaneb."], 2, "Vana hinnaga tuleb kimpe puudu. Kõrgema hinna juures soovivad ostjad vähem kimpe, nii et uus tasakaalukogus jääb varasemast väiksemaks."],
        apply: "Laada korraldaja peab suuremat läbimüüki ja kõrgemat hinda reklaami teeneks. Millist teavet küsiksid enne järgmise reklaami tellimist?",
        model: "Võrdleksin samasuguste kimpude müüki kõigil lettidel ning teisel sarnasel reklaamita laadal. Uuriksin ka aktuste kuupäevi. Mullu eri nädalatele langenud lõpupeod võisid tänavu tuua kõik ostjad samal päeval turule.",
        real: {
          title: "Kui linnugripp vähendas USA munapakkumist",
          bridge: "Laadal tõi reklaam ostjaid juurde. Mis saab hinnast siis, kui ostuhuvi püsib, kuid kasvatajad toovad müüki varasemast vähem kaupa? USA munaturul saab uurida just sellist olukorda.",
          text: "USA-s kaotati 2022. aastal linnugripi tõttu 43,3 miljonit munakana. Novembris oli neid kanu 5,5% vähem kui aasta varem, mune toodeti 5,3% vähem. Ühe kana kohta saadi veidi rohkem mune. New Yorgis maksis tosin suuri A-klassi mune hulgiturul aasta keskmisena 282,4 USA senti ehk ligikaudu 23,5 senti muna kohta. Aasta keskmine hulgihind tõusis 138,4%. Novembrikuu toodangu ja terve aasta hinna põhjal ei saa välja arvutada, kui suure osa hinnatõusust põhjustas linnugripp.",
          sources: [
            ["USA põllumajandusministeeriumi 2023. aasta jaanuari turuülevaade, lk 24–26", "https://ers.usda.gov/sites/default/files/_laserfiche/outlooks/105645/LDP-M-343.pdf?v=56861#page=24"],
          ]
        },
      },
      {
        topic: "Hinnaelastsus ja kampaania käive",
        title: "Kas odavam pilet toob kassasse rohkem raha?",
        question: "Mullu ostis kontserdile 22-eurose pileti 80 inimest. Korraldaja kaalub tänavu hinnaks 18 eurot. Mitu uut kuulajat peab ta saali tooma?",
        parts: [
          [
            "Kui palju raha jääks senistelt kuulajatelt saamata?",
            "Väikese saali rent tuleb kokku leppida enne piletimüügi algust. Korraldaja tahab teada, kas madalam hind aitaks tal rendiraha kokku saada. Ta alustab oletusest, et sama esineja tooks senise hinnaga ka tänavu kohale 80 inimest. Piletitulu oleks siis 80 × 22 = 1760 eurot.\n\nKui kõik need inimesed ostavad 18-eurose pileti, maksab igaüks neli eurot vähem. Kokku jääb saamata 80 × 4 = 320 eurot. Iga uus kuulaja toob kassasse 18 eurot. Seitseteist uut piletit annaksid 306 eurot. Kaheksateist piletit tooksid juba 324 eurot. Käive kasvab seega alates 98. müüdud piletist.",
            [
              ["Hind", "Pileteid", "Piletitulu", "Vahe senisega"],
              ["22 €", "80", "1760 €", "0 €"],
              ["18 €", "80", "1440 €", "−320 €"],
              ["18 €", "97", "1746 €", "−14 €"],
              ["18 €", "98", "1764 €", "+4 €"],
              ["18 €", "120", "2160 €", "+400 €"],
            ],
            "Kui saalis oleks vaid 95 kohta, saaks selle hinnalanguse piletitulu põhjal kohe kõrvale jätta.",
          ],
          [
            "Kuidas võrrelda erineva suurusega kontserte?",
            "Oletame, et saalis on ruumi ja korraldaja ootab odavama hinnaga 120 ostjat. Nelikümmend lisakuulajat oleksid suure festivali jaoks tühine muutus. Siin täidaksid nad veel poole mullusest publikuhulgast. Võrdlemiseks vajame muutust protsentides.\n\nMillise arvuga peaksime 40 jagama? 80 inimeselt 120-le liikudes oleks kasv 50%. Tagasisuunas on sama 40 inimest vaid kolmandik 120-st. Kahe hinna võrdlemisel on mugav võtta mõlemas suunas aluseks otspunktide keskmine. Seda nimetatakse keskpunkti meetodiks.",
          ],
          [
            "Mis on nõudluse hinnaelastsus?",
            "Kahe publikuhulga keskmine on (80 + 120) ÷ 2 = 100. Selle suhtes on kasv 40 ÷ 100 ehk 40%. Kahe piletihinna keskmine on 20 eurot. Hinnalanguse suurus on 4 ÷ 20 ehk 20%.\n\nKui koguse suhtelise muutuse jagame hinna suhtelise muutusega, saame nõudluse hinnaelastsuse. Hind langes ja kogus kasvas, seega on jagatis 40% ÷ (−20%) = −2. Tundlikkuse võrdlemisel vaatame sageli arvu suurust ilma märgita. Siin on see 2. Koguse suhteline muutus on kaks korda suurem kui hinna oma. Sellist nõudlust nimetatakse elastseks.",
          ],
        ],
        formula: "Keskpunkti meetodil |E| = (koguste vahe ÷ keskmine kogus) ÷ (hindade vahe ÷ keskmine hind). Võta mõlemad vahed positiivsena.",
        example: "Kui elastsuse absoluutväärtus ületab üht, kasvatab hinnalangus selles vahemikus käivet. Täpselt ühe korral käive säilib ja alla ühe korral väheneb. Meie näites laekub 400 eurot rohkem. Kui iga lisakuulaja teenindamine maksab 11 eurot, kulub neljakümnele inimesele 440 eurot. Nii jääb korraldajale pärast teeninduskulusid 40 eurot vähem.",
        trap: "Väljamüüdud saalis seab müügile piiri kohtade arv. Kui osa inimesi jäi ukse taha, alahindab müügiarv selle hinna juures soovitud kogust.",
        calc: ["Teise ürituse pileti hind tõuseb 9 eurolt 11 eurole ja ostjate arv langeb 115-lt 85-le. Iga ostja võtab ühe pileti. Kui suur on keskpunkti meetodil elastsuse absoluutväärtus?", 1.5, "korda", "Keskmine kogus on 100 piletit ja keskmine hind 10 eurot. Kogus muutus 30 ÷ 100 ehk 30% ja hind 2 ÷ 10 ehk 20%. Nende suhe on 1,5."],
        quiz: ["Korraldaja saab teha soodustuse ühele kolmest sõltumatust ostjarühmast. Millise rühma piletitulu kasvaks? Antud on elastsuse absoluutväärtus kavandatud hinnavahemikus.", ["1,7", "0,6", "1,0"], 0, "Kui elastsuse absoluutväärtus on 1,7, suureneb müügikogus suhteliselt rohkem, kui hind väheneb. Ühe korral piletitulu säiliks."],
        apply: "Jäätisekiosk alandas kuumalaine alguses hinda ja müüs kaks korda rohkem jäätist. Kuidas saaks sama keti juht järgmise soodustuse mõju paremini hinnata?",
        model: "Valiksin sarnased kioskid eri piirkondades, kus ilm on võrreldav. Loosiksin pooled neist samadeks päevadeks soodushinnale. Vana hinnaga kioskite müük aitaks hinnata, kui palju suurenes müük ka soodustuseta. Kontrolliksin, kas mõnes kioskis sai jäätis otsa.",
        real: {
          title: "Ryanairi odavamad piletid ja 16,5 miljonit lisareisijat",
          bridge: "Piletihinna langetamine võib kasvatada käivet, kui ostjate arv piisavalt suureneb. Ryanairi aruannet lugedes otsi veel üht põhjust, miks reisijaid võis juurde tulla.",
          text: "Iirimaa lennufirma Ryanair vedas 2025. aasta märtsis lõppenud majandusaastal oma liinidel 200,2 miljonit reisijat. Aasta varem oli neid 183,7 miljonit. Keskmine piletihind langes 7%. Liinilendude tulu kasvas 9145,1 miljonilt eurolt 9229,8 miljonile ehk 84,7 miljoni euro võrra. Lisateenuste tulu arvestas ettevõte eraldi. Samal ajal suurenes lendude arv. Kahe aasta koondandmed ei näita, kuidas muutuks ühe kindla lennu nõudlus üksnes hinna mõjul.",
          sources: [
            ["Ryanairi 2025. majandusaasta tulemused, lk 1 ja 5", "https://investor.ryanair.com/wp-content/uploads/2025/05/FY25-Ryanair-Results.pdf#page=5"],
          ]
        },
      },
      {
        topic: "Eelarvepiir ja tarbija optimum",
        title: "Kuidas jagada 24 eurot kahe kauba vahel?",
        question: "Ostad matkagrupile puuvilju ja pähkleid. Mõlemat müüakse lahtiselt. Kui ostukorv maksab täpselt 24 eurot, kas selle sisu annaks veel paremaks teha?",
        parts: [
          [
            "Mida saab endale lubada?",
            "Puuviljakilo maksab kolm eurot ja pähklikilo kaksteist eurot. Kogu raha eest saaksid osta kaheksa kilo puuvilju või kaks kilo pähkleid. Matkalised tahaksid mõlemat. Kui paned korvi pool kilo pähkleid, kulub selleks kuus eurot. Ülejäänud 18 euroga saad osta kuus kilo puuvilju.\n\nMärgi puuviljade kogus kilodes tähega x ja pähklite kogus tähega y. Kassas tuleb maksta 3x + 12y eurot. Kõik korvid, mille hind on kuni 24 eurot, on jõukohased. Kui joonistad puuviljade koguse rõhtteljele ja pähklite koguse püstteljele, moodustavad täpselt 24 eurot maksvad korvid eelarvesirge.",
            [
              ["Puuvilju", "Pähkleid", "Puuviljadele", "Pähklitele"],
              ["8 kg", "0 kg", "24 €", "0 €"],
              ["6 kg", "0,5 kg", "18 €", "6 €"],
              ["4 kg", "1 kg", "12 €", "12 €"],
              ["2 kg", "1,5 kg", "6 €", "18 €"],
              ["0 kg", "2 kg", "0 €", "24 €"],
            ],
            "Üks kilo puuvilju vähem vabastab kolm eurot. Sellega saad juurde veerand kilo pähkleid. See vahetussuhe tuleneb hindadest.",
          ],
          [
            "Millist korvi matkalised eelistavad?",
            "Kõik korvid maksavad ühepalju. Oletame, et matkalised hindavad vaheldust ja eelistavad korvi, kus kahe koguse korrutis on suurem. Kui kuue kilo puuviljade kõrval on pool kilo pähkleid, on hinne 6 × 0,5 = 3. Nelja kilo puuviljade ja kilo pähklitega on hinne 4 × 1 = 4.\n\nSellist eelistuste kirjeldust nimetatakse kasulikkusfunktsiooniks. Siin kirjutame U = xy. Neljaga hinnatud korv meeldib rühmale rohkem. Kui palju rohkem, jääb lahtiseks.",
          ],
          [
            "Kas kahe tabelirea vahele mahub parem valik?",
            "Alustame kuuest kilost puuviljadest ja poolest kilost pähklitest. Kui saaksid puuviljadele ühe euro juurde, lisanduks kolmandik kilo. Hinne kasvaks 0,5 × ⅓ ehk umbes 0,17 võrra. Pähklitele kulutatud lisaeuro annaks juurde ühe kaheteistkümnendiku kilo ja tõstaks hinnet 6 × 1/12 ehk 0,5 võrra. Väike rahasumma tasub seega puuviljadelt pähklitele ümber tõsta.\n\nKasulikkuse juurdekasvu kauba lisaühiku kohta nimetatakse piirkasulikkuseks. Nelja kilo puuviljade ja kilo pähklite juures on see ühe euro kohta kummalgi sama. Puuviljadel saame 1 ÷ 3 ja pähklitel 4 ÷ 12. Selle korvi juurest kummalegi poole liikudes hinne langeb.",
          ],
        ],
        formula: "Eelarvepiir on 3x + 12y = 24. Kui U = xy, siis parimas korvis on piirkasulikkus euro kohta võrdne ehk y ÷ 3 = x ÷ 12.",
        example: "Seda saab kontrollida ka rahas. Võrdse jaotuse korral on kulutuste korrutis 12 × 12 = 144. Kui tõstad ühelt kaubalt teisele ükskõik millise summa a, saad (12 + a)(12 − a) = 144 − a². Koguste korrutise leidmiseks jagad tulemuse alati sama arvuga 3 × 12. Suurim tulemus tuleb siis, kui a on null.",
        trap: "Raha jaguneb pooleks siin valitud eelistuste tõttu. Kui matkalistel oleks pähkleid juba kodus küllalt, võiksid nad kogu raha puuviljadele kulutada.",
        calc: ["Teise rühma eelarve on 60 eurot. Puuviljad maksavad 5 ja pähklid 10 eurot kilo. Rühm eelistab samuti suurima koguste korrutisega korvi. Mitu kilo puuvilju osta?", 6, "kg", "Hindade korrutis on kõigi korvide puhul sama. Kahe kulutuse korrutis on suurim jaotusega 30 ja 30 eurot. Puuvilju saab 30 ÷ 5 = 6 kilo ja pähkleid 30 ÷ 10 = 3 kilo."],
        quiz: ["Puuviljad odavnevad. Eelarve ja pähklite hind jäävad samaks. Kuidas muutub eelarvesirge?", ["Mõlemad teljelõigud pikenevad.", "Sirge püsib paigal.", "Rõhttelje lõikepunkt nihkub paremale, püsttelje oma jääb paigale."], 2, "Kogu raha eest saad nüüd rohkem puuvilju. Kui kulutad kõik pähklitele, ei mõjuta puuviljade hind ostu."],
        apply: "Millal oleks ainult pähklitele kehtiv 15-eurone kinkekaart 24-eurose eelarvega rühmale sama väärtuslik kui 15 eurot sularaha?",
        model: "Sularahaga oleks kokku 39 eurot. Rühm kulutaks pähklitele 19,50 eurot. Kaardiga saaks sellest tasuda 15 eurot ja ülejäänu maksta rahas. Sama ostukorv on mõlemal juhul jõukohane.",
        real: {
          title: "Eesti leibkonna kuueelarve",
          bridge: "Kahe kaubaga mudelis teadsime ostja eelistusi. Kui meil on ainult perede kulutuste keskmised, mida saame neist järeldada järgmise kümne euro kohta?",
          text: "Statistikaameti 2020. aasta uuringus kulus Eestis ühe leibkonnaliikme kohta kuus keskmiselt 477 eurot. Toidule ja alkoholita jookidele kulus 108 eurot ning eluasemele 78 eurot. Kokku moodustasid need (108 + 78) ÷ 477 ehk ligikaudu 39% kulutustest. See on keskmiste kulude suhe. Sellest ei selgu, millele üks konkreetne pere kulutaks kümme lisaeurot.",
          sources: [
            ["Statistikaamet, leibkondade tarbimiskulutused 2020. aastal", "https://stat.ee/et/uudised/leibkondade-tarbimiskulutused-2020-2020"],
          ]
        },
      },
      {
        topic: "Tehingukasu ja maksukoormus",
        title: "Kes maksab lõpuks piletimaksu?",
        question: "Linn küsib kontserdi korraldajalt iga müüdud pileti eest neli eurot. Kui palju läheb kontsert kuulajale kallimaks ja millised tehingud jäävad ära?",
        parts: [
          [
            "Miks mõlemad pooled tehingust võidavad?",
            "Mitu korraldajat pakub linnas sarnaseid kontserte. Enne maksu maksab pääse 15 eurot. Mari maksaks pääsme eest kuni 19 eurot. Ta saab pileti nelja euro võrra odavamalt. Seda vahet nimetatakse tarbija ülejäägiks.\n\nKui korraldajale maksab veel ühe külastaja teenindamine 12 eurot, jääb sellest piletist kolm eurot üle. See on tehingu panus tootja ülejääki. Kahe poole kasu kokku on seitse eurot. Kui nad lepiksid hinnaks 16 eurot, läheks Marilt üks euro korraldajale. Kogukasu oleks ikka seitse eurot.",
          ],
          [
            "Miks ei tõuse hind kohe nelja euro võrra?",
            "Kui korraldajad küsiksid 19 eurot, jääks neile pärast maksu senine 15 eurot. Osa kuulajaid loobuks aga tulemast ja mõned kohad jääksid müümata. Oletame, et uues tasakaalus maksab kuulaja 18 eurot ning müüakse 80 piletit varasema saja asemel.",
            [
              ["Ühe pileti kohta", "Enne maksu", "Pärast maksu"],
              ["Kuulaja maksab", "15 €", "18 €"],
              ["Linn saab", "0 €", "4 €"],
              ["Korraldajale jääb", "15 €", "14 €"],
            ],
            "Kuulaja maksab kolm eurot rohkem ja korraldajale jääb euro vähem. Koos annavad need muutused neli eurot.",
          ],
          [
            "Kes saab ostust või müügist kergemini loobuda?",
            "Raha kannab linnale korraldaja. Maksukoormuse tegelikku jagunemist näeme alles kahte hinda võrreldes. Siin kannavad ostjad igalt allesjäänud tehingult 3 ÷ 4 ehk 75% maksust.\n\nKui esinejad saavad juba pisut madalama tasu puhul valida teise linna, väheneb siinsete kontsertide pakkumine kiiresti. Kui kohalikel kuulajatel on samal ajal vähe muid võimalusi, lepivad paljud neist kallima pääsmega. Suurem osa koormusest kipub jääma sellele poolele, kes oma ostu- või müügikogust hinna muutudes vähem muudab.",
          ],
          [
            "Kuhu kadus kahekümne pileti kasu?",
            "Linn saab 80 × 4 = 320 eurot. Selle raha kasutusõigus läks tehingu pooltelt linnale. Mis sai aga kahekümnest ostust, millest loobuti? Mõni kuulaja oleks maksnud teeninduskulust veidi rohkem, aga maksu katmiseks sellest enam ei piisa.\n\nOletame, et nõudlus ja pakkumine on sirgjoonelised, turg on konkurentsitihe ning kõrvalistele inimestele kontserdist kasu ega kahju ei sünni. Müümata jäänud piletite puhul kahaneb ostja maksevalmiduse ja müüja piirkulu vahe sirgjooneliselt neljalt eurolt nullini. Keskmiselt kaob kaks eurot tehingu kohta. Saamata jäänud kogukasu nimetatakse heaolu puhaskaoks.",
          ],
        ],
        formula: "Ühikumaks = ostja hind − müüjale jääv hind. Sirgjooneliste kõverate korral on puhaskadu = ära jäänud kogus × ühikumaks ÷ 2.",
        example: "Kahekümne pileti pealt jääb saamata 20 × 2 = 40 eurot kasu. Joonisel vastab sellele kolmnurk alusega 20 piletit ja kõrgusega 4 eurot. Allesjäänud piletitelt kannavad ostjad 80 × 3 = 240 ja müüjad 80 × 1 = 80 eurot maksu.",
        trap: "320 eurot maksutulu ja 40 eurot puhaskadu vastavad eri küsimustele. Esimene summa on linnal kasutada. Teine mõõdab ärajäänud tehingute kaotust.",
        calc: ["Teises linnas väheneb müük kuueeurose ühikumaksu tõttu 90 piletilt 72-le. Kui suur on samadel eeldustel heaolu puhaskadu?", 54, "€", "Müümata jääb 90 − 72 = 18 piletit. Igaühelt kaob keskmiselt 6 ÷ 2 = 3 eurot kasu. Kokku on kaotus 54 eurot."],
        quiz: ["Esinejad saavad hõlpsasti mujale sõita. Publiku ostetav kogus muutub hinna tõustes vähe. Kes kannab tõenäoliselt suurema osa väikesest ühikumaksust?", ["Korraldajad, sest nad teevad ülekande.", "Kuulajad, sest nad loobuvad ostust harva.", "Mõlemad alati võrdselt."], 1, "Kui korraldajale jääks palju vähem raha, väheneks pakkumine järsult. Tasakaalu taastudes tõuseb pigem kuulaja makstav hind."],
        apply: "Korraldaja ütleb, et võtab kogu maksu enda kanda. Kuidas kontrolliksid väidet, kui samal ajal kallines ka saalirent?",
        model: "Võrdleksin sarnaste kontsertide lõpphindu enne ja pärast maksu mõnes teises sama renditõusuga linnas, kus maksu ei tulnud. Nii saaksin hinnata, kui palju oleks pilet siin ka maksuta kallinenud.",
        real: {
          title: "Philadelphia joogimaksu mõju poehinnale",
          bridge: "Piletimaksu näites sai müüja osa maksust ostja kanda jätta. Kuidas mõõdaksid seda osa, kui sul oleksid vaid kahe linna poesildid enne ja pärast maksu kehtestamist?",
          text: "USA linnas Philadelphias kehtestati 2017. aastal magustatud jookidele maks 1,5 USA senti vedelikuuntsi ehk ligikaudu 30 milliliitri kohta. Teadlased võrdlesid 2016. ja 2017. aasta hinnamuutusi Baltimore’iga. Philadelphia supermarketites tõusis maksustatud jookide hind võrdluslinnast keskmiselt 0,65 senti untsi kohta rohkem. See vastab ligikaudu 43%-le maksust. Teistes kauplustes oli tulemus erinev ja ülejäänud koormuse jagunemist tootja ning kaupmehe vahel sellest arvust ei näe.",
          sources: [
            ["Philadelphia linn, joogimaksu määr ja jõustumine", "https://www.phila.gov/media/20161101124151/Philadelphia-Beverage-Tax-regulations_20161031.pdf#page=10"],
            ["Roberto jt, Philadelphia ja Baltimore’i hinnavõrdlus, JAMA 2019", "https://pubmed.ncbi.nlm.nih.gov/31087022/"],
          ]
        },
      },
    ]
  },
  {
    id: "turud",
    title: "Ettevõte, konkurents ja teave",
    goal: "Oskad põhjendada tootmismahtu ja hinnastamist eri turustruktuurides ning hinnata, kuidas konkurentide valikud ja varjatud teave muudavad tulemust.",
    reading: [["OpenStax 8.2 · Konkurents ja ettevõtte toodang", "https://openstax.org/books/principles-economics-3e/pages/8-2-how-perfectly-competitive-firms-make-output-decisions"], ["OpenStax 9.2 · Monopoli kogus ja hind", "https://openstax.org/books/principles-economics-3e/pages/9-2-how-a-profit-maximizing-monopoly-chooses-output-and-price"], ["OpenStax 10.2 · Oligopol ja mänguteooria", "https://openstax.org/books/principles-economics-3e/pages/10-2-oligopoly"], ["OpenStax 16.1 · Asümmeetriline teave", "https://openstax.org/books/principles-economics-3e/pages/16-1-the-problem-of-imperfect-information-and-asymmetric-information"]],
    lessons: [
      {
        topic: "Toota või ajutiselt peatuda?",
        title: "Miks avab pagar kahjumist hoolimata poe?",
        question: "Tänav kaevati üles ja pagarikotta pääseb nüüd ainult tagahoovist. Kas Mari peaks homme küpsetama tavalisest vähem saiu või poe hoopis kinni jätma?",
        parts: [
          [
            "Mille eest tuleb maksta ka puhkepäeval?",
            "Mari rendib pagarikoja ruume sügiseni. Rendi päevane osa on 80 eurot, olgu ahi kuum või külm. Kui Mari homme poodi ei ava, jääb ta päeva lõpuks 80 euroga miinusesse.\n\nLahti tehes peab Mari ostma jahu, maksma ahju elektri eest ja tasuma abilisele töötundide järgi. Kui Mari homseks abilist ei telli, säästab ta selle raha. Need kulud saab ta seega ära hoida. Ta vajabki homse otsuse jaoks just nende kulude summat.",
          ],
          [
            "Kui palju tasub ahju panna?",
            "Läheduses müüakse samasuguseid saiu kahe euroga. Mari arvestab, et selle hinnaga leiab ta ostja igale tabelis toodud saiale. Kallimat saia läheksid ostjad juba mujale otsima. Nii tegutseb Mari hinnavõtjana. Ta saab valida, kui palju toota, aga müügihind on talle turul ette antud.\n\nÜks ahjutäis on 50 saia. Mari võtab retsepti ja töögraafiku ning arvutab iga võimaliku koguse kohta kokku kulud, mis sõltuvad tootmismahust. Neid nimetatakse muutuvkuludeks. Kolmanda ahjutäie jaoks tuleks appi kutsuda veel üks inimene. Seepärast kasvab kulu just viimasel sammul eriti palju.",
            [
              ["Saiu päevas", "Müügitulu", "Muutuvkulu", "Pärast muutuvkulusid jääb"],
              ["0", "0 €", "0 €", "0 €"],
              ["50", "100 €", "85 €", "15 €"],
              ["100", "200 €", "150 €", "50 €"],
              ["150", "300 €", "270 €", "30 €"],
            ],
            "Teine ahjutäis toob juurde 100 eurot ja maksab 150 − 85 = 65 eurot. Kolmas tooks sama palju tulu, aga maksaks juba 270 − 150 = 120 eurot.",
          ],
          [
            "Millise kahjumi saab ära hoida?",
            "Kahe ahjutäiega jääb Marile rendi tasumiseks 50 eurot. Sellest puudub veel 30 eurot. Kinnise uksega jääks puudu kõik 80. Mari tellib homseks kahe ahjutäie jagu jahu.\n\nMajandusteaduses nimetatakse renti siin püsikuluks, sest see ei sõltu saiade arvust. Kui rendileping sügisel lõpeb, saab Mari ka seda väljaminekut vältida. Enne lepingu pikendamist peab ta hindama, kas müügist jääb kogu uue rendiperioodi peale piisavalt raha ka ruumide ja tema enda töö eest tasumiseks.",
          ],
        ],
        formula: "Avamise eelis = müügitulu − kõik kulud, mis poodi suletuna hoides ära jääksid",
        example: "Õhtul teatab ehitaja, et avatud poe juurde tuleb palgata liikluse korraldaja. Päev maksaks 60 eurot. Kahe ahjutäie puhul jääks pärast talle tasumist 50 − 60 = −10 eurot. Koos rendiga kaotaks Mari 90 eurot. Nüüd säästab ta poe sulgemisega kümme eurot.",
        trap: "Liikluse korraldaja küsib sama tasu iga positiivse tootmismahu korral. Kuigi tasu ei sõltu saiade arvust, tuleb see avamise ja sulgemise võrdlusse sisse võtta.",
        calc: ["Teises pagarikojas ostetaks parima päevaplaani korral 60 kringlit hinnaga 5 eurot tükk. Avamisega kaasneks 245 eurot kulusid. Renti tuleb mõlemal juhul maksta 90 eurot. Mitu eurot võidab pagar avamisega?", 55, "€", "Kassa tooks sisse 60 × 5 = 300 eurot. Avades oleks päeva tulemus 300 − 245 − 90 = −35 eurot. Sulgedes kaotaks pagar kõik 90 eurot. Vahe on 90 − 35 = 55 eurot."],
        quiz: ["Millal on puhkepäev kindlasti odavam, kui ahju seiskamine ja taaskäivitamine ei maksa midagi?", ["Ühegi koguse müügitulu ei kata kõiki avamisega kaasnevaid kulusid.", "Päeva rent ületab saja saia müügitulu.", "Kõige soodsama plaani järgi jääb osa rendist katmata."], 0, "Esimesel juhul lisab iga tootmisplaan vältimatule rendikulule veel kahjumit. Ka osaliselt kaetud rent annab põhjuse pood avada."],
        apply: "Naaber pakub Mari poeruumi kasutamise eest homseks 55 eurot. Liikluse korraldajat pole kummalgi vaja. Kuidas peaks Mari otsustama?",
        model: "Kui 55 eurot jääb Marile pärast kõiki väljarentimise kulusid, on seda viis eurot rohkem kui küpsetamisest saadav 50 eurot. Mari rendiks ruumi välja. Oma tavapärast 80 euro suurust renti maksab ta mõlemal juhul.",
        real: {
          title: "Millised lennud jättis Wizz Air lennuplaani?",
          bridge: "Pagar kaalub, kas avada pood veel üheks päevaks. Lennufirma peab samal põhjusel kaaluma iga väljumist eraldi. Milline kulu jääks talle ka siis, kui lennuk seisaks?",
          text: "Koroonapandeemia ajal vähenes Euroopas lennureiside arv järsult. Wizz Air vedas 2021. aasta märtsis lõppenud majandusaastal 10,2 miljonit reisijat, aasta varem 40 miljonit. Ettevõtte aastakahjum oli 576 miljonit eurot. Ta eelistas lende, millelt laekus rohkem raha, kui nende tegemiseks kulus, ning korraldas muu hulgas tellimuslende inimeste kojutoomiseks. Aastakahjumist üksi ei selgu, kui palju ettevõte oleks mõne konkreetse lennu ärajätmisega säästnud.",
          sources: [
            ["Wizz Airi 2021. majandusaasta tulemused, lk 1–2", "https://wizzair.com/cms/api/docs/default-source/downloadable-documents/corporate-website-transfer-documents/results-and-presentations/wizz-air-fy21-results---02-06-2021.pdf"],
          ]
        },
      },
      {
        topic: "Monopoli hind ja piirtulu",
        title: "Miks jääb kontserdisaali vabu kohti?",
        question: "Korraldaja saaks müüa ühe pileti veel, kui ta küsiks kõigilt kaks eurot vähem. Kui palju tooks see kuulaja kassasse juurde?",
        parts: [
          [
            "Mida saab korraldaja ise valida?",
            "Mari sai müüa iga uue ahjutäie sama hinnaga. Kontserdikorraldaja olukord on teistsugune. Külaliskvartett esineb linnas ühel õhtul. Piletite müügi ainuõigus ehk monopol kuulub korraldajale. Kuulaja võib aga valida mõne muu kontserdi või hoopis koju jääda.\n\nKorraldaja peab enne müügi algust välja kuulutama ühe hinna kõigile. Ta on varasemate broneeringute põhjal hinnanud, mitu inimest iga hinna korral tuleks. Oletame, et tema hinnang peab täpselt paika. Saalis on 30 kohta ja iga külastaja kohta tuleb korraldajal tasuda kaheksa eurot teeninduskulu. Muusikute tasu on juba kokku lepitud.",
          ],
          [
            "Kuhu kaob suurem osa uue pileti rahast?",
            "Vaata tabelis ridu, kus kuulajaid on 18 ja 19. Esimesel juhul maksaksid kõik 44 eurot. Üheksateistkümnes kuulaja tuleks alles 42 euroga. Sel juhul jääb ka igaühelt ülejäänud 18 kuulajast saamata kaks eurot.",
            [
              ["Kuulajaid", "Hind kõigile", "Piletitulu", "Pärast teeninduskulu"],
              ["17", "46 €", "782 €", "646 €"],
              ["18", "44 €", "792 €", "648 €"],
              ["19", "42 €", "798 €", "646 €"],
              ["20", "40 €", "800 €", "640 €"],
            ],
            "Uus kuulaja toob 42 eurot, senistelt ostjatelt jääb saamata 18 × 2 = 36 eurot. Tulu kasvab seega kuus eurot. Sama vastuse annab 798 − 792.",
          ],
          [
            "Kuidas leida parim piletihind?",
            "Ühe lisapileti müügiga kaasnevat kogutulu muutust nimetatakse piirtuluks. Kaheksateistkümnes pilet lisab tulule kümme eurot ja kulule kaheksa. Selle pileti müük parandab tulemust kahe euro võrra. Järgmise ostja teenindamine maksab samuti kaheksa eurot, aga kuuest lisaeurost jääb selleks väheks.\n\nIga järgmise ostja meelitamiseks tuleks hinda jälle kaks eurot langetada. See puudutaks järjest rohkem inimesi. Seega väheneb piirtulu veelgi. Korraldaja valib 18 kuulajat ja kuulutab hinnaks 44 eurot.",
          ],
          [
            "Kust tuleb piirtulu valem?",
            "Tähistame kuulajate arvu tähega Q. Tabeli hinnad saame reeglist 80 − 2Q. Näiteks 18 kuulaja juures lahutame 80 eurost 36 eurot. Kui korrutame hinna piletite arvuga, saame kogutuluks 80Q − 2Q².\n\nKui kogust saaks muuta imeväikeste sammudega, annaks tulu muutumise kiiruse selle avaldise tuletis 80 − 4Q. Ruutliikme tuletises korrutame kordaja 2 astendajaga 2 ja vähendame astendajat ühe võrra. Võrdsustades selle kaheksaeurose piirkuluga, saamegi Q = 18. Tervete piletite puhul tasub tulemus naaberridadega üle kontrollida.",
          ],
        ],
        formula: "Ühtse hinna korral on lisapileti piirtulu = uus piletihind − seniste ostjate arv × hinnalangus",
        example: "Kui saalis oleks ainult 17 kohta, lõpeks müük enne kõige tulusama koguseni jõudmist. Korraldaja valiks 46 eurot. Kaheksateistkümnenda tooli lisamine annaks talle kõige rohkem 648 − 646 = 2 eurot lisakatet.",
        trap: "Piirtulu ütleb, kui palju tulu lisandub. Ostjale tuleb välja kuulutada hind, mille juures soovitud arv kuulajaid pileti ostaks.",
        calc: ["Teise kontserdi piletihind on 100 − 2Q eurot ja ühe lisakülastaja kulu 20 eurot. Kohti jätkub. Milline ühtne hind annaks suurima kasumi?", 60, "€", "Kogutulu on 100Q − 2Q². Selle tuletis 100 − 4Q võrdub 20-ga, kui Q on 20. Sellise publiku puhul saab küsida 100 − 2 × 20 = 60 eurot."],
        quiz: ["Miks kasvatab üheksateistkümnes kuulaja müügitulu vähem kui 42 euro võrra?", ["Muusikud saavad iga lisapiletiga suurema tasu.", "Külastaja teenindus maksab kaheksa eurot.", "Ka teised 18 kuulajat saaksid pileti odavamalt."], 2, "Teeninduskulu mõjutab kasumit. Müügitulu arvutuses vähendab juurdekasvu seniste ostjate peale kokku tehtud 36 euro suurune allahindlus."],
        apply: "Tudengipilet maksaks 30 eurot. Neli tudengit tuleks juurde ning kolm senist ostjat saaksid soodustust. Kui palju võiks maksimaalselt maksta tudengistaatuse kontroll kõigi peale kokku?",
        model: "Neljalt uuelt kuulajalt jääks 4 × (30 − 8) = 88 eurot. Kolmelt seniselt ostjalt laekuks 3 × (44 − 30) = 42 eurot vähem. Kontrollile võiks kuluda kuni 46 eurot. Siis oleksid kaks võimalust võrdsed.",
        real: {
          title: "Kuidas müüdi Oasise seisupileteid?",
          bridge: "Arvutasime ühe hinna kõigile. Kuidas muutub sinu tõlgendus, kui kaks fänni ostavad samasuguse seisukoha eri hinnaga? Pööra tähelepanu sellele, millised piletid olid järjekorra lõpus veel saadaval.",
          text: "2024. aasta augustis algas Suurbritannias ansambli Oasis kontsertide piletimüük. Briti konkurentsiameti uurimise järgi müüs Ticketmaster seisupileteid kahe hinnaga. Kui odavamad piletid otsa said, jäid alles kallimad. Nii võis sama liiki koha hind sõltuda sellest, millal ostja järjekorras ette jõudis. Amet ei leidnud tõendeid, et arvutiprogramm oleks müügi ajal hinda nõudluse järgi muutnud. Kahe hinnataseme olemasolust ei saa arvutada, milline ühtne hind oleks toonud suurima kasumi.",
          sources: [
            ["Briti konkurentsiameti ülevaade Ticketmasteri müügist", "https://www.gov.uk/government/news/cma-secures-changes-from-ticketmaster-following-oasis-tickets-investigation"],
            ["Ühendkuningriigi valitsuse ülevaade 2024. aasta piletimüügist", "https://www.gov.uk/government/calls-for-evidence/putting-fans-first-call-for-evidence-on-pricing-practices-in-the-live-events-sector/outcome/government-response-to-the-call-for-evidence-on-pricing-practices-in-the-live-events-sector"],
          ]
        },
      },
      {
        topic: "Mänguteooria ja kampaaniavõistlus",
        title: "Kas osta reklaami, kui teine pood teeb sama?",
        question: "Kahe rattapoe omanikud teavad, et mõlemal jääks rohkem raha alles, kui kumbki reklaami ei ostaks. Miks võivad mõlema kuulutused siiski laupäevases lehes ilmuda?",
        parts: [
          [
            "Kellelt tulevad uued ostjad?",
            "Turuväljaku kaks rattapoodi müüvad samu rattatulesid. Reedel keskpäevaks peab kumbki omanik otsustama, kas osta laupäevasesse lehte kuulutus. Kumbki ei tea veel naabri otsust.\n\nTavalisel laupäeval teenib kumbki 90 eurot kasumit. Kuulutus maksab 30 eurot. Kui lehes paistab silma ainult üks pood, võidab ta juurde ostjaid, kelle ostudest jääb pärast kaubakulu alles 60 eurot. Sellest 50 eurot oleksid ostjad muidu jätnud naaberpoodi ja kümme eurot tuleb inimestelt, kes muidu poleks rattatuld ostnud.",
          ],
          [
            "Kuidas lugeda kahe otsustaja tabelit?",
            "Kui reklaamib ainult A, teenib ta 90 + 60 − 30 = 120 eurot. Pood B kaotab 50 eurot ja teenib veel 40. Oletame, et kui reklaamivad mõlemad, jäävad ostuplaanid endiseks. Mõlemad maksavad siis lehele 30 eurot ja kummagi kasum langeb 60 euroni.",
            [
              ["Poe A valik", "B loobub", "B reklaamib"],
              ["A loobub", "90 € ja 90 €", "40 € ja 120 €"],
              ["A reklaamib", "120 € ja 40 €", "60 € ja 60 €"],
            ],
            "Esimene arv näitab alati A ja teine B kasumit. Näiteks alumises vasakpoolses lahtris ostab kuulutuse ainult A.",
          ],
          [
            "Mida teeksid poe A juhina?",
            "Kata kõigepealt kinni parem veerg. Kui B loobuks, annaks reklaam sulle 120 eurot senise 90 asemel. Nüüd jäta nähtavale ainult parem veerg. Kui B reklaamiks, saaksid oma kuulutusega 60 eurot loobumise korral teenitava 40 asemel.\n\nMõlema võimaluse korral on reklaam sinu parim vastus. Kui üks strateegia annab konkurendi iga valiku korral teisest suurema kasumi, nimetatakse seda rangelt domineerivaks strateegiaks. Poe B juht jõuab ridu ükshaaval vaadates samale järeldusele.",
          ],
          [
            "Miks väiksem kasum püsima jääb?",
            "Kui mõlemad ostavad kuulutuse, ei saa kumbki oma tulemust üksinda valikut muutes parandada. Sellist valikupaari nimetatakse Nashi tasakaaluks. Kumbki teeniks reklaamita 30 eurot rohkem, aga kumbki ei saa üksinda otsustada, et leht ilmub sootuks ilma rattapoodide kuulutusteta. Sellist huvide vastuolu tuntakse vangide dilemmana.",
          ],
        ],
        formula: "Oma otsuse muutmise kasu = kasum uue valikuga − kasum senise valikuga, kui konkurendi otsus jääb samaks",
        example: "Kui mõlemad kuulutused on tellitud, kaalub A omanik tellimuse tühistamist. Ta säästaks 30 eurot reklaamiraha, aga kaotaks ostudelt 50 eurot katet. Kasum väheneks 20 euro võrra. Sama vastuse annab tabelis liikumine paremast alumisest lahtrist otse üles.",
        trap: "Mööda diagonaali liikudes muutub korraga kahe poe valik. Nii saad võrrelda nende ühist kasumit, aga ühe omaniku võimaluste hindamiseks liigu ainult mööda rida või veergu.",
        calc: ["Mõlemad poed pakuvad nüüd tasuta kojutoomist ja teenivad kumbki 74 eurot. Kui ainult A küsiks tarne eest tasu, teeniks ta 53 eurot. Mitme euro võrra A kasum sel juhul väheneks?", 21, "€", "Jätame B tarne tasuta. A kasum kahaneb 74 eurolt 53 eurole, seega kaotab ta 74 − 53 = 21 eurot."],
        quiz: ["Kummalgi poel pole võimalik üksi otsust muutes kasumit suurendada. Milline väide tuleneb sellest alati?", ["Poodide kasumite summa on suurim võimalik.", "Tegu on Nashi tasakaaluga.", "Ka teise poe mis tahes muu valiku korral oleks praegune otsus kummalegi parim."], 1, "Tasakaalu hindame teise poe tegeliku valiku juures. Viimane väide eeldaks lisaks, et kontrollisime kõiki teise poe ülejäänud võimalusi."],
        apply: "Kuulutus kallineb 30 eurolt 55 eurole. Ostjate käitumine jääb samaks. Millises tabeli lahtris sooviksid nüüd olla, kui naaber kuulutuse ostab? Leia mõlemad tasakaalud, kus poed valivad kindla tegevuse.",
        model: "Kui naaber reklaamib, saan reklaamiga 60 − 25 = 35 eurot ja loobudes 40. Loobuksin. Kui naaber ei reklaami, annaks kuulutus 120 − 25 = 95 eurot loobumise 90 vastu. Nüüd on kaks sellist tasakaalu. Ühes reklaamib ainult A, teises ainult B.",
        real: {
          title: "Miks maksta otsingumootorile oma nime eest?",
          bridge: "Kas konkurendil oleks võimalik võtta endale isegi ostja, kes otsib nime järgi just sinu poodi? Bingi katse aitab mõõta, kui palju klõpse võis teisele ettevõttele minna.",
          text: "2014. aasta jaanuaris kestis USAs üheksa päeva Bingi katse. Loos määras, mitut reklaami võis kasutaja otsingutulemuste kohal näha. Kui kasutaja otsis ettevõtet nime järgi ja ettevõtte enda reklaam oli nähtav, said teised reklaamijad endale hinnanguliselt 1–5% klõpsudest, mis muidu oleksid läinud sellele ettevõttele. Ettevõte võis seega osta reklaami ka oma seniste külastajate hoidmiseks. Klõpsude järgi ei saa veel otsustada, kas nii säilinud ostude kate tasus reklaamiarve.",
          sources: [
            ["Simonovi, Nosko ja Rao uurimuse kokkuvõte Columbia ülikoolis", "https://business.columbia.edu/faculty/research/competition-and-crowd-out-brand-keywords-sponsored-search"],
            ["Uurimuse täistekst ja Bingi katse kirjeldus", "https://gwern.net/doc/economics/advertising/2018-simonov.pdf"],
          ]
        },
      },
      {
        topic: "Kvaliteet ja varjatud teave",
        title: "Miks kaovad müügilt head kasutatud kaamerad?",
        question: "Liis maksaks kontrollitud kaamera eest 500 eurot. Müüjale piisaks 420 eurost. Kuidas võib mõlemale kasulik tehing ikkagi ära jääda?",
        parts: [
          [
            "Kaks ühesugust kuulutust",
            "Liis vajab stuudiosse varukaamerat. Ta leiab müügiportaalist sama mudeli mitu eksemplari. Kõik näevad piltidel välja nagu uued. Mõnel kaameral jääb aga katik aeg-ajalt kinni. Sellise rikkega kaamera ostaks Liis varuosadeks ja maksaks selle eest kuni 100 eurot. Töökorras seadme eest maksaks ta kuni 500 eurot.\n\nPärast mitut aastat pildistamist teab senine omanik, kas katik tõrgub. Liis ei näe seda kuulutusest ja ühel proovipildil ei pruugi viga ilmneda. Kui üks tehingupool teab kauba kohta midagi olulist, mida teine ei tea, räägitakse teabe asümmeetriast.",
          ],
          [
            "Kui palju pakkuda enne kontrolli?",
            "Remonditöökoja varasemate kontrollide põhjal arvab Liis esialgu, et neljast sama mudeli kaamerast kolm on töökorras ja üks vigane. Kujutame korraks ette, et ta ostaks kõik neli. Nii on kergem näha, kui palju oleks üks juhuslikult valitud kaamera talle keskmiselt väärt.",
            [
              ["Seisukord", "Kaameraid", "Väärtus ühe kohta", "Väärtus kokku"],
              ["Töökorras", "3", "500 €", "1500 €"],
              ["Rikkega", "1", "100 €", "100 €"],
              ["Kokku", "4", "–", "1600 €"],
            ],
            "Nelja kaamera koguväärtus on 1600 eurot. Ühe kohta teeb see 1600 ÷ 4 = 400 eurot.",
          ],
          [
            "Millised müüjad vastavad?",
            "Neljasada eurot on ühe kaamera oodatav väärtus. Kui Liis lähtub ainult rahalisest keskmisest, nimetame teda riskineutraalseks. Selle eelduse korral on 400 eurot tema kõrgeim pakkumine, kuni ta usub, et iga neljas seade on vigane.\n\nLiis saadab pakkumise kõigile müüjatele. Töökorras kaamerate omanikud saavad seadet ise edasi kasutada ja loobuksid sellest alles 420 euro eest. Nemad keelduvad. Kui Liis teab nüüd ka müüjate alampiiri, peab ta oma hinnangut muutma. Vastanutel saab olla ainult rikkega kaamera. Selle eest pakuks ta kuni 100 eurot.\n\nHind mõjutas seda, millise kvaliteediga kaubad üldse müüki jäid. Kui ostjate teadmatus tõrjub turult just parema kauba, on tegu ebasoodsa valikuga.",
          ],
          [
            "Kes peaks kontrolli eest maksma?",
            "Töökoda pakub põhjalikku katikutesti, mis meie näites eristab korras ja rikkega seadmeid eksimatult. Müüja saab kaasa seerianumbriga protokolli, mida ostja saab töökojast kontrollida. Korras seadme omanikul tekib võimalus oma väidet tõendada. Rikkega kaamera omanik ei saa sama tõendit üksnes selle eest makstes.",
          ],
        ],
        formula: "Oodatav väärtus = korras kaamera tõenäosus × selle väärtus + rikkega kaamera tõenäosus × selle väärtus",
        example: "Kui test maksab 30 eurot ja korras kaamera müüakse 470 euroga, jääb müüjale 440 eurot. Seda on 20 eurot rohkem kui tema alampiir. Liis maksab oma ülempiirist 30 eurot vähem. Kokku võidavad osalised pärast kontrolli kulu 50 eurot.",
        trap: "Peidetud rike oli olemas juba enne ostu. Kui Liis pärast kindlustuse sõlmimist kaamerat hooletumalt hoiab, muutus hoopis tema käitumine lepingu mõjul. Seda nimetatakse moraaliriskiks.",
        calc: ["Liis hindab teise mudeli töökorras kaamerat 800 eurole ja rikkega seadet 200 eurole. Korras kaamera saamise võimalus on 60%. Kui palju pakuks riskineutraalne Liis enne kontrolli kõige rohkem?", 560, "€", "Kui 60 kaamerat sajast on korras, jääb 40 rikkega seadet. Keskmine väärtus on (60 × 800 + 40 × 200) ÷ 100 = 560 eurot."],
        quiz: ["Millise juhtumi puhul on tegemist moraaliriskiga?", ["Pärast varguskindlustuse ostmist jätab rattur ratta sagedamini lukustamata.", "Ratta omanik teab enne müüki raami praost, mida ostja ei näe.", "Ostja laseb mehaanikul raami kontrollida."], 0, "Kindlustus muudab osa varguse tagajärgedest ratturi jaoks kergemaks ja ta võib võtta senisest suurema riski. Raami pragu on juba enne lepingut olemas."],
        apply: "Müüja soovib korras kaamera eest 420 eurot kätte saada ja Liis maksaks kõige rohkem 500. Millise testihinna korral pole neil enam võimalik kontrolli tulemusest mõlemal võita?",
        model: "Kahe hinna vahe on 500 − 420 = 80 eurot. Kui test maksab täpselt 80 eurot, kulub kogu võimalik võit kontrollile. Kallima testi korral oleks vähemalt ühel poolel kasulikum ostust või müügist loobuda.",
        real: {
          title: "Kuidas CarMax kasutatud autosid eristab?",
          bridge: "Kaamera kontrollist oli abi siis, kui ka ostja sai tulemust usaldada. Mida peaks kasutatud auto müüja näitama, et saaksid hinnata tema kontrolli põhjalikkust?",
          text: "USAs müüs CarMax 2024. aasta veebruaris lõppenud majandusaastal jaeklientidele 765 572 kasutatud autot. Ettevõte kirjeldab ostjale oma kontrolli käiku. Muu hulgas vaadatakse üle sõiduki ajalugu ja tehakse vähemalt 125 kontrolli. Jaemüügi nõuetele mittevastava auto võib ettevõte müüa oksjonil. Ostja saab uurida, mida kontroll hõlmab. Kontrollpunktide arv üksi ei näita, kui paljudel autodel pärast müüki rike ilmnes.",
          sources: [
            ["CarMaxi 2024. majandusaasta aruanne", "https://www.sec.gov/Archives/edgar/data/1170010/000117001024000034/kmx-20240229.htm"],
            ["CarMaxi selgitus autode kontrollimise kohta", "https://www.carmax.com/faq/finding-a-car/how-does-carmax-choose-the-cars-that-you-sell"],
          ]
        },
      },
    ]
  },
  {
    id: "avalik",
    title: "Avalik majandus ja heaolu",
    goal: "Oskad arvestada kõrvaliste inimeste kasu ja kahju, analüüsida tulude jaotust ning võrrelda avalikku projekti olukorraga, kus projekt jääks tegemata.",
    reading: [["OpenStax 12.3 · Keskkonnapoliitika majanduslikud vahendid", "https://openstax.org/books/principles-economics-3e/pages/12-3-market-oriented-environmental-tools"], ["OpenStax 13.3 · Avalikud hüvised", "https://openstax.org/books/principles-economics-3e/pages/13-3-public-goods"], ["OpenStax 15.4 · Sissetulekute ebavõrdsus", "https://openstax.org/books/principles-economics-3e/pages/15-4-income-inequality-measurement-and-causes"], ["OpenStax 15.5 · Ümberjaotuspoliitika", "https://openstax.org/books/principles-economics-3e/pages/15-5-government-policies-to-reduce-income-inequality"], ["MIT OpenCourseWare · Avaliku projekti tasuvusanalüüs", "https://ocw.mit.edu/courses/14-41-public-finance-and-public-policy-fall-2024/pages/lecture-6-costbenefit-analysis/"]],
    lessons: [
      {
        topic: "Välismõju ja Pigou maks",
        title: "Kui palju maksab üks öine kaubavedu?",
        question: "Kauplus vajab hommikuks värsket kaupa. Vedaja saaks selle öösel odavamalt kohale tuua. Kas öine sõit tasub end ära ka siis, kui arvestada lähedal elavate peredega?",
        parts: [
          [
            "Mille eest kauplus juurde maksaks?",
            "Poe tavapärane kaubaauto jõuab kohale kell seitse. Enne avamist jääb kauba väljapanekuks nii vähe aega, et hommikul tuleb appi kutsuda lisatöötaja. Kell viis saaks kauba vastu võtta öövahetus. Töögraafikust selgub, et pood säästaks siis hommikuse lisatöö pealt 12 eurot.\n\nVarasemaks tarneks peab vedaja saatma välja eraldi auto. Juhi tööaeg, kütus ja auto kulumine maksavad kokku 9 eurot. Hommikune auto teenindab edasi teisi poode ja selle kulu ei muutu. Seega on vedaja kulu ühe lisasõidu kohta ehk piirkulu 9 eurot.",
          ],
          [
            "Kuidas jaguneb kolmeeurone võit?",
            "Vedaja küsib varase tarne eest 10 eurot. Poele jääb 12 euro suurusest säästust alles 2 eurot. Vedaja saab 10 eurot ja kulutab 9, nii et temale jääb üks euro. Kahe peale võidavad nad 3 eurot.\n\nKell viis veeretab autojuht metallist kaubakärud üle hoovikivide. Kümnel elanikul katkeb uni. Nemad veolepingut ei sõlminud ja kummagi ettevõtte arvestuses nende ebamugavus ei kajastu. Sellist kõrvalistele inimestele langevat kahju nimetatakse negatiivseks välismõjuks.",
          ],
          [
            "Mis hinnaga saaks hoovis vaikuse?",
            "Oletame kahju hindamiseks, et iga äratatud elanik maksaks selle häiringu vältimise eest 50 senti. Kümne inimese peale on kahju 5 eurot. Koos vedaja kuluga saame ühiskondlikuks piirkuluks 14 eurot. Varasema tarne kasu jääb sellest kahe euro võrra väiksemaks.",
            [
              ["Kelle olukord muutub?", "Sääst või tulu", "Kulu või kahju", "Vahe"],
              ["Kauplus", "12 €", "10 €", "+2 €"],
              ["Vedaja", "10 €", "9 €", "+1 €"],
              ["Elanikud", "0 €", "5 €", "−5 €"],
              ["Kõik kokku", "22 €", "24 €", "−2 €"],
            ],
            "Poe makstud 10 eurot on vedaja tulu. Osaliste tulemusi kokku liites langeb see makse välja.",
          ],
          [
            "Kuidas mõjutab tasu vedaja valikut?",
            "Kui linn küsiks iga sellise sõidu eest 5 eurot, peaks vedaja küsima poelt vähemalt 14 eurot. Poel on odavam maksta 12 eurot hommikuse lisatöö eest. Tavakäruga varane vedu jääks ära.\n\nSellist väliskahju arvesse võtvat maksu nimetatakse Pigou maksuks. Siin häirib iga sõit elanikke võrdselt. Kui kahju sõltub liiklusmahust, lähtutakse maksu määramisel ühe sõidu lisakahjust ühiskonnale kõige kasulikuma sõitude arvu juures.",
          ],
        ],
        formula: "Ühe lisasõidu ühiskondlik piirkulu = vedaja lisakulu + teistele tekitatud lisakahju",
        example: "Kummiratastega käru rent maksaks ühe tarne kohta 2 eurot ja kaotaks häiriva kolina. Kui linn vaikse tarne maksust vabastab, kulub vedajal nüüd 9 + 2 = 11 eurot. Varane tarne säästab poele endiselt 12 eurot. Hinnaga 11,50 eurot võidaksid pood ja vedaja kumbki 50 senti ning elanikud saaksid edasi magada.",
        trap: "Kui vedaja maksab ja sõidab ikka, jääb kahju elanikele alles. Maksutulu saab linn. Kõigi tulemuste liitmisel läheb maks vedaja kuluna maha ja lisandub linnale tuluna.",
        calc: ["Linn hindab, et soovitud liiklusmahu juures kannatab ühe lisasõidu müra tõttu 24 inimest. Igaühe kahju on 25 senti. Kui suur peaks olema sõidu eest võetav Pigou maks eurodes, kui muid välismõjusid pole?", 6, "€", "Liidame 24 inimese kahju. Kokku saame 24 × 0,25 = 6 eurot."],
        quiz: ["Kõik veoautod maksavad öösel 5 eurot sõidu eest. Millisel juhul maksab vedaja rohkem, kui ta kõrvalistele inimestele kahju tekitab?", ["Iga auto põhjustab viis eurot kahju.", "Vaikse auto sõit häirib elanikke kahe euro ulatuses.", "Tänava sulgemise järel teeb iga auto kaheksa eurot kahju."], 1, "Vaikse auto puhul ületab maks kahju kolme euro võrra. Ühtne tasu ei motiveeri vedajat vaiksemat tehnikat ostma."],
        apply: "Kuidas selgitaksid välja, kas öiste kaubavedude piirang vähendab kogu linna elanike ajakulu ja häiringuid?",
        model: "Võrdleksin enne ja pärast piirangut nii öist müra kui ka hommikusi sõiduaegu. Loendaksin sõite kõrvaltänavatel ja kontrolliksin muutust sarnases piirkonnas, kus piirang ei kehti. Osa öisest mürast võib asenduda hommikuse ummikuga.",
        real: {
          title: "Kuhu läksid autod pärast Londoni ummikumaksu kehtestamist?",
          bridge: "Ka linnaliikluses võib üks sõit teha teiste elu kallimaks. Kui kehtestada sõidu eest tasu, siis kuidas eristada päriselt ära jäänud sõitu kõrvaltänavale kolinud sõidust?",
          text: "London kehtestas 2003. aasta veebruaris kesklinnas ummikumaksu. Transport for Londoni 2004. aasta hinnangul jäi tasulisel ajal piirkonda tegemata 65 000–70 000 autosõitu. Neist umbes 50–60% asendus ühissõidukiga liikumisega. Vahemike alumiste piiride järgi teeb see 65 000 × 0,50 = 32 500 sõitu.\n\nNeist 65 000–70 000 sõidust umbes 20–30% puhul valiti kesklinnast mööduv teekond. Elanike kasu hindamiseks tuleb uurida liiklust ka ümbersõiduks kasutatavatel tänavatel.",
          sources: [
            ["Transport for London, 2003/04. aasta aruande liiklusanalüüs", "https://content.tfl.gov.uk/annrep-03-04.pdf#page=49"],
          ]
        },
      },
      {
        topic: "Avalikud hüvised ja tasuta kaasasõit",
        title: "Miks külarahvas sireeni jaoks raha kokku ei saa?",
        question: "Kolm talu tahavad üleujutusest varem teada saada. Kõik peavad uut andurit vajalikuks, aga keegi ei taha kogu arvet tasuda. Kas andur tasub osta?",
        parts: [
          [
            "Mida muudaks üks minut?",
            "Kolme jõeäärse talu lähedal tõuseb vesi kevaditi kiiresti. Sireen annab märku siis, kui madalam tee on juba peaaegu vee all. Ülesvoolu saaks panna anduri, mis jätaks peredele tegutsemiseks ühe minuti rohkem.\n\nAnduri rent koos hooldusega maksab 80 eurot aastas. Vana sireeni tuleb hooldada kummalgi juhul, seega selle kulu otsust ei mõjuta.",
          ],
          [
            "Kas iga talu peaks ostma oma minuti?",
            "Kui üks talu tellib anduri, kostab varasem hoiatus kõigi kolme õuele. Esimese pere kuuldu jätab teistele alles terve minuti. Pealegi oleks keeruline suunata heli nii, et maksmata jätnud naaber seda ei kuuleks.\n\nKui ühe inimese kasutus ei vähenda teiste võimalusi, puudub tarbimises konkurents. Kui kõrvalejätmine on võimatu või väga kulukas, pole kasutajaid võimalik tõhusalt välistada. Mõlema omadusega hüvist nimetatakse puhtaks avalikuks hüviseks. Meie külas on selliseks hüviseks sireeni kuuldekauguses leviv hoiatus.",
          ],
          [
            "Kui palju on pered nõus aasta eest maksma?",
            "Esimese talu peremees jõuaks lisaminutiga sulgeda laoruumi veetõkke. Üleujutuse tõenäosust ja võimalikku kahju arvestades maksaks ta varasema hoiatuse eest kuni 40 eurot aastas. Teistes taludes on kaitstavat vara vähem. Tabel näitab iga pere maksevalmidust ja üht võimalust arve jagamiseks.",
            [
              ["Talu", "Suurim vastuvõetav aastamakse", "Pakutud osamakse", "Kasu pärast makset"],
              ["Jõe", "40 €", "32 €", "8 €"],
              ["Silla", "35 €", "28 €", "7 €"],
              ["Luha", "25 €", "20 €", "5 €"],
              ["Kokku", "100 €", "80 €", "20 €"],
            ],
            "Üks võimalik kokkulepe on küsida igalt perelt neli viiendikku tema hinnatud kasust. Kokku saab täpselt 80 eurot.",
          ],
          [
            "Kuidas võib kasulik ost ikkagi ära jääda?",
            "Lisaminut on peredele kokku väärt 40 + 35 + 25 = 100 eurot aastas. Pärast rendikulu jääb üle 20 euro väärtuses kasu. Ükski pere ei maksaks üksi üle 40 euro.\n\nKui Jõe ja Silla talu võtavad arve kahe peale, saab Luha talu kogu kasu tasuta. Kui kõik ootavad, et teised maksavad, võib andur jääda tellimata. Seda nimetatakse tasuta kaasasõitja probleemiks. Üks lahendus on eelkokkulepe, mis jõustub alles kõigi kolme nõusolekul.",
          ],
        ],
        formula: "Ühise paranduse aastane puhaskasu = perede aastaste maksevalmiduste summa − paranduse aastane lisakulu",
        example: "Tarnija pakub teist andurit, mis annaks veel ühe minuti. Kõige vajalikumad tööd jõuab esimese lisaminutiga juba ära teha. Järgmist minutit hindavad pered vastavalt 15, 10 ja 5 eurole aastas. Kui teine andur maksab 40 eurot aastas, jääb selle lisakasu kulust 10 eurot väiksemaks. Küla võiks piirduda ühe uue anduriga.",
        trap: "Esimese minuti väärtus ei näita, kui palju tasub järgmise eest maksta. Ka annetustest laekunud summa võib olla eksitav, sest annetaja arvestab teiste võimalike maksetega.",
        calc: ["Teises külas saaksid uuest sireenist kasu neli peret. Nad oleksid valmis selle eest aastas maksma kuni 30, 45, 50 ja 25 eurot. Teenuse aastahind on 115 eurot. Mitu eurot puhaskasu tooks sireen küla peale aastas?", 35, "€", "Kõik neli peret kuulevad sama sireeni. Ühisest kasust lahutame ühe aastaarve. Alles jääb 150 − 115 = 35 eurot."],
        quiz: ["Millist hüvist saavad kasutada kõik soovijad, kuigi iga kasutaja võib teistele jäävat kogust vähendada?", ["Läheduses kuuldav sireeniheli.", "Ainult liikmetele parooliga avanev helisalvestis.", "Kõigile püügiks avatud järve kalavaru."], 2, "Püüdja viib kala järvest ära ja teistele jääb vähem saaki. Sellist hüvist nimetatakse ühisressursiks."],
        apply: "Külavanem tahab anduri eest küsida kõigilt võrdselt. Miks võib selle ettepaneku vastuvõtmine olla keeruline?",
        model: "Võrdne osa oleks ligi 26,67 eurot pere kohta. Luha talu hindas kasu 25 eurole ja tal oleks põhjust ettepanek tagasi lükata. Küsiksin, kas suurema kasuga pered on valmis võtma pisut suurema osa arvest enda kanda.",
        real: {
          title: "Mida mõõdeti Eesti sireenivõrgu katsetel?",
          bridge: "Külaelaniku jaoks on väärtus õigel ajal kuuldud hoiatus. Kas töötavate seadmete loendamisest piisab, et teada, kui palju kaitset inimene tegelikult sai?",
          text: "Päästeameti 2025. aasta juunikuu kokkuvõtte järgi võttis esimesel üleriigilisel katsel käivitusteate vastu 84 sireeniposti. Õigel ajal või hilinemisega hakkas tööle 70 posti. Kahe arvu vahe oli 14 posti.\n\nDetsembris kontrolliti pärast parandusi uuesti sireenide käivitumist ja mõõdeti kuues linnas helitugevust. Uue posti kasu hindamiseks oleks vaja teada, kui palju inimesi kuuleks tänu sellele hoiatust esimest korda õigel ajal. Töötavate seadmete arvust üksi see ei selgu.",
          sources: [
            ["Päästeamet, esimese üleriigilise katse tulemused 18. juunil 2025", "https://www.rescue.ee/et/uudised/ee-alarmi-esimene-ueleriigiline-test-toi-vaelja-tehnilised-torked-kuid-kiirendab-kriisivalmiduse-arendusi-2985"],
            ["Päästeamet, 10. detsembri 2025 katse ja helimõõtmised", "https://www.rescue.ee/et/uudised/ohuteavituse-testil-toimisid-koik-kanalid-3210"],
          ]
        },
      },
      {
        topic: "Tulude jaotus ja ümberjaotamine",
        title: "Kelle sissetulek kasvas, kui keskmine tõusis?",
        question: "Vallaleht teatab, et elanike keskmine kuusissetulek tõusis 100 eurot. Kuidas kontrollida, kas väiksema sissetulekuga peredel on nüüd kergem toime tulla?",
        parts: [
          [
            "Kust tuli sada eurot?",
            "Alustame neljast üksi elavast inimesest. Eelmisel aastal oli neil kuus kasutada vastavalt 600, 900, 1500 ja 2600 eurot. Nelja peale teeb see 5600 eurot. Kui jagada raha võrdselt, saaks igaüks 1400 eurot. See summa ongi nende keskmine kuusissetulek.\n\nTänavu kasvas kõige suurema sissetulekuga inimese kuutulu 400 euro võrra. Teiste tulud jäid samaks. Nelja peale on nüüd 6000 eurot ehk keskmiselt 1500 eurot inimese kohta. Nii võib vallalehe pealkiri olla täiesti õige ka siis, kui neljast inimesest kolm ei saanud eurotki juurde.",
          ],
          [
            "Kes jääb tulude järjestuses keskele?",
            "Kui reastad inimesed väiksemast tulust suuremani, jäävad keskele teine ja kolmas inimene. Paarisarvu inimeste puhul võetakse kahe keskmise tulu aritmeetiline keskmine. Nii saad mediaani. Siin on see mõlemal aastal (900 + 1500) ÷ 2 = 1200 eurot. Kõige jõukama inimese palgatõus järjekorda ei muutnud.\n\nVeel üks küsimus on, kui suur osa kogu rahast jõuab väiksema sissetulekuga pooleni. Selleks liidame kahe esimese inimese tulud ning jagame summa kõigi nelja inimese tuluga.",
            [
              ["Kuutulu", "Eelmisel aastal", "Tänavu"],
              ["Kaks väiksemat tulu kokku", "1500 €", "1500 €"],
              ["Kõik tulud kokku", "5600 €", "6000 €"],
              ["Kahe väiksema tulu osa", "26,8%", "25,0%"],
            ],
            "Väiksema tuluga poole osakaal langes ligikaudu 1,8 protsendipunkti. Neile kätte jääv summa püsis sama.",
          ],
          [
            "Kuidas joonistada tulude jaotust?",
            "Võta tänavused tulud. Esimene inimene moodustab neljandiku elanikkonnast ja saab 600 eurot ehk kümnendiku tulust. Esimesed kaks moodustavad poole ja saavad veerandi. Esimesed kolm saavad kokku 3000 eurot ehk poole kogutulust.\n\nMärgi rõhtteljele inimeste osakaal ja püstteljele nende kätte jõudnud tuluosa. Kui alustad nullist, ühendad arvutatud punktid ning lõpetad punktis, kus mõlemal teljel on 100%, saad Lorenzi kõvera. Võrdse jaotuse korral kulgeks see mööda diagonaali.",
          ],
        ],
        formula: "Rühma osakaal kogutulus (%) = rühma liikmete tulude summa ÷ kõigi inimeste tulude summa × 100",
        example: "Oletame, et suurima tuluga inimene maksab 200 eurot rohkem maksu ja kaks väikseima tuluga inimest saavad kumbki 100 eurot toetust. Maksude ja toetuste järel jääb neljale kasutada 700, 1000, 1500 ja 2800 eurot. Kontrolli järjekorda, sest toetused võivad seda muuta. Väiksema tuluga poole osa on nüüd 1700 ÷ 6000 × 100 ≈ 28,3%. Keskmine ei muutu, sest kogusumma jäi samaks.",
        trap: "See arvutus kirjeldab ümberjaotamise vahetut mõju. Kui toetuse saaja kaotab lisatööd tehes osa toetusest, võib ta muuta oma tööaega. Sel juhul muutuks ka jagatav kogusumma.",
        calc: ["Neljal üksi elaval inimesel jääb kuus pärast makse ja toetusi kasutada 3000, 900, 1500 ja 600 eurot. Mitu protsenti kõigi tulust saab väiksema sissetulekuga pool?", 25, "%", "Kaks väiksemat summat on 600 ja 900 eurot. Nende summa 1500 moodustab kõigi 6000 eurost ühe neljandiku ehk 25%."],
        quiz: ["Kõigi nelja inimese sissetulek kahekordistub. Mida näeme uuel Lorenzi kõveral?", ["See kattub varasemaga.", "See jõuab täpselt võrdsusjoonele.", "See eemaldub võrdsusjoonest."], 0, "Esimesed kaks saavad nüüd 3000 eurot 12 000 eurost. Nende osa on ikka veerand. Samamoodi jäävad paigale kõik teised punktid."],
        apply: "Vallaleht kirjutab, et väiksema tuluga poole tuluosa kasvas. Millal võiks nende ostujõud samal ajal väheneda?",
        model: "Kui vaesema poole tulu jääb eurodes samaks ja jõukamate tulu väheneb, kasvab esimese rühma osakaal. Kui toit ja eluase samal ajal kallinevad, saavad väiksema tuluga pered senise raha eest vähem osta.",
        real: {
          title: "Eesti suhtelise vaesuse piir 2023. aastal",
          bridge: "Meie väikese rühma keskmist mõjutas üks suur sissetulek. Mis juhtuks Eesti vaesuspiiriga, kui mediaani asemel kasutada keskmist?",
          text: "Statistikaamet arvestab eri suurusega leibkondade võrdlemisel sellega, et pereliikmed jagavad näiteks eluasemekulusid. Sel viisil kohandatud kuusissetulek oli Eestis 2023. aastal keskmiselt 1535 eurot ja selle mediaan 1345 eurot.\n\nSuhtelise vaesuse piiriks võetakse 60% mediaanist. Nii saadi 1345 × 0,60 = 807 eurot kuus. Keskmisest lähtudes saaksime 921 eurot. See 114-eurone erinevus näitab, miks tasub enne vaesusnäitajate võrdlemist uurida, mille järgi piir arvutati.",
          sources: [
            ["Statistikaamet, 2023. aasta sissetulekud ja vaesuspiirid, lk 11", "https://www.stat.ee/sites/default/files/2024-11/Pressikonverentsi%20esitlus%2006.11.24%20vaesus%20ja%20sissetulekud_05.11.2024.pdf#page=11"],
            ["Statistikaamet, suhtelise vaesuse mõõtmine", "https://www.stat.ee/et/suhteline-vaesus"],
          ]
        },
      },
      {
        topic: "Avaliku projekti tasuvusanalüüs",
        title: "Kas tasuta kasutatav sild tasub ehitada?",
        question: "Linn peab kaheks aastaks sulgema vana jalakäijate silla. Kas 19 000 eurot ajutise ülekäigu eest on liiga palju?",
        parts: [
          [
            "Millisest teekonnast aega maha arvata?",
            "Vana sild läheb remonti. Seni kulus õpilastel jõe äärest koolini kümme minutit. Ajutise sillaga kuluks kaksteist. Kui võtta võrdluseks eilne koolitee, jääks mulje, et linn maksab raha selle eest, et lapsed kaks minutit kauem kõnniksid.\n\nRemont algab aga mõlemal juhul. Ajutise ülekäiguta tuleks käia järgmise silla kaudu ja teekond võtaks 18 minutit. See on olukord, millega tuleb ehitust võrrelda. Igal samasse kohta viival käigul säästaks uus ülekäik 18 − 12 = 6 minutit.",
          ],
          [
            "Kuidas saavad minutid eurodeks?",
            "Linn hindab, et esimesel aastal lüheneks 12 000 ühe suuna käiku. Kuus minutit on kümnendik tunnist. Aasta peale säästetaks seega 1200 tundi. Oletame arvutuse jaoks, et kasutajad hindavad tunnist ajavõitu keskmiselt 10 eurole. Esimese aasta kasu oleks siis 12 000 eurot.\n\nTeisel aastal avatakse kooli kõrval spordihoone. Linn ootab seetõttu 1100 käiku rohkem. Üks käik säästab endiselt kümnendiku tunnist ehk ühe euro. Hooldus maksab kummalgi aastal 1000 eurot.",
            [
              ["Aasta", "Lühemaid käike", "Aja väärtus", "Pärast hoolduskulu"],
              ["Esimene", "12 000", "12 000 €", "11 000 €"],
              ["Teine", "13 100", "13 100 €", "12 100 €"],
            ],
            "Ehitaja pakutud 19 000 euro sees on ka silla hilisem eemaldamine. Pärast teist aastat kasutatakse taas vana silda.",
          ],
          [
            "Miks jagada teise aasta kasu kaks korda?",
            "Linn maksaks ehitajale kohe, ajavõit tekib aga hiljem. Lihtsuse mõttes arvestame kummagi aasta kasu aasta lõpus. Kasutame õppenäites 10% aastast diskontomäära. Selle eelduse järgi kaalub 100 eurot täna sama palju kui 110 eurot aasta pärast või 121 eurot kahe aasta pärast.\n\nTulevikust tänasesse päeva tagasi arvutamiseks pöörame korrutamise ümber. Esimese aasta 11 000 eurot jagame 1,10-ga. Teise aasta 12 100 eurot jagame 1,10-ga kaks korda. Mõlemast jääb tänases väärtuses 10 000 eurot. Kui lahutame nende summast ehitaja arve, saame projekti nüüdispuhasväärtuseks 1000 eurot.",
          ],
        ],
        formula: "Kahe aasta nüüdispuhasväärtus = esimese aasta puhaskasu ÷ (1 + r) + teise aasta puhaskasu ÷ (1 + r)² − algkulu. Aastane diskontomäär r on siin 0,10.",
        example: "Kui spordihoone avamine hilineb, võib teisel aastal jääda ära 1100 käiku. Kasu tänane väärtus väheneks 1100 ÷ 1,21 ≈ 909 eurot. Projekt jääks veel umbes 91 euroga plussi. See on nii väike varu, et enne lepingu sõlmimist tasuks kontrollida hoolduskulude hinnangut.",
        trap: "Kui ajavõit ja hoolduskulu on väljendatud tänastes hindades, kasuta inflatsioonita ehk reaalset diskontomäära. Kui lisad summadele prognoositava hinnatõusu, peab ka määr sisaldama inflatsiooni.",
        calc: ["Teise ülekäigu eest tuleks kohe maksta 7500 eurot. Aasta lõpus saadava ajavõidu väärtus pärast hoolduskulu on 8820 eurot. Muid mõjusid pole. Kui suur on nüüdispuhasväärtus 5% aastase diskontomäära korral?", 900, "€", "Tänase 8400 euro väärtus kasvaks 5% võrra 8820 euroni. Tagasi arvutades saame 8820 ÷ 1,05 − 7500 = 900 eurot."],
        quiz: ["Kogu ehitusarve makstakse täna ja mõlema tulevase aasta puhaskasu on positiivne. Mis juhtub kõrgema diskontomäära korral?", ["Nüüdispuhasväärtus suureneb.", "Nüüdispuhasväärtus väheneb.", "Projekti väärtus jääb samaks."], 1, "Kummagi aasta kasu jagatakse varasemast suurema arvuga. Algkulu jääb samaks."],
        apply: "Loendur registreeris rohkem sillaületusi, kui linn ootas. Kuidas kontrolliksid, kas ka ajavõit ületas ootusi?",
        model: "Küsiksin valimilt jalakäijatelt nende lähte- ja sihtkohta ning teist võimalikku marsruuti. Osa inimesi võis tulla jalutama just uue silla pärast. Nende käikudele ei saa omistada kuut minutit säästu kooliteel.",
        real: {
          title: "Tartu rattaringluse esimene aasta",
          bridge: "Sillale astunud inimeste arvust üksi ei selgu, kui palju aega nad säästsid. Samamoodi tuleb jalgrattaga läbitud kilomeetrite hindamiseks küsida, kuidas inimene muidu kohale jõudnuks.",
          text: "Tartu linn teatas 8. juunil 2020, et rattaringluse esimesel tegevusaastal läbiti ligi 2,5 miljonit kilomeetrit. Kõige aktiivsem kasutaja sõitis üle 4700 kilomeetri.\n\nKui sooviksime hinnata ära jäänud autosõite, küsiksime eri kellaaegadel ratta tagastajatelt, kuidas nad oleksid sama tee muidu läbinud. Jalgsi, bussiga ja autoga tehtud sõitude asendamisel on erinev mõju. Kõiki rattakilomeetreid ei saa lugeda säästetud autokilomeetriteks.",
          sources: [
            ["Tartu linn, rattaringluse esimese aasta tulemused", "https://www.tartu.ee/et/uudised/rattaringluse-kasutajad-on-aastaga-soitnud-kokku-ligi-2-5-miljonit-kilomeetrit"],
          ]
        },
      },
    ]
  }
);
