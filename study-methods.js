/* Four analytical subjects. Monetary amounts and observations in exercises are fictional. */
(function(){
'use strict';
const course=(id,title,goal,reading,lessons)=>({id,title,goal,reading,lessons});
const L=(title,question,parts,formula,example,trap,calc,quiz,apply,model)=>({title,question,parts,formula,example,trap,calc,quiz,apply,model});
const os=(title,path)=>['OpenStax · '+title,'https://openstax.org/books/'+path];
window.STUDY.push(
course('andmed','Matemaatika ja statistika','Jälgi ühe fotostuudio otsuseid. Kuidas hinnata e-poe tulemusi, valida hinda ja otsustada, kui palju võib küsitluse vastuseid usaldada?',[
['OpenIntro · Simpsoni paradoks, lk 52–53','https://www.openintro.org/go/?id=biostat0#page=52'],
['Stanford Encyclopedia of Philosophy · Millal võrrelda rühmi ja millal tervikut?','https://plato.stanford.edu/entries/paradox-simpson/'],
os('Funktsiooni maksimum ja miinimum','calculus-volume-1/pages/4-7-applied-optimization-problems'),
os('Tõenäosuse põhimõisted','introductory-statistics-2e/pages/3-1-terminology'),
os('Osakaalu usaldusvahemik','introductory-statistics-2e/pages/8-3-a-population-proportion')],[
L('Miks tuli aprillis 54 tellimust vähem?', 'Liis tegi oma fotostuudio e-poes tellimise lihtsamaks. Märtsis sai ta 92 tellimust, aprillis ainult 38. Kas ta peaks vana ostuvormi tagasi panema?',[
['Mida Liis oma poe aruandest näeb?',`Liis müüb enda tehtud fotodega postkaarte. Varem tuli ostjal täita kaks lehekülge lahtreid. Aprilli algul asendas Liis need ühe lühikese vormiga. Samal ajal hakkas ta postkaarte tutvustama telefonis vaadatavates videotes.

Kui tellimuste arv langes, oli Liisi esimene mõte, et äkki tuli aprillis poodi vähem rahvast. Ta vaatas külastuste arvu. Mõlemal kuul oli see täpselt 1000. Ta otsustab uurida, kui sageli lõppes üks poekülastus ostuga. Miks just külastus?

Kujuta ette, et avad lõunapausil telefonis Liisi poe, vaatad kaarte ja paned lehe kinni. Õhtul tuled arvutist tagasi ja tellid ühe komplekti. Liis teenindas üht ostjat, aga poe aruandes on kaks külastust. Neist üks lõppes ostuga. Külastustest lõppes ostuga seega 50%. Kui küsida hoopis, kui suur osa selle näite inimestest lõpuks ostis, oleks vastus 100%. Statistikas nimetatakse seda, mille kohta tabelisse üks rida kirjutatakse, vaatlusühikuks. Kui iga rida tähistab külastust, on sinu kohta kaks rida. Kui iga rida tähistab klienti, on sinu kohta üks rida.

Selles näites saab ühe külastuse jooksul esitada ühe tellimuse. Liis jagab tellimuste arvu külastuste arvuga. Tulemust nimetab ta ostumääraks. Märtsis oli see 92 ÷ 1000 ehk 9,2%. Aprillis oli see 38 ÷ 1000 ehk 3,8%. Liis avab nüüd aruande, kus on kirjas ka külastuseks kasutatud seade.`],
['Kas telefonis oli raskem tellida?',`Liis kahtlustab, et uus vorm ei tööta väiksel ekraanil. Selle kontrollimiseks jagab ta kummagi kuu külastused kaheks. Kõigepealt võrdleb ta arvutikasutajate märtsi ja aprilli, seejärel teeb sama telefoniga. Vaata tabeli esimest rida. Kui 900 külastusest lõppes ostuga 90, siis osteti igal kümnendal külastusel.`,
[['Kuu ja seade','Külastusi','Tellimusi','Ostumäär'],['Märts · arvuti','900','90','10%'],['Aprill · arvuti','100','11','11%'],['Märts · telefon','100','2','2%'],['Aprill · telefon','900','27','3%']],
'Arvutis tõusis ostumäär 10%-lt 11%-le ning telefonis 2%-lt 3%-le. Mõlemal seadmel tähendas see üht ostu rohkem saja külastuse kohta.'],
['Mis muutus siis, kui kõik külastused kokku liita?',`Vaata nüüd külastuste veergu. Märtsis tuli üheksa külastust kümnest arvutist, kus osteti üsna sageli. Aprillis tuli üheksa kümnest telefonist, kus osteti ka pärast paranemist palju harvemini.

Kujutle, et asendame aruandes sada arvutikülastust saja telefonikülastusega. Aprilli määrade juures annaks sada arvutikülastust 11 tellimust ja sada telefonikülastust 3. Vahe on 8 tellimust. Märtsiga võrreldes oli aprillis selliseid sajaseid rühmi kaheksa. Nii võib jaotuse muutus üksi tähendada 8 × 8 ehk 64 tellimust vähem. Kuidas saab see vahe olla suurem kui tegelik langus? Selle juurde tuleme kohe tagasi.

Aga miks ei võiks aprilli tulemuse leidmiseks lihtsalt võtta 11% ja 3% keskmist? Saaksime 7%. Sellega kujutaksime ette, et mõlemast seadmest tuli täpselt 500 külastust. Proovi allpool, mis juhtub, kui paned 500 asemele tegeliku arvu.`,null,null,'mix'],
['Miks annab üks seade tulemusse suurema panuse?',`Aprillis tuli arvutist kümnendik külastustest. Seepärast läheb kogu poe tulemusse kümnendik arvuti ostumäärast ehk 0,1 × 11% = 1,1 protsendipunkti. Telefonist tuli üheksa kümnendikku külastustest. Sealt lisandub 0,9 × 3% = 2,7 protsendipunkti. Kokku saamegi 3,8%.

Kümnendik ja üheksa kümnendikku on siin kaalud. Need näitavad, kui suure osa kõigist külastustest kumbki rühm moodustab. Sellist arvutust nimetatakse kaalutud keskmiseks. Sama tulemus tuli juba siis, kui jagasime kõik 38 tellimust tuhande külastusega.

Siin paranes tulemus kummaski rühmas eraldi, kuid rühmade ühendamisel pöördus muutuse suund vastupidiseks. Seda nähtust nimetatakse Simpsoni paradoksiks.`]],
'Poe ostumäär = ostuga lõppenud külastuste arv ÷ kõigi külastuste arv. Protsendi saamiseks korruta jagatis sajaga.',
`Mis oleks juhtunud, kui aprillis oleks endiselt tulnud 900 külastust arvutist ja 100 telefonist? Aprilli ostumääradega oleks arvutist tulnud 900 × 0,11 = 99 tellimust ning telefonist 100 × 0,03 = 3. Kokku 102. Märtsis sai Liis sama jaotusega 92 tellimust.

Nüüd saame kogu vahe lahti seletada. Kui jätta külastuste jaotus esialgu samaks, annavad paremad ostumäärad juurde 10 tellimust. Kui seejärel kasutada aprilli tegelikku jaotust, kaob neist arvestuslikult 64. Kokku 92 + 10 − 64 = 38. Esialgne küsimus 54 puuduva tellimuse kohta on vastatud.

Kas vana vorm tagasi panna? Liis jätab selle praegu tegemata. Ta näeb, et mõlemal seadmel osteti sagedamini, kuid aprillis võisid poodi tulla ka teistsuguste ostusoovidega külastajad. Vormi mõju hindamiseks saaks ta samal ajal juhuslikult osale külastajatest näidata vana ja osale uut vormi, hoida iga inimese puhul versiooni samana ning võrrelda tulemusi kummalgi seadmel eraldi.`,
'Telefonis tõusis ostumäär 2%-lt 3%-le. Kahe protsendi vahet mõõdetakse protsendipunktides, nii et tõus oli üks protsendipunkt. Suhtelise kasvu leidmiseks jaga see muutus algse 2%-ga. Saad ½ ehk 50%. Väide „ostumäär kasvas 50%“ võib seega tähendada vaid üht lisatellimust saja külastuse kohta.',
['Mais tuli 800 külastust uudiskirjast ja 200 reklaamist. Uudiskirjast tulnud külastustest lõppes ostuga 4%, reklaamist tulnutest 14%. Mitu protsenti kõigist külastustest lõppes ostuga?',6,'%','Uudiskirjast saadi 800 × 0,04 = 32 tellimust ja reklaamist 200 × 0,14 = 28. Kokku 60 tellimust 1000 külastuse kohta ehk 6%.'],
['Liis tahab teada, kuidas oleks ostumäär muutunud, kui seadmete osakaal oleks jäänud märtsiga samaks. Mida ta peab tegema?',['Võtma kummagi kuu kahe ostumäära lihtkeskmise.','Arvutama mõlema kuu tulemuse nii, nagu oleks 90% külastusi tulnud arvutist ja 10% telefonist.','Võrdlema ainult telefonist tehtud tellimuste arvu.'],1,'Märtsi jaotust kasutades jäävad rühmade suurused samaks. Arvutuses muutuvad üksnes kummagi seadme ostumäärad.'],
'Liis sai aprillis vähem tellimusi. Kas sellest järeldub, et videoreklaam tekitas talle kahju? Kirjuta, mida sa juba tead ja millist võrdlust vajad.',
'Tean, et aprillis tuli telefonist rohkem külastusi ja telefonis osteti harvem kui arvutis. Ma ei tea, kui palju oleks aprillis tellitud ilma reklaamita. Võrdleksin sarnaseid juhuslikult moodustatud rühmi, kellest vaid üks näeb reklaami. Lisatellimustest saadavast tulust lahutaksin nende täitmise kulud ja reklaamikulu. Järgmises tunnis vaatame, kui palju ühest müügist üldse üle jääb.'),

L('Miks suurim müügitulu ei tähenda suurimat kasumit?', 'Liis tahab pakkuda uut postkaardikomplekti. Kümneeurose hinnaga ostaksid seda rohkemad inimesed. Mis põhjusel võiks ta ikkagi küsida 12 eurot?',[
['Mida iga müük Liisile annab?',`Eelmises tunnis luges Liis kokku tellimusi. Nüüd peab ta otsustama, mis hinnaga panna müüki uus, väiksem komplekt. Ühe komplekti trükkimine ja pakkimine maksab 4 eurot. Lisaks tuleb uue kujunduse eest maksta 50 eurot, olgu tellimusi kümme või sada. Teeme õppimiseks lihtsustuse ja jätame ülejäänud tulud ja kulud kõrvale.

Kümneeurosest müügist jääb pärast trükki ja pakkimist alles 6 eurot. Seda nimetatakse ühe komplekti katteks. Esmalt tuleb kattega tagasi teenida 50 eurot kujunduskulu. Alles pärast seda hakkab Liis kasumit teenima.

Oletame, et Liis on eri hindadega pakkumisi katsetanud. Ta prognoosib, et 10 euro juures ostetaks 50 komplekti ja iga lisanduv euro vähendaks müüki viie komplekti võrra. Esialgu võtame selle oletuse arvutuse aluseks.`,
[['Hind','Kogus','Müügitulu','Kasum'],['10 €','50','500 €','6 × 50 − 50 = 250 €'],['11 €','45','495 €','7 × 45 − 50 = 265 €'],['12 €','40','480 €','8 × 40 − 50 = 270 €'],['13 €','35','455 €','9 × 35 − 50 = 265 €']],
'Hinnaga 12 € laekuks 20 € vähem kui hinnaga 10 €. Samas kuluks kümne komplekti võrra vähem trükile ja pakkimisele. Sääst oleks 40 €, nii et kasum kasvaks 20 €.'],
['Kuidas saada sama vastus kõiki hindu läbi proovimata?',`Tabelis võitis 12 eurot. Ent Liis võiks küsida ka 11,90 või 12,20. Et võrrelda kõiki võimalusi korraga, kirjutame tabeli arvutuse lühidalt üles. Tähistame ühe komplekti hinda tähega p ja ostetavat kogust tähega q.

Meie oletuse järgi kehtib q = 50 − 5 × (p − 10). Sulgudes on kirjas, kui palju küsitud hind kümnest eurost erineb. Kui p on 12, siis q = 50 − 5 × 2 = 40. Sulge avades saame sama seose lühemalt kujul q = 100 − 5p.

Ühelt komplektilt jääb alles p − 4 eurot. Korrutame selle müüdava kogusega ja lahutame kujunduskulu. Kasum sõltub nüüd ainult hinnast. Sellist reeglit nimetatakse kasumifunktsiooniks ja kasumit tähistatakse sageli kreeka tähega π.

π(p) = (p − 4)(100 − 5p) − 50 = −5p² + 120p − 450.

Sama avaldise saab kirjutada kujul 270 − 5(p − 12)². Arvu ruut ei saa olla negatiivne. Seega ei saa tulemus olla üle 270 ja täpselt nii palju saab teenida siis, kui p = 12. Proovi näiteks hinnaga 11,90. Vahe ruut on 0,01 ja arvutuslik kasum on 269,95 eurot.`],
['Mida näitab tuletis?',`Sama tippu saab otsida ka kasvu kiiruse järgi. Tabelis suurendas esimene hinnatõus kasumit 15 euro võrra, järgmine veel vaid 5 euro võrra. Ühel hetkel muutub kasv languseks. Kui vaatame järjest väiksemaid hinnasamme, saame mõõta kasumi muutumise kiirust ühe konkreetse hinna juures. Seda kirjeldab tuletis.

Olgu hinnasamm h. Kui asendada kasumivalemis p arvuga p + h, lahutada senine kasum ja jagada vahe sammuga h, saame 120 − 10p − 5h. See tuleb sellest, et (p + h)² − p² = 2ph + h². Kui samm läheneb nullile, kaob viimane liige. Tuletis on seega π′(p) = 120 − 10p.

Hinnal 11 on see +10 ja hinnal 13 juba −10. Nende vahel, hinnal 12, on tuletis null. Et märk vahetub plussist miinuseks, ongi seal kasumi maksimum. Sama võtet saab kasutada ka keerulisema nõudluse puhul, kus sobivat ruutu ei paista kusagilt.`]],
'Kasum = (hind − ühe ühiku muutuvkulu) × müüdud kogus − püsikulu.',
`Mis siis, kui Liis jõuab valmistada vaid 35 komplekti? Hinnaga 12 € soovitaks osta 40, aga müüa saab ainult 35. Kasum oleks 8 × 35 − 50 = 230 €. Hinnaga 13 € ostetakse täpselt 35 ja kasum on 265 €.

Madalam hind enam mahtu ei kasvata, sest trükivõimsus on täis. Kõrgemal hinnal on kasum juba languses. Seega on uue piiranguga parim hind 13 €.`,
'Mudel lubab müüa ka pool komplekti. Päris poes tuleb arvestada täisarvude, võimalike hindade ja sellega, kui hästi katsed nõudlust kirjeldavad. Kui kümne euro lähedal sobib lineaarne seos, ei pruugi see kehtida kõigi hindade korral.',
['Teise komplekti puhul ostetaks q = 120 − 4p ühikut. Ühe ühiku muutuvkulu on 6 €. Leia kasumit maksimeeriv hind, kui hinnad jäävad 0 ja 30 € vahele ning tootmispiiri pole.',18,'€','(p − 6)(120 − 4p) = −4p² + 144p − 720. Tuletis 144 − 8p on null hinnal 18 € ja läheb seal positiivsest negatiivseks. Siis müüakse 48 ühikut.'],
['Mis saab parimast hinnast, kui üksnes juba kokku lepitud kujunduskulu kasvab?',['Hind tõuseb sama palju.','Hind langeb.','Sama nõudluse ja ühikukulu korral jääb parim hind samaks.'],2,'Igast hinnavalikust jääb sama palju vähem raha alles. Hindade paremusjärjestus sellest ei muutu.'],
'Liis saab küsida kõige rohkem 11 eurot ja tootmispiirangut ei ole. Millise hinna valiksid algse komplekti jaoks?',
'Kuni 12 euroni kasum kasvab. Suurim lubatud hind on 11 eurot ja prognoositud kasum 265 eurot. See eeldab, et Liisi prognoos ostjate käitumise kohta peab paika. Järgmises tunnis uurime, kui hästi saab ostu ette näha.'),
L('Kas „tõenäoline ostja“ lõpuks ka ostab?', 'Poe tarkvara tunneb ära 80% tulevastest ostjatest. Liis tahab saata pakkumise ainult neile, kelle tarkvara välja valib. Kuidas on võimalik, et neist ostab alla poole?',[
['Millise lubaduse tarkvara müüja andis?',`Liisil on varasemast katsest tuhat uudiskirja tellijat. Ta teab, kes neist järgmise kuu jooksul ostis. Enne ostude toimumist andis tarkvara mõne nime juurde soovituse „Tõenäoline ostja“. Nüüd saab Liis vaadata, kui hästi soovitus paika pidas.

Sajast inimesest, kes lõpuks ostsid, oli tarkvara üles leidnud 80. Sellest tuleb müüja lubatud 80%. Kui Liis kavatseb aga pühendada igale märgitud inimesele paar minutit, tahab ta teada, kui palju on tööd kogu nimekirjaga. Seni pole me küsinud, kui sageli tarkvara eksis.

Ülejäänud 900 inimest ei ostnud. Tarkvara märkis neist ekslikult iga kümnenda ehk 90 inimest. Nii sattus nimekirja rohkem inimesi, kes ei ostnud, kui neid, kes ostsid.`,
[['Mis juhtus kuu jooksul?','Sai märke','Jäi märketa','Kokku'],['Ostis','80','20','100'],['Ei ostnud','90','810','900'],['Kokku','170','830','1000']]],
['Sama arv, kaks küsimust',`Loe kõigepealt tabeli esimest andmerida. Kui tead, et inimene ostis, siis kui sageli oli tal märge? Vastus on 80 inimest sajast ehk 80%.

Loe nüüd esimest arvudega veergu ülevalt alla. Kui tead, et inimene sai märke, siis kui sageli ta ostis? Neid oli 80 inimest 170-st ehk ligikaudu 47%. See on Liisi jaoks oluline arv.

Mõlemas arvutuses on üleval 80. Jagaja muutus, sest muutus see, mida me inimese kohta juba teame. Tõenäosust, mis arvestab etteantud teadmist, nimetatakse tinglikuks tõenäosuseks. Kirjutises P(ost | märge) tähendab püstkriips „eeldusel, et“. Selles näites hindame tõenäosust varasema kuu osakaaluga.`],
['Kas pakkumise saatmine tasub ära?',`Liis võib nüüd arvata, et iga saja märgitud inimese kohta toob tema kiri 47 ostu. Ent osa neist ostaks niikuinii. Seepärast jagab ta järgmises katses märgitud inimesed juhuslikult kahte rühma. Ühele saadab ta pakkumise, teisele jätab saatmata.

Oletame, et pakkumise saajatest ostab 51% ja ülejäänutest 47%. Kui katse on usaldusväärne, lisanduks iga saja pakkumise kohta keskmiselt neli ostu. Kui komplektilt jääb pärast trükki ja pakkimist 8 eurot, oleks sellest kasu 32 eurot saja kirja kohta ehk 32 senti ühe kirja kohta.

Seda keskmist tulemust nimetatakse oodatavaks väärtuseks. Üks konkreetne kiri võib jääda vastuseta. Paljude sarnaste kirjade puhul annab keskmine Liisile piiri, millega võrrelda ühe pakkumise saatmise kulu.`]],
'P(ost | märge) = märke saanud ostjate arv ÷ kõigi märke saanud inimeste arv.',
'Järgmisel kuul ostab tuhandest inimesest vaid 50. Tarkvara leiab endiselt 80% ostjatest ning eksib iga kümnenda mitteostjaga. Nimekirja saab 40 ostjat ja 95 inimest, kes ei osta. Seega ostab märgitutest 40 ÷ 135 ehk 29,6%. Tulemus halvenes, sest ostjaid oli algusest peale vähem.',
'Tarkvara oskus tulevast ostjat ära tunda ja kirja võime ostuotsust muuta on eri küsimused. Pakkumise tasuvuse jaoks tuleb hinnata teist.',
['2000 huvilisest ostis 200. Tarkvara märkis pooled ostjad ja veel 300 inimest, kes ei ostnud. Mitu protsenti märgitutest ostis?',25,'%','Nimekirjas on 100 ostjat ja 300 teist inimest. 100 ÷ 400 = 0,25 ehk 25%.'],
['Kellele on kasulikum teha personaalne pakkumine, kui tellimuse kate ja kirja saatmise kulu on samad?',['Kelle ostutõenäosust pakkumine suurendab rohkem.','Kelle ostutõenäosus oli juba varem suurem.','Kelle ost on kindel isegi kirjata.'],0,'Tulu lisandub siis, kui pakkumine muudab käitumist. Kindel ostja võib osta ka ilma kirjata.'],
'Personaalse kirja ettevalmistamine maksab 50 senti. Kas saadaksid selle näites kirjeldatud tulemuse põhjal? Mis muudaks sinu otsust?',
'Lisakate on hinnanguliselt 32 senti. Praeguse hinnaga kaotaksin oodatavalt 18 senti kirja kohta. Kui kirja kulu langeks alla 32 sendi, võiks katset jätkata. Enne laiemat kasutamist uuriksin ka seda, kui kindel on mõõdetud neljaprotsendipunktiline vahe.'),

L('Kui täpselt saab 400 vastuse põhjal nõudlust hinnata?', 'Liis kaalub kohaliku vaatega postkaartide uut trükki. Ta küsis 400 linnaelanikult, kas nad ostaksid komplekti. Neist 48 vastas jah. Kui palju saab sellele tulemusele toetuda?',[
['Kelle kohta tahab Liis midagi teada saada?',`Eelmises tunnis leidis Liis oma nimekirjast võimalikke ostjaid. Seekord tahab ta jõuda ka inimesteni, kes tema poest veel kuulnud ei ole. Ta kavatseb komplekte pakkuda linnas mitmes müügikohas ja tahab teada, kui suurt osa täiskasvanud linnaelanikest pakkumine huvitab.

Kõik linna täiskasvanud elanikud kokku moodustavad tema uuringu üldkogumi. Kõigilt küsida oleks kallis. Seetõttu valib Liis välja osa inimesi ehk valimi. Esimene mõte on saata küsimustik oma püsiklientidele. Kui suur võiks siis olla nende inimeste võimalus vastata, kes pole kunagi Liisi poest ostnud? Täpselt null.

Ka kümme korda suurem püsiklientide küsitlus jätaks samad inimesed kõrvale. Seda tüüpi viga nimetatakse valikunihkeks. Selle vältimiseks oletame edaspidi, et uuringufirma valib kõigi täiskasvanud linnaelanike hulgast juhuslikult 400 inimest, igaühel on ühesugune võimalus valituks osutuda ning kõik vastavad.`],
['Miks teise neljasaja vastus veidi erineks?',`Kui 48 inimest vastas jah, oli huviliste osakaal valimis 48 ÷ 400 = 0,12 ehk 12%. Oletame, et homme valitaks uued 400 inimest. Võib sattuda mõni postkaartide koguja rohkem või mõni vähem. Seetõttu võiks uus tulemus olla näiteks 11% või 14%, kuigi linnaelanike eelistused pole üleöö muutunud.

Kui palju need tulemused tavaliselt kõiguksid? Seda kirjeldab standardviga. Üks võimalus sellest aru saada on asendada iga jah-vastus arvuga 1 ja iga ei-vastus arvuga 0. Nende keskmine ongi 48 ÷ 400. Kui kõik vastaks ühtemoodi, ei kõiguks keskmine üldse. Mida lähemal on osakaal poolele, seda ebakindlam on ühe juhuslikult valitud inimese vastus.

Tähistame mõõdetud osakaalu märgiga p̂ ja inimeste arvu tähega n. Suure üldkogumi ja sõltumatute vastuste korral on keskmise standardvea hinnang √(p̂ × (1 − p̂) ÷ n). Siin on see √(0,12 × 0,88 ÷ 400) ≈ 0,0162 ehk 1,62 protsendipunkti. Kui inimesi oleks neli korda rohkem, oleks standardviga sama osakaalu korral poole väiksem.`],
['Kuidas tulemuse ebakindlust edasi anda?',`Ühe arvu kõrvale saame panna vahemiku. Kui jah- ja ei-vastuseid on piisavalt, kirjeldab korduvatest valimitest saadud osakaalude jaotust ligikaudu kellukakujuline normaaljaotus. Selle keskse 95% piirid asuvad keskmisest umbes 1,96 standardhälbe kaugusel. Siit tuleb alloleva valemi arv 1,96.

Korruta 1,62 protsendipunkti arvuga 1,96. Saad ligikaudu 3,2 protsendipunkti. Lahuta see 12%-st ja liida 12%-le. Tulemuseks on ligikaudne 95% usaldusvahemik 8,8% kuni 15,2%.

Mida 95% kirjeldab? Kujutle, et paljud uurijad teeksid igaüks uue juhuvalimi ja arvutaksid oma vahemiku. Sobivatel eeldustel sisaldaks ligikaudu 95% neist vahemikest tegelikku osakaalu. Ühe uuringu puhul ei tea me, kas just meie vahemik selle tabas. Väga väheste jah- või ei-vastuste korral töötab see lihtne lähend halvasti.`]],
'Ligikaudse 95% usaldusvahemiku piirid saad, kui lahutad mõõdetud osakaalust 1,96 standardviga ja liidad sellele 1,96 standardviga.',
'Liisil on kasumliku trüki jaoks vaja vähemalt kümmet ostu iga saja inimeseni jõudva pakkumise kohta. Isegi huvi hinnangu alumine piir jääb alla kümne. Pealegi ei pruugi kõik huvilised kaarti osta. Liis otsustab enne suure tiraaži tellimist proovida väikest tasulist eelmüüki ning võrrelda lubatud huvi ja tegelikke oste.',
'Kui Liis oleks küsitlenud ainult oma püsikliente, ei muudaks kitsas usaldusvahemik neid kõigi linnaelanike esindajaks. Samuti ei tee täpsem arvutus ostusoovist tasutud tellimust.',
['Teises juhuvalimis on 400 inimest. Pooled vastavad jah. Mitu protsendipunkti tuleb osakaalule liita, et saada ligikaudse 95% usaldusvahemiku ülemine piir? Ümarda ühe komakohani.',4.9,'protsendipunkti','√(0,5 × 0,5 ÷ 400) = 0,025. Korruta 1,96 ja seejärel sajaga. Ülemine piir on 54,9%.'],
['Kuidas vähendaksid linnaelanike huvi hindamisel valikunihet?',['Küsiksin samas fänniklubis veel tuhandelt inimeselt.','Võtaksin linnaelanikest juhuvalimi ja uuriksin, kes jättis vastamata.','Näitaksin protsenti rohkemate komakohtadega.'],1,'Juhuvalim võimaldab kaasata ka neid, kes Liisi veel ei tunne. Kui just nemad jätavad sageli vastamata, võib kallutatus siiski alles jääda.'],
'Üks võimalik müügikoht on jaamakohvik. Liis tahab teada, kas reisijad sealt postkaarte ostaksid. Keda peaks ta nüüd uurima ja mida võiks tegelikult mõõta?',
'Uuriksin kohviku külastajaid eri nädalapäevadel ja kellaaegadel. Paljud reisijad elavad teistes linnades ning osa linnaelanikest ei satu kunagi jaama. Pakuksin komplekti kindla hinnaga ja loeksin kokku, mitu külastust sajast lõpeb ostuga. Järgmises peatükis vaatame lähemalt, miks inimene üldse jaamakohvikusse astub.')
]),

course('arvestus','Majandusarvestus','Loe bilanssi, seo kasum rahaga ning leia tellimuse, laovaru ja reklaami tegelik kulu.',[
os('Raamatupidamise põhiaruanded','principles-financial-accounting/pages/2-summary'),
os('Aruannete analüüs','principles-financial-accounting/pages/a-financial-statement-analysis'),
os('Tasuvuspunkt','principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars')],[
L('Bilanss ja kahekordne kirjendamine','Miks pangakontole saabunud 5000 eurot ei pruugi omanikku rikkamaks teha?',[
['Ühe päeva foto','Bilansis on kuupäeva seisuga varad, kohustised ja omakapital. Vara on näiteks raha, kliendilt saada olev summa või seade. Kohustis on näiteks laenujääk. Omakapital on see, mis jääb varadest pärast kohustiste mahaarvamist.'],
['Igal tehingul on kaks poolt','Deebet ja kreedit tähistavad konto vasakut ja paremat poolt. Varakonto kasv kajastub deebetis, kohustise või omakapitali kasv kreeditis. Kande kummagi poole summad peavad võrduma. Ühe vara vahetamine teise vastu ei tekita veel kasumit.'],
['Ostu hetk ja kasutusaeg','Lineaarse meetodi korral lahuta põhivara soetusmaksumusest kasutusaja lõpuks hinnatud lõppväärtus ja jaga vahe kasutusaastate arvuga. Jääkmaksumus bilansis on meie näites soetusmaksumus, millest on lahutatud seni kogunenud kulum. Näites jätame maksud kõrvale.']],
'Varad = kohustised + omakapital',
'Omanik paigutab firmasse 2000 € ja ettevõte laenab pangast 5000 €. Kontol on 7000 €. Kaamera eest tasub ettevõte pangakontolt 3000 €. Nüüd on raha 4000 € ja seadmeid 3000 €. Kui kasutusaeg on kolm aastat ja lõppväärtus null, on lineaarne kulum terve aasta eest 1000 €. Kande deebetisse läheb kulumikulu ja kreeditisse akumuleeritud kulum. Aasta lõpus on kaamera jääkmaksumus 2000 €.',
'Arvestuslik omakapital ei näita automaatselt hinda, millega ettevõte õnnestuks müüa.',
['Kontol on 2400 €, nõudeid 800 € ja seadmete jääkmaksumus 3800 €. Laene on 2900 € ning tarnijatele võlgnetakse 600 €. Leia omakapital.',3500,'€','Varasid on 7000 € ja kohustisi 3500 €. Vahe on 3500 €.'],
['Kuidas kajastub kauba ost arvega, kui kaubad on alles laos?',['Varud ja võlg tarnijale suurenevad.','Müügitulu kasvab.','Raha ja omakapital vähenevad kohe.'],0,'Saad kauba enda kontrolli alla ja tekib maksekohustus. Müüdud kauba kulu tekib tavalises näites müügihetkel.'],
'Märgi üles pangalaenu saamise kanne ja selgita, kuidas kajastub hiljem intress.',
'Laenu saamisel deebet pangakonto, kreedit laenukohustis. Kohe tasutava perioodiintressi kanne on deebet intressikulu, kreedit pangakonto. Põhiosa tagasimaksmine vähendab raha ja laenukohustist.'),
L('Kasumiaruanne ja rahavood','Kas kasumlik reklaamiagentuur võib palgapäeval maksejõuetuks jääda?',[
['Tekkepõhine arvestus','Kui kokkulepitud töö on üle antud ja tulu kajastamise tingimused täidetud, tekib müügitulu ka siis, kui klient tasub hiljem. Seni on bilansis nõue. Arve tasumisel vahetub nõue raha vastu.'],
['Kolm rahavoogu','Igapäevased kliendilaekumised ja palgamaksed kuuluvad äritegevusse. Seadmeost on investeerimistegevus. Omaniku sissemakse või laenu saamine on finantseerimistegevus. Nende lahus hoidmine aitab näha, kas põhitegevus ise toob raha sisse.'],
['Kasumist äritegevuse rahavoogudeni','Lihtsas kaudses arvestuses lisa kasumile tagasi kulum, sest perioodil kulumiga raha välja ei läinud. Lahuta ostjate nõuete ja varude kasv ning lisa tegevusvõlgade kasv. Kasv on lõppsaldo miinus algsaldo. Näiteks nõuete langus 500 eurolt 300 eurole annab paranduse −(300 − 500) = +200 €. Kui tekib makseraskus, pane ka päevad rahasummade kõrvale.']],
'Äritegevuse rahavoog ≈ kasum + kulum − nõuete kasv − varude kasv + tarnijavõla kasv',
'Teenid ühelt töölt 4000 € müügitulu. Klient tasub järgmisel kuul. Maksad kohe 2200 € töö ja 600 € reklaami eest. Kulum on 200 €. Kasum on 1000 €, kuid äritegevuse rahavoog 1000 + 200 − 4000 = −2800 €. Eeldame, et muid tehinguid ega makse pole.',
'Kui ettemaks laekub enne teenuse osutamist, võib raha kasvuga kaasneda kohustus teenus hiljem osutada.',
['Kasum 1500 €, kulum 300 €, nõuete kasv 2200 €, varude kasv 400 € ja tarnijavõla kasv 200 €. Leia lihtsustatud äritegevuse rahavoog.',-600,'€','1500 + 300 − 2200 − 400 + 200 = −600.'],
['Klient tasub eile juba tuluna kajastatud arve. Mis muutub?',['Tulu ja kasum kasvavad uuesti.','Raha kasvab, nõue väheneb.','Tarnijavõlg väheneb.'],1,'Muutub vara koosseis. Sama tööd ei tohi võtta tuluna arve ja laekumise päeval kaks korda.'],
'Kuidas rahastaksid reklaamieelarvet, kui tellija soovib pikka maksetähtaega?',
'Lepiksin eraldi kokku meediaeelarve ettemakse või laseksin kliendil maksta platvormile otse. Oma töötasu jaotaksin vastuvõetud etappide vahel ning võrdleksin mõju müügile ja rahavajadusele.'),
L('Hinnaalanduse tegelik hind','Kui palju rohkem tuleks müüa, et kümneprotsendiline soodustus tasuks ära?',[
['Kate enne püsikulu','Lahuta ühe toote müügihinnast iga müügiga kaasnevad kulud. Arvesta ka pakendi, maksetasu, klienditeeninduse ja tagastuste keskmise lisakuluga. Ülejäänud kate aitab esmalt tasuda püsikulud. Kasum tekib alles pärast seda.'],
['Võrdle kahte võimalikku tulemust','Leia, kui palju katet oleksid teeninud kampaaniata. Soodushind vähendab katet kõigil sama hinnaga müüdud ühikutel, ka neil, mille klient oleks täishinnaga ostnud. Arvesta kogu kampaania reklaamikulu ühekordse väljaminekuna.'],
['Kontrolli tegelikku piirangut','Kui vajaliku mahu juures tuleb palgata vahetus juurde, muutub seni püsivana käsitletud kulu. Täisarvuliste tehingute puhul ümarda vajalik maht üles. Nulli või negatiivse ühikukatte korral ei aita sama müügi kordamine.']],
'Senise kasumi säilitamiseks vajalik kogus = (senine kogukate + lisanduv püsikulu) / uus positiivne ühikukate',
'100 ühikut hinnaga 50 €, muutuvkulu 30 €. Senine kogukate on 2000 €. Langetad hinda 45 euroni ja maksad reklaami eest 250 €. Vajad (2000 + 250) / 15 = 150 ühikut. Hinna langetamine 10% võrra nõuab müügi kasvu 50% võrra, et senine tulemus säiliks.',
'Kui reklaamile omistatud ostja oleks ostnud järgmisel kuul, võib kampaania nihutada tellimust ajas.',
['Müüd tavaliselt 80 ühikut hinnaga 40 €. Muutuvkulu on 25 € ühiku kohta. Kampaanias küsid 35 € ning maksad reklaami eest ühekordselt 200 €. Mitu ühikut hoiab tulemuse samana?',140,'tk','Varasem kate 80 × 15 = 1200 €. Kata lisaks 200 € ja jaga 10 € kattega.'],
['Millist kulu arvestad uue kampaania otsuses lisakuluna?',['Varasema lõpetatud uuringu maksumust.','Sama kontori muutumatut üüri.','Ainult kampaania ajaks lisanduvat kullerikulu.'],2,'Valikuid eristab see, mis otsuse tõttu muutub. Kogu ettevõtte elujõulisuse hindamisel loevad ka püsikulud.'],
'Töökojal on vaba aega viis tundi. A kate on 60 € ja ajakulu 2 h. B kate on 36 € ja ajakulu 1 h. Mida tootma peaks?',
'Piisava nõudluse puhul annab viis B-d 180 €. A koos kolme B-ga annab 168 €, kaks A-d ja B annavad 156 €. Kui piirav ressurss on töötund, tasub võrrelda katet tunni kohta.'),
L('Käibekapital ja kasvu rahastamine','Miks võib käibe kahekordistamine suurendada vajadust laenu järele?',[
['Jälgi raha liikumist päevades','Laopäevad näitavad, kui kaua toode ootab. Nõuete päevad näitavad, kui kaua ootad ostja makset. Tarnijaga kokku lepitud maksetähtaeg vähendab aega, mida pead oma rahaga katma. Kasuta võrreldava perioodi keskmisi saldosid.'],
['Nimetajad on erinevad','Jaga keskmine varu perioodi müüdud kaupade kuluga ning korruta perioodi päevade arvuga. Nõuete puhul kasuta krediitmüüki ja tarnijavõla puhul krediitoste. Kui müük on hooajaline, võib ühe aasta keskmine varjata tõsist kevadist puudujääki.'],
['Raha hind','Ostjale antud lühem maksetähtaeg võib säästa intressi, kuid ka klienti peletada. Arvuta rahaline mõju koos ostjale pakutava soodustusega. Võrdle ka kinniseisva laovaru riski ettevõtte teiste võimalustega.']],
'Raharingi pikkus = laopäevad + nõuete päevad − tarnijavõla päevad',
'Toode ootab laos 45 päeva ja klient maksab 30 päeva pärast ostu. Tarnijale maksad 20 päeva pärast kauba saabumist. Rahastad vahet 55 päeva. Kui päevamüük on 200 € ning müüdud kauba kulu ja ostud kumbki 120 € päevas, seovad stabiilse krediitmüügi ja krediitostude korral need kolm kirjet 45 × 120 + 30 × 200 − 20 × 120 = 9000 €. Mahtude kahekordistumine samade tähtaegadega seoks veel 9000 €.',
'Ära korruta kogu tsüklit läbimõtlematult päevakäibega. Laovaru kajastub tavaliselt soetusmaksumuses, kliendinõue müügihinnas.',
['Aastas on mudelis 360 päeva. Keskmine laovaru 6000 €, müüdud kauba aastakulu 72 000 €. Nõuete päevi on 28 ning tarnijavõla päevi 18. Kui pikk on raharing?',40,'päeva','Ladu 6000 / 72 000 × 360 = 30 päeva. Kokku 30 + 28 − 18 = 40.'],
['Milline samm lühendab muude tingimuste samaks jäädes raharingi?',['Suurendad turvavaru.','Klient maksab osa summast varem.','Maksad tarnijale kiiremini.'],1,'Raha saabub varem. See vähendab keskmist kliendinõuet ja rahastamist vajavat aega.'],
'Millise kokkuleppe teeksid enne esimest suurt jaeketi tellimust?',
'Paneksin kuupäevadena kõrvuti materjalide ostu, makse tarnijale, üleandmise, tagastusõiguse ja kliendi makse. Vajadusel lepiksin kokku väiksemad partiid ja hindaksin nende lisakulu.')
]),
course('mootmine','Ökonomeetria ja katseplaan','Hinda, kui suur osa müügist tekkis tänu sekkumisele. Õpi ära tundma kallutatud võrdlusi.',[
os('Regressioonivõrrand','introductory-statistics-2e/pages/12-3-the-regression-equation'),
['Nick Huntington-Klein · The Effect, 18. peatükk','https://www.theeffectbook.net/ch-DifferenceinDifference.html'],
['CORE · magusajoogimaksu andmeprojekt','https://books.core-econ.org/doing-economics/book/text/03-01.html']],[
L('Lihtne lineaarne regressioon','Mida saaksid müügi kohta ennustada, kui teaksid kauplusesse sisenejate arvu?',[
['Tunnused ja ühikud','Võta vaatlusühikuks kauplus ühel päeval. Tähista sisenejate arvu x ja ostude arvu y. Hajuvusdiagrammil on iga päeva kohta üks punkt. Enne sirge sobitamist vaata, kas seos paistab sirgjooneline ning millised päevad eristuvad.'],
['Mis on parim sirge?','Mudel ennustab y väärtust kujul a + bx. Jääk on vaadeldud tulemus miinus ennustus. Vähimruutude meetod valib vabaliikme a ja tõusu b nii, et jääkide ruutude summa oleks võimalikult väike. Ruut väldib plusside ja miinuste tühistumist ning annab suurtele vigadele suure kaalu.'],
['Kuidas saada tõus?','Leia kummagi tunnuse keskmine. Korruta igal real x kõrvalekalle oma keskmisest y kõrvalekaldega. Jaga nende korrutiste summa x-i kõrvalekallete ruutude summaga. Vabaliige on y keskmine miinus tõus korda x keskmine. Nii läbib sirge punkti (x̄, ȳ), kus kriips tähistab keskmist. Vabaliikmega mudelis peab jääkide summa ümardamata arvudega olema null.']],
'ŷ = a + bx  ·  b = Σ[(x − x̄)(y − ȳ)] / Σ(x − x̄)²  ·  jääk = y − ŷ',
'Päevade andmed (10, 3), (20, 4), (30, 7) annavad keskmised 20 ja 4,67. Korrutiste summa on 40, ruutude summa 200. Seega b = 0,2 ja a ≈ 0,67. Kui siseneb 25 inimest, ennustad keskmiselt 5,67 ostu.',
'Üks lisakülastaja seostub mudelis keskmiselt 0,2 lisaostuga. Sellest ei selgu, mida teeksid tänavalt juhuslikult meelitatud külastajad.',
['Mudeli järgi ŷ = 3 + 0,15x. Päeval sisenes 100 inimest ja tehti 16 ostu. Leia jääk.',-2,'ostu','Ennustus on 18 ja tulemus 16. Jääk on 16 − 18.'],
['Kõigis vaatlustes on täpselt 100 külastajat. Milles on probleem?',['Vabaliige peab olema null.','Külastajate arv ei muutu, seega ei saa tõusu hinnata.','Tõus peab olema üks.'],1,'Kõik x väärtused langevad kokku ning tõusu valemis tuleks jagada nulliga.'],
'Miks ei kasutaks sa 10–30 külastaja andmeid 500 külastajaga festivalipäeva prognoosiks?',
'Festivalipäev jääb kaugele vaadeldud vahemikust. Teenindusvõimsus, järjekorrad ja külastajate ostuhuvi võivad seost muuta. Koguksin võrreldavaid tipupäevi.'),
L('Segavad tegurid ja sobiv võrdlus','Miks paistab allahindlus andmetes mõnikord müüki vähendavat?',[
['Mis oleks teisiti läinud?','Mõju on vahe sama üksuse tulemuses sekkumisega ja sekkumiseta. Mõlemat korraga vaadelda ei saa. Seepärast vajame usutavat võrdlust. Pelk müük enne ja pärast kampaaniat sisaldab ka muid muutusi.'],
['Valik toimub põhjusega','Kauplus teeb soodustusi just siis, kui prognoos ennustab nõrka nõudlust. Näiteks mõjutab lähenev teeremont nii otsust kampaaniat korraldada kui ka tulevast müüki. Sellise teguri väljajätmine võib moonutada hinnangut ka väga suures andmestikus.'],
['Mitmene regressioon','Põhjenda, millised varasemad tegurid mõjutavad nii sekkumise valikut kui ka tulemust. Arvesta neid mudelis. Kui kampaanianäitaja võrdub kampaania korral ühega ja muidu nulliga, kirjeldab selle kordaja mudeldatud erinevust samade muude näitajate korral. Kattuvus tähendab, et võrreldavate tunnustega poodide seas leidub mõlemat valikut. Põhjuslikuks tõlgenduseks on tarvis ka sobivat mudelit ja usutavat põhjendust, et olulisi segavaid tegureid pole välja jäänud.']],
'ŷ = a + b × kampaania + c × püha  ·  kumbki näitaja on 0 või 1',
'Mudelis ŷ = 70 + 12 × kampaania + 40 × püha on tavaperioodi kampaaniaga ootus 82 ja pühadel kampaaniata 110. Nende kahe prognoosi vahe on −28. Pühade ajal on kampaaniaga prognoos 122 ja kampaaniata 110. Mõlemal päevatüübil eeldab see mudel ühesugust kampaaniaerinevust +12.',
'Kui huvitab reklaami kogumõju, võib reklaami tekitatud klikkide lisamine kontrollmuutujaks eemaldada osa otsitavast mõjust.',
['Mudel ŷ = 90 + 8 × reklaam − 14 × vihm. Mõlemad tunnused on 0 või 1. Kui palju müüke ennustad reklaamiga vihmapäeval?',84,'müüki','90 + 8 − 14 = 84. Reklaami kordaja ise on kaheksa.'],
['Reklaami näidatakse ainult detsembris ja igal detsembripäeval. Mida saab neist andmetest eraldi hinnata?',['Reklaami- ja detsembriefekti ei saa eristada.','Kogu erinevus peab tulema reklaamist.','Piisab veel ühest sama reegliga aastast.'],0,'Reklaam ja detsember on siin täpselt sama näitaja. Nende eristamiseks on vaja teistsugust varieeruvust.'],
'Millise valikuprobleemi tekitab püsiklientide ja uute klientide võrdlemine kupongikatseks?',
'Ostusagedus erineb tõenäoliselt juba enne kupongi. Jagaksin kummagi rühma sees kupongid juhuslikult ja hindaksin rühmasiseseid erinevusi.'),
L('Juhuslik katse ja statistiline tõend','Kas 20 lisaostu tähendab, et uue reklaamiga tasub jätkata?',[
['Kirjuta reeglid ette','Määra enne katset, kes osaleb, mis on peamine tulemus ja kui kaua katse kestab. Jaga inimesed juhuslikult. Analüüsi algse jaotuse järgi ka siis, kui mõni inimene reklaami ei avanud. Muidu võid valida testirühma eriliselt huvitatud inimesed.'],
['Mõõda erinevuse viga','Ka juhuslikult jaotatud rühmad erinevad veidi. Kahe sõltumatu suure rühma ostumäärade erinevuse standardvea saad, kui liidad kummagi määra standardvea ruudud ja võtad ruutjuure. Tähista reklaamirühma ostjate osakaalu p₁ ja inimeste arvu n₁, võrdlusrühma vastavaid arve p₀ ja n₀. Sama inimese korduvad klikid ei ole sõltumatud ostjad.'],
['Otsusta mõju suuruse järgi','Vahemik, mis hõlmab nulli, sobib ka muutuse puudumisega. See võib samas sisaldada suuri äriliselt olulisi mõjusid. Võrdle hinnangut ja selle piire kampaania tasuvuslävega. Korduv tulemuste piilumine ja esimese edu korral lõpetamine suurendab valehäirete ohtu.']],
'Mõjuhinnang d = p₁ − p₀  ·  SE = √(p₁(1−p₁)/n₁ + p₀(1−p₀)/n₀)  ·  ligikaudne 95% vahemik = d ± 1,96 × SE',
'Kontrollrühmas ostab 100 inimest 1000-st ja uue reklaamiga 120 inimest 1000-st. Vahe 2 protsendipunkti, standardviga umbes 1,4 protsendipunkti. Ligikaudne 95% vahemik on −0,74 kuni +4,74 protsendipunkti. Tõusu suund ei ole veel kindel.',
'P-väärtus kirjeldab vähemalt nii äärmusliku tulemuse tõenäosust nullhüpoteesi ja mudelieelduste korral. See ei ole tõenäosus, et nullhüpotees kehtib.',
['Rühmas A ostab 150 inimest 3000-st, B-s 180 inimest 3000-st. Leia B eelis protsendipunktides.',1,'pp','6% − 5% annab ühe protsendipunkti. Suhteline kasv oleks 20%.'],
['Reklaam suurendas oste usutavalt. Millest sõltub otsus seda laiendada?',['Ainult valimi suurusest.','Ainult klikkide hinnast.','Lisakatte, kulude, määramatuse ja kasvuruumi võrdlusest.'],2,'Väga täpselt mõõdetud väike efekt võib olla väiksem kui ühe inimese mõjutamise kulu.'],
'Millal võiksid juhuslikustada inimesi asulate kaupa?',
'Kui naabrid jagavad pakkumist omavahel, võib võrdlusrühm samuti reklaami saada. Siis võiks juhuslikustada piisavalt palju piirkondi ja arvestada analüüsis piirkonnasisest sõltuvust.'),
L('Erinevuste erinevus','Kuidas uurida uue kauplusekujunduse mõju, kui juhukatset enam teha ei saa?',[
['Vaja on nelja keskmist','Vaata ümber kujundatud ja muutmata kauplusi nii enne kui ka pärast muudatust. Kõigepealt leia mõlema rühma muutus ajas. Seejärel lahuta katserühma muutusest võrdlusrühma muutus. Nii eraldad rühmade püsivad tasemeerinevused ja ühise ajalise nihke.'],
['Paralleelsed trendid','Põhieeldus on, et sekkumiseta oleks kahe rühma tulemus muutunud sama palju. Uuri mitme varasema perioodi arengut. Sarnane varasem trend toetab eeldust, aga ei tõesta, mis oleks juhtunud edaspidi.'],
['Proovi oma seletust ümber lükata','Kontrolli, kas samal ajal algas teeremont, vahetus juhataja või läks konkurent kinni. Nihuta analüüsis muudatuse kuupäev varasemaks. Kui mõju ilmub juba siis, tasub võrdluse usaldusväärsuses kahelda.']],
'Mõjuhinnang = (katse pärast − katse enne) − (võrdlus pärast − võrdlus enne)',
'Ümber kujundatud kaupluse päevamüük kasvab 900 eurolt 1200 euroni. Võrdluspoe oma kasvab 600 eurolt 800 euroni. Lisakasvu hinnang on 100 € päevas. Mõlema poe müük kasvas kolmandiku võrra. Võrdse suhtelise kasvu eeldusel oleks katsepoe oodatav müük 900 × (800 / 600) = 1200 € ja lisakasvu hinnang null. Vali mõõtkava varasema müügidünaamika ja majandusliku põhjenduse järgi.',
'Ostjate üleminek võrdluspoest uude poodi võib paisutada ühe poe hinnangut. Keti kogukasu võib olla palju väiksem.',
['Müük katsepoes muutub 500-lt 460-le ja võrdluspoes 400-lt 330-le. Leia erinevuste erinevus.',30,'€','Katsepoe muutus −40 miinus võrdluspoe muutus −70 annab +30.'],
['Milline sündmus kahjustab järeldust enim?',['Poodide varasem müügitase on erinev.','Täpselt katse alguses sulgub ainult katsepoe kõrval konkurent.','Mõlema poe müük kasvab hooaja tõttu võrdselt.'],1,'Konkurendi kadumine annab ainult ühele poele täiendava tõuke. Nelja keskmisega ei saa seda kujunduse mõjust eristada.'],
'Kuidas kontrolliksid, kas uus kujundus aitas ka tootlikkust?',
'Võrdleksin rühmade müügikatte muutust töötunni kohta ja arvestaksin ümberkujunduse kulu. Kontrolliksin ka juhtumeid, kus tööaeg või poe pind muutus.')
]),
course('finants','Ettevõtte rahandus','Võrdle projekte, leia kapitali hind ja hinda, mis saab siis, kui müügiplaan ei täitu.',[
os('Projektide hindamine','principles-finance/pages/16-summary'),
os('Riski hajutamine','principles-finance/pages/15-2-risk-and-return-to-multiple-assets'),
os('Kapitali kaalutud keskmine hind','principles-finance/pages/17-3-calculating-the-weighted-average-cost-of-capital')],[
L('Raha ajaväärtus','Kas kliendi lubatud 1100 eurot aasta pärast on parem pakkumine kui 1000 eurot täna?',[
['Võrreldav ajahetk','Tänast raha saab vahepeal kasutada. Kui sama riskiga alternatiiv teeniks 10% aastas, vastaks 1000 eurole praegu 1100 eurot aasta pärast. Alternatiivi tootlusest saab võrdlusmäär. Tegemist on õppemudeli eeldusega.'],
['Liikumine ajas','Edasi liikudes korruta summa igal perioodil ühe pluss määraga. Tagasi liikudes jaga sama teguriga. Mida kaugem makse ja mida kõrgem nõutav tootlus, seda väiksem on selle rahavoo väärtus praegu.'],
['Võrdle sama liiki summasid','Kui hinnad sisaldavad inflatsiooni, kasuta nominaalset määra. Püsivhindades rahavoog vajab reaalset määra. Aastamäära ei saa otse kasutada kuude arvuga. Efektiivsest aastamäärast saad kuumäära valemiga (1 + aastamäär)^(1/12) − 1. Näiteks 12% aastas vastab umbes 0,949% kuus, sest igal kuul kasvab ka varem teenitud intress.']],
'Tänane väärtus PV = tulevane summa / (1 + r)ⁿ  ·  r on perioodi tootlus kümnendmurruna ja n perioodide arv',
'Kahe aasta pärast laekuv 1210 € on 10% aastamäära juures täna väärt 1210 / 1,1² = 1000 €. Kui alternatiivne klient maksab võrdse töö eest kohe 1030 €, on kohese makse eelis neil eeldustel 30 €.',
'Hilinenud maksega seostuvad veel maksejõuetuse risk ja raha sissenõudmise kulu. Sama riski topelt arvestamine moonutab tulemust.',
['Kahe aasta pärast laekub 2205 €. Aastane diskontomäär on 5%. Kui suur on tänane väärtus?',2000,'€','2205 / 1,05² = 2000.'],
['Miks langeb fikseeritud tulevase makse väärtus turu nõutava tootluse tõustes?',['Makse ise väheneb.','Sama tulevase summa saamiseks piisab väiksemast tänasest summast.','Aeg lüheneb.'],1,'Kõrgema tootlusega kasvab iga tänane euro kiiremini. Lepingu maksesumma võib jääda muutumatuks.'],
'Kuidas võrdleksid kaht maksegraafikut, kui üks sisaldab avanssi?',
'Paneksin maksed ajajoonele ja diskonteeriksin mõlema pakkumise kõik tulevased maksed samale päevale. Tänase avansi lisan täissummas.'),
L('Projekti puhasnüüdisväärtus','Millal väärib uus müügikanal 10 000 euro suurust investeeringut?',[
['Kirjuta üles erinevus','Võrdle kogu ettevõtet projektiga ja projektita. Lahuta vanas kanalis kaotatav müügikate ning täiendavasse laovarusse paigutatav raha. Lisa seadme netomüügitulu ja projekti lõpus tegelikult vabanev käibekapital. Juba tasutud uuringukulu ei muutu tänase otsusega.'],
['Too kõik rahavood tänasesse päeva','Leia iga aasta lõpus projektist lisanduv rahavoog CF ja jaga see teguriga (1 + r)ⁿ, kus r on aastane nõutav tootlus ja n aastate arv tänasest. Lahuta algne väljaminek. Positiivne puhasnüüdisväärtus ehk NPV tähendab, et mudeli järgi ületab projekti väärtus nõutavat tootlust arvestavaid kulusid.'],
['Testi nõrka eeldust','Tasuvusaeg näitab raha tagasijõudmise kiirust, aga ignoreerib lihtsal kujul hilisemaid rahavooge. NPV sõltub tuleviku hinnangutest. Katseta eraldi väiksemat müügimahtu, kulude kasvu ja hilisemat avamist.']],
'NPV = −algkulu + CF₁/(1+r) + CF₂/(1+r)² + …',
'Algkulu on 10 000 €. Esimese aasta lõpus tuleb juurde 5500 €, teise lõpus 7260 €. Kui r = 10%, on tänased väärtused 5000 ja 6000 €. NPV on 1000 €. Kui teise aasta laekumine väheneb 1210 € võrra, kaob kogu eelis.',
'Kasumiaruande kasum ja projekti vaba rahavoog erinevad. Seadmeost mõjutab raha juba ostupäeval.',
['Algkulu on 6000 €. Laekub 3300 € aasta pärast ja 3025 € kahe aasta pärast. Aastane määr on 10%. Leia NPV.',-500,'€','−6000 + 3000 + 2500 = −500.'],
['Millise kulu lisaksid oma vaba ruumi kasutavale projektile?',['Tegelikult saamata jääva alternatiivse üüritulu.','Eelmisel aastal makstud tagastamatu konsultatsioonitasu.','Kogu peakontori kulu, mis jääb mõlemas variandis samaks.'],0,'Kui ruumi saaks muidu välja üürida, on loobutud tulu projekti alternatiivkulu.'],
'Millal võiks ettevõte positiivse NPV-ga projektist loobuda?',
'Raha võib enne esimest laekumist otsa saada või välistab projekt samade töötajatega suurema väärtusega töö. Võrdleksin ajakava ja piiratud ressursside kasutust.'),
L('Risk ja hajutamine','Millal aitab teine toode vähendada ettevõtte müügikatte kõikumist?',[
['Erista taset ja kõikumist','Oodatav tulemus on võimalike tulemuste tõenäosustega kaalutud keskmine. Dispersiooni leidmiseks lahuta igast tulemusest oodatav tulemus, tõsta vahed ruutu ja arvuta neist tõenäosustega kaalutud keskmine. Standardhälve on selle ruutjuur. Standardhälve on tulemusega samas mõõtühikus.'],
['Oluline on koosliikumine','Kui mõlemad tooted müüvad hästi ainult kuumal päeval, ei aita kahest kaubast sama palju kui vastassuunas liikuvast paarist. Korrelatsioon kirjeldab lineaarset koosliikumist skaalal −1 kuni +1. Nullkorrelatsioon ei tõesta sõltumatust.'],
['Piirid','Hajutamine vähendab üksiktoote riski siis, kui teised tulemused sama kõikumist täielikult kaasa ei tee. Ühine langus ostujõus või ühe platvormi sulgemine võib ühtaegu kahjustada kõiki müügikanaleid. Kontrolli nii halba päeva kui pikemat kriisi.']],
'Oodatav kate = Σ (olukorra tõenäosus × kate selles olukorras)',
'Kuiva ja vihmase päeva võimalus on võrdne. Toote A kate on vastavalt 180 või 20 €, tootel B 40 või 160 €. A ja B annavad mõlemad keskmiselt 100 €. Koos on tulemused 220 ja 180 € ning keskmine 200 €. Koos on kõrvalekalded +20 ja −20 €, seega standardhälve √(0,5 × 20² + 0,5 × (−20)²) = 20 €. Kahe A korral oleksid tulemused 40 ja 360 € ning standardhälve 160 € sama oodatava katte juures.',
'Hea keskmine ei taga, et ettevõte suudab halvas olukorras arveid tasuda. Lisaks võib uue toote hoidmine suurendada püsikulu.',
['Kampaania lisakate on 70% tõenäosusega 800 € ja 30% tõenäosusega −400 €. Leia oodatav lisakate.',440,'€','0,7 × 800 + 0,3 × (−400) = 440.'],
['Kummal juhul võib hajutamisest tulla rohkem kasu, kui oodatavad tulud ja riskid on võrdsed?',['Mõlema toote nõudlus liigub alati samas suhtes.','Toodetel on sama nimi.','Ühe nõudlus kipub tõusma teise languse ajal.'],2,'Vastassuunalised kõrvalekalded tasakaalustavad teineteist. Arvesta ka tootmis- ja laokulusid.'],
'Kaks poodi turundavad ühe platvormi kaudu. Nimeta üks varjatud ühine risk ja mõõda seda.',
'Mõõdaksin mõlema poe katet platvormilt tulnud klientidelt ning hindaksin, kui kauaks jätkub raha kanali kuuajalise katkestuse korral.'),
L('Kapitali hind ja võimendus','Kui laen on odavam kui omaniku nõutav tootlus, miks mitte kogu ettevõtet laenuga rahastada?',[
['Kelle raha on kasutuses?','Võlausaldajal on lepingujärgne nõue. Omanik saab jäägi pärast muude nõuete täitmist ning ootab tavaliselt suurema riski eest kõrgemat tootlust. Omakapitalil on alternatiivkulu isegi siis, kui ettevõte ei maksa parajasti dividende.'],
['Leia kaalutud hind','Lihtsas maksudeta mudelis kaalu laenu ja omakapitali nõutud tootlused nende osakaaluga kogukapitali turuväärtuses. See määr sobib kogu ettevõtte vabade rahavoogude hindamiseks, kui projekti äririsk ja kavandatud võla osakaal sarnanevad ettevõtte omadega. Teistsuguse riskiga projekt vajab kohandust.'],
['Miks laenu hind muutub?','Kui võlga lisandub, tuleb halval perioodil maksta suuremat kindlat summat. Sama ärikasumi kõikumine tähendab väiksema omakapitali korral selle tootluse suuremat kõikumist. Ka laenuandja võib hakata nõudma kõrgemat intressi. Muutumatute hindadega arvutus sobib ühe rahastamisstruktuuri kirjeldamiseks.']],
'Maksudeta WACC = omakapitali osakaal × selle hind + võla osakaal × võla hind',
'Ettevõtte rahastusest 60% moodustab omakapital nõutava tootlusega 12% ja 40% laen hinnaga 5%. WACC on 9,2%. Kui 100 000 € kogukapital teenib enne intressi 3000 €, jääb 2000 € intressi järel omanikele 1000 € ehk vaid 1,67% nende 60 000 eurost.',
'Välismaise õpiku intresside maksukilbi valemit ei saa ilma konkreetset maksukorda uurimata Eesti ettevõttele üle kanda.',
['Võla osakaal on 25%, selle hind 4% ja omakapitali hind 12%. Leia maksudeta kaalutud kapitalikulu protsentides.',10,'%','0,25 × 4% + 0,75 × 12% = 10%.'],
['Miks rahastamisotsuse mõju hindamisel võib tekkida topeltarvestus?',['Kui võrreldakse kaht projekti.','Kui lahutad intressi ettevõtte vabast rahavoost ja kasutad samal ajal võla hinda sisaldavat WACC-i.','Kui kasutad turuväärtuse kaale.'],1,'Kogu ettevõtte rahavood enne finantseerimismakseid ja neile vastav diskontomäär peavad kirjeldama sama vaatenurka.'],
'Kuidas kontrolliksid enne laenu võtmist oma ettevõtte vastupidavust?',
'Paneksin kuude lõikes kirja laekumised, intressi ja põhiosa maksed. Katsetaksin ühtaegu müügilangust ning suure kliendi makse hilinemist ja otsiksin väikseima rahajäägi.')
])
);
})();
