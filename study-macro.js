window.STUDY.push(...[
  {
    id: 'makro',
    title: 'Makromajandus ja majandustsükkel',
    goal: 'Õpid eristama hinnatõusu mahu kasvust, tõlgendama tööturgu ja tootlikkust ning otsustama, millal otsida müügilanguse põhjust nõudlusest või pakkumisest.',
    reading: [
      ['OpenStax · Nominaalne ja reaalne SKP', 'https://openstax.org/books/principles-macroeconomics-3e/pages/6-2-adjusting-nominal-values-to-real-values'],
      ['OpenStax · Töötuse mõõtmine', 'https://openstax.org/books/principles-macroeconomics-3e/pages/8-1-how-economists-define-and-compute-unemployment-rate'],
      ['OpenStax · Tööviljakus ja majanduskasv', 'https://openstax.org/books/principles-macroeconomics-3e/pages/7-2-labor-productivity-and-economic-growth'],
      ['OpenStax · Kogunõudluse ja kogupakkumise mudel', 'https://openstax.org/books/principles-macroeconomics-3e/pages/11-introduction-to-the-aggregate-supply-aggregate-demand-model']
    ],
    lessons: [
      {
        title: 'SKP, hinnad ja tegelik kasv',
        question: 'Kohvikuketi käive kasvas kümnendiku võrra. Kas kliendid ostsid rohkem kohvi?',
        parts: [
          ['Kus tekib väärtus?', 'Sisemajanduse koguprodukt ehk SKP mõõdab riigi territooriumil kindla aja jooksul loodud lõpptoodangu väärtust. Kui kohvik ostab röstikojalt ube 2 euro eest ja müüb joogi 5 euroga, sisaldub ubade väärtus juba joogis. Muid vahetarbimise kulusid kõrvale jättes lisas kohvik ise 3 eurot väärtust.'],
          ['Kelle hinnad?', 'Nominaalne SKP kasutab jooksvaid hindu. Reaalne SKP mõõdab toodangu mahu muutust, kõrvaldades hindade muutuse mõju. SKP deflaator hõlmab kodumaist lõpptoodangut, tarbijahinnaindeks aga leibkondade ostukorvi, kuhu kuulub ka importkaup. Inflatsioon on üldise hinnataseme tõus.'],
          ['Kasvutegurid', 'Käive on hinna ja koguse korrutis. Kui hind tõuseb 8%, on uus hind 1,08 korda vana hind. Koguse muutuse leidmiseks jaga käibe kasvutegur sama toote hinna kasvuteguriga. Mitme toote korral jälgi ka seda, kas kliendid valisid kallimaid sorte.']
        ],
        formula: 'Reaalkasv (%) = (nominaalne kasvutegur ÷ hinna kasvutegur − 1) × 100',
        example: 'Sama joogi müügitulu kasvas 10% ja hind 10%. Müüdud koguse kasv oli (1,10 ÷ 1,10 − 1) × 100 = 0%. Kogu käibekasv tuli hinnast.',
        trap: 'Kui inflatsioon aeglustub 7 protsendilt 3 protsendile, tõuseb hinnatase endiselt. Hinnad kasvavad lihtsalt aeglasemalt.',
        calc: ['Nominaalne SKP kasvas 13,4% ja SKP deflaator 8%. Mitu protsenti kasvas reaalne SKP?', 5, '%', 'Jaga 1,134 arvuga 1,08. Saad 1,05, mis tähendab 5% kasvu. Protsentide lahutamine annaks ligikaudse vastuse 5,4%.'],
        quiz: ['Imporditud bensiin kallineb leibkondade jaoks. Millises indeksis kajastub see vahetult, kui kodumaise toodangu hinnad ja müüjate juurdehindlused ei muutu?', ['Ainult SKP deflaatoris', 'Tarbijahinnaindeksis', 'Mõlemas võrdse kaaluga'], 1, 'Leibkonnad ostavad ka välismaal toodetud kütust. Selle impordihind jääb kodumaise toodangu hinnaindeksist välja.'],
        apply: 'Kohvik lisas menüüsse kalli hooajajoogi. Kuidas kontrolliksid väidet, et kampaania kasvatas külastatavust?',
        model: 'Võrdleksin külastusi samades kohvikutes ja samadel nädalapäevadel. Kasutaksin võrdluseks sarnaseid kampaaniata kohvikuid. Eraldi näitaksin ostude arvu, jooke ostu kohta ja keskmist hinda, sest kallim joogivalik võib üksi käivet tõsta.'
      },
      {
        title: 'Tööhõive ja nähtamatu tööjõuvaru',
        question: 'Linnas langes töötuse määr. Miks on kohalikel ettevõtetel endiselt raske töötajaid leida?',
        parts: [
          ['Keda loeme töötuks?', 'Tööjõu moodustavad hõivatud ja töötud. Töötu on siin inimene, kellel pole tööd, kes otsib aktiivselt tööd ja saab tööle asuda. Otsingutest loobunud inimene jääb tööjõust välja, kuigi võib sobiva pakkumise korral tööle tulla.'],
          ['Kolm tööturunäitajat', 'Töötuse määr näitab töötute osa tööjõus. Tööjõus osalemise määr näitab, kui suur osa vaadeldavast vanuserühmast kuulub tööjõudu. Tööhõive määr jagab sama vanuserühma hõivatute arvu kogu selle vanuserühma suurusega.'],
          ['Miks leidub korraga vabu kohti ja töötuid?', 'Uue töökoha leidmine võtab aega isegi siis, kui oskused sobivad. Seda nimetatakse siirdetöötuseks. Struktuurse töötuse korral erinevad pakutavad ja vajatavad oskused või asukohad, tsüklilise töötuse korral jätkub tellimusi liiga vähestele töötajatele. Iga põhjus nõuab eri lahendust.']
        ],
        formula: 'Töötuse määr (%) = töötud ÷ (hõivatud + töötud) × 100',
        example: 'Tuhandest tööealisest on 720 hõivatud ja 80 töötud. Tööjõus osaleb 800 ÷ 1000 = 80%, töötuse määr on 80 ÷ 800 = 10% ning tööhõive määr 720 ÷ 1000 = 72%.',
        trap: 'Vabade töökohtade arvu ja töötute arvu vahe ei ütle, mitu inimest leiaks homme sobiva töö. Kontrolli piirkonda, oskusi ja tööaegu.',
        calc: ['Piirkonnas töötab 570 inimest ja töötuid on 50. Neist 20 loobub tööotsingust. Muu ei muutu. Kui suur on uus töötuse määr?', 5, '%', 'Alles jääb 30 töötut. Tööjõus on 570 + 30 = 600 inimest. Seega 30 ÷ 600 × 100 = 5%. Ükski töökoht ei lisandunud.'],
        quiz: ['Töötuse määr ja tööhõive määr tõusevad korraga. Vanuserühma suurus püsib. Mis võiks seda seletada?', ['Osa töötuid loobub otsimisest', 'Hõivatud lähevad pensionile', 'Paljud sisenevad tööjõudu ja osa neist leiab kohe töö'], 2, 'Hõivatute arv kasvab. Kui tööotsinguid jätkavate tulijate osakaal on piisavalt suur, tõuseb ka töötute osakaal tööjõus.'],
        apply: 'Kõnekeskus saab palju avaldusi, ent õhtused vahetused jäävad täitmata. Millist katset soovitaksid enne värbamisreklaami eelarve tõstmist?',
        model: 'Küsiksin loobujatelt, milline tööaeg neile sobiks. Pakuksin osale võrreldavatest kandidaatidest lühemaid õhtusi vahetusi ja mõõdaksin täidetud töötunde sama reklaamikulu juures. Nii eristaksin tööaja probleemi vähesest nähtavusest.'
      },
      {
        title: 'Tootlikkus ja elatustaseme kasv',
        question: 'Kas pikem tööpäev ja parem töökorraldus võivad anda sama toodangu kasvu?',
        parts: [
          ['Tund kui mõõtühik', 'Mõõdame tööviljakust reaalse toodanguna töötunni kohta. Hõivatu kohta arvutatud näitajat mõjutab ka tööpäeva pikkus. Kogu majanduses jaga reaalne SKP töötundidega. Ettevõtteid võrreldes kasuta võimalusel reaalset lisandväärtust, sest edasimüüja suur käive võib peegeldada sisseostetud kauba kõrget hinda.'],
          ['Kust tuleb kasv?', 'Reaalne SKP elaniku kohta võrdub toodanguga töötunni kohta, mis on korrutatud töötundidega elaniku kohta. Viimane sõltub nii hõivatute osakaalust kui ka nende keskmisest tööajast. Tööviljakuse kasv lubab sama tööajaga rohkem toota või sama toodangu juures rohkem vaba aega valida.'],
          ['Masinad, oskused ja ideed', 'Kui kolmel pagaril on kasutada üks ahi, võib teine ahi toodangut järsult suurendada. Kümnes ahi aitab vähe, kui tainast rohkem valmistada ei jõuta. See on kapitali kahanev piirtootlikkus muude tingimuste samaks jäädes. Parem tööjaotus või uus tehnoloogia võib muuta kogu tootmisviisi.']
        ],
        formula: 'Tootlikkuse kasv (%) = (toodangu kasvutegur ÷ töötundide kasvutegur − 1) × 100',
        example: 'Pagariäri valmistas varem 1200 ühesugust saia 60 tunniga. Nüüd valmib 1500 saia 75 tunniga. Toodang kasvas 25%, ent kummalgi perioodil valmis 20 saia tunnis.',
        trap: 'Keskmine tootlikkus võib tõusta ka siis, kui suletakse väiksema tootlikkusega tehased. Allesjäänud tehastes võis töökorraldus jääda samaks.',
        calc: ['Tehase reaalne lisandväärtus kasvas 15,5% ja töötundide arv 5%. Kui palju kasvas lisandväärtus töötunni kohta?', 10, '%', 'Toodangu kasvutegur 1,155 jagatud töötundide kasvuteguriga 1,05 annab 1,10. Tunni kohta loodi 10% rohkem väärtust.'],
        quiz: ['Töötunnid elaniku kohta vähenevad 5% ja tootlikkus kasvab 5%. Mis juhtub reaalse SKPga elaniku kohta?', ['See väheneb pisut', 'See püsib täpselt sama', 'See kasvab 5%'], 0, 'Kasvutegurite korrutis on 0,95 × 1,05 = 0,9975. Tulemus väheneb 0,25%.'],
        apply: 'Turundustiim teeb uue tarkvaraga tunnis kaks korda rohkem reklaamivariante. Kuidas hindaksid tarkvara mõju tööviljakusele?',
        model: 'Loeksin kokku ka paranduste ja kontrolli tunnid. Võrdleksin sarnaste kampaaniate lisamüügi katet töötunni kohta, hoides meediaeelarve samana. Tarkvara tasuvuse hindamiseks arvaksin saadud lisakatte arvelt maha litsentsi ja koolituse kulud.'
      },
      {
        title: 'Majandustsükkel ja kaks eri šokki',
        question: 'Tellimusi jääb vähemaks. Miks tasub enne allahindlust vaadata ka kogu majanduse hinnataset?',
        parts: [
          ['Kaks kõverat', 'Kujutle graafikut, mille rõhtteljel on reaalne SKP ja püstteljel üldine hinnatase. Kogunõudlus (AD) näitab, kui palju kodumaist toodangut soovivad eri hinnatasemetel osta tarbijad, ettevõtted, riik ja välisostjad kokku. Lühiajaline kogupakkumine (SRAS) näitab, kui palju ettevõtted neil hinnatasemetel toota soovivad.'],
          ['Mis nihkus?', 'Kui välisostjad kärbivad tellimusi igal hinnatasemel, nihkub AD vasakule. Tavapäraste kõverate korral vähenevad nii toodang kui ka hinnatase võrreldes senise arenguteega. Kui kallineb energia, nihkub SRAS vasakule, sest sama toodangu pakkumiseks vajatakse kõrgemat müügihinda. Toodang väheneb, aga hinnatase tõuseb.'],
          ['Vaba tootmisvõimsus', 'Potentsiaalne SKP on hinnang toodangule, mida majandus suudab kestlikult luua tavapärase ressursikasutuse juures. Negatiivne SKP lõhe viitab kasutamata võimsusele. Kuna potentsiaalset toodangut ei saa otse vaadelda, võib lõhe hinnang uute andmete saabudes muutuda. Kui tehased töötavad juba mitmes vahetuses ja oskustöölisi napib, võib lisanõudlus kergitada peamiselt hindu.']
        ],
        formula: 'SKP lõhe (%) = (tegelik reaalne SKP ÷ potentsiaalne SKP − 1) × 100',
        example: 'Potentsiaalne SKP on 80 miljardit ja tegelik 76 miljardit eurot samades hindades. Lõhe on (76 ÷ 80 − 1) × 100 = −5%. See mõõdab tasemete vahet, isegi kui majandus aastaga kasvas.',
        trap: 'Üksainus hinnamuutus ei erista šokke. Näiteks võivad korraga väheneda eksporditellimused ja kallineda kütus, nii et hinnatase peaaegu ei muutu.',
        calc: ['Majandus toodab aastas 51 miljardi euro väärtuses. Potentsiaal on 50 miljardit samades hindades. Kui suur on SKP lõhe protsentides?', 2, '%', 'Vahe on 1 miljard. Jaga see potentsiaaliga 50 ja korruta sajaga. Positiivne 2% lõhe võib tähendada ajutiselt eriti intensiivset ressursikasutust.'],
        quiz: ['Milline muutus sobib kõige paremini negatiivse pakkumisšokiga, kui nõudlus püsib?', ['Toodang kasvab ja hinnatase langeb', 'Toodang väheneb ja hinnatase tõuseb', 'Toodang ja hinnatase langevad'], 1, 'Kallimate sisenditega pakutakse sama hinnataseme juures vähem toodangut. Uus tasakaal tekib kõrgema hinnataseme ja väiksema toodangu juures.'],
        apply: 'Mööblitootja tellimused vähenevad ja saematerjal kallineb. Milliseid andmeid küsiksid enne üleriigilist hinnakampaaniat?',
        model: 'Võrdleksin päringuid, pakkumiste vastuvõtmise määra ja tarneaegu. Pikk järjekord koos kahaneva ühikukattega viitab piiratud pakkumisele. Kui järjekorrad kaovad ja konkurendid hindu alandavad, katsetaksin hinnasoodustust väikeses piirkonnas ning mõõdaksin kogukatte muutust.'
      }
    ]
  },
  {
    id: 'rahandus',
    title: 'Raha, pangandus ja eelarvepoliitika',
    goal: 'Jälgid laenu teekonda pangabilansist ettevõtte tellimusteni, arvutad riigi kulutuste võimaliku mõju ning hindad võlakoormust eri kasvustsenaariumides.',
    reading: [
      ['Inglise Pank · Raha loomine tänapäeva majanduses', 'https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy'],
      ['Euroopa Keskpank · Nominaalne ja reaalne intressimäär', 'https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me/html/nominal_and_real_interest_rates.et.html'],
      ['Euroopa Keskpank · Kuidas intressimuutus majandust mõjutab', 'https://www.ecb.europa.eu/ecb-and-you/explainers/html/interest-rates-changes.et.html'],
      ['OpenStax · Kogukulutused ja kordaja', 'https://openstax.org/books/principles-macroeconomics-3e/pages/b-the-expenditure-output-model'],
      ['IMF · Võlasuhte arvutamine (PDF, lk 32)', 'https://www.imf.org/-/media/files/topics/fiscal/fiscal-risks/tool/qcraft-user-guidev10.pdf#page=32']
    ],
    lessons: [
      {
        title: 'Kuidas pangalaen loob raha?',
        question: 'Pank kannab pagarikoja kontole seadmete ostuks 40 000 eurot. Kelle kontolt see raha maha läks?',
        parts: [
          ['Kaks vaatenurka', 'Pangakonto jääk on ettevõtte vara, sest ettevõte saab seda kasutada makseteks. Pangale on sama hoius kohustis kliendi ees. Laenuga on vastupidi. Pangal tekib õigus raha tagasi saada ja pagarikojal kohustus see tagasi maksta.'],
          ['Kaks kirjet korraga', 'Kui pank väljastab laenu ja krediteerib kliendi kontot, kasvavad korraga panga laenunõuded ja klientide hoiused. Uue hoiuse tekitamiseks pole vaja teise kliendi kontolt raha maha võtta. Kui klient tasub samas pangas olevalt kontolt laenu põhiosa, vähenevad nii laenunõue kui ka hoius.'],
          ['Miks pank kõigile ei laena?', 'Kui pagarikoda maksab teise panga kliendile, peavad pangad omavahel arveldama. Selleks vajab pank likviidseid vahendeid, näiteks keskpangas hoitavaid reserve. Tagasi saamata laenud võivad põhjustada kahjumeid, mida aitab katta omakapital. Seega piiravad laenamist nii rahastamise hind, kapitalinõuded kui ka klientide krediidirisk.']
        ],
        formula: 'Panga varad = kohustised + omakapital',
        example: 'Pangal on vara 900 000 ja kohustisi 820 000 eurot. Pagarikojale 40 000 euro laenamisel kasvavad need vastavalt 940 000 ja 860 000 euroni. Omakapital on endiselt 80 000 eurot. Uus hoius suurendas maksevahendite hulka.',
        trap: 'Laenu väljastamine ei lisa kliendile iseenesest netovara. Kontojäägi kõrval tuleb arvestada sama suure võlaga.',
        calc: ['Pangas on hoiuseid 600 000 eurot. Pank väljastab kontole 70 000 eurot laenu ja teised kliendid tasuvad sama panga kontodelt põhiosa 15 000 eurot. Kui suured on nüüd hoiused kokku?', 655000, '€', 'Hoiused suurenevad 70 000 võrra ja vähenevad tagasimaksete tõttu 15 000 võrra. Kokku on kontodel 655 000 eurot.'],
        quiz: ['Pagar maksab seadme eest müüjale samas pangas. Mis juhtub kohe pärast ülekannet?', ['Hoiuste kogusumma säilib, muutub nende jaotus', 'Pagarikoja laen kustub', 'Panga omakapital suureneb ostusumma võrra'], 0, 'Ostja hoius väheneb ja müüja oma suureneb võrdselt. Panga laenunõue pagarikoja vastu jääb alles.'],
        apply: 'Seadmetarnija pakub pikemat maksetähtaega ja nimetab seda uue raha loomiseks. Kuidas selgitaksid erinevust?',
        model: 'Tarnijal tekib nõue ja ostjal võlg. Ostja saab tasumise edasi lükata, kuid tema pangakontole ei lisandu raha. Tarnija võtab enda kanda viivituse ja võimaliku maksmata jätmise riski.'
      },
      {
        title: 'Keskpanga otsusest ostuotsuseni',
        question: 'Kuidas saab laen muutuda reaalselt kallimaks isegi siis, kui pank intressimäära langetab?',
        parts: [
          ['Intressi teekond', 'Euroopa Keskpanga otsused mõjutavad lühiajalisi rahaturuintresse. Pikemate tähtaegade puhul loevad ka ootused tulevaste intresside suhtes. Panga pakutav laenuintress sõltub lisaks rahastamiskulust, tagatisest ja laenusaaja riskist. Seetõttu muutuvad klientidele pakutavad intressid eri tempos.'],
          ['Ostujõu hind', 'Aastane nominaalintressimäär i näitab intressi osa laenusummast. Kui kogu laen tasutakse aasta lõpus, tuleb ühe euro eest tagasi maksta 1 + i eurot. Jaga see summa prognoositava hinnataseme kasvuteguriga 1 + πᵉ ja lahuta algne euro. Saad ühe inflatsiooniprognoosi põhjal hinnatud reaalintressimäära. Hiljem asenda prognoos tegeliku hinnatõusuga.'],
          ['Miks mõju viibib?', 'Kõrgem reaalintress muudab osa investeeringuid vähem tasuvaks ja võib vähendada laenuga ostetavate kestvuskaupade nõudlust. Nõrgem nõudlus vähendab aja jooksul ettevõtete võimalust hindu tõsta. Fikseeritud intressiga laenud, varasemad tellimused ja lepingud lükkavad osa mõjust edasi.']
        ],
        formula: 'Prognoosipõhine reaalintress (%) = ((1 + i) ÷ (1 + πᵉ) − 1) × 100',
        example: 'Aastaintress i on 7,1% ja oodatav inflatsioon πᵉ on 2%. Arvuta kümnendmurdudega. 1,071 ÷ 1,02 = 1,05, seega reaalintress on 5%. Lihtne lahutamine annaks ligikaudu 5,1%.',
        trap: 'Üldine hinnatõus ei taga, et ettevõtte müügitulu kasvab samas tempos. Laenumakseks peab õigel kuupäeval jätkuma eurosid.',
        calc: ['Aastase laenu nominaalintress on 6,08% ja oodatav aastainflatsioon 4%. Kui suur on reaalintress selle prognoosi täitumisel?', 2, '%', '1,0608 ÷ 1,04 = 1,02. Lahuta üks ja korruta sajaga. Laenu oodatav reaalne hind on 2%.'],
        quiz: ['Nominaalintress langeb 6 protsendilt 5 protsendile ja oodatav inflatsioon 4 protsendilt 1 protsendile. Kuidas muutub oodatav reaalintress?', ['Langeb ligikaudu ühe protsendipunkti', 'Püsib sama', 'Tõuseb ligikaudu kaks protsendipunkti'], 2, 'Alguses on reaalintress umbes 1,92% ja hiljem 3,96%. Inflatsiooniootus langes intressist rohkem.'],
        apply: 'Jalgrattapood tahab uurida, kas intressitõus pärsib elektrirataste müüki. Milliseid ostjaid ja näitajaid võrdleksid?',
        model: 'Jälgiksin järelmaksupakkumiste kuumakseid, taotluste heakskiitu ja ostuni jõudmist. Võrdleksin muutust kohe tasuvate ostjatega samade mudelite ja hooaegade lõikes. Arvestaksin, et ostjad võivad ka makseviisi vahetada.'
      },
      {
        title: 'Riigiost ja kulutuste kordaja',
        question: 'Kuidas saab miljoni euro suurune kooliremont kasvatada SKPd rohkem kui miljoni võrra?',
        parts: [
          ['Esimene ring', 'Kui riik tellib täiendava remondi kohalikult ettevõttelt, kasvab nõudlus ehitusteenuse järele. Vaba tööjõu ja seadmete olemasolul saab ettevõte toodangut suurendada. Loodud lisandväärtus jõuab palkade ja muude tuludena inimesteni, kes kulutavad osa lisatulust omakorda.'],
          ['Järgmised ringid', 'Tarbimise piirkalduvus näitab, kui palju järgmisest kasutatava tulu eurost tarbitakse. Tähistame tähega a seda osa igast lisatulu eurost, mis pärast makse, säästmist ja impordioste suundub kodumaise toodangu ostuks. Kui 0 ≤ a < 1 on püsiv, on kogu lisatoodang Y algse kodumaise ostu G ja järgmiste ringide summa. Järgmised ringid kokku on aY, seega Y = G + aY. Tõsta aY vasakule ja saad (1 − a)Y = G.'],
          ['Millal mudel eksib?', 'Lihtsas mudelis on hinnad paigal ja erasektor ei kärbi algse riigiostu tõttu oma muud nõudlust. Kui kõik kohalikud ehitajad on juba hõivatud, võib riik konkureerida eratellijatega. Siis tõusevad pakkumiste hinnad või lükatakse mõni eraprojekt edasi ning lisatoodang jääb väiksemaks.']
        ],
        formula: 'Kulutuste kordaja = 1 ÷ (1 − a)   ·   SKP muutus = täiendav kodumaine riigiost × kordaja',
        example: 'Kui remondi kõik sisendid on kodumaised ja a = 0,5, lisab miljoniline remont esimeses ringis miljoni, järgmises 500 000 ja seejärel 250 000 eurot. Kõigi ringide summa on 1 000 000 ÷ (1 − 0,5) = 2 000 000 eurot.',
        trap: 'Rahaline toetus leibkonnale jõuab nõudlusse alles siis, kui leibkond seda kulutab. Toetuse enda maksmine ei ole riigi toodanguost.',
        calc: ['Täiendav kodumaine riigiost on 120 000 eurot. Igas järgmises ringis läheb 60% lisatulust kodumaisele toodangule. Kui palju suureneb SKP lihtsa mudeli järgi kokku?', 300000, '€', 'Kordaja on 1 ÷ 0,40 = 2,5. Kogumõju on 120 000 × 2,5 = 300 000 eurot. Esialgne ost sisaldub summas.'],
        quiz: ['Milline muutus vähendab lihtsas mudelis kodumaist kordajat?', ['Osa kodumaiseid oste asendatakse impordiga', 'Suurem osa lisatulust kulub kohalikele teenustele', 'Algne tellimus kahekordistub, a püsib sama'], 0, 'Impordile minev osa ei tekita samas mahus uut kodumaist tulu. Väiksem a vähendab iga järgmist kuluringi.'],
        apply: 'Linn väidab, et festivali külastajate kogu käive on piirkonna lisatulu. Mida tuleks enne mõju hindamist maha arvata?',
        model: 'Uuriksin, kui palju kulutanuks kohalikud niigi samas linnas ja kui palju tavakliente rahvamassi tõttu tulemata jäi. Eraldaksin väljast ostetud sisendid. Järgmisi kuluringe hindaksin alles kohaliku lisandväärtuse põhjal.'
      },
      {
        title: 'Riigivõlg ja kasvav nimetaja',
        question: 'Kas riigi võlg eurodes võib kasvada samal ajal, kui võlakoormus väheneb?',
        parts: [
          ['Võlavaru ja aastane puudujääk', 'Võlg on kindlal hetkel tasumata kohustiste summa. Eelarvepuudujääk mõõdab aasta kulude ülekaalu tuludest. Esmane eelarvesaldo võrdub tulude ja intressideta kulude vahega. Positiivne esmane saldo ehk ülejääk vähendab vajadust uut laenu võtta.'],
          ['Kaks kasvutempot', 'Lihtsustatud arvutuses lisa aasta alguse võlale selle intressikulu ja lahuta esmane ülejääk. Jaga tulemus aasta uue nominaalse SKPga. Kui nominaalse SKP kasvumäär ületab võla keskmist nominaalintressimäära, võib võlasuhe väheneda ka nullise esmase saldo juures.'],
          ['Mis juhtub halval aastal?', 'Aeglasem majanduskasv pidurdab nimetaja suurenemist ja võib vähendada maksutulu. Turuintressi tõus kandub keskmisse intressikulusse järk-järgult, kui vanad fikseeritud intressiga laenud tuleb asendada. Mudel jätab kõrvale näiteks valuutakursi muutuse ja riigi finantsvarade ostud, mis võivad samuti võlga muuta.']
        ],
        formula: 'Uus võlasuhe (%) = (algvõlg × (1 + intressimäär) − esmane ülejääk) ÷ uus nominaalne SKP × 100',
        example: 'Algvõlg on 60 ja SKP 100 miljardit eurot. Intress on 3% ja esmane saldo null. Võlg kasvab 61,8 miljardini. Kui SKP kasvab 106 miljardini, langeb võlasuhe 60 protsendilt ligikaudu 58,3 protsendile.',
        trap: 'Uue võlakirja intress ei näita automaatselt kogu võlaportfelli keskmist kulu. Uuri ka seda, kui suur osa võlast jõuab lähiajal tähtajani.',
        calc: ['Algvõlg on 50 miljardit eurot ja aastaintress 4%. Esmane ülejääk on 1 miljard ning uus nominaalne SKP 102 miljardit eurot. Kui suur on uus võlasuhe?', 50, '%', 'Võlg on 50 × 1,04 − 1 = 51 miljardit. Võlasuhe on 51 ÷ 102 × 100 = 50%.'],
        quiz: ['Nominaalne SKP kasvab 2%, võla keskmine intress on 5% ja algvõlg on positiivne. Mis hoiaks lihtsas mudelis võlasuhte muutumatuna?', ['Esmane puudujääk', 'Piisavalt suur esmane ülejääk', 'Nulline esmane saldo'], 1, 'Intress kasvatab võlga suhteliselt kiiremini kui kasvab SKP. Algvõla iga 100 euro kohta tuleb tasuda 5 eurot intressi. Muutumatu võlasuhte korral tohib võlg kasvada 2 eurot. Esmane ülejääk peab seega olema 3 eurot iga 100 euro algvõla kohta.'],
        apply: 'Valitsus kaalub sadama laiendamist laenuga. Milliseid eeldusi tooksid avalikus mõjuanalüüsis eraldi välja?',
        model: 'Näitan ehituskulu, hoolduskulu ja laenude tähtaegu. Eristan eksportijate ajavõitu riigile laekuvatest tasudest ja maksudest. Arvutan võlasuhte ka väiksema kaubavoo, hilisema valmimise ja kallima refinantseerimise korral.'
      }
    ]
  },
  {
    id: 'maailm',
    title: 'Rahvusvaheline majandus ja areng',
    goal: 'Hindad ekspordituru valikut, seostad kaubanduse kapitalivoogudega ning uurid ajalooliste võrdluste abil, kuidas ühiskonna reeglid mõjutavad majandusarengut.',
    reading: [
      ['OpenStax · Rahvusvaheline kaubandus', 'https://openstax.org/books/principles-macroeconomics-3e/pages/20-introduction-to-international-trade'],
      ['OpenStax · Kellele toob tollimaks kasu?', 'https://openstax.org/books/principles-macroeconomics-3e/pages/21-1-protectionism-an-indirect-subsidy-from-consumers-to-producers'],
      ['OpenStax · Valuutakursi mõju majandusele', 'https://openstax.org/books/principles-macroeconomics-3e/pages/16-3-macroeconomic-effects-of-exchange-rates'],
      ['OpenStax · Säästmine ja investeeringud avatud majanduses', 'https://openstax.org/books/principles-macroeconomics-3e/pages/10-4-the-national-saving-and-investment-identity'],
      ['Rootsi Kuninglik Teaduste Akadeemia · Institutsioonid ja jõukus (PDF)', 'https://www.nobelprize.org/uploads/2024/10/popular-economicsciencesprize2024.pdf#page=1'],
      ['Maailmapank · Erinevuste vahe meetodi eeldused', 'https://blogs.worldbank.org/en/impactevaluations/often-unspoken-assumptions-behind-difference-difference-estimator-practice']
    ],
    lessons: [
      {
        title: 'Suhteline eelis ja tollimaks',
        question: 'Miks võib kiireim tootja võita sellest, et jätab osa tööst aeglasemale partnerile?',
        parts: [
          ['Loeb loobutud alternatiiv', 'Absoluutne eelis tähendab, et sama tööajaga saab valmistada rohkem toodangut. Suhteline eelis on tootjal, kelle alternatiivkulu on väiksem. Selle leidmiseks küsi, mitmest muust tootest tuleb ühe lisaühiku valmistamiseks loobuda.'],
          ['Kus tekib kauplemisruum?', 'Üks töökoda teeb päevaga kas 6 lauda või 12 tooli, teine kas 2 lauda või 8 tooli. Esimeses maksab üks laud 2 tooli, teises 4 tooli. Kui vahetada laud 3 tooli vastu, saab esimene rohkem toole, kui ta ise laua arvelt teeks. Teine saab laua ühe tooli võrra odavamalt.'],
          ['Kui piiril lisandub maks', 'Väikeriik, kelle ostumaht maailmaturuhinda ei mõjuta, kehtestab impordile protsendilise tollimaksu. Kui import jätkub ja kodumaine kaup on impordituga samaväärne, tõuseb kodumaine hind täieliku hinnaülekande korral maksu võrra. Tõusva pakkumis- ja langeva nõudluskõvera korral müüvad kohalikud tootjad rohkem ja tarbijad ostavad vähem. Riik saab maksutulu allesjäänud impordilt ning osa varem kasulikke tehinguid jääb ära.']
        ],
        formula: 'Tollitulu = tolliväärtus ühiku kohta × maksumäär × impordikogus pärast maksu',
        example: 'Tooli tolliväärtus on 50 eurot. Kümneprotsendiline toll lisab 5 eurot tooli kohta. Import väheneb tuhandelt toolilt kaheksasajale, mistõttu riik kogub 5 × 800 = 4000 eurot.',
        trap: 'Maksu tasuja ja majandusliku koormuse kandja võivad erineda. Kui ostjariik on piisavalt suur, võib nõudluse vähenemine suruda välismaise müüja hinda alla. Sel juhul kannab ta osa maksukoormusest.',
        calc: ['Laua tolliväärtus on 120 eurot ja tollimäär 15%. Enne maksu imporditi 600 lauda, pärast 450. Kui suur on tollitulu?', 8100, '€', 'Ühelt laualt laekub 120 × 0,15 = 18 eurot. Pärast maksu imporditud 450 laualt koguneb 8100 eurot.'],
        quiz: ['Ülal kirjeldatud töökodades saab toodangut vabalt jagada. Kummal on suhteline eelis toolide valmistamisel?', ['Esimesel, sest seal valmib rohkem toole', 'Mõlemal on sama alternatiivkulu', 'Teisel, sest ühe tooli jaoks loobutakse väiksemast osast lauast'], 2, 'Esimeses töökojas maksab tool pool lauda. Teises maksab see veerand lauda. Teisel töökojal on toolide valmistamisel väiksem alternatiivkulu.'],
        apply: 'Sihtriik kehtestab mööblile tolli. Kuidas otsustaksid, kas teha edasimüüjale hinnasoodustust?',
        model: 'Küsiksin edasimüüjalt lõpphinna ja oodatava müügimahu eri soodustuste korral. Võrdleksin kogu müügi katet pärast vedu ja soodustust ning uuriksin, kas kohalikud konkurendid tõstavad samuti hindu.'
      },
      {
        title: 'Valuutakurss ja ekspordihind',
        question: 'Euro nõrgeneb. Kas Rootsis müüva Eesti ettevõtte ühikukate kasvab tingimata?',
        parts: [
          ['Loe kursi ühikuid', 'Väljendame kurssi Rootsi kroonides ühe euro kohta. Kui euro eest saab varasema 12 krooni asemel 11, on euro krooni suhtes nõrgenenud. Eurohinna kroonideks teisendamisel korruta kursiga. Kroonide eurodeks teisendamisel jaga sama kursiga.'],
          ['Kumb hind jääb paigale?', 'Kui hind püsib eurodes, muutub kaup Rootsi ostjale odavamaks ja müüdav kogus võib suureneda. Kui Eesti ettevõte müüb otse Rootsi ostjale püsiva kroonihinnaga ja vahetab laekumise kohe eurodeks, saab ta iga müüdud eseme eest rohkem eurosid. Kroonides ostetud materjalid kallinevad samal ajal eurodes, mistõttu sõltub tulemus ka kulude valuutast.'],
          ['Reaalne hinnakonkurents', 'Ostja võrdleb kodumaist ja imporditud toodet samas valuutas. Eesti kauba suhtelise hinna leidmiseks jaga selle kroonihind Rootsi konkureeriva kauba kroonihinnaga. Kui Eesti hinnad tõusevad Rootsi hindadest kiiremini, võib see euro nõrgenemisest saadud eelise kaotada. Kui E on kroonide arv euro kohta ja võrreldavate ostukorvide hinnad on vastavalt Pₑ eurodes ja Pᵣ kroonides, on üks reaalkursi mõõt E × Pₑ / Pᵣ. Selle tõus tähistab siin Eesti korvi suhtelist kallinemist.']
        ],
        formula: 'Ühikukate eurodes = (kroonitulu − muutuvkulu kroonides) ÷ (SEK/EUR) − muutuvkulu eurodes',
        example: 'Lamp maksab 1320 krooni, kohalik tarne 120 krooni ja tootmine 75 eurot. Kursiga 12 on kate (1320 − 120) ÷ 12 − 75 = 25 eurot. Kursiga 10 on kate 45 eurot, kui kõik lepinguhinnad püsivad.',
        trap: 'Ühikukatte kasvust ei piisa kogutulemuse hindamiseks. Kroonihinna muutmisel arvesta ka müügimahtu, tagastusi ja kampaania püsikulu.',
        calc: ['Kott maksab 990 krooni. Iga müügiga kaasneb 110 krooni vahendustasu ja 52 eurot tootmiskulu. Kurss on 11 krooni euro kohta. Kui suur on ühikukate eurodes?', 28, '€', 'Pärast vahendustasu jääb 880 krooni. Jaga 11-ga ja saad 80 eurot. Pärast tootmiskulu jääb 28 eurot.'],
        quiz: ['Euro nõrgeneb. Millal jääb Eesti kauba suhteline hind Rootsi ostjale samaks?', ['Mõlema toote hind kroonides tõuseb sama protsendi võrra', 'Ainult Eesti toote hind kroonides langeb', 'Ainult Rootsi toote hind kroonides tõuseb'], 0, 'Kui lugeja ja nimetaja kasvavad samas proportsioonis, jääb hinnasuhe samaks. Nominaalkurss üksi ei määra suhtelist hinda.'],
        apply: 'Rootsi edasimüüja soovib aastaks fikseeritud kroonihinda. Milliseid tingimusi võiksid talle pakkuda?',
        model: 'Pakuksin püsihinda kokkulepitud kogusele või kvartaliti kohandatavat hinda. Hindaksin eurodesse jäävat katet mitme kursiga ning arvestaksin, kui suure osa kroonitulust kasutame kohalike kulude katteks.'
      },
      {
        title: 'Maksebilanss ja kapitali liikumine',
        question: 'Kuidas võib riik aastaid välismaalt rohkem osta kui sinna müüa?',
        parts: [
          ['Jooksevkonto ulatub kaubast kaugemale', 'Maksebilanss koondab riigi residentide tehingud muu maailmaga kindlal perioodil. Jooksevkonto algab kaupade ja teenuste ekspordi ning impordi vahest. Lisa välismaalt saadud ja sinna makstud esmaste tulude vahe, sealhulgas palgad ja investeerimistulu. Seejärel lisa jooksvate siirete, näiteks rahaülekannete netosumma.'],
          ['Tehingu teine pool', 'Kui ettevõte ostab välismaalt seadme ja saab välispangalt laenu, kajastub import jooksevkontol ja kohustise kasv finantskontol. Puudujääki võib katta ka varem kogutud välisvara müügiga. Eraldi kapitalikonto hõlmab muu hulgas kapitalisiirdeid. Kui finantskonto saldo on välisvarade netosoetus miinus väliskohustiste netokasv, võrdub see arvestusvigadeta jooksev- ja kapitalikonto saldode summaga.'],
          ['Säästud ja investeeringud', 'Rahvamajanduse kogusääst on kasutatav kogutulu, mis jääb pärast era- ja avalikku lõpptarbimist alles. Koguinvesteeringud hõlmavad siin ka varude muutust. Kui riigis investeeritakse rohkem, kui seal säästetakse, on jooksevkonto puudujäägis. See arvestuslik seos jätab lahtiseks põhjuse. Uus eksporditehas ja lühiajalise võlaga rahastatud tarbimisbuum võivad anda sama saldo.']
        ],
        formula: 'Jooksevkonto saldo = netoeksport + esmase tulu netolaekumine + jooksvad netosiirded = kogusääst − koguinvesteeringud',
        example: 'Eksport on 90 ja import 100 miljonit eurot. Esmast tulu laekub netona 4 miljonit ja jooksvaid siirdeid makstakse netona 1 miljon. Saldo on 90 − 100 + 4 − 1 = −7 miljonit eurot.',
        trap: 'Finantskonto märgikonventsioonid vajavad tähelepanu. Kui arvutad välisvarade netosoetuse miinus kohustiste netokasvu, annab üksnes uue välislaenu võtmine negatiivse panuse.',
        calc: ['Kaubad ja teenused annavad kokku 6 miljonit eurot ülejääki. Esmast tulu makstakse netona välja 9 miljonit ning jooksvaid siirdeid saadakse netona 1 miljon. Mis on jooksevkonto saldo miljonites eurodes?', -2, 'mln €', '6 − 9 + 1 = −2. Ekspordi ülekaalust hoolimata oli jooksevkonto kahe miljoni euroga puudujäägis.'],
        quiz: ['Kogusääst jääb samaks, kuid kodumaised koguinvesteeringud kasvavad 4 miljonit. Mis juhtub jooksevkonto saldoga?', ['Suureneb 4 miljonit', 'Väheneb 4 miljonit', 'Püsib sama, sest seadmed on vara'], 1, 'Jooksevkonto võrdub kogusäästu ja koguinvesteeringute vahega. Kui teine suureneb, siis nende vahe väheneb.'],
        apply: 'Kaks riiki on võrdses puudujäägis. Milliste andmete põhjal hindaksid, kummas on suurem välisrahastuse katkemise oht?',
        model: 'Võrdleksin lühiajaliste välislaenude tähtaegu, võla valuutat ja likviidseid välisvarasid. Uuriksin, kas raha läks tulevasi eksporditulusid teenivasse tootmisse ning kui suur osa rahastusest tuli pikaajaliste omakapitaliinvesteeringutena.'
      },
      {
        title: 'Institutsioonid ja ajalooline võrdlus',
        question: 'Pärast kaubanduskohtu avamist lisandus linna ettevõtteid. Kuidas uurida, kas kasvu põhjustas kohus?',
        parts: [
          ['Reeglid muudavad valikuid', 'Institutsioonid on ühiskonnas kehtivad formaalsed ja mitteametlikud reeglid ning nende jõustamise viisid. Kui müüja saab lepingu rikkumise korral mõistliku kuluga õigust nõuda, julgeb ta müüa ka tundmatule ostjale. See avardab turgu ning võib muuta uude tootmisse investeerimise tasuvaks.'],
          ['Mida ajalugu võimaldab?', 'USA ja Mehhiko piiril asuva Nogalese kahte poolt on kasutatud näitena sellest, kuidas lähedase geograafiaga piirkonnad võivad eri institutsioonide all areneda. Piir eraldab korraga paljusid reegleid, turge ja avalikke teenuseid. Üks selline võrdlus ei erista kohtusüsteemi mõju hariduse või transpordi mõjust.'],
          ['Puuduv arengutee', 'Reformi mõju hindamiseks tahaksime teada, mis oleks samas linnas juhtunud reformita. Erinevuste vahe meetodis kasutame ligikaudse vastusena sarnase võrdluslinna muutust. Põhieeldus on paralleelsed trendid ehk reformita oleks näitaja mõlemas linnas muutunud võrdselt. Algne tase võib erineda. Veel eeldame, et ettevõtjad ei reageerinud reformile juba enne algmõõtmist ja reform ei mõjutanud võrdluslinna.']
        ],
        formula: 'Hinnang reformi mõjule = muutus reformilinnas − muutus võrdluslinnas',
        example: 'Väljamõeldud ajalooandmetes kasvas registreeritud ettevõtete arv reformilinnas 80-lt 110-le ja võrdluslinnas 60-lt 72-le. Hinnang on (110 − 80) − (72 − 60) = 18 ettevõtet. Neist arvudest üksi ei selgu, kas eeldus kehtib.',
        trap: 'Kui samal ajal jõudis ainult reformilinna raudtee, võib hinnang hõlmata ka odavama veo mõju. Varasemate trendide sarnasus üksi seda ohtu ei kõrvalda.',
        calc: ['Aasta jooksul kasvas uute eksportijate arv reformilinnas 42-lt 63-le ja võrdluslinnas 35-lt 44-le. Kui palju uusi eksportijaid lisandus meetodi hinnangul tänu reformile?', 12, 'eksportijat', 'Esimeses linnas lisandus 21 ja teises 9 eksportijat. Kui reformita oleks muutus olnud võrdne, jääb reformi hinnanguliseks mõjuks 21 − 9 = 12.'],
        quiz: ['Milline leid nõrgestab paralleelsete trendide eeldust kõige otsesemalt?', ['Linnades oli algul erinev ettevõtete arv', 'Mõlemas linnas langes veohind samas ulatuses', 'Reformilinnas kasvas ettevõtete arv juba aastaid palju kiiremini'], 2, 'Püsiv erinevus varasemas kasvutempos annab põhjust kahelda, et võrdluslinna muutus kirjeldaks reformilinna arengut ilma reformita.'],
        apply: 'Ettevõte katsetas uut tagastusgarantiid ühes piirkonnas. Kuidas kasutaksid sama meetodit, et uurida mõju uute klientide arvule?',
        model: 'Valiksin sarnase varasema kasvuga võrdluspiirkonna ja lahutaksin selle muutuse katsepiirkonna muutusest. Kontrolliksin reklaamikulu ning hindade muutusi. Uuriksin ka, kas garantii meelitas kliente võrdluspiirkonnast üle, sest siis hindaksin kogumõju liiga suureks.'
      }
    ]
  }
]);
