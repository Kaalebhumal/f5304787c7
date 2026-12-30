window.STUDY.push(
  {
    id: "makro",
    title: "Makromajandus ja majandustsükkel",
    goal: "Õpid eristama hinnatõusu mahu kasvust, tõlgendama tööturgu ja tootlikkust ning otsustama, millal otsida müügilanguse põhjust nõudlusest või pakkumisest.",
    reading: [["OpenStax · Nominaalne ja reaalne SKP", "https://openstax.org/books/principles-macroeconomics-3e/pages/6-2-adjusting-nominal-values-to-real-values"], ["OpenStax · Töötuse mõõtmine", "https://openstax.org/books/principles-macroeconomics-3e/pages/8-1-how-economists-define-and-compute-unemployment-rate"], ["OpenStax · Tööviljakus ja majanduskasv", "https://openstax.org/books/principles-macroeconomics-3e/pages/7-2-labor-productivity-and-economic-growth"], ["OpenStax · Kogunõudluse ja kogupakkumise mudel", "https://openstax.org/books/principles-macroeconomics-3e/pages/11-introduction-to-the-aggregate-supply-aggregate-demand-model"]],
    lessons: [
      {
        topic: "SKP, hinnad ja tegelik kasv",
        title: "Kas kohvik vajab teist masinat, kui käive kasvab?",
        question: "Mari kohviku kontole laekus aprillis kohvi eest 5400 eurot. Mullu aprillis sai ta 5000. Müügijuht soovitab osta uue masina. Millise rea avaksid kõigepealt kassaaruandes?",
        parts: [
          [
            "Mida masin tegelikult teeb?",
            "Kujuta ette, et kohvik müüb üht sorti kohvi. Mullu maksis tass viis eurot. Tänavu tõstis Mari hinna 5,40 euroni. Kui jagad kummagi kuu käibe selle kuu hinnaga, saad mõlemal korral täpselt tuhat tassi. Masin tegi sama palju tööd, kuigi raha laekus 8% rohkem.\n\nUut masinat võib ikkagi vaja minna. Kui rongide sõiduplaan muutus ja kõik tellimused tulevad nüüd ühel hommikutunnil, jääb mõni ostja järjekorrast välja. Selle nägemiseks on vaja müüki kellaaja kaupa ja infot lahkunud klientide kohta. Kuu käibe põhjal jätaksin ostu praegu ootele.",
            [
              ["Aprill", "Tassi hind", "Müük", "Käive"],
              ["Mullu", "5,00 €", "1000 tassi", "5000 €"],
              ["Tänavu", "5,40 €", "1000 tassi", "5400 €"],
            ],
            "Sama kogus kahe erineva hinnaga.",
          ],
          [
            "Mis saab siis, kui liidame kõigi ettevõtete käibed?",
            "Kohviubade röstija esitab Marile ühe tassi kohta kahe euro suuruse arve. Kui liidame röstija kaks eurot ja ostja makstud viis eurot, saame seitse. Aga ostja sai ühe viieeurose joogi. Kaks eurot läksid arvesse kaks korda.\n\nVõtame arvestusse ka päritolu. Röstija importis tooroad ühe euro eest. Ta lisas ise väärtust 2 − 1 = 1 euro ja kohvik 5 − 2 = 3 eurot. Kui muid ostetud sisendeid ja tootemakse pole, tekkis kodumaal neli eurot lisandväärtust. Sellest makstakse muu hulgas töötasu. Kogu summa ei jää omanikule.",
          ],
          [
            "Kuidas mõõta terve riigi toodangut?",
            "Sisemajanduse koguprodukti ehk SKP leidmiseks saab liita riigis loodud lisandväärtused, lisada tootemaksud ja lahutada tootesubsiidiumid. Kui kasutad iga aasta tegelikke hindu, saad nominaalse SKP. Kui tahad teada, kui palju kasvas toodangu maht, pead hinnamuutuse välja arvestama. Seda mõõdab reaalne SKP.\n\nTasse ja arstivisiite ei saa tükkidena kokku liita. Nende väärtust saab võrrelda ühtede ja samade hindadega ning siduda järjestikuste aastate mahumuutused pikemaks aegreaks. Nominaalse ja reaalse SKP suhtest saadud hinnaindeksit nimetatakse SKP deflaatoriks. Pere ostukorvi hinnaindeks hõlmab ka imporditud tarbekaupu ja jätab näiteks ekspordiks tehtud masinad välja. Seepärast ei asenda see deflaatorit.",
          ],
        ],
        formula: "Mahu kasvutegur = nominaalväärtuse kasvutegur ÷ hinnataseme kasvutegur. Kasvumäära saamiseks lahuta tulemusest üks.",
        example: "Kui 1000 tassi asemel müüakse 1050 hinnaga 5,40 €, laekub 5670 €. Käive kasvas 5670 ÷ 5000 = 1,134 korda. Jagame selle hinnamuutusega 1,08. Saame 1,05 ehk 5% rohkem tasse.",
        trap: "13,4% ja 8% vahe on 5,4 protsendipunkti. Lihtne lahutamine jätab arvestamata, et kõrgem hind kehtib ka 50 lisatassile.",
        calc: ["Riigi nominaalne SKP kasvas 13,4% ja SKP deflaator 8%. Mitu protsenti kasvas reaalne SKP?", 5, "%", "100 eurost sai 113,40. Jagades 1,08-ga jääb vana aasta hindades 105 eurot. Kasv on 5%."],
        quiz: ["Millise näitaja jätaksid teise masina ostu põhjenduses esikohale?", ["Aastane käive eurodes", "Tellimused tipptunnis ja ooteaja tõttu lahkunud ostjad", "Riigi reaalne SKP"], 1, "Masinast saab kasu siis, kui praegune jõudlus piirab müüki. Nõudluse koondumine lühikesele ajale võib kuukäibes peitu jääda."],
        apply: "Kirjuta röstija ja kohviku arved uuesti välja, kui ainult imporditud ubade hind tõuseb 1,30 euroni. Kelle lisandväärtus muutub?",
        model: "Röstijale jääb 2 − 1,30 = 0,70 eurot, kohvikule endiselt 3 eurot. Kodumaine lisandväärtus on nüüd 3,70 eurot tassi kohta. Tasse võis valmida sama palju kui varem.",
        real: {
          title: "Eesti majandus kasvas 2025. aastal. Mida tähendab 41,6 miljardit?",
          bridge: "Kui juba ühe kohviku käive ja müüdud kogus võivad liikuda eri tempos, siis kuidas lugeda riigi uudist, kus kõrvuti seisavad miljardid eurod ja kasvuprotsent?",
          text: "Statistikaameti 2. märtsi 2026 avalduses oli Eesti 2025. aasta SKP jooksevhindades 41,6 miljardit eurot ja majanduse reaalkasv 0,6%. Kui tähistada 2024. aasta toodangu maht arvuga 100, siis järgmisel aastal oli see 100,6.\n\nKui jagaksid 41,6 miljardit 1,006-ga, oleksid omavahel seganud kaks eri mõõtu. Eelmise aasta nominaalse SKP leidmiseks vajaksid ka hinnamuutust. Uuemates andmetabelites võivad hinnangud pärast täpsustusi erineda.",
          sources: [
            ["Statistikaamet · Eesti SKP 2025. aastal", "https://www.stat.ee/et/uudised/2025-aasta-oli-eesti-majanduses-viimase-kolme-aasta-parim"],
          ]
        },
      },
      {
        topic: "Tööhõive ja nähtamatu tööjõuvaru",
        title: "Kuidas saab töötus langeda, kui keegi tööd ei leia?",
        question: "Kohvik otsib hommikusse vahetusse inimest. Uudistes öeldakse, et töötus vähenes. Kas sobivaid inimesi on nüüd tingimata raskem leida?",
        parts: [
          [
            "Kes võiks juba esmaspäeval alustada?",
            "Mari saab kolm vastust. Liisa töötab õhtuti teises kohvikus ja tahaks töökohta vahetada. Jaanil tööd ei ole, ta on viimastel nädalatel mitmes kohas kandideerinud ja saab kohe alustada. Kadri tahaks kunagi leti taga töötada, kuid praegu hooldab ta lähedast ega saa lähinädalatel tööle tulla.\n\nJuba see väike nimekiri näitab, miks vabale kohale kandideerijate arv erineb töötute arvust. Liisa on hõivatu, Jaan on töötu ja Kadri on väljaspool tööjõudu. Uuringus loeb inimese tegelik tegevus ja valmisolek tööle asuda. Töötukassas registreerimine üksi tema rühma ei määra.",
          ],
          [
            "Kelle hulgast protsenti arvutada?",
            "Mõtle nüüd 800 tööealise elanikuga paikkonnale. 570 inimest töötavad. Veel 50 on tööta, otsivad aktiivselt kohta ja on valmis lähiajal alustama. Need kaks rühma moodustavadki tööjõu. Küsimusele „kui suur osa tööjõust on tööta?“ saad vastuse 50 ÷ 620 ehk umbes 8,1%.\n\nKui küsid, kui suur osa kõigist 800 inimesest töötab, muutuvad jagamisel mõlemad arvud. Tööhõive määr on 570 ÷ 800 ehk 71,25%. Kolmas näitaja, tööjõus osalemise määr, ütleb, kui paljud töötavad või otsivad aktiivselt tööd ja saavad alustada.",
            [
              ["Seis", "Hõivatud", "Töötud", "Väljaspool tööjõudu"],
              ["Alguses", "570", "50", "180"],
              ["Otsingust loobub 20", "570", "30", "200"],
              ["Selle asemel saab 20 tööle", "590", "30", "180"],
            ],
            "Kaks viimast rida on sama algseisu kaks võimalikku jätku.",
          ],
          [
            "Kaks teed väiksema töötuseni",
            "Esimesel juhul väsib 20 inimest edutust otsimisest. Nad ei otsi enam ja liiguvad tööjõust välja. Teisel juhul saavad samad 20 inimest töökoha. Mõlema loo lõpus on töötuid 30, kuid ainult teises teenib rohkem inimesi palka.\n\nMari vajab veel üht teadmist. Kas mõni neist inimestest saab esimese bussiga tööle juba kell kuus? Kui kell seitse algavale vahetusele leidub huvilisi ja kuueks ei leidu, tasub tal enne palgapakkumise muutmist hinnata sõidukorralduse või hilisema avamise kulu.",
          ],
        ],
        formula: "Töötuse määr = töötud ÷ (hõivatud + töötud). Tööhõive määr = hõivatud ÷ sama vanuserühma rahvaarv.",
        example: "Kui 20 inimest saab töö, on tööjõus endiselt 620 inimest. Töötuse määraks tuleb 30 ÷ 620 ≈ 4,84% ja tööhõive määraks 590 ÷ 800 = 73,75%.",
        trap: "Inimene, kes ei otsi tööd, ei kao piirkonna elanike hulgast. Ta võib aga kaduda korraga töötuse määra lugejast ja nimetajast.",
        calc: ["Algul on hõivatuid 570 ja töötuid 50. Neist 20 lõpetab otsimise ja jääb tööjõust välja. Mis on uus töötuse määr protsentides?", 5, "%", "Töötuid on 30 ja tööjõus 570 + 30 = 600 inimest. 30 ÷ 600 = 5%. Tööhõive määr püsib 71,25% juures."],
        quiz: ["Mis eristab tabelis kindlalt töö leidmist otsingust loobumisest?", ["Lõpus on 30 töötut", "Töötuse määr langes", "Hõivatute arv kasvas 590-ni"], 2, "Mõlemas loos langes töötus. Uusi töötavaid inimesi lisandus vaid teises loos."],
        apply: "Kuidas kontrolliksid enne kuulutuse muutmist, kas kell kuus alustamine piirab värbamist?",
        model: "Pakuksin võrreldavatele kandidaatidele sama tasuga valikut alustada kell kuus või seitse. Küsiksin ka põhjust. Kellaaegade erinev populaarsus annab vihje, aga transpordimuret kinnitab alles täpsem vastus.",
        real: {
          title: "Eestis jäi 2025. aastal vähemaks nii töötuid kui ka töötajaid",
          bridge: "Meie näites vähenes töötute arv ka ilma uute töökohtadeta. Liida nüüd Statistikaameti avaldatud aastakeskmised ja vaata, kas tööjõu suurus püsis sama.",
          text: "Statistikaameti järgi oli Eestis 2025. aastal keskmiselt 693 100 hõivatut ja 56 200 töötut. Aastaga vähenes esimene arv 5500 ja teine 900 võrra. Tööjõud vähenes seega 6400 inimese võrra.\n\nJaga 56 200 arvuga 749 300. Saad ümardades avaldatud töötuse määra 7,5%. Aasta varem oli see 7,6%. Kahe aasta keskmised kirjeldavad rühmade suurust. Nende järgi ei saa otsustada, kui paljud konkreetsed inimesed tööotsingu lõpetasid või hoopis tööd leidsid.",
          sources: [
            ["Statistikaamet · Eesti tööturg 2025", "https://www.stat.ee/et/uudised/tootuse-maar-oli-mullu-75"],
          ]
        },
      },
      {
        topic: "Tootlikkus ja elatustaseme kasv",
        title: "Kas kiirem ahi võimaldab rohkem palka maksta?",
        question: "Kohvikut varustav pagarikoda sai uue ahju. Nädalaga valmis 155 saia rohkem. Enne palgaläbirääkimisi tahab pagar teada, kui palju andis ahi juurde ühe töötunni kohta.",
        parts: [
          [
            "Mille arvelt ahjust rohkem saiu tuli?",
            "Vanasti valmis nädalas tuhat saia. Pagar ja abiline tegid kokku sada töötundi, seega tuli iga töötunni kohta kümme saia. Uue ahjuga jõuti 1155 saiani, ent suurema tellimuse pakkimiseks kulus ka viis lisatundi. Üks töötund andis nüüd 1155 ÷ 105 = 11 saia.\n\nSeda suhet nimetatakse tööviljakuseks ehk tööjõu tootlikkuseks. Töötaja ei pea ise kümnendiku võrra kiiremini liikuma. Suuremas ahjus võib korraga küpseda rohkem saiu ja keegi ei pea enam teise plaadi järel ootama.",
            [
              ["Nädal", "Müügikõlblikud saiad", "Töötunnid", "Saia tunnis"],
              ["Vana ahi", "1000", "100", "10"],
              ["Uus ahi", "1155", "105", "11"],
            ],
            "Tundide hulka kuulub ka ettevalmistus, pakkimine ja koristus.",
          ],
          [
            "Mis saab palgaks minna?",
            "Kohvik maksab saia eest kaks eurot. Ühe saia jahu, energia ja muud sisseostetud sisendid maksavad kokku 1,20 eurot. Ühe lisasaia müügist jääb seega töö, ahju ja omaniku tasustamiseks 80 senti. Vana ahjuga loodi tunnis kaheksa eurot lisandväärtust, uuega 8,80.\n\nKui uue ahju kasutamise lisakulu on 42 eurot nädalas, läheb 105 tunni peale sellest 40 senti tunnis. Eeldades, et kõik saiad müüakse ja muud kulud ei muutu, jääb iga tunni kohta 40 senti lisaruumi. Sellest peab jätkuma ka palgatõusuga seotud tööandja kuludeks.",
          ],
          [
            "Kuidas võrrelda pagarit ja programmeerijat?",
            "Üks kirjutab tarkvara, teine küpsetab saia. Nende töötulemuste liitmiseks saavad majandusteadlased võrrelda püsivhindades lisandväärtust töötunni kohta. Püsivhinnad aitavad vältida olukorda, kus pagarit peetaks tootlikumaks ainult kallima hinnasildi pärast.\n\nElatustaseme mõistmiseks tuleb juurde veel kaks küsimust. Mitu tundi iga hõivatu keskmiselt töötab ja kui suur osa elanikest üldse töötab? Kui tunnis valmib rohkem, võib ühiskond selle võidu välja võtta ka vaba ajana. Siis ei pruugi aastatoodang elaniku kohta sama kiiresti suureneda.",
          ],
        ],
        formula: "Toodang elaniku kohta = toodang töötunni kohta × tunnid hõivatu kohta × hõivatute osakaal elanikkonnas.",
        example: "Kui tunnis valmib 11 saia, piisab endise tuhande jaoks umbes 90,9 tunnist. Vabanevat 9,1 tundi saab kasutada muu tellimuse täitmiseks. Kui lisatellimusi ei ole, tasub arvutada, kas säästetud aeg katab ahju püsikulu.",
        trap: "Ära jäta omaniku tasuta tehtud töötunde välja. Kui omanik hakkab õhtuti ise pakkima ja palgalehel on tunde vähem, võib näiline tootlikkus kasvada ilma tegeliku ajavõiduta.",
        calc: ["Toodang suureneb 15,5% ja töötunnid 5%. Kui mitu protsenti kasvab tööviljakus?", 10, "%", "Ühe töötunni toodangu muutuse saad 1,155 ÷ 1,05 = 1,10. Tunnis tuleb kümne saia asemel üksteist."],
        quiz: ["Millise tõendi põhjal saaks väita, et uus ahi säästab tööaega?", ["Sama kvaliteediga tuhande saia jaoks kulub kõiki töid arvestades vähem tunde", "Saia müügihind tõusis", "Ahi töötab kauem"], 0, "Sama valmistoodangu kogus ja kvaliteet teevad tunnid võrreldavaks. Ahju mõju eristamiseks peaks ka muu töökorraldus püsima sarnane."],
        apply: "Arvuta uuesti lisandväärtus tunnis, kui uue ahju nädalal jääb 55 saia müümata ja need visatakse ära.",
        model: "Müüakse 1100 saia, aga sisendeid kulus 1155 jaoks. (1100 × 2 − 1155 × 1,20) ÷ 105 ≈ 7,75 eurot tunnis. Vana ahju kaheksa eurot jääb ületamata juba enne ahju lisakulu.",
        real: {
          title: "USA tootlikkuse kasvust saab aru kahe arvu abil",
          bridge: "Pagarikoja puhul jagasid saiad töötundidega. Kogu majandussektori kohta antakse mõlemad muutused sageli protsentides. Proovi, kas saad nende järgi taastada avaldatud tulemuse.",
          text: "USA tööstatistika büroo 2025. aasta kevadel avaldatud andmetel kasvas 2024. aastal väljaspool põllumajandust tegutseva ettevõtlussektori toodang 2,9% ja tööaeg 0,6%. Arvuta 1,029 ÷ 1,006 − 1. Saad ligikaudu 2,3%, sama palju kui avaldatud tööviljakuse kasv.\n\nÜksikut investeeringut see tulemus ei hinda. Keskmine võib muutuda ka seetõttu, et suurema tootlikkusega tegevusaladele lisandub rohkem töötunde.",
          sources: [
            ["USA tööstatistika büroo · Toodang ja töötunnid 2024", "https://www.bls.gov/opub/ted/2025/productivity-up-2-3-percent-in-2024.htm"],
          ]
        },
      },
      {
        topic: "Majandustsükkel ja kaks eri šokki",
        title: "Kas hinnalangetus tooks ostjad tagasi?",
        question: "Pagarikoda müüb tavapärase tuhande saia asemel 850. Üks omanik soovib teha allahindlust, teine otsib odavamat energiaallikat. Kumba ettepanekut arutaksid esimesena?",
        parts: [
          [
            "Kaks hommikut sama müügitulemusega",
            "Esimesel hommikul jääb lähedal asuv kontor remonti. Osa töötajaid jääb koju. Kahe euroga ei müü pagar enam kõiki saiu ning proovib päeva lõpuks hinda langetada. Kui ostjad tahavad nüüd iga võrreldava hinna juures vähem saiu, on vähenenud nõudlus.\n\nTeisel hommikul on kontor rahvast täis, kuid elekter kallineb. Pagar jätab viimase ahjutäie tegemata, sest senise müügihinnaga ei kata see lisakulu. Hinda tuleb tõsta. Sama 850 saia taga on seekord pakkumise vähenemine. Allahindlus teeks viimase plaadi küpsetamise veel vähem tasuvaks.",
            [
              ["Mida võrrelda?", "Kontor kolis ära", "Elekter kallines"],
              ["Müük", "850 saia", "850 saia"],
              ["Hinna surve", "Alla", "Üles"],
              ["Esimene kontroll", "Möödujad ja ostjad", "Elektrikulu plaadi kohta"],
            ],
            "Võrdluses muutub korraga üks tingimus.",
          ],
          [
            "Kui sama juhtub paljudes ettevõtetes",
            "Kui pered, ettevõtted, riik ja välisostjad soovivad kokku vähem kodumaiseid kaupu ja teenuseid osta, räägime kogunõudluse vähenemisest. Kui näiteks laen kallineb, võidakse edasi lükata korraga nii ehitusi kui ka seadmete tellimusi. Lühikese aja jooksul võib väheneda toodang ning hinnatõus aeglustuda.\n\nKui energia kallineb üle majanduse, saab sama hinnataseme juures kasumlikult toota vähem. Sellist muutust nimetatakse ebasoodsaks pakkumisšokiks. Hinnad võivad tõusta ka tootmise vähenedes. Laialdane ostutoetus võib sel juhul kasvatada hinnasurvet, kuni uut energiat või säästlikumaid seadmeid pole võtta.",
          ],
          [
            "Millal on võimalik veel juurde toota?",
            "Ühel kiirel nädalal saab pagar töötada öösel ja hoolduse edasi lükata. Kogu aastat nii vastu ei pea. Ka riigi kohta hinnatakse, kui palju suudetaks olemasoleva tööjõu, seadmete ja oskustega kestlikult toota. Seda nimetatakse potentsiaalseks SKPks.\n\nKui tegelik toodang jääb sellele alla, on kogutoodangu lõhe negatiivne. Üle potentsiaali saab töötada ajutiselt. Potentsiaali ennast keegi kassast kokku ei loe. Kui mõni tehas jäädavalt suletakse, võib varasem hinnang vabale tootmisvõimele osutuda liiga kõrgeks.",
          ],
        ],
        formula: "Kogutoodangu lõhe protsentides = (tegelik reaalne SKP − potentsiaalne reaalne SKP) ÷ potentsiaalne reaalne SKP × 100.",
        example: "Kui samades hindades mõõdetud toodang on 49 miljardit ja potentsiaal 50 miljardit eurot, on lõhe −1 ÷ 50 = −2%. Kui uus hinnang potentsiaalile on 49 miljardit, kaob arvutuslik lõhe ka ühegi lisatellimuseta.",
        trap: "Aeglasem hinnatõus tähendab, et hinnad tõusevad aeglasemalt. Kui hinnatõus aeglustub 8%-lt 3%-le, maksab sama ostukorv ikka rohkem kui aasta varem.",
        calc: ["Tegelik reaalne SKP on 51 miljardit ja potentsiaalne 50 miljardit eurot. Kui suur on kogutoodangu lõhe protsentides?", 2, "%", "Üle kestliku taseme toodeti ühe miljardi võrra. Võrdlusalus on 50 miljardit, seega 1 ÷ 50 = 2%."],
        quiz: ["Miks alustada müügilanguse ja ühtaegu tõusva hinna korral kuludest?", ["Ostjad tahavad alati kallimat kaupa", "Sisendi kallinemine võib korraga vähendada toodangut ja tõsta hinda", "Hinnatõus tõestab, et nõudlus kadus"], 1, "Ühe pakkumisšokiga saab seletada mõlemat muutust. Kui samal ajal muutusid ka ostjate soovid, tuleb seletust andmetega kontrollida."],
        apply: "Pagar avab elektriarve ja näeb suuremat lõppsummat. Kas sellest piisab pakkumisšoki tuvastamiseks?",
        model: "Võrdleksin esmalt kilovatt-tunni hinda, energiakulu ühe plaadi kohta ning plaatide arvu. Kui arve suurenes pikema tööaja tõttu, otsiksin hinnasurve põhjust edasi.",
        real: {
          title: "Miks hüppasid Eesti energiahinnad 2022. aasta aprillis?",
          bridge: "Pagari elektriarvet mõjutas ühiku hind. Mis veel võib tarbija makstavat hinda ühel kindlal kuul muuta, isegi kui tarbitud kogus püsib sama?",
          text: "Eesti Panga järgi kallines tarbijakorv aprillis märtsiga võrreldes 3,5% ja aasta varasemaga võrreldes 18,8%. Gaasi hind tõusis kuuga 87% ning soojusenergia hind 58%. Märtsis lõppesid ka ajutised hinnaleevendused.\n\nSajaeurosele märtsikuu gaasikulule vastaks sama koguse ja keskmise hinnamuutuse puhul aprillis 187 eurot. See on näidisarvutus. Konkreetse ettevõtte leping ja tarbimine võisid erineda. Üksainus sõjauudis ei seleta, miks tarbija arve muutus just sel kuul nii palju.",
          sources: [
            ["Eesti Pank · Aprilli 2022 hinnamuutuse põhjused", "https://www.eestipank.ee/press/vene-ukraina-soja-moju-joudis-inflatsiooni-06052022"],
          ]
        },
      },
    ]
  },
  {
    id: "rahandus",
    title: "Raha, pangandus ja eelarvepoliitika",
    goal: "Jälgid laenu teekonda pangabilansist ettevõtte tellimusteni, arvutad riigi kulutuste võimaliku mõju ning hindad võlakoormust eri kasvustsenaariumides.",
    reading: [["Inglise Pank · Raha loomine tänapäeva majanduses", "https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy"], ["Euroopa Keskpank · Nominaalne ja reaalne intressimäär", "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me/html/nominal_and_real_interest_rates.et.html"], ["Euroopa Keskpank · Kuidas intressimuutus majandust mõjutab", "https://www.ecb.europa.eu/ecb-and-you/explainers/html/interest-rates-changes.et.html"], ["OpenStax · Kogukulutused ja kordaja", "https://openstax.org/books/principles-macroeconomics-3e/pages/b-the-expenditure-output-model"], ["IMF · Võlasuhte arvutamine (PDF, lk 32)", "https://www.imf.org/-/media/files/topics/fiscal/fiscal-risks/tool/qcraft-user-guidev10.pdf#page=32"]],
    lessons: [
      {
        topic: "Kuidas pangalaen loob raha?",
        title: "Kust tuleb raha pagarikoja kontole?",
        question: "Pank kinnitab 70 000 euro suuruse ahjulaenu. Järgmisel hommikul on raha pagarikoja kontol. Millise hoiustaja kontolt pank selle summa maha võttis?",
        parts: [
          [
            "Vaata laenu mõlemalt poolt",
            "Laenulepingut sõlmides lubab pagarikoda pangale raha tulevikus tagasi maksta. Selle lubaduse vastu saab ta õiguse kasutada kohe 70 000 eurot. Pagarikoja jaoks tekib korraga vara ehk kontoraha ja kohustus ehk laenuvõlg. Omaniku vara puhasväärtus ei suurene sellel hetkel.\n\nPanga raamatupidamises on pilt vastupidine. Õigus saada laenuvõtjalt raha tagasi on panga vara. Summa, mida klient saab oma kontolt välja maksta, on panga kohustus. Pank teeb mõlemad kanded korraga. Ühegi olemasoleva hoiustaja kontolt ei pea 70 000 eurot kaduma.",
            [
              ["Kelle bilanss?", "Vara suureneb", "Kohustused suurenevad"],
              ["Pagarikoda", "Kontoraha 70 000 €", "Võlg pangale 70 000 €"],
              ["Pank", "Nõue pagarikojale 70 000 €", "Pagarikoja hoius 70 000 €"],
            ],
            "Sama leping kahe osalise vaatenurgast vahetult pärast laenu väljastamist.",
          ],
          [
            "Mis saab raha ülekandmisel?",
            "Pagarikoda maksab kogu arve seadme müüjale. Kui müüjal on konto samas pangas, väheneb ühe kliendi hoius ja suureneb teise oma. Panga klientide hoiuste summa jääb samaks. Pagarikoja bilansis asendab kontoraha nüüd ahi.\n\nKui müüja kasutab teist panka, peab esimene pank suutma makse teise pangaga arveldada. Selleks kasutatakse muu hulgas pankade kontodel keskpangas hoitavat raha ehk reserve. Kui maksed liiguvad päeva jooksul mõlemas suunas, võib arveldamist vajada vaid nende vahe. Kliendile loodud hoius üksi panga arveldusvajadust ei lahenda.",
          ],
          [
            "Mis juhtub tagasimaksega?",
            "Kui pagar maksab oma laenu teenindavas pangas kontolt 1000 eurot põhiosa, väheneb tema kontojääk tuhande võrra. Panga nõue tema vastu väheneb sama palju. See osa hoiuserahast kaob ringlusest. Intressi peab pidama eraldi arvestuses, sest see on panga tulu ega vähenda põhivõlga.\n\nMiks pank siis igale soovijale laenu ei anna? Kui ahi ei teeni piisavalt ja pank osa laenu tagasi ei saa, kannab kahju kõigepealt panga omakapital. Laenamist piiravad kliendi maksevõime, kapitali- ja likviidsusnõuded, rahastamise hind ning risk, mida pank on valmis võtma.",
          ],
        ],
        formula: "Laenude lõppjääk = algjääk + väljastatud laenud − tagasi makstud põhiosa, kui muid muutusi pole.",
        example: "Oletame, et ainsaks laenuks on ahjulaen. Esimene 1350-eurone makse jaguneb 1000 euroks põhiosaks ja 350 euroks intressiks. Võlg on pärast makset 69 000 eurot, kuigi kliendi kontolt lahkus 1350 eurot.",
        trap: "Laenu väljastamisega tekkinud kontoraha ei ole pagarikoja müügitulu. Kui hindad, kas ahi end ära tasub, jäta laenu laekumine müügist välja.",
        calc: ["Panga laenude jääk oli 600 000 eurot. Pank andis 70 000 eurot uut laenu ja kliendid tagastasid 15 000 eurot põhiosa. Muid muutusi ei olnud. Kui suur on uus laenujääk?", 655000, "€", "600 000 + 70 000 − 15 000 = 655 000 eurot. Laenujääk kasvas 55 000 eurot, kuigi uusi laene anti 70 000 euro eest."],
        quiz: ["Mis tekib pangas laenu kandmisel kliendi kontole?", ["Nõue kliendi vastu ja kohustus kliendi ees", "Kohe kogu laenusumma suurune kasum", "Automaatne sissemakse panga omakapitali"], 0, "Pank saab lepingulise nõude. Kliendile peab pank võimaldama makseid kontojäägi ulatuses."],
        apply: "Joonista sama bilanss pärast 70 000 euro maksmist ahju eest. Müüja on samas pangas. Kellel on hoius ja kellel võlg?",
        model: "Müüjal on hoius, pagarikojal ahi ja laenukohustus. Pangal on nõue pagarikojale ning nüüd hoiusekohustus müüjale. Panga bilansi kogumaht makse tõttu ei muutu.",
        real: {
          title: "Kui palju Eesti eluasemelaene tuli märtsis juurde?",
          bridge: "Ahjulaenu puhul teadsime nii väljastamist kui ka tagasimakset. Vaata, kas Eesti Panga kahest suurest laenuarvust piisab, et arvutada laenujäägi muutus.",
          text: "Eesti Panga järgi väljastati 2020. aasta märtsis Eestis eluasemelaene 116 miljoni euro eest. Kuu lõpu laenujääk oli umbes 8,2 miljardit eurot. Üks arv kirjeldab kuu jooksul sõlmitud ja välja makstud laene, teine paljude aastate laenudest veel tasumata summat.\n\nVäljastatu moodustas ligikaudu 116 ÷ 8200 ehk 1,4% lõppjäägist. Kas portfell kasvas kuuga 1,4%? Selleks järelduseks oleks vaja ka algjääki. Vana laenu tagasimaksed võivad suure osa uute laenude mõjust tasakaalustada.",
          sources: [
            ["Eesti Pank · Märtsi 2020 laenud ja jäägid", "https://www.eestipank.ee/press/vaiksem-noudlus-autoliisingu-jarele-naitas-laenuturu-jahenemist-24042020"],
            ["Inglise Pank · Kuidas tekib hoiuseraha?", "https://www.bankofengland.co.uk/explainers/how-is-money-created"],
          ]
        },
      },
      {
        topic: "Keskpanga otsusest ostuotsuseni",
        title: "Miks minu laenumakse kohe väiksemaks ei läinud?",
        question: "Euroopa Keskpank alandas intressimäärasid. Pagar vaatab järgmist maksegraafikut ja leiab sealt täpselt sama summa. Kas pank jättis midagi tegemata?",
        parts: [
          [
            "Loe lepingust kolme asja",
            "Oletame, et ahjulaenu intress on kuue kuu euribor pluss kaks protsendipunkti. Euribor on euro rahaturu viiteintress. Sellele lisab pank lepingus kokku lepitud marginaali. Kui intressi viimati muudeti, oli euribor 3,5%. Järgmise poole aasta jooksul arvestatakse seega aastaintressi 5,5%.\n\nOtsi nüüd üles kuupäev, mil viiteintress uuesti fikseeritakse. Kui see on alles oktoobris, võib juunis ilmunud uudis jääda juuli maksest täiesti välja. Fikseeritud intressiga laenu puhul võib sama määr kehtida veel aastaid.",
            [
              ["Lepingus kirjas", "Mida sellest teada saad?"],
              ["Kuue kuu euribor", "Millist turumäära jälgida"],
              ["Marginaal 2 protsendipunkti", "Kui palju pank viiteintressile lisab"],
              ["1. aprill ja 1. oktoober", "Millal järgmine muutus arvesse läheb"],
            ],
            "Väljamõeldud lepingu lihtsustatud tingimused.",
          ],
          [
            "Kuidas keskpanga otsus ikkagi pagarini jõuab?",
            "Keskpank muudab tingimusi, millega pangad saavad tema juures lühiajaliselt raha hoida või laenata. See muudab rahaturu tehingute hinda. Kuue kuu euribor peegeldab ka ootusi selle kohta, mis järgmise kuue kuu jooksul juhtub. Oodatud otsus võib seetõttu jõuda turuhindadesse juba enne koosolekut.\n\nKui uus määr lõpuks laenule rakendub ja maksed vähenevad, jääb ettevõttele rohkem raha. Mõni ettevõte ostab nüüd seadme, mida ta kõrgema intressiga poleks ostnud. Selle tellimuse kaudu jõuab mõju masinaehitaja ja tema töötajateni.",
          ],
          [
            "Mida maksab tulevane makse tänases ostujõus?",
            "Pagar laenab aastaks 100 eurot ja peab tagastama 106,08. See on eurodes mõõdetud ehk nominaalne kohustus. Kui ostukorv, mis maksis täna 100 eurot, hakkab maksma 104, saab tagasimakse eest aasta pärast 106,08 ÷ 104 ehk 1,02 ostukorvi. Laenu reaalne hind oli kaks protsenti.\n\nOtsust tehes kasutad oodatavat hinnatõusu. Hiljem saad tegeliku hinnatõusuga välja arvutada, kui suureks kulu ostujõus kujunes. Kui pagar ei saa ise hindu tõsta, ei pruugi üldine inflatsioon tema maksevõimet üldse parandada.",
          ],
        ],
        formula: "Reaalintress = (1 + nominaalintress) ÷ (1 + hinnatõus) − 1. Sisesta mõlemad määrad kümnendmurruna sama ajavahemiku kohta.",
        example: "Kui euribor langeb uuendamise päevaks 3,5%-lt 3%-le, langeb koguintress 5,5%-lt 5%-le. Muutumatu 40 000 euro suuruse jäägi puhul säästaks pagar poole aastaga ligikaudu 40 000 × 0,005 ÷ 2 = 100 eurot.",
        trap: "Maksegraafik võib sisaldada ka põhiosa. Aastase intressikulu vähenemine ei näita täpselt, kui palju järgmine annuiteetmakse muutub.",
        calc: ["Aastane nominaalintress on 6,08% ja eeldatav hinnatõus 4%. Kui suur on oodatav reaalintress protsentides?", 2, "%", "1,0608 ÷ 1,04 = 1,02. Pärast ühe lahutamist jääb 0,02 ehk 2%."],
        quiz: ["Miks võis kuue kuu euribor langeda juba enne keskpanga otsust?", ["Pagar maksis põhiosa tagasi", "Panga marginaal muutus automaatselt", "Rahaturul oodati intresside alandamist"], 2, "Pikema tähtaja intress võib arvestada järgmiste kuude eeldatavat intressitaset."],
        apply: "Pagar ootab järgmisel aastal 4% hinnatõusu, aga hinnad püsivad paigal. Mida see tähendab tema 106,08 eurole?",
        model: "Pank saab ikka 106,08 eurot. Hinnad ei muutunud, seega on tegelik reaalintress 6,08%. Tagasi tuli anda algul arvatust rohkem ostujõudu.",
        real: {
          title: "Euroala 2024. aasta juuni intressiotsus",
          bridge: "Pagar otsis oma lepingust intressi muutmise päeva. Otsi nüüd keskpanga teatest kaks kuupäeva. Kumb neist tähistab uue baasintressi jõustumist?",
          text: "Euroopa Keskpank teatas 6. juunil 2024, et alandab kolme baasintressimäära 25 baaspunkti. Alates 12. juunist oli hoiustamise püsivõimaluse intressimäär 3,75%. Varem oli see 4%. Sada baaspunkti on üks protsendipunkt.\n\nKui sama suur langus kanduks täielikult üle näitelaenu intressi ja 40 000 eurot püsiks terve aasta tagastamata, oleks võit 40 000 × 0,0025 = 100 eurot. Otsusest endast ei selgu ühegi pagarikoja tegelik sääst.",
          sources: [
            ["Euroopa Keskpank · 6. juuni 2024 otsus", "https://www.ecb.europa.eu/press/pr/date/2024/html/ecb.mp240606~2148ecdb3c.en.html"],
            ["Euroopa Keskpank · Nominaal- ja reaalintress", "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me/html/nominal_and_real_interest_rates.et.html"],
          ]
        },
      },
      {
        topic: "Riigiost ja kulutuste kordaja",
        title: "Kui kaugele jõuab kooli remondiks kulutatud euro?",
        question: "Linn tellib koolile uue ventilatsiooni. Miks loodab ka tänava teises otsas asuva kohviku juhataja sellest tellimusest kasu saada?",
        parts: [
          [
            "Jälgi kõigepealt üht lõunaeurot",
            "Remondifirma võtab tööle kohaliku paigaldaja. Kui mees oleks muidu olnud tööta, saab ta nüüd teenitud palgast osta kohvikus lõuna. Kohvik tellib rohkem leiba ning pagar palkab laupäevaks abilise. Linn tegi ühe ostu. Kuidas saab sellest sündida mitu eri inimesele sissetulekut andvat tööd?\n\nPaigaldaja palk sisaldub juba remondifirma loodud väärtuses. Palga väljamaksmist ei saa linna ostule teist korda juurde liita. Järgmine väärtus tekib siis, kui lisatulu eest valmistatakse ja müüakse midagi uut. Igas ringis tuleb ka leiva ja lõunasöögi ühine osa lugeda ainult üks kord.",
          ],
          [
            "Tee ringid arvudes nähtavaks",
            "Võtame lihtsa mudeli. Linna tellimus loob esimeses ringis 120 000 eurot täiendavat kodumaist toodangut. Iga järgmise ringi lisatulust läheb 60% uue kodumaise toodangu ostuks. Ülejäänu jääb selles mudelis säästudesse, läheb maksudeks või kulub impordile.\n\nTeises ringis tekib 72 000 euro eest uut toodangut. Sealt edasi liigub 60% juba väiksemast summast. Kui iga ring on eelmisest lühem, kuidas leida lõpptulemust ilma lõputult tabelit jätkamata?",
            [
              ["Ring", "Lisatoodang", "Kokku seni"],
              ["Linna tellimus", "120 000 €", "120 000 €"],
              ["Teine", "72 000 €", "192 000 €"],
              ["Kolmas", "43 200 €", "235 200 €"],
              ["Neljas", "25 920 €", "261 120 €"],
            ],
            "Iga järgmise rea lisatoodang võrdub eelmise rea lisatoodanguga korda 0,60.",
          ],
          [
            "Mis peab kohvikus selleks vaba olema?",
            "Nimeta kõigi ringide summat tähega S. Esimese ringi järel algab sama jada uuesti, ainult 60% suurusena. Seega S = 120 000 + 0,60 × S. Kui lahutad mõlemalt poolelt 0,60 × S, jääb 0,40 × S = 120 000. Sellest saadki kogumõju.\n\nPäriselus võib kohvik olla lõunaks juba välja müüdud. Kui paigaldaja ostab viimase prae senise kliendi asemel, jääb lisatoodang väiksemaks. Ka mujalt objektilt üle toodud ehitaja loob siin väärtust, kuid tema endisel objektil võib töö seiskuda. Majanduse kogumõju hindamiseks tuleb küsida, mis oleks ilma linna tellimuseta toimunud.",
          ],
        ],
        formula: "Lihtsa mudeli kordaja = 1 ÷ (1 − järgmisesse ringi jõudev osa). Kogumõju = esialgne lisatoodang × kordaja.",
        example: "Kui pool ventilatsiooniseadme 120 000-eurosest hinnast kulub kohe impordile, jääb esimesse kodumaisesse ringi 60 000 eurot. Edasise 60% korral saame 60 000 ÷ 0,40 = 150 000 eurot.",
        trap: "Rahaline toetus perele ei ole veel toodangu ost. Kui pere paneb kogu toetuse hoiusele, ei saa seda samas arvestuses käsitleda täies ulatuses esimese ostuna.",
        calc: ["Oletame nüüd, et kõik 120 000 eurot loovad esimeses ringis uut kodumaist toodangut. Igas järgmises ringis jätkub 60%. Mitu eurot lisatoodangut tekib kõigi ringide peale kokku?", 300000, "€", "120 000 ÷ 0,40 = 300 000 eurot. Esimene 120 000 on selles summas juba sees. Ülejäänud ringid annavad 180 000."],
        quiz: ["Millal on kohviku lisamüügist kõige lihtsam oodata ka lisatoodangut?", ["Köök ja teenindaja on seni sel ajal olnud osalt jõude", "Kogu toit on juba ette müüdud", "Kõik uued eined asendavad seniseid täpselt üks ühele"], 0, "Vaba võimsusega saab kohvik valmistada uusi eineid ilma vanadest tellimustest loobumata."],
        apply: "Selgita linnavolikogule, miks ei või mudeli 300 000 eurot kanda järgmise aasta maksutulude reale.",
        model: "See on eelduste korral tekkiva toodangu väärtus. Linna eelarvesse jõuab sellest ainult osa maksude ja tasudena. Tuleb eraldi hinnata tegelikku lisatoodangut, maksustatavat tulu ja linnale laekuvat osa.",
        real: {
          title: "Kuidas eristada riigi tellimuse mõju üldisest majanduskasvust?",
          bridge: "Üksiku kohviku müük võib kasvada ka lihtsalt tänu heale aastale. Kuidas uurida riigihanke mõju nii, et kõigile piirkondadele ühine majanduskasv tulemust vähem segaks?",
          text: "Emi Nakamura ja Jón Steinsson võrdlesid 2014. aastal avaldatud uurimuses USA piirkondi, kuhu riiklike kaitsehangete muutused jõudsid erineva tugevusega. Kogu riiki tabanud muutus andis võimaluse võrrelda varem rohkem ja vähem hankeid saanud piirkondi.\n\nNende hinnang piirkondade suhtelisele kordajale oli ligikaudu 1,5. Mõõtkava mõistmiseks vastaks 100 euro suurusele lisakulutuste erinevusele umbes 150 euro suurune toodangu erinevus võrreldaval alusel. Piirkonnad jagasid raha- ja maksupoliitikat. Eesti riigieelarve mõju ennustamiseks oleks tarvis eraldi hinnangut.",
          sources: [
            ["Nakamura ja Steinsson · Algartikkel ajakirjas American Economic Review, 2014", "https://eml.berkeley.edu/~enakamura/papers/fiscal.pdf#page=1"],
            ["NBER · Uurimuse varasem versioon", "https://www.nber.org/papers/w17391"],
          ]
        },
      },
      {
        topic: "Riigivõlg ja kasvav nimetaja",
        title: "Kuidas saab võlakoormus väheneda, kui võlg kasvab?",
        question: "Pärast kooli remonti teatab linn, et laenujääk kasvas. Samal ajal ütleb rahandusjuht, et võlg on tuludega võrreldes väiksem. Kuidas tema väidet kontrollida?",
        parts: [
          [
            "Kas ta räägib eurodest või osakaalust?",
            "Oletame, et linn võlgnes aasta lõpus 50 miljonit ja aastane tulu oli 100 miljonit eurot. Võlg moodustas pool aastatulust. Aasta hiljem on võlg 51 miljonit, aga tulu 106 miljonit. Linn peab tagasi maksma miljoni võrra rohkem. Tulude suhtes on võlg nüüd 51 ÷ 106 ehk 48,1%.\n\nRiikide võrdluses kasutatakse sageli kogu valitsemissektori võla suhet riigi sama aasta nominaalsesse SKPsse. SKP kirjeldab majanduse suurust. See ei ole summa, mida rahandusminister võib eelarvest kulutada.",
          ],
          [
            "Miks kasvab võlg ka ülejäägi korral?",
            "Liigume väljamõeldud riiki, mille SKP on 100 miljardit ja võlg 50 miljardit eurot. Aasta intress on 4% algvõlast ehk kaks miljardit. Riik kogub maksude ja muude tuludena miljardi rohkem, kui kulutab teenustele, toetustele ja muudele intressivälistele väljaminekutele. Seda miljardit nimetatakse esmaseks ülejäägiks.\n\nKui sellest tasuda intresse, jääb teine miljard veel katta. Eeldame, et riik laenab puudujääva osa, reserve ei kasuta ning muid võla muutusi ei ole. Võlg kasvabki 51 miljardini.",
            [
              ["Aasta arvestus", "Miljardit eurot"],
              ["Võlg aasta algul", "50"],
              ["Lisanduv intress", "+2"],
              ["Esmane ülejääk", "−1"],
              ["Võlg aasta lõpul", "51"],
            ],
            "Esmane saldo jätab intressid välja. Kogu eelarve on siin ühe miljardi võrra puudujäägis.",
          ],
          [
            "Millest sõltub järgmise aasta risk?",
            "Võla osakaalu määrab nüüd teine arv ehk aasta jooksul loodud toodangu rahaline väärtus. Kui SKP suurenes 2%, kasvasid võlg ja SKP ühes tempos. Kui SKP jäi paigale, suurenes ka võlakoormus. Hinnatõus võib kasvatada nominaalset SKPd isegi samaks jäänud tootmismahu korral.\n\nRahastamise riski jaoks vaata veel, millal tuleb vanad laenud tagasi maksta. Kaks võrdse võlakoormusega riiki võivad sattuda väga erinevasse olukorda, kui üks peab lähiajal enamiku võlast uue, kallima laenuga asendama ja teine on intressi pikaks ajaks fikseerinud.",
          ],
        ],
        formula: "Lihtsustatud lõppvõlg = algvõlg × (1 + intressimäär) − esmane ülejääk. Võlakoormus = lõppvõlg ÷ sama aasta nominaalne SKP.",
        example: "Kui 51 miljardi suuruse võla kõrval oleks aasta SKP 105 miljardit, oleks võlakoormus 48,57%. Algse 50%-ga võrreldes on osakaal vähenenud ligikaudu 1,43 protsendipunkti.",
        trap: "Kui alustad kogu eelarve puudujäägist, on intressid juba arvestatud. Nende uuesti lisamine suurendaks võlga paberil teist korda.",
        calc: ["Algvõlg on 50 miljardit, intress 4% ja esmane ülejääk miljard eurot. Muid muutusi pole. Kui suur on lõppvõlg protsendina 102 miljardi eurosest SKPst?", 50, "%", "50 × 1,04 − 1 = 51. Aasta lõpu suhe on 51 ÷ 102 = 0,50."],
        quiz: ["Millal langeb positiivse võla suhe SKPsse, kuigi võlasumma suureneb?", ["Reaalne SKP on nullkasvus", "Nominaalne SKP kasvab protsentides võlast kiiremini", "Intressid moodustavad poole ülejäägist sõltumata SKPst"], 1, "Suhe väheneb, kui selle nimetaja kasvab lugejast kiiremini. Mõlemad suurused peavad olema võrreldavates rahaühikutes."],
        apply: "Kui suur esmane ülejääk peataks näiteriigi võla kasvu eurodes? Kas sellest piisaks võlakoormuse languseks?",
        model: "Kahe miljardi euroga katab riik kogu intressi. Võlg jääb 50 miljardile. Osakaalu langemiseks peaks nominaalne SKP siis suurenema.",
        real: {
          title: "Saksamaa võlg suurenes 63,21 miljardi euro võrra",
          bridge: "Linna näites suurenesid tulud võlast kiiremini. Saksa riigi puhul tee sama kontroll kahe aasta nominaalse SKPga. Ennusta enne jagamist, kummas suunas suhe muutus.",
          text: "Eurostati 21. oktoobri 2025 andmeväljalaskes oli Saksamaa valitsemissektori võlg 2023. aasta lõpus 2630,57 ja 2024. aasta lõpus 2693,78 miljardit eurot. Samade aastate SKP oli 4219,31 ja 4328,97 miljardit eurot.\n\nJaga kummagi aasta võlg sama aasta SKPga. Ühe kümnendkohani ümardades saad 62,3% ja 62,2%. Võlg kasvas ligikaudu 2,4%, SKP 2,6%. Mõlemad pealkirjad, nii võlasumma kasv kui ka võlakoormuse langus, on selle väljaande järgi põhjendatud.",
          sources: [
            ["Eurostat · Euroopa riikide võlg ja SKP 2021–2024", "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-21102025-ap"],
          ]
        },
      },
    ]
  },
  {
    id: "maailm",
    title: "Rahvusvaheline majandus ja areng",
    goal: "Hindad ekspordituru valikut, seostad kaubanduse kapitalivoogudega ning uurid ajalooliste võrdluste abil, kuidas ühiskonna reeglid mõjutavad majandusarengut.",
    reading: [["OpenStax · Rahvusvaheline kaubandus", "https://openstax.org/books/principles-macroeconomics-3e/pages/20-introduction-to-international-trade"], ["OpenStax · Kellele toob tollimaks kasu?", "https://openstax.org/books/principles-macroeconomics-3e/pages/21-1-protectionism-an-indirect-subsidy-from-consumers-to-producers"], ["OpenStax · Valuutakursi mõju majandusele", "https://openstax.org/books/principles-macroeconomics-3e/pages/16-3-macroeconomic-effects-of-exchange-rates"], ["OpenStax · Säästmine ja investeeringud avatud majanduses", "https://openstax.org/books/principles-macroeconomics-3e/pages/10-4-the-national-saving-and-investment-identity"], ["Rootsi Kuninglik Teaduste Akadeemia · Institutsioonid ja jõukus (PDF)", "https://www.nobelprize.org/uploads/2024/10/popular-economicsciencesprize2024.pdf#page=1"], ["Maailmapank · Erinevuste vahe meetodi eeldused", "https://blogs.worldbank.org/en/impactevaluations/often-unspoken-assumptions-behind-difference-difference-estimator-practice"]],
    lessons: [
      {
        topic: "Suhteline eelis ja tollimaks",
        title: "Miks ostab kiirem töökoda toole aeglasemalt?",
        question: "Kaks mööblitöökoda saavad kumbki tellimusi nii laudadele kui ka toolidele. Esimene teeb mõlemat kiiremini. Kas töö jagamisest võiksid mõlemad võita?",
        parts: [
          [
            "Mida jõuab üks meister tööpäevaga teha?",
            "Esimeses töökojas kulub lauale kaks korda nii palju aega kui toolile. Kui seal tehtaks terve päev ainult laudu, valmiks kuus lauda. Sama ajaga saaks teha kaksteist tooli. Teise töökoja päevatoodang oleks kas kaks lauda või kaheksa tooli.\n\nOletame, et tööpäevad on sama pikad, tooted sama head ja tööde vahetamine aega ei võta. Esimesel töökojal on mõlema toote valmistamisel absoluutne eelis. Ta jõuab sama ajaga rohkem valmis. Et otsustada, kumb peaks tegema järgmise laua, tuleb aga vaadata, milline töö selle võrra tegemata jääb.",
          ],
          [
            "Mitu tooli maksab üks laud?",
            "Esimene meister kulutab lauale kuuendiku päevast. Selle ajaga teeks ta 12 ÷ 6 = 2 tooli. Teine kulutab lauale pool päeva ja võiks selle ajaga teha 8 ÷ 2 = 4 tooli. Need tegemata jäävad toolid on laua alternatiivkulu.",
            [
              ["Töökoda", "Laudu päevas", "Toole päevas", "Ühe laua asemel", "Ühe tooli asemel"],
              ["Esimene", "6", "12", "2 tooli", "½ lauda"],
              ["Teine", "2", "8", "4 tooli", "¼ lauda"],
            ],
            "Pool lauda tähendab siin poolt laua valmistamise ajast. Pikema perioodi jooksul saab võrrelda ka täiesti valmis esemeid.",
          ],
          [
            "Millisel vahetuskursil mõlemad võidavad?",
            "Esimene meister loobub laua pärast vähemast arvust toolidest. Tal on laudade tegemisel suhteline eelis. Tooli pärast loovutab väiksema osa lauast teine meister. Temal on suhteline eelis toolide valmistamisel.\n\nNüüd pakub esimene teisele ühe laua kolme tooli eest. Esimene saab ühe tooli rohkem, kui ta sama tööajaga ise teeks. Teine annab laua eest ära kolm tooli, kuigi ise lauda tehes peaks ta loobuma neljast. Mõlemale kasulik vahetushind jääb kahe ja nelja tooli vahele.",
          ],
          [
            "Kuidas võib osa tehinguid piiril ära jääda?",
            "Oletame nüüd, et töökojad asuvad eri tollipiirkondades ja arveldavad rahas. Iga imporditud tooli tolliväärtus on 50 eurot. Kümneprotsendiline tollimaks suurendab importija kulu 5 euro võrra. Kui importija lisab kogu maksu müügihinnale, võib osa ostjaid valida kohaliku tooli ja osa ostust loobuda. Riigile laekub maksu üksnes sisse toodud toolidelt.",
          ],
        ],
        formula: "Tollitulu = ühe eseme tolliväärtus × tollimäär kümnendmurruna × pärast maksu kehtestamist imporditud esemete arv",
        example: "Enne tollimaksu osteti välismaalt 1000 tooli aastas. Pärast hinnatõusu ostetakse 800. Riigile laekub aastas 800 × 5 = 4000 eurot. Esialgse koguse järgi arvutades ootaks riik 5000 eurot ja hindaks laekumist tuhande euro võrra üle.",
        trap: "Ka soodne vahetussuhe ei taga, et pealtnäha tulus tehing toimub. Kui esimene meister peab laua kohaletoimetamiseks kulutama ühe tooli valmistamise aja, kaob tema võit kolme tooli eest vahetades.",
        calc: ["Mööblikaupmehed tõid enne tollimaksu sisse 600 lauda aastas. Pärast 15% tollimaksu kehtestamist imporditi 450 lauda. Iga laua tolliväärtus oli 120 eurot. Mitu eurot maksu laekus sellelt koguselt?", 8100, "€", "Iga imporditud laua eest tasuti 120 × 0,15 = 18 eurot. Tolli läbis 450 lauda, seega laekus 450 × 18 = 8100 eurot."],
        quiz: ["Kumb töökoda võiks valmistada järgmised neli tooli, kui soov on kaotada võimalikult vähe laudu?", ["Esimene, sest teeb päevaga rohkem toole.", "Mõlemad loobuksid sama paljudest laudadest.", "Teine, sest loobub nelja tooli pärast ainult ühest lauast."], 2, "Esimeses töökojas võtab neli tooli kahe laua aja. Teises kulub neile ühe laua aeg. Sellest tuleb teise töökoja suhteline eelis."],
        apply: "Välismaine ostja palub sul tasuda osa uuest tollimaksust, langetades oma müügihinda. Mille järgi otsustaksid?",
        model: "Küsiksin ostjalt, mitu tooli ta kummagi hinnaga telliks. Lahutaksin kummastki hinnast valmistamise ja veo muutuvkulu ning korrutaksin jäägi vastava kogusega. Võrdleksin ka seda, kui palju teeniksin sama ajaga koduturul.",
        real: {
          title: "Terase tollimaks jõudis ka terast ostva ettevõtteni",
          bridge: "Kodumaine tootja võib imporditollist võita. Mis saab aga ettevõttest, kellele seesama maksustatud kaup on vajalik tooraine?",
          text: "USA rahvusvahelise kaubanduse komisjon uuris aastate 2018–2021 tollimakse. Komisjoni mudeli järgi oli maksuga hõlmatud terasetoodete import USAs keskmiselt 24% väiksem ja kodumaine terasetoodang 1,9% suurem kui maksuta olukorras.\n\nTerast või alumiiniumi materjalina kasutavates tööstusharudes oli toodang hinnanguliselt 0,6% väiksem. Tolli mõju uurides tasub seega vaadata ka seda, mida maksavad kohalikud tehased oma materjali eest. Protsendid kirjeldavad hinnangulist erinevust maksuta olukorrast, aastatevahelist kasvu neist välja lugeda ei saa.",
          sources: [
            ["USA rahvusvahelise kaubanduse komisjon, aastate 2018–2021 tollimaksude mõjuhinnang", "https://www.usitc.gov/keywords/232_tariffs"],
          ]
        },
      },
      {
        topic: "Valuutakurss ja ekspordihind",
        title: "Kas Rootsi ostjale tasub lubada püsihinda kroonides?",
        question: "Eesti valgustitootja küsib Rootsis laualambi eest 1320 krooni. Kas euro nõrgenemine muudab lambi odavamaks ostjale või jätab müüjale rohkem raha?",
        parts: [
          [
            "Mitu krooni saab ühe euro eest?",
            "Rootsi pood soovib lisada Eesti lambi aastaks oma kataloogi. Kataloogi trükkimise ajal saab ühe euro eest 12 Rootsi krooni. Kui tootja tahab lambi eest 110 eurot, tuleb trükkida hinnaks 110 × 12 = 1320 krooni.\n\nKuu aega hiljem saab ühe euro eest ainult 10 krooni. Ühe euro ostujõud kroonides vähenes ehk euro nõrgenes krooni suhtes. Kui lepingus on endiselt kirjas 110 eurot, piisab ostjal nüüd 1100 kroonist. Kui lepingus on hoopis 1320 krooni, peab ostja tasuma endise summa. Kes kursimuutusest võidab, sõltubki esmalt sellest, millises vääringus hind kokku lepiti.",
          ],
          [
            "Kui suur summa üldse eurodeks vahetatakse?",
            "Tootja valib püsiva kroonihinna. Rootsist tuleb talle lambi eest 1320 krooni, kuid sealne kuller küsib iga tarne eest 120 krooni. Kullerile saab tasuda otse laekunud kroonidest. Eurodeks jääb vahetada 1320 − 120 = 1200 krooni.\n\nVana kursi puhul vajab tootja iga euro saamiseks 12 krooni. Seega tuleb jagada 1200 kaheteistkümnega. Lambi valmistamiseks kulub Eestis veel 75 eurot materjalile ja tööle. Pärast nende muutuvkulude tasumist jääb ühest lambist püsikulude katmiseks ja kasumiks 25 eurot. Seda nimetatakse ühikukatteks.",
            [
              ["Kurss ühe euro kohta", "Pärast vedu", "Eurodes", "Pärast tootmiskulu"],
              ["12 krooni", "1200 kr", "100 €", "25 €"],
              ["10 krooni", "1200 kr", "120 €", "45 €"],
            ],
            "Kui iga euro saamiseks kulub vähem kroone, saab sama kroonisumma eest rohkem eurosid.",
          ],
          [
            "Kas ostja märkab kursimuutust?",
            "Rootsi samaväärne lamp maksab kohapeal 1200 krooni. Eesti lamp on sellest 1320 ÷ 1200 = 1,10 korda ehk 10% kallim. Kui mõlemad kroonihinnad püsivad, ei märka ostja eurokursi muutust hinnasildil üldse.\n\nEurodes fikseeritud hinnaga maksaks Eesti lamp pärast kursimuutust 1100 krooni. Hinnasuhe oleks nüüd 1100 ÷ 1200 ≈ 0,917. Eesti lamp oleks umbes 8,3% odavam. Kahe riigi võrreldavate ostukorvide hindade suhet samas vääringus kasutatakse reaalkursi mõõtmiseks. Meie üksik lamp näitab selle arvutuse põhimõtet.",
          ],
        ],
        formula: "Ühe lambi kate eurodes = (hind kroonides − kohalik veokulu kroonides) ÷ kroonide arv ühe euro kohta − valmistamiskulu eurodes",
        example: "Kui tootja lubab hoopis 110-eurost püsihinda, maksab kuller vana kursiga 120 ÷ 12 = 10 eurot ja uuega 120 ÷ 10 = 12 eurot. Kate kahaneb 25 eurolt 23 eurole. Odavam hind võib Rootsis ostjaid juurde tuua. Senise 100 lambi kogukatte ehk 2500 euro hoidmiseks peab tootja nüüd müüma vähemalt 109 lampi.",
        trap: "Keskmise kursi järgi koostatud pakkumine võib osutuda kahjumlikuks, kui ostja tasub hiljem. Kontrolli, millal raha vahetatakse ning kui palju pank selle eest küsib.",
        calc: ["Rootsis müüdava koti hind on 990 krooni. Kohalik vahendaja jätab endale 110 krooni ja saadab ülejäänu tootjale. Ühe koti tegemine maksab 52 eurot. Mitu eurot jääb kotilt katteks, kui ühe euro saab 11 krooni eest?", 28, "€", "Tootjale jääb 990 − 110 = 880 krooni. See teeb 880 ÷ 11 = 80 eurot. Pärast koti valmistamist jääb 80 − 52 = 28 eurot."],
        quiz: ["Euro nõrgeneb. Millisel juhul püsib Eesti lambi ja Rootsi lambi hinnasuhe ostja jaoks endine?", ["Mõlemad kroonihinnad kasvavad 5%.", "Eesti lambi kroonihind langeb ja Rootsi lambi oma püsib.", "Ainult Rootsi lambi kroonihind tõuseb."], 0, "Mõlema hinna korrutamine 1,05-ga jätab jagatise samaks. Mõlemal teisel juhul muutub Eesti lamp võrdluses odavamaks."],
        apply: "Rootsi ostja tahab hinnagarantiid kogu järgmiseks aastaks. Kuidas saaks tootja piirata kursimuutusest tekkivat kahju?",
        model: "Pakuksin püsihinda kindlale kogusele ja lepiksin ülejäänud koguse hinna kokku kord kvartalis. Küsiksin pangalt ka pakkumist, millega saaks kindlalt laekuvad kroonid tulevikus juba täna kokku lepitud kursiga eurodeks vahetada.",
        real: {
          title: "Sama 1200 Rootsi krooni kahel aasta lõpul",
          bridge: "Võta nüüd pärast kullerile maksmist alles jäänud 1200 krooni ja kasuta kaht tegelikku kurssi. Ennusta enne jagamist, kummal kuupäeval oleks müüja rohkem eurosid saanud.",
          text: "Euroopa Keskpanga avaldatud võrdluskurss oli 29. detsembril 2023 ühe euro kohta 11,0960 Rootsi krooni ja 31. detsembril 2024 juba 11,4590 krooni. Nende kurssidega oleks näites üle jäänud 1200 krooni andnud esimesel kuupäeval 108,15 eurot ja teisel 104,72 eurot.\n\nSeekord tugevnes euro ning kroonides fikseeritud laekumise väärtus vähenes ligikaudu 3,43 eurot. Avaldatud võrdluskurss võimaldab kaht kuupäeva võrrelda. Ettevõtte tegeliku laekumise leiab panga tehinguandmetest.",
          sources: [
            ["Euroopa Liidu Teataja, 29. detsembri 2023 eurokursid", "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ%3AC_202400001"],
            ["Euroopa Liidu Teataja, 31. detsembri 2024 eurokursid", "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AC_202500099#page=1"],
          ]
        },
      },
      {
        topic: "Maksebilanss ja kapitali liikumine",
        title: "Kust tuleb raha, kui riik ostab välismaalt rohkem, kui sinna müüb?",
        question: "Eesti tehas ostab Rootsist tootmisliini ja Rootsi pank laenab talle kogu ostusumma. Kuhu lähevad Eesti majandusstatistikas masin ja laen?",
        parts: [
          [
            "Üks ost jätab kaks jälge",
            "Valgustitootjal on tellimusi rohkem, kui ta täita jõuab. Ta ostab miljoni euro eest uue tootmisliini. Rootsi pank laenab talle miljon eurot ja maksab selle tehase korraldusel otse seadme müüjale. Eesti ettevõtte pangakonto jääk võib püsida muutumatu.\n\nOmeti on tehasel nüüd üks masin rohkem ning kohustus maksta pangale miljon eurot tagasi. Maksebilanss kirjeldab riigi residentide tehinguid muu maailmaga kindlal ajavahemikul. Seadme sissevedu läheb Eesti jooksevkontole impordina. Laen suurendab Eesti ettevõtte kohustisi välismaa ees ja kajastub finantskontol.",
          ],
          [
            "Mida näitab kogu aasta arvestus?",
            "Kujutleme väikest riiki, mille aastaarvud mahuvad ühte tabelisse. Masina ost sisaldub juba kaupade sisseveos. Välismaalt saadud summad liidame, välismaale makstud summad lahutame.",
            [
              ["Tehingud aastas", "Saadud, mln €", "Makstud, mln €", "Vahe, mln €"],
              ["Kaubad", "60", "85", "−25"],
              ["Teenused", "30", "15", "+15"],
              ["Palgad ja investeerimistulu", "12", "8", "+4"],
              ["Jooksvad siirded", "2", "3", "−1"],
              ["Kokku", "104", "111", "−7"],
            ],
            "Kaupade ja teenuste eksport oli 90 miljonit ja import 100 miljonit eurot. Ülejäänud kaks rida vähendavad puudujääki kolme miljoni võrra.",
          ],
          [
            "Miks kuulub intress ühele ja laen teisele kontole?",
            "Intress on tasu pangalt saadud raha kasutamise eest. See on investeerimistulu ning kuulub koos töötasudega esmase tulu hulka. Teise riigi sugulastele elamiskuludeks saadetud raha on näide jooksvast siirdest. Kumbki mõjutab jooksevkontot.\n\nLaenu põhiosa tagasimaksmine vähendab olemasolevat kohustist. Seda näitab finantskonto. Finantskonto saldo leidmiseks lahutatakse välisvarade netosoetusest väliskohustiste netokasv. Kui muid tehinguid pole, annab tehase laen sellel kontol tulemuseks 0 − 1 = −1 miljonit eurot.",
          ],
          [
            "Kuidas on puudujääk seotud säästmisega?",
            "Riigi kasutatavast tulust jääb pärast perede ja avaliku sektori lõpptarbimist alles kogusääst. Kui kogusääst on 18 miljonit, aga seadmetesse, ehitistesse ja varudesse investeeritakse kokku 25 miljonit, on vahe 18 − 25 = −7 miljonit eurot. Saime sama saldo nagu tabelis.\n\nEraldi kapitalikontol kajastuvad näiteks investeeringuteks saadud kapitalisiirded. Kui kapitalikonto saldo on null ja mõõtmisvigu pole, võrdub jooksevkonto saldo finantskonto saldoga. Puudujääki saab katta ka varem kogutud välisvara müües.",
          ],
        ],
        formula: "Jooksevkonto saldo = kaupade ja teenuste eksport − import + esmase tulu saldo + jooksvate siirete saldo = kogusääst − koguinvesteeringud",
        example: "Järgmisel aastal teenib tootja Rootsi klientidelt valgustite eest juurde 2 miljonit eurot. Pangale läheb 40 000 eurot intressi ja 200 000 eurot laenu põhiosa. Kui ülejäänud jooksevkonto kirjed püsivad samad, paraneb selle saldo 2 000 000 − 40 000 = 1 960 000 eurot. Põhiosa vähendab võlga.",
        trap: "Auto ostmiseks võetud lühilaen ja uut eksporditulu teeniva masina pikaajaline laen võivad anda täna sama suure puudujäägi. Saldo ise ei näita, kui kerge on võlga hiljem teenindada.",
        calc: ["Kaupade ja teenuste eksport ületab importi 6 miljoni euroga. Esmast tulu makstakse välismaale 9 miljonit rohkem, kui sealt saadakse. Jooksvaid siirdeid saadakse 1 miljon rohkem, kui välja makstakse. Leia jooksevkonto saldo miljonites eurodes.", -2, "mln €", "Alustame 6 miljoni suurusest ülejäägist. Esmase tulu järel on saldo 6 − 9 = −3 miljonit. Siirete lisamisel jääb saldoks −2 miljonit eurot."],
        quiz: ["Riigi kogusääst püsib, kuid aasta koguinvesteeringud suurenevad 4 miljoni euro võrra. Mis juhtub jooksevkonto saldoga?", ["Saldo suureneb 4 miljoni võrra.", "Saldo väheneb 4 miljoni võrra.", "Saldo jääb samaks, kuna masin jääb tehasele."], 1, "Endisest säästust tuleb lahutada neli miljonit suurem summa. Näiteks 18 − 29 = −11, varem oli saldo −7 miljonit eurot."],
        apply: "Milliseid laenulepingu andmeid uuriksid, et hinnata, kas tehas suudab ka kehval müügiaastal maksed tasuda?",
        model: "Võrdleksin maksetähtaegu klientide maksetega ja otsiksin kuud, mil rahapuudus oleks kõige suurem. Kontrolliksin ka võla ja müügitulu vääringut ning seda, kui pikaks ajaks jätkuks ettevõtte rahavarust.",
        real: {
          title: "Eesti jooksevkonto 2023. aasta kolmandas kvartalis",
          bridge: "Näites teadsid, kust tuli ostu rahastamiseks vajalik raha. Mida saaksid öelda rahastamise kohta, kui näeksid üksnes Eesti jooksevkonto saldot?",
          text: "Eesti Pank hindas 2023. aasta detsembris, et kolmanda kvartali jooksevkonto puudujääk ulatus 468 miljoni euroni ehk 5%-ni sama kvartali sisemajanduse koguproduktist. Iga 100 euro SKP kohta oli puudujääki ligikaudu 5 eurot.\n\nPank tõi suurenemise peamise põhjusena välja kaubabilansi halvenemise. Rahastamise viisi selgitamiseks tuleks eraldi uurida finantskontot. Kõiki neid 468 miljonit ei saa lugeda uuteks pangalaenudeks.",
          sources: [
            ["Eesti Pank, 2023. aasta kolmanda kvartali maksebilansi kommentaar", "https://www.eestipank.ee/press/valisturgude-kehv-noudlus-parsib-eksporti-12122023"],
          ]
        },
      },
      {
        topic: "Institutsioonid ja ajalooline võrdlus",
        title: "Kas ettevõtte asutamine läks lihtsamaks või algas lihtsalt hea aasta?",
        question: "Linn avab ettevõtjatele ühe teeninduspunkti, kus saab kõik vajalikud taotlused korraga esitada. Aastaga kasvab uute ettevõtete arv 80-lt 110-le. Kui palju aitas kaasa uus kord?",
        parts: [
          [
            "Mille üle otsustab tulevane ettevõtja?",
            "Õmbleja Kadi saab pakkumise teha kohaliku hotelli tubadesse kardinad. Hotell eelistab tellida töö registreeritud ettevõttelt. Kadi on seni ettevõtte loomist edasi lükanud, sest eri ametiasutuste külastamiseks kuluks mitu tööpäeva. Kui ta saaks taotlused korraga esitada, võiks ta jõuda hotelli tähtajaks valmis.\n\nMajandusteadlased nimetavad ühiskonnas kehtivaid ametlikke ja mitteametlikke reegleid ning nende rakendamise korda institutsioonideks. Kadi valik sõltub nii taotlemise reeglitest kui ka tegelikust ooteajast.",
          ],
          [
            "Milline arv on meil puudu?",
            "Linnas registreeriti uue korra esimesel aastal 110 ettevõtet. Aasta varem oli neid 80. Vahe on 30. Samal ajal suurenes turistide arv ja mitu hotelli tellisid remonditöid. Mõni ettevõte oleks alustanud ka vana korra ajal.\n\nTahaksime teada, mitu ettevõtet oleks samas linnas samal aastal registreeritud vana korra püsimisel. Seda arvu enam vaadelda ei saa. Lähedal asuvas linnas kasvas turism samuti, kuid seal tuleb taotlusi veel eraldi esitada. Uurime, kuidas muutus seal uute ettevõtete arv.",
            [
              ["Aastas registreeritud ettevõtteid", "Kaks aastat varem", "Aasta varem", "Muutuse aastal"],
              ["Uue korraga linn", "70", "80", "110"],
              ["Vana korraga linn", "50", "60", "72"],
            ],
            "Enne muudatust kasvas mõlema linna näitaja kümne ettevõtte võrra. Esimene linn alustas kõrgemalt.",
          ],
          [
            "Miks lahutada veel kaksteist?",
            "Võrdluslinnas lisandus eelmise aastaga võrreldes 72 − 60 = 12 registreerimist. Kui ka esimese linna tulemus oleks vana korra jätkudes kasvanud kaheteistkümne võrra, näeksime seal 80 + 12 = 92 uut ettevõtet. Tegelik arv ületab seda 110 − 92 = 18 võrra.\n\nSama tulemuse saame, kui lahutame esimese linna muutusest teise linna muutuse. Seda võtet nimetatakse erinevuste vahe meetodiks. Selle keskne eeldus on, et ilma uuenduseta oleksid näitajad liikunud paralleelselt. Selles arvutuses tähendab see ühesugust muutust ettevõtete arvus.",
          ],
          [
            "Millal võib võrdlus eksitada?",
            "Üks varasem sarnase kasvuga aasta annab vähe kindlust. Vaataksin mitme eelneva aasta andmeid ning uuriksin, kas ettevõtjad ootasid juba enne uut aastat teadlikult odavama registreerimise võimalust. Selline ootus vähendaks vana aasta arvu ja suurendaks uue oma.",
          ],
        ],
        formula: "Muudatuse hinnanguline mõju = muutus uue korraga linnas − samal ajal toimunud muutus võrdluslinnas",
        example: "Selgub, et ainult esimeses linnas avati samal aastal uus hotell. Kui selle tellimuste pärast asutati kuus ettevõtet, mis oleks tekkinud ka vana korraga, sisaldab meie hinnang nende kuue mõju. Kui muid erinevusi pole, jääks lihtsama asjaajamise arvele 18 − 6 = 12 ettevõtet.",
        trap: "Kui ettevõtjad hakkavad end naaberlinnast ümber registreerima, kasvab ühe linna näitaja ja kahaneb teise oma. Nii võib linnade vahe suureneda ilma ühegi uue töökoha või ettevõtteta kogu piirkonnas.",
        calc: ["Ekspordinõustamist alustanud linnas suurenes esimest korda eksportijate aastane arv 42-lt 63-le. Sarnases linnas kasvas sama näitaja 35-lt 44-le. Kui mitme eksportija võrra suurendas nõustamine tulemust paralleelsete trendide eeldusel?", 12, "eksportijat", "Linnas, kus nõustamist polnud, lisandus 9 eksportijat. Selle järgi ootaksime esimeses linnas 42 + 9 = 51 eksportijat. Tegelikult oli neid 63 ehk 12 rohkem."],
        quiz: ["Milline varasem tähelepanek seab linnade võrdlemise kõige suurema kahtluse alla?", ["Ühes linnas registreeriti algul rohkem ettevõtteid.", "Mõlemas linnas vähenes taotluste menetlusaeg võrdselt.", "Ühes linnas kasvas registreerimiste arv juba viis aastat järjest palju kiiremini."], 2, "Pikaajaline kasvuvahe võib jätkuda ka uue korrata. Erinev lähtetase üksi jätab ühesuguse muutuse võimaluse alles."],
        apply: "Kuidas uuriksid sama võttega, kas ühe kaupluse pikem lahtiolekuaeg tõi ketile kliente juurde?",
        model: "Valiksin sarnase varasema külastuste kasvuga kaupluse ja võrdleksin mõlema poe terve nädala külastuste muutust. Kontrolliksin kliendikaartide põhjal, kas õhtused ostjad käisid varem keti teistes poodides.",
        real: {
          title: "Ettevõtte registreerimine Mehhikos",
          bridge: "Kui ühe omavalitsuse kord muutub enne teist, saab hilisema muutusega piirkonda vahepeal võrdluseks kasutada. Kuidas tehti seda ettevõtlusreformi uurides Mehhikos?",
          text: "Mehhiko omavalitsused võtsid alates 2002. aastast eri aegadel kasutusele lihtsama registreerimiskorra. Majandusteadlane Miriam Bruhn leidis, et asjaajamisele kulunud aeg lühenes keskmiselt 30,1 päevalt 1,4 päevale ehk 28,7 päeva võrra.\n\nEri ajal muudatuse teinud omavalitsusi võrreldes hindas ta, et hõlmatud tegevusaladel suurenes registreeritud ettevõtete arv umbes 5%. Kasv tuli peamiselt palgatöötajate loodud ettevõtetest. Seda tulemust ei saa automaatselt laiendada tegevusaladele, kus lihtsustatud kord ei kehtinud.",
          sources: [
            ["Miriam Bruhn, „License to Sell“, 2011. aasta uuring Maailmapanga arhiivis", "https://documents1.worldbank.org/curated/en/557541468271228264/pdf/946660JRN0Box30LIC00120rest0a000059.pdf#page=1"],
          ]
        },
      },
    ]
  }
);
