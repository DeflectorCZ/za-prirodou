// Rostliny pro Bylinky a štítky na stránce Příroda.
//
// Novou rostlinu přidej NAHORU. Fotku na šířku (1200 px) dej do src/assets/rostliny a přidej její import níže.
//   id        krátký název bez diakritiky; přímý odkaz je /priroda/bylinky?otevrit=ID
//   short     krátký název na štítek
//   group     'bylina' nebo 'strom', podle toho filtruje stránka
//   invasive  true u invazních druhů, přidá štítek a filtr
//   facts     krátké údaje pod fotkou
//   look      podle čeho ji poznáš
//   sections  další kapitoly, každá má title a text (pole odstavců)
//   warning   nepovinné upozornění
//   links     nepovinná tlačítka pod videem: label, icon a buď to (stránka webu), nebo href (odkaz ven)
//   taxonomy  zařazení, schované pod rozklikávacím řádkem
//   videoId   část adresy YouTube za "v="
// Údaje o jedlosti a léčivosti vždy ověř.
import jaternikImage from '@/assets/rostliny/01-jaternik.jpg'
import habrImage from '@/assets/rostliny/02-habr.jpg'
import kridlatkaImage from '@/assets/rostliny/03-kridlatka.jpg'
import akatImage from '@/assets/rostliny/04-akat.jpg'
import kycelniceImage from '@/assets/rostliny/05-kycelnice.jpg'
import modrinImage from '@/assets/rostliny/06-modrin.jpg'
import brizaImage from '@/assets/rostliny/07-briza.jpg'
import lipaImage from '@/assets/rostliny/08-lipa.jpg'
import oskeruseImage from '@/assets/rostliny/09-oskeruse.jpg'

