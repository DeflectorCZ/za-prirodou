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
//   taxonomy  zařazení, schované pod rozklikávacím řádkem
//   videoId   část adresy YouTube za "v="
// Údaje o jedlosti a léčivosti vždy ověř.
import jaternikImage from '@/assets/rostliny/01-jaternik.jpg'
import habrImage from '@/assets/rostliny/02-habr.jpg'
import kridlatkaImage from '@/assets/rostliny/03-kridlatka.jpg'
import akatImage from '@/assets/rostliny/04-akat.jpg'
import kycelniceImage from '@/assets/rostliny/05-kycelnice.jpg'

const plants = [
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
