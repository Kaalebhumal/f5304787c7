window.STUDY.push(...[
{
  id: "alused",
  title: "Valikud ja alternatiivkulu",
  goal: "Oskad hinnata loobutud võimalusi, lugeda tootmisvõimaluste piiri ning põhjendada tööjaotust ja järgmise ühiku tootmist.",
  reading: [
    ["OpenStax 2.1 · Valik piiratud võimaluste korral", "https://openstax.org/books/principles-economics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint"],
    ["OpenStax 2.2 · Tootmisvõimaluste piir", "https://openstax.org/books/principles-economics-3e/pages/2-2-the-production-possibilities-frontier-and-social-choices"],
    ["OpenStax 33.1 · Absoluutne ja suhteline eelis", "https://openstax.org/books/principles-economics-3e/pages/33-1-absolute-and-comparative-advantage"]
  ],
  lessons: [
    {
      title: "Millest sa valides loobud?",
      question: "Miks võib tasuta messiboks osutuda väikeettevõtja kõige kulukamaks müügikanaliks?",
      parts: [
        ["Nappus sunnib valima", "Kaks üritust võivad toimuda samal ajal. Isegi kui kummagi korraldaja osalustasu ei küsi, saab üks inimene kohapeal müüa ainult ühel neist. Majanduslik kulu tekib juba sellest, et aeg on piiratud."],
        ["Leia parim teostatav alternatiiv", "Küsi, mida teeksid siis, kui valitud võimalus ära langeks. Arvuta iga asendusvariandi tulu pärast selle variandiga kaasnevaid kulusid. Parima kõrvale jääva variandi puhasväärtus on loobutud võimaluse väärtus ehk alternatiivkulu."],
        ["Võrdle samal alusel", "Valitud tegevuse majandusliku tulemuse leidmiseks lahuta selle tulust otsesed lisakulud ja loobutud puhastulu. Varem tehtud tagastamatu väljaminek on pöördumatu kulu. Kui see jääb kõigi variantide korral samaks, siis tänast valikut see ei mõjuta."]
      ],
      formula: "Majanduslik tulemus = tulu − otsesed lisakulud − parima alternatiivi puhastulu",
      example: "Messil laekuks 360 eurot ning kaup ja sõit maksaksid 140 eurot. Samal ajal saaks täita 190 eurot puhastulu andva tellimuse või teenida töötoaga 150 eurot. Mess annab parima alternatiiviga võrreldes 360 − 140 − 190 = 30 eurot lisaväärtust.",
      trap: "Kui tellimust ja töötuba ei saa samal ajal teha, hindab nende tulude liitmine loobutud võimalust üle.",
      calc: ["Reklaamivõte tooks 470 eurot tulu ja nõuaks 120 eurot lisakulu. Selle asemel saaks teenida kas 260 või 210 eurot puhastulu. Kui suur on võtte majanduslik tulemus?", 90, "€", "Võttest jääb pärast otseseid kulusid 350 eurot. Parim muu töö annaks 260 eurot. Vahe on 350 − 260 = 90 eurot."],
      quiz: ["Milline asjaolu vähendaks täna messile mineku eelist?", ["Leidsid kviitungi ja selgus, et eilne tagastamatu kujundustasu oli arvatust suurem.", "Sama päeva asendustöö eest pakutakse rohkem.", "Messile sõiduks vajalik kütus odavnes."], 1, "Tulutoovam asendustöö tõstab messi alternatiivkulu. Odavam sõit parandab messi tulemust."],
      apply: "Müüja väidab, et tema enda tehtud sotsiaalmeediapostitused on tasuta. Kuidas hindaksid selle väite paikapidavust?",
      model: "Selgitaksin välja, mitu tundi postitused võtavad ja mida müüja sel ajal muidu teeks. Kui tellimused jäävad täitmata, hindaksin saamata jäävat puhastulu. Vaba aja puhul küsiksin, kui kõrgelt ta seda väärtustab."
    },
    {
      title: "Tootmisvõimaluste piir",
      question: "Kas sama meeskond saab sel nädalal teha korraga rohkem nii videoid kui ka tootefotosid?",
      parts: [
        ["Joonista võimalike tulemuste kaart", "Märgi horisontaalteljele nädalas valmivad videod ja püstteljele fotod. Iga videote arvu juurde märgi suurim fotode arv, mille meeskond jõuab olemasoleva tehnikaga teha. Neid kombinatsioone ühendab tootmisvõimaluste piir."],
        ["Loe piiri kallet", "Liikudes piiril paremale, loovutad fotod, et teha rohkem videoid. Tähis Δ tähendab uue ja vana väärtuse vahet. Kalde absoluutväärtus näitab, mitu fotot maksab sellel lõigul keskmiselt üks lisavideo."],
        ["Erista tõhusust ja võimekust", "Piirist seespool võivad seadmed seista või ülesanded olla halvasti jaotatud. Piiril saab üht toodangut suurendada ainult teise arvel. Kui videoid hakkavad järjest tegema ka parimad fotograafid, võib iga järgmine video nõuda üha suuremat ohvrit."]
      ],
      formula: "Ühe lisavideo alternatiivkulu = |Δfotod| / Δvideod",
      example: "Meeskonna tõhusad nädalaplaanid on 0 videot ja 100 fotot, 2 videot ja 88 fotot ning 4 videot ja 64 fotot. Esimese kahe video hind on keskmiselt 12 / 2 = 6 fotot video kohta. Kahe järgmise puhul on see 24 / 2 = 12 fotot.",
      trap: "Piir kirjeldab seda, mis on teostatav. Parima kombinatsiooni valimiseks peab teadma ka seda, kui väärtuslikud on fotod ja videod tellijale.",
      calc: ["Piiril liikudes kasvab videote arv kolmelt kuueni ja fotode arv kahaneb 96-lt 51-le. Kui palju fotosid maksab üks lisavideo sellel lõigul keskmiselt?", 15, "fotot", "Fotode arv väheneb 45 võrra ja valmib kolm lisavideot. Jagatis 45 / 3 annab 15 fotot video kohta."],
      quiz: ["Mis võib nihutada tootmisvõimaluste piiri väljapoole?", ["Tellijad hakkavad eelistama portreefotosid.", "Seisnud kaamera võetakse uuesti kasutusele.", "Uus töövõte lühendab mõlema toote töötlusaega."], 2, "Kiirem töötlus suurendab suurimat võimalikku toodangut. Juba olemasoleva kaamera kasutuselevõtt võib aidata varasema piirini jõuda."],
      apply: "Stuudio teeb nädala jooksul varasemast rohkem mõlemat toodet. Paku kaks eri selgitust ja üks viis nende eristamiseks.",
      model: "Võib-olla sai läbi tellimuste põud ja jõuti senise piirini. Võib-olla tõusis tootlikkus. Võrdleksin suurimat ühesuguse kvaliteediga väljundit sama töötundide arvu ja tooteliikide suhte juures enne ning pärast muutust."
    },
    {
      title: "Suhteline eelis ja vahetus",
      question: "Miks tellida partnerilt tööd, mille sa ise kiiremini ära teeksid?",
      parts: [
        ["Kaks viisi oskust võrrelda", "Kui toodad tunniga teisest inimesest rohkem, on sul selles tegevuses absoluutne eelis. Suhteline eelis kuulub sellele, kes loobub ühe ühiku valmistamisel väiksemast kogusest teisest tootest. Üks inimene võib olla mõlemas töös kiirem."],
        ["Tee ühikud võrreldavaks", "Oletame, et tööaega saab vabalt jagada ja tunnitootlikkus püsib. Ühe tõlkelehe hinna leidmiseks heliklippides jaga tunnis valmivate klippide arv tunnis tõlgitavate lehtede arvuga. Võrdle mõlema inimese puhul just seda suhet."],
        ["Leia sobiv vahetussuhe", "Tõlkelehe pakkuja soovib saada rohkem klippe, kui ta lehe tõlkimisega kaotab. Ostja soovib anda vähem klippe, kui tal endal tõlkimisele kuluks. Kahe alternatiivkulu vahele jääv hind annab vahetusest kasu mõlemale, kui tehing ise on tasuta."]
      ],
      formula: "Ühe lehe hind klippides = klippe tunnis / lehti tunnis",
      example: "Liis tõlgib tunnis 6 lehte või lõikab 12 klippi. Karl jõuab tõlkida 2 lehte või lõigata 6 klippi. Üks leht maksab Liisile 2 ja Karlile 3 klippi. Kui Liis annab Karlile 2 lehte 5 klipi eest, kulub tal lehtedele 4 klipi jagu aega ja ta saab vastu 5 klippi. Karlil kuluks endal tõlkimisele 6 klipi jagu aega. Mõlemad võidavad ühe klipi.",
      trap: "Vahetussuhte ühik loeb. Kolm klippi lehe eest tähendab kolmandikku lehest ühe klipi eest.",
      calc: ["Üks stuudio teeb päevas kas 8 reklaamteksti või 36 fotot. Mitu fotot maksab talle üks reklaamtekst, kui tootlikkus on püsiv?", 4.5, "fotot", "Kaheksa teksti valmimiseks tuleb loobuda 36 fotost. Ühe teksti kohta teeb see 36 / 8 = 4,5 fotot."],
      quiz: ["Mõlema stuudio jaoks maksab tekst täpselt neli fotot. Mida ennustab püsiva tootlikkuse mudel?", ["Ainuüksi tööjaotusest ei teki vahetuskasu.", "Kiirem stuudio peaks tegema mõlemat tööd.", "Mõlemad võidavad hinnaga viis fotot teksti eest."], 0, "Sama alternatiivkulu korral puudub hind, mis oleks korraga mõlema jaoks omatootmisest parem."],
      apply: "Liisi ja Karli näites kulub Karlil failide kooskõlastamiseks sama palju aega kui kahe klipi tegemiseks. Kas senine tehing jääb mõlemale kasulikuks?",
      model: "Karl annaks viie klipi kõrval ära veel kahe klipi jagu aega. Kahe lehe ise tõlkimine maksaks talle kuus klippi, koostöö seitse. Karl kaotaks ühe klipi. Isegi nelja klipi suuruse tasu korral oleks mõlema võit null."
    },
    {
      title: "Järgmise ühiku väärtus",
      question: "Reklaamikampaania on siiani kasumit toonud. Kas tasub osta veel üks reklaamipind?",
      parts: [
        ["Sõnasta muutus", "Piiranalüüsis võrdled kahte kõrvutist valikut. Piirkasu on lisakasu, mille saad mahtu ühe ühiku võrra kasvatades. Piirkulu hõlmab kõiki selle sammuga kaasnevaid lisakulusid, sealhulgas töötajate aja alternatiivkulu."],
        ["Hinda tegelikku lisamüüki", "Reklaami järel sooritatud ostudest oleks osa toimunud ka reklaamita. Mõlemas juhuslikult moodustatud rühmas näita seniseid reklaame. Lisa uus pind ainult ühele rühmale. Võrdle tellimusi inimese kohta, seejärel korruta vahe nende inimeste arvuga, kellele lisapind on mõeldud. Lahuta lisamüügist kõigepealt kauba ja tarne muutuvkulud."],
        ["Leia peatumiskoht", "Kui iga lisapind jõuab järjest rohkem juba tuttavate ostjateni, võib piirkasu väheneda. Kahaneva piirkasu ja püsiva või kasvava piirkulu puhul lisa ühikuid, kuni järgmine tooks kahju. Võrdse kasu ja kulu korral on kaks kõrvutist valikut sama tulusad."]
      ],
      formula: "Kasumi muutus = lisatellimused × kate tellimuse kohta − reklaami lisakulu",
      example: "Kolmas reklaamipind toob juurde 14 tellimust, igaühelt jääb enne reklaamikulu alles 9 eurot. Pind maksab 100 eurot. Lisakasum on 14 × 9 − 100 = 26 eurot. Neljas sama hinnaga pind tooks 8 tellimust ja vähendaks kasumit 28 euro võrra.",
      trap: "Varasemate pindade keskmine tulemus võib püsida suurepärane ka siis, kui viimane pind juba kahjumit tekitab.",
      calc: ["Uus reklaam maksab 135 eurot. See annaks juurde 25 tellimust, igaühe müügihind on 20 eurot ning kauba ja tarne kulu 13 eurot. Mitme euro võrra kasum muutub?", 40, "€", "Kate tellimuse kohta on 20 − 13 = 7 eurot. Lisakasum on 25 × 7 − 135 = 40 eurot."],
      quiz: ["Millal võib esimese kahjumliku sammu juures peatumine anda vale vastuse?", ["Piirkasu kahaneb ja piirkulu püsib.", "Teise pinna lisamisel tekib suur koosmõju esimesega.", "Kampaania algne kujundustasu on juba makstud."], 1, "Kui pinnad võimendavad teineteist, võib kahe pinna kogukasu ületada nende kogukulu ka esimese pinna kesise tulemuse korral."],
      apply: "Pood jagab sooduskoode. Miks ei piisa kampaania kasumlikkuse hindamiseks lunastatud koodide loendamisest?",
      model: "Ka senised ostjad võivad kasutada koodi ja maksta sama ostu eest vähem. Võrdleksin juhuslikult valitud saajate ning koodita jäänute katet inimese kohta sama perioodi jooksul ja arvestaksin saatmiskulu."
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