const plants = [
  {
    id: 'oskeruse',
    name: 'Jeřáb oskeruše',
    short: 'Oskeruše',
    latin: 'Sorbus domestica',
    group: 'strom',
    image: oskeruseImage,
    summary: 'Vzácný ovocný strom z jižní Moravy a Českého středohoří. Plody vypadají jako malá jablíčka a dobré jsou, až když změknou.',
    facts: [
      { label: 'Výška', text: '8–20 m' },
      { label: 'Kvete', text: 'květen až začátek června' },
      { label: 'Kde roste', text: 'teplé kraje, nejčastěji osamoceně u vinic, na loukách a mezích' }
    ],
    look: [
      'Plody jsou kulaté nebo hruškovité, většinou 2 až 4 cm velké. Bývají žlutozelené a na slunci mají červené líčko.',
      'Listy jsou složené z 13 až 21 lístků a na okraji pilovité, podobně jako u obyčejného jeřábu. Ten má ale místo jablíček drobné červené jeřabiny.',
      'Pupeny jsou špičaté a lepkavé.',
      'Borka je mělce rozbrázděná a připomíná hrušeň.'
    ],
    warning: 'Řada starých oskeruší patří mezi památné stromy a ty se nesmí poškozovat. Nic z nich neřež ani nelámej. Když strom někomu patří, o plody si řekni.',
    sections: [
      {
        title: 'Oskeruše z videa',
        text: [
          'Věstonická oskeruše roste mezi Pavlovem a Dolními Věstonicemi pod Pálavou. Je to památný strom, vysoký asi 17 metrů, s kmenem o obvodu 320 cm. Ochránci přírody jeho věk odhadují zhruba na 130 let.',
          'Dřív stála nejspíš volně na kraji louky, les kolem ní vyrostl až potom. V dobrém roce dá až 500 kg ovoce a z jejích semen se pěstují mladé oskeruše pro Pálavu a okolí.'
        ]
      },
      {
        title: 'Proč je tak vzácná',
        text: [
          'Vzrostlých stromů u nás není ani 800, hlavně na Slovácku, Pálavě a v Českém středohoří. Plodit začíná až po 10 až 20 letech a některý rok neurodí skoro nic. Takže ji nahradily stromy, na které se tak dlouho nečeká.',
          'Nejspíš není původní, botanici počítají s tím, že ji k nám lidé přivezli ve středověku. Jako druh ji zákon nechrání, chráněné jsou jen jednotlivé památné stromy.',
          'Kdo ji zasadí, sází ji pro další generace. Dožívá se i stovek let. Nejmohutnější u nás je Adamcova oskeruše u Strážnice, má obvod kmene kolem 460 cm a odhadem 400 let.'
        ]
      },
      {
        title: 'K čemu je dobrá',
        text: [
          'Čerstvě utržené plody jsou tvrdé a trpké. Když je necháš uležet, změknou, zhnědnou a zesládnou. Chutnají pak trochu jako přezrálá hruška s kořeněným nádechem.',
          'Dělá se z nich mošt, marmeláda a na Moravě hlavně oskerušovice, jedna z nejvzácnějších pálenek.',
          'Dřevo je velmi tvrdé a pevné. Dřív se z něj dělaly vinařské lisy, i proto oskeruše rostly u vinic.'
        ]
      }
    ],
    links: [
      { label: 'Poznávačka listnatých stromů', icon: 'mdi-tree', to: '/priroda/vzdelavani?otevrit=listnace' }
    ],
    taxonomy: [
      { label: 'Řád', text: 'růžotvaré (Rosales)' },
      { label: 'Čeleď', text: 'růžovité (Rosaceae)' },
      { label: 'Rod', text: 'jeřáb (Sorbus)' },
      { label: 'Další názvy', text: 'oskoruše, na Moravě oskoruša' }
    ],
    videoId: 'HozayN3hAUs'
  },
  {
    id: 'lipa',
    name: 'Lípa srdčitá a velkolistá',
    short: 'Lípa',
    latin: 'Tilia cordata, Tilia platyphyllos',
    group: 'strom',
    image: lipaImage,
    summary: 'Náš národní strom. Když kvete, poznáš ji po vůni a bzučení včel. Měkké dřevo je dobré na první řezbování.',
    facts: [
      { label: 'Výška', text: '20–35 m' },
      { label: 'Kvete', text: 'červen až červenec' },
      { label: 'Kde roste', text: 'suťové a listnaté lesy, vysazená na návsích, v alejích a parcích' }
    ],
    look: [
      'Listy jsou srdčité, na okraji pilovité a u řapíku trochu nesouměrné.',
      'Žlutavé květy visí ve svazečcích na stopce, ze které vyrůstá světlý blanitý lístek. Na fotce je dobře vidět.',
      'Lípa srdčitá má menší listy, asi 4 až 7 cm. Zespodu jsou šedozelené a mají v úhlech žilek rezavé chomáčky chlupů. Plody snadno rozmáčkneš v prstech.',
      'Lípa velkolistá má listy 6 až 11 cm, zespodu zelené a s bělavými chomáčky. Kvete asi o dva týdny dřív a její žebernaté plody v prstech nerozmáčkneš.',
      'Oba druhy se kříží, takže některé stromy přesně neurčíš. Nedívej se na listy z výmladků u paty kmene, ty vypadají jinak.'
    ],
    warning: 'Květy nesbírej u rušné silnice a nelámej kvůli nim větve. Ber je jen z lípy, kterou bezpečně poznáš.',
    sections: [
      {
        title: 'Proč zrovna lípa',
        text: [
          'Jan Kollár ji už v roce 1824 ve Slávy dceři označil za strom Slovanů. V roce 1848 ji přijal i Slovanský sjezd v Praze, jako protějšek německého dubu.',
          'Dožívá se stovek let a mezi památnými stromy je lip hodně. Klokočovské lípě na Vysočině se připisuje kolem tisíce let. Odhady věku se ale u starých stromů hodně liší.'
        ]
      },
      {
        title: 'K čemu je dobrá venku',
        text: [
          'Dřevo je měkké, lehké a dobře se řeže, proto ho mají rádi řezbáři. Na první lžíci nebo misku je to dobrá volba.',
          'Pod borkou má pevné lýko. Dřív se z něj dělaly provazy a dokonce i boty.',
          'Kvetoucí lípa dává včelám hodně nektaru, odtud je lipový med.'
        ]
      },
      {
        title: 'Lipový čaj',
        text: [
          'Suší se celé květenství i s blanitým lístkem, ve stínu a bez přihřívání. Hodí se květ z obou našich lip i z jejich křížence, ne z lípy stříbrné a americké.',
          'Čaj se tradičně pije při nachlazení a mírném stresu. Evropská léková agentura ho uznává jen na základě dlouhého používání, ne klinických studií.',
          'Na nachlazení ho nedoporučuje dětem do 4 let, na stres dětem do 12 let. Kvůli chybějícím údajům ho nedoporučuje ani v těhotenství a při kojení. Když nachlazení trvá déle než týden nebo přijde vysoká horečka či dušnost, zajdi k doktorovi.'
        ]
      }
    ],
    links: [
      { label: 'Základy vyřezávání', icon: 'mdi-knife', href: 'https://www.youtube.com/watch?v=nifi5iS0GN4' },
      { label: 'Poznávačka listnatých stromů', icon: 'mdi-tree', to: '/priroda/vzdelavani?otevrit=listnace' }
    ],
    taxonomy: [
      { label: 'Řád', text: 'slézotvaré (Malvales)' },
      { label: 'Čeleď', text: 'slézovité (Malvaceae)' },
      { label: 'Rod', text: 'lípa (Tilia)' },
      { label: 'Další názvy', text: 'lípa malolistá (srdčitá), lípa širolistá (velkolistá)' }
    ],
    videoId: 'cnMkdbEjEqs'
  },
  {
    id: 'briza',
    name: 'Bříza bělokorá',
    short: 'Bříza',
    latin: 'Betula pendula',
    group: 'strom',
    image: brizaImage,
    summary: 'Strom s bílou kůrou, který v krajině vyroste mezi prvními. Její kůra chytne i mokrá, proto ji zná každý, kdo rozdělává oheň.',
    facts: [
      { label: 'Výška', text: 'až 25 m' },
      { label: 'Kvete', text: 'duben až květen' },
      { label: 'Kde roste', text: 'světlé lesy, paseky a výsypky, i na chudé kyselé půdě' }
    ],
    look: [
      'Mladá kůra je hladká a hnědá, později zbělá a příčně se loupe. U starých stromů je dole tmavá a rozpukaná, vidíš to i na fotce.',
      'Listy jsou trojúhelníkovité, protažené do špičky a na okraji dvojitě pilovité.',
      'Tenké větve často visí dolů. Mladé větvičky jsou drsné od pryskyřičných bradavek, proto se jí říká i bříza bradavičnatá.',
      'Podobná bříza pýřitá má mladé větvičky chlupaté a bez bradavek.'
    ],
    warning: 'V lese je zakázané stromy poškozovat, takže z živé břízy kůru neloupej a kmen nenavrtávej. Kůru posbírej z padlých kmenů.',
    sections: [
      {
        title: 'Proč je v lese důležitá',
        text: [
          'Je to typický průkopník. Na pasece, spáleništi nebo výsypce vyroste mezi prvními, protože jí stačí i chudá půda a lehká semena roznese vítr. Potřebuje hlavně světlo, ve stínu brzy odumírá.',
          'Pod ní pak dorůstají další stromy a bříza jim časem uvolní místo. Dožívá se nejvýš kolem 150 let.',
          'Houbaři ji znají i odjinud. Žije v symbióze s kozákem březovým a křemenáčem březovým, takže se vyplatí dívat se pod ni.'
        ]
      },
      {
        title: 'K čemu je dobrá venku',
        text: [
          'Kůra obsahuje látky, díky kterým hoří i mokrá. Tenké blány chytnou snadno a drobné suché větvičky poslouží hned po nich.',
          'Dřevo dobře hoří, ale rychle shoří. Vyrábí se z něj nábytek, překližka nebo kuchyňské náčiní.',
          'Zahříváním kůry bez přístupu vzduchu vzniká březový dehet. Jako lepidlo ho používali už neandertálci.'
        ]
      },
      {
        title: 'Léčivé účinky',
        text: [
          'Z listů se tradičně vaří čaj na podporu močení při drobných potížích s močovými cestami. Evropská léková agentura ho uznává na základě dlouhého používání, klinických studií je málo.',
          'Čaj není pro lidi s alergií na břízu nebo její pyl, ani pro ty, kdo musí kvůli vážně nemocnému srdci nebo ledvinám omezit pití. Březový pyl patří k nejčastějším jarním alergenům.',
          'Na jaře v kmeni proudí míza, která obsahuje kolem jednoho procenta cukru. Pije se čerstvá, ale k jejímu získání se strom musí navrtat. V lese to bez souhlasu vlastníka nejde.'
        ]
      }
    ],
    links: [
      { label: 'Oheň s březovou kůrou', icon: 'mdi-fire', href: 'https://www.youtube.com/watch?v=XSjKYrwxtWM' },
      { label: 'Jak se les sám obnovuje', icon: 'mdi-sprout-outline', to: '/priroda/vzdelavani?otevrit=sukcese' }
    ],
    taxonomy: [
      { label: 'Řád', text: 'bukotvaré (Fagales)' },
      { label: 'Čeleď', text: 'břízovité (Betulaceae)' },
      { label: 'Rod', text: 'bříza (Betula)' },
      { label: 'Další názvy', text: 'bříza bradavičnatá, bříza bílá, Betula verrucosa' }
    ],
    videoId: '1JFpiGkdWcM'
  },
  {
    id: 'modrin',
    name: 'Modřín opadavý',
    short: 'Modřín',
    latin: 'Larix decidua',
    group: 'strom',
    image: modrinImage,
    summary: 'Jehličnan, který na podzim zezlátne a jehličí shodí. Dřevo má pružné a velmi trvanlivé.',
    facts: [
      { label: 'Výška', text: '20–50 m' },
      { label: 'Kvete', text: 'duben až květen' },
      { label: 'Kde roste', text: 'světlé lesy a parky, u nás většinou vysazený' }
    ],
    look: [
      'Jehlice jsou měkké, světle zelené a rostou ve svazečcích, nejčastěji po 30 až 50. Na mladých výhonech jsou po jedné.',
      'Na podzim zezlátnou a opadají. V zimě proto modřín vypadá jako suchý strom, tak jako na fotce z března.',
      'Šišky jsou malé, vejcovité, většinou do 4,5 cm, a na větvích vydrží i několik let. Na fotce jsou to ty tmavé tečky mezi větvičkami.',
      'Borka je hrubá a rozpraskaná, zvenku šedavá, na řezu hnědočervená.',
      'Podobný modřín japonský má mladé větvičky červenohnědé, opadavý žlutavé.'
    ],
    sections: [
      {
        title: 'Čím je zvláštní',
        text: [
          'Smrk, jedle i borovice si jehličí nechávají přes zimu. Modřín ho každý podzim shodí a na jaře mu naroste nové. Z našich původních jehličnanů to dělá jako jediný.',
          'Má rád světlo a snese zimní mrazy i letní horka.'
        ]
      },
      {
        title: 'Je u nás doma?',
        text: [
          'Jen na malém kousku. Původní byl u nás pouze na východ od Hrubého Jeseníku, kde o něm píšou prameny už v 16. století. Všude jinde ho vysadili lidé.',
          'U Habrůvky nedaleko Brna roste Troják, modřín se třemi kmeny. Patří k nejvyšším památným stromům v Česku.'
        ]
      },
      {
        title: 'K čemu je dobrý',
        text: [
          'Dřevo je poměrně tvrdé, pružné a velmi trvanlivé, většinou načervenalé s úzkou žlutavou bělí. Stavělo se z něj už ve středověku, dělaly se z něj sudy a kola. Dnes z něj je nábytek, obklady i stavební dřevo.',
          'Cenná je i pryskyřice. Voní jinak než u ostatních našich jehličnanů a prodávala se pod názvem benátský terpentýn.'
        ]
      }
    ],
    links: [
      { label: 'Poznávačka jehličnanů', icon: 'mdi-pine-tree', to: '/priroda/vzdelavani?otevrit=jehlicnany' }
    ],
    taxonomy: [
      { label: 'Řád', text: 'borovicotvaré (Pinales)' },
      { label: 'Čeleď', text: 'borovicovité (Pinaceae)' },
      { label: 'Rod', text: 'modřín (Larix)' },
      { label: 'Další název', text: 'modřín evropský' }
    ],
    videoId: 'WB0oci6w3CE'
  },
  {
    id: 'kycelnice',
    name: 'Kyčelnice cibulkonosná',
    short: 'Kyčelnice',
    latin: 'Dentaria bulbifera',
    group: 'bylina',
    image: kycelniceImage,
    summary: 'Fialově kvetoucí bylina starých listnatých lesů. Množí se tmavými pacibulkami, které jí rostou v úžlabí listů.',
    facts: [
      { label: 'Výška', text: '30–60 cm' },
      { label: 'Kvete', text: 'duben až květen' },
      { label: 'Kde roste', text: 'bučiny, suťové lesy, dubohrabiny' }
    ],
    look: [
      'Květy jsou poměrně velké, mají čtyři světle fialové až narůžovělé plátky a rostou v hroznu.',
      'V úžlabí horních listů má tmavě fialové až černé lesklé pacibulky. Podle nich ji poznáš nejspolehlivěji.',
      'Listy jsou střídavé, dole zpeřené, nahoře jednodušší a kopinaté.'
    ],
    sections: [
      {
        title: 'Proč je v lese důležitá',
        text: [
          'Je to náš původní druh a prozradí ti, že jsi v zachovalém, druhově bohatém lese. Má ráda stín až polostín a vlhkou humózní půdu.',
          'Na zdravém lese je závislá. Když se bučiny vykácí a nahradí smrkovou monokulturou, rychle mizí.'
        ]
      },
      {
        title: 'Jak se množí',
        text: [
          'Pacibulky v létě opadají na zem, zakoření a vyrostou z nich nové rostliny. Vynahrazuje si tím, že jí semena dozrávají jen zřídka.'
        ]
      },
      {
        title: 'Dá se jíst?',
        text: [
          'V dobách nouze se pacibulky sbíraly jako potrava, mají jemně pálivou, ředkvičkovou chuť. V lidovém léčitelství se omezeně používal sušený oddenek. Dnes se kvůli ochraně přírody nesbírá.'
        ]
      }
    ],
    taxonomy: [
      { label: 'Řád', text: 'brukvotvaré (Brassicales)' },
      { label: 'Čeleď', text: 'brukvovité (Brassicaceae)' },
      { label: 'Rod', text: 'Dentaria, někdy řazená do rodu Cardamine (řeřišnice)' }
    ],
    videoId: 'KAGuINWFOv0'
  },
  {
    id: 'akat',
    name: 'Trnovník akát',
    short: 'Akát',
    latin: 'Robinia pseudoacacia',
    group: 'strom',
    invasive: true,
    image: akatImage,
    summary: 'Trnitý strom s vonnými bílými květy a odolným dřevem. Včelaři ho mají rádi, v chráněné přírodě je to problém.',
    facts: [
      { label: 'Výška', text: '15–25 m' },
      { label: 'Kvete', text: 'přelom května a června' },
      { label: 'Kde roste', text: 'i na chudých, suchých a písčitých půdách' }
    ],
    look: [
      'Bílé, silně vonné květy visí v hroznech.',
      'Listy jsou lichozpeřené, složené z oválných lístků, a u báze řapíku mají ostré trny.',
      'Borka je hluboce rýhovaná, koruna nepravidelná a často pokroucená. Plody jsou ploché lusky.'
    ],
    warning: 'Jediná část akátu, která není jedovatá, je květ. Kůra, listy i semena jedovaté jsou.',
    sections: [
      {
        title: 'Proč je to problém',
        text: [
          'K nám se dostal v 18. století jako okrasný a medonosný strom, který měl zpevňovat půdu. Díky bakteriím na kořenech si umí brát dusík ze vzduchu, takže roste i tam, kde ostatní živoří.',
          'Přebytkem dusíku a látkami, které vylučuje do půdy, ale vytlačuje původní rostliny. Pod akátem pak roste skoro jen bez černý a kopřivy. Nejvíc škodí na skalních stepích a vápencových svazích.',
          'Pokácení nestačí, strom odpoví stovkami nových výmladků z kořenů.'
        ]
      },
      {
        title: 'K čemu je dobrý',
        text: [
          'Dřevo patří k nejtvrdším a nejodolnějším u nás. Vydrží vlhko, hnilobu i hmyz bez impregnace, proto se z něj dělají ploty, kůly do vinic, hřiště nebo terasy. Dobře hřeje i v kamnech.',
          'Akátový med je světlý, jemný a skoro necukernatí. Květy se v některých oblastech obalují v těstíčku a smaží. V lidovém léčitelství se používají na močopudný účinek a na žaludeční křeče.'
        ]
      }
    ],
    taxonomy: [
      { label: 'Řád', text: 'bobotvaré (Fabales)' },
      { label: 'Čeleď', text: 'bobovité (Fabaceae)' },
      { label: 'Rod', text: 'trnovník (Robinia)' }
    ],
    videoId: '4GJSjsVKkVc'
  },
  {
    id: 'kridlatka',
    name: 'Křídlatka japonská',
    short: 'Křídlatka',
    latin: 'Reynoutria japonica',
    group: 'bylina',
    invasive: true,
    image: kridlatkaImage,
    summary: 'Vysoká invazní bylina s dutými stonky. I z malého kousku oddenku dokáže vyrůst nová rostlina.',
    facts: [
      { label: 'Výška', text: '2–3 m' },
      { label: 'Kvete', text: 'konec léta' },
      { label: 'Kde roste', text: 'husté porosty, často na březích toků' }
    ],
    look: [
      'Lodyhy jsou duté a připomínají bambus.',
      'Listy jsou široce vejčité, u řapíku rovně uťaté a na konci špičaté.',
      'Drobné bělavé květy rostou v latách.'
    ],
    warning: 'Od srpna 2025 je na unijním seznamu invazních druhů. Nesmí se pěstovat, vysazovat, prodávat ani převážet.',
    sections: [
      {
        title: 'Proč je to problém',
        text: [
          'K nám se dostala v 19. století jako okrasná rostlina na zpevnění půdy. Dnes patří k nejinvazivnějším rostlinám v Evropě.',
          'V hustém porostu se k zemi nedostane světlo a původní rostliny zmizí. Na zimu celá zaschne, takže břehy potoků a řek drží hůř než původní porost. Zbavit se jí trvá dlouho a jeden zásah nestačí.'
        ]
      },
      {
        title: 'Dá se k něčemu použít?',
        text: [
          'Mladé výhonky jsou jedlé a chutí připomínají rebarboru. Je medonosná a v tradiční asijské medicíně se používají její oddenky, které obsahují resveratrol.',
          'Porosty se ale často likvidují postřikem, takže nesbírej tam, kde nevíš, co se s nimi dělo. A pozor, ať kousky rostliny neroznášíš dál.'
        ]
      }
    ],
    taxonomy: [
      { label: 'Řád', text: 'hvozdíkotvaré (Caryophyllales)' },
      { label: 'Čeleď', text: 'rdesnovité (Polygonaceae)' },
      { label: 'Synonymum', text: 'Fallopia japonica' }
    ],
    videoId: '62lCDomGhK4'
  },
  {
    id: 'habr',
    name: 'Habr obecný',
    short: 'Habr',
    latin: 'Carpinus betulus',
    group: 'strom',
    image: habrImage,
    summary: 'Odolný strom našich lesů s jedním z nejtvrdších dřev v Evropě. Říká se mu i „železné dřevo“.',
    facts: [
      { label: 'Výška', text: '10–25 m' },
      { label: 'Dřevo', text: 'husté, těžké, velmi tvrdé' },
      { label: 'Kde roste', text: 'přirozeně v habrových doubravách, snese stín i město' }
    ],
    look: [
      'Kmen je nepravidelný, vypadá jako „svalovitý“, a kůra je šedá a hladká.',
      'Listy jsou vejčité, dvakrát pilovité a na podzim žloutnou.',
      'Plodem je nažka s trojlaločným listenem, vidíš ji i na fotce.'
    ],
    sections: [
      {
        title: 'K čemu je v lese',
        text: [
          'Dává úkryt ptákům a zpevňuje půdu. Jeho listí se rozkládá rychleji než bukové, takže zlepšuje lesní humus.'
        ]
      },
      {
        title: 'K čemu je dobrý člověku',
        text: [
          'Dřevo se špatně štípe, ale výborně se soustruží. Dřív se z něj dělala ozubená kola, kladiva a kolovraty, dnes hudební nástroje, rukojeti, kuchyňské potřeby a parkety.',
          'Snáší pravidelný řez a suché listy si drží přes zimu, proto se z něj sázejí husté živé ploty.',
          'V lidovém léčitelství se čaj z mladých listů pil na kašel a záněty dýchacích cest.'
        ]
      }
    ],
    taxonomy: [
      { label: 'Řád', text: 'bukotvaré (Fagales)' },
      { label: 'Čeleď', text: 'břízovité (Betulaceae)' },
      { label: 'Rod', text: 'habr (Carpinus)' }
    ],
    videoId: 'Ax7kksu3Ddk'
  },
  {
    id: 'jaternik',
    name: 'Jaterník trojlaločný',
    short: 'Jaterník',
    latin: 'Hepatica nobilis',
    group: 'bylina',
    image: jaternikImage,
    summary: 'Jemná lesní trvalka, která vítá jaro jako jedna z prvních.',
    facts: [
      { label: 'Výška', text: '10–15 cm' },
      { label: 'Kvete', text: 'velmi brzy na jaře' },
      { label: 'Kde roste', text: 'listnaté lesy, na východě Moravy vzácněji' }
    ],
    look: [
      'Květy jsou nejčastěji modré, můžou být i bílé nebo růžové.',
      'Listy jsou kožovité, tmavě zelené a trojlaločné. Tvarem připomínají lidská játra, odtud jméno.'
    ],
    sections: [],
    taxonomy: [
      { label: 'Čeleď', text: 'pryskyřníkovité (Ranunculaceae)' },
      { label: 'Synonyma', text: 'Hepatica triloba, Anemone hepatica' },
      { label: 'České názvy', text: 'jaterník trojlaločný, jaterník podléška' }
    ],
    videoId: 'wF0udsoPKWk'
  }
]

export default plants
