// Výpravy pro celý web. Odsud je bere Úvod (tři nejnovější), Naše trasy a O nás (čísla se počítají sama).
//
// Novou výpravu přidej na KONEC pole s dalším číslem id (19, 20, ...). Na webu se zobrazí nahoře.
// Fotku dej do src/assets/vysadky a přidej její import níže.
//
// Pro kartu na úvodní stránce:
//  - emoji se vezme z konce title, region z location za posledním lomítkem
//  - shortText je nepovinný krátký text, jedna až dvě věty. Když chybí, zkrátí se description.
//
// Pro čísla na stránce O nás:
//  - kilometry se sčítají ze štítku 'vzdalenost' (třeba '20,17 km')
//  - nejvyšší místo se bere ze štítku 'nejvyssi-bod' (třeba '748 m n.m.')
//  - stats je nepovinné: place = krátký název místa, nightTemp = nejnižší noční teplota
//    (číslo s tečkou, třeba -10.6). Vyplň, když je výprava nejvýš nebo nejstudenější.
import vysadek01Image from "@/assets/vysadky/01-chriby.jpg";
import vysadek02Image from "@/assets/vysadky/02-hostynskeVrchy.jpg";
import vysadek03Image from "@/assets/vysadky/03-jeseniky.jpg";
import vysadek04Image from "@/assets/vysadky/04-jeseniky.jpg";
import vysadek05Image from "@/assets/vysadky/05-MaleKarpaty.jpg";
import vysadek06Image from "@/assets/vysadky/06-CK.jpg";
import vysadek07Image from "@/assets/vysadky/07-vysocina.jpg";
import vysadek08Image from "@/assets/vysadky/08-sulovske.jpg";
import vysadek09Image from "@/assets/vysadky/09-strazov.jpg";
import vysadek10Image from "@/assets/vysadky/10-oslavka.jpg";
import vysadek11Image from "@/assets/vysadky/11-luhacovice.jpg";
import vysadek12Image from "@/assets/vysadky/12-tatry1.jpg";
import vysadek13Image from "@/assets/vysadky/13-tatry2.jpg";
import vysadek14Image from "@/assets/vysadky/14-houbyjesenik.jpg";
import vysadek15Image from "@/assets/vysadky/15-padesátka2026.jpg";
import vysadek16Image from "@/assets/vysadky/16-zlatehory.jpg";
import vysadek17Image from "@/assets/vysadky/17-lacnov.jpg";
import vysadek18Image from "@/assets/vysadky/18-prosicka.jpg";
import vysadek19Image from "@/assets/vysadky/19-kralicak.jpg";

const trips = [
  {
    id: 1,
    stats: { place: 'Chřiby', nightTemp: -12.4 },
    image: vysadek01Image,
    title: 'Chřiby',
    fullTitle: 'Dvoudenní zimní vandr po Chřibech',
    country: 'fi fi-cz',
    location: 'Česká Republika / Jižní Morava',
    description: 'Zimní přespání v Chřibech má svoje kouzlo – a taky svoje výzvy. Tenhle víkend ale ukázal, že když je krásná trasa a trochu dobrodružství, vznikne z toho zážitek, na který se jen tak nezapomíná.',
    basicInformation: '<strong>Zimní podmínky, které prověří</strong> <br>' +
        'Přes den příjemných –7 °C, v noci už ostřejších –12,4 °C. A do toho vítr, který nám věšení hamak rozhodně neusnadnil. Přesto všechno jsme nocování zvládli bez jediného problému. Zimní ticho, čistý vzduch a pocit, že máme les jen pro sebe, za to stály.\n',

    fullInformation: [
      {
        title: 'Trasa: klasika Chřibů, ale v zimním kabátě',
        description: 'Vyrazili jsme po nejznámější trase v oblasti – nenáročná na převýšení, ale bohatá na skalní útvary a krásná místa. Chřiby jsou v tomhle směru neuvěřitelně pestré a i po letech dokážou překvapit.' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Kozel</b>',
          '<b>Kazatelna</b>',
          '<b>Osvětimanské skály</b>',
          '<b>Skalky Trpasličí město</b>',
          '<b>Dvě hlavy</b>',
          '<b>Čertova skála</b>',
          '<b>Zikmundova skála</b>',
        ],
        footer: 'Každé z těchto míst má vlastní atmosféru – od vyhlídek přes úzké průchody až po bizarní skalní tvary, které vypadají jako z jiného světa.'
      },
      {
        title: 'Noc u Zikmundovy skály',
        description: 'Kousek od Zikmundovy skály jsme našli ideální místo na přespání. Natáhli jsme hamaky, rozdělali vaření a dopřáli si výborné jelítka, která v té zimě chutnala snad ještě líp než obvykle. ' +
            'Ticho, hvězdy a jen občasné zapraskání větví – zimní noc v lese má svoje kouzlo.'
      },
      {
        title: 'Druhý den: historie i připomínka tragédie',
        description: 'Cestou zpět jsme se zastavili u <strong>místa letecké havárie</strong>, kde stojí pomník připomínající tragickou událost. Silné místo, které člověka na chvíli ztiší.\n' +
            'Poté jsme pokračovali na <strong>Hradisko sv. Klimenta</strong>, jedno z nejvýznamnějších historických míst v Chřibech. Zasněžené hradiště, kaple, výhledy – ideální zakončení výpravy.'
      },
      {
        title: 'Shrnutí',
        description: 'Dva dny v Chřibech, minimum nastoupaných metrů, ale maximum zážitků. Zima dodala celé trase úplně jinou atmosféru a zimní přespání v hamace se povedlo na jedničku. ' +
            'Chřiby opět ukázaly, proč se sem člověk tak rád vrací.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '13,2 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Lehká' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '656 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '544 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '328 m n.m.' },
    ],
    videoSectionTitle: 'Videa z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=UROjChE3rfg',
      title: 'Výsadek Chřiby',
      description: 'Přespání ve Chřibech poprvé v zimě :-) Nocování bylo bez problémů, jen věšet hamaky v -12 a s větrem, nic moc :-) Vše jsme ale zvládli a víkend si v této úžasné lokalitě moc užili ;-) '
    }],
  },
  {
    id: 2,
    image: vysadek02Image,
    title: 'Čundr po Hostýnských vrších',
    fullTitle: 'Čundr po Hostýnských vrších - dvoudenní dobrodružství plné výhledů, větru a pohody',
    country: 'fi fi-cz',
    location: 'Česká Republika / Severní Morava (Zlínský kraj)',
    description: 'Hostýnské vrchy a kombinace počínající syrové zimy, výhledů a večerního pohodlí v hamace vytvořila výlet, na který se jen tak nezapomíná.',
    basicInformation: 'Dva dny v Hostýnských vrších přinesly výšlap na Kelčský Javorník, dechberoucí výhledy a zaslouženou odměnu. Prošli jsme kouzelným úsekem Skaliska na Sochové a užili si klid přírody. Nechyběla ani sladká snídaně a pohodová atmosféra.',
    fullInformation: [
      {
        title: 'Začátek cesty',
        description: 'Vyrazili jsme na dvoudenní čundr do Hostýnských vrchů, kde nás čekala kombinace krásné přírody, historických míst a pořádné dávky pohybu. První den jsme se vydali na trasu, která nás zavedla k několika zajímavým lokalitám – navštívili jsme zříceninu hradu Nový Šaumburk (Zubříč), zříceninu hradu Šaumburk, partyzánský bunkr Humenec a skalní útvar Orlí hnízdo. Vrcholem dne byl výstup na rozhlednu Kelčský Javorník, kde nás přivítal silný vítr, ale výhledy z vrcholu stály za každou kapku potu. Celkem jsme nastoupali téměř 900 výškových metrů, což nám dalo pořádně zabrat – o to víc jsme si pak užili zaslouženou odměnu v podobě dobrého jídla a odpočinku.',
      },
      {
        title: 'Druhý den',
        description: 'Ráno jsme odstartovali sladkou snídaní, která nám dodala energii na cestu zpět. Prošli jsme nádherným úsekem zvaným Skaliska na vrchu Sochová, kde nás okouzlilo kamenné schodiště. ' +
            'Druhý den se nesl v klidnějším tempu – plný pohody, přírody a krásných výhledů.'
      },
      {
        title: 'Závěrem',
        description: 'Celý čundr byl plný krásných výhledů, podzimních barev, přírodních scenérií a historických památek. Dva dny v Hostýnských vrších nám nabídly nejen fyzickou aktivitu, ale i duševní relax v srdci moravské přírody. Pokud hledáš inspiraci na víkendový výlet, tenhle čundr rozhodně stojí za to!'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '20,6 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Střední' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '1152 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '599 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '386 m n.m.' },
    ],
    videoSectionTitle: 'Videa z výsadku',
    videoLinks: [
      {
        href: 'https://www.youtube.com/watch?v=PN1BS-lc78A',
        title: 'Hostýnské vrchy - první část',
        description: 'Vyrazili jsme do Hostýnských vrchů a vyšlápli si na Kelčský Javorník – vítr nám dal zabrat, ale výhledy stály za to. Nastoupali jsme téměř 900 výškových metrů a po návratu si dopřáli zaslouženou odměnu. Byl to skvělý den plný pohybu, přírody a dobrého jídla!'
      },
      {
        href: 'https://www.youtube.com/watch?v=i8K-x7m6EPc',
        title: 'Hostýnské vrchy - druhá část',
        description: 'Druhý den v Hostýnských vrších - ráno jsme odstartovali sladkou snídaní, která nám dodala energii na cestu zpět. Prošli jsme nádherným úsekem zvaným Skaliska na vrchu Sochová, kde nás okouzlilo kamenné schodiště. Den plný pohody, přírody a krásných výhledů.'
      }
    ],
    mapyLink: 'https://mapy.com/s/perafocebe',
  },
  {
    id: 3,
    image: vysadek03Image,
    title: 'Dva dny na hřebenech Jeseníků',
    fullTitle: 'Dva dny na hřebenech Jeseníků: Vozka, Keprník a Kamenné okno',
    country: 'fi fi-cz',
    location: 'Česká Republika / Severní Morava',
    description: 'Jeseníky přinesly atmosféru, která člověka úplně odřízne od světa pod mlhou. Putování nad inverzí, tiché hřebeny a silná místa v krajině vytvořily zážitek, který zůstane v hlavě ještě dlouho.',
    basicInformation: 'Dva dny strávené na vrcholcích Jeseníků nám nabídly dokonalé počasí i atmosféru, na kterou se nezapomíná. V údolích se válela hustá mlha, zatímco my jsme kráčeli vysoko nad ní a užívali si kouzlo horských panoramat. Byl to víkend plný klidu, výhledů a momentů, které stojí za to prožít.',
    fullInformation: [
      {
        title: 'První den cesty',
        description: 'První den se nesl ve znamení dlouhého stoupání až na Červenou horu (1333 m). Původně jsme mířili až na Vozku (1377 m), ale kvůli rychle se blížící tmě jsme nakonec zvolili nocleh kousek pod vrcholem. Po vydatné večeři jsme zalezli do spacáků a načerpali síly na další den.',
      },
      {
        title: 'Další den',
        description: 'Ráno nás přivítala mlha a obavy, že z výhledů nic nebude. Jakmile jsme ale vystoupali nad inverzi, otevřelo se před námi bílé moře mraků a dechberoucí scenérie. Parádní výhledy nás čekaly nejen na Vozce, ale i na Keprníku. Po hřebenovce jsme začali sestupovat a cestou ještě navštívili Přírodní rezervaci Šumárník a Bývalý zajatecký tábor Rudohoří s přilehlým hřbitovem – místo s velmi silnou atmosférou.'
      },
      {
        title: 'Navštívené oblasti',
        points: [
          '<b>CHKO Jeseníky</b>',
          '<b>Přírodní rezervace Filipovické louky</b>',
          '<b>Přírodní rezervace Sněžná kotlina</b>',
          '<b>Národní přírodní rezervace Šerák–Keprník</b>',
          '<b>Přírodní rezervace Šumárník</b>'
        ],
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '21,6 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Střední' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '1077 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '1427 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '643 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [
      {
        href: 'https://www.youtube.com/watch?v=wFIJ8ILfjNk',
        title: 'Jeseníky nad mlhou ➠ Vozka, Keprník a Kamenné okno',
        description: 'Dva dny na vrcholcích Jeseníků – Vozka, Keprník a Kamenné okno nás přivítaly dokonalým počasím. V údolích se rozprostírala mlha, zatímco my jsme kráčeli nad její hladinou a objevovali kouzlo horských panoramat. Víkend plný krásných výhledů, klidu a nezapomenutelných okamžiků.'
      }
    ],
    mapyLink: 'https://mapy.com/s/daferehevo',
  },
  {
    id: 4,
    stats: { place: 'Medvědí vrch', nightTemp: -0.6 },
    image: vysadek04Image,
    title: 'Přes Medvědí vrch',
    fullTitle: 'Dvoudenní zasněžený vandr po Jesenících',
    country: 'fi fi-cz',
    location: 'Česká Republika / Severní Morava',
    description: 'Víkend v Jeseníkách jak z pohádky.\n' +
        'Déšť vystřídalo tiché sněžení a krajina kolem Medvědího vrchu se během chvíle proměnila v zimní kouzlo. Výhledů moc nebylo, ale ta atmosféra stála za každý krok. ❄️🌲\n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Přes den příjemných kolem 0 °C, v noci trošku kleslo na –0,6 °C a tato teplota se držela i přes druhý den. První den nepočítám, to nám v nižších polohách pršelo, ale jakmile jsme se vyhoupli o trošku výše, tak začalo to pravé zimní počasí se sněžením, které zůstalo až po sestoupání zpět k autu, kde začalo opět poprchat.\n',

    fullInformation: [
      {
        title: 'Putování kolem Medvědího vrchu: zříceniny, skalní vyhlídky a tiché jesenické lesy',
        description: 'Výpravu jsme odstartovali v horské vesničce Bílý Potok, odkud se stezka stáčí do tichých jesenických lesů. První zastávkou byla zřícenina hradu Rabenštejn, dnes už jen skrytý fragment historie, který působí skoro až tajemně mezi hustými stromy.\n' +
            'Pokračovali jsme k Kamzičí skále, výraznému skalnímu útvaru s křížem a krásnou atmosférou horské samoty. Odtud už trasa začala nabírat výšku směrem k hlavnímu vrcholu dne — Medvědímu vrchu (1216 m).\n' +
            'Z Medvědího vrchu jsme se přesunuli k Janovým skalám (1075 m), kde jsme zakončili první den. Skalní bloky, ticho lesa a minimum lidí vytvořily ideální místo k přespání. Večer měl přesně tu jesenickou atmosféru, kterou člověk hledá — klid, chladný vzduch a pocit, že jste daleko od všeho.\n' +
            '<br><br><strong>Po cestě jsme po oba dny navštívili tyto lokality:</strong> <br>',
        points: [
          '<b>Zřícenina hradu Rabenštejn</b>',
          '<b>Kamzičí skála (901 m)</b>',
          '<b>Medvědí vrch (1216 m)</b>',
          '<b>Janovy skály (1075 m)</b>',
          '<b>Studánka u Pytláka</b>',
          '<b>Jánská chata</b>',
          '<b>Pytlák (1040 m)</b>',
        ],
        footer: 'Určitě velmi zajímavá místa, která stojí za návštěvu..musí na nich být i nádherný výhled, který jsme bohužel kvůli mlze neměli.'
      },
      {
        title: 'Noc u Janových skál',
        description: 'Zadní část Janových skal je hezky schovaná od cesty a je super pro přespání a to jak na zemi, tak i v hamakách, které jsme měli jak již obligátně i my. Na večeři jsme měli Nikčino výborné curry a po vydatné večeři a chvilce u ohně jsme se vydali spát.'
      },
      {
        title: 'Druhý den: Studánka u Pytláka, Pytlák a návrat do Bílého Potoka',
        description: 'Ráno jsme se probudili u Janových skal a pokračovali dál po hřebeni. Cestou nás čekala Studánka u Pytláka, příjemné místo na doplnění vody a krátký odpočinek. O kousek dál leží i samotný Pytlák (1040 m), nenápadný vrchol, který ale hezky uzavírá celou trasu.  ' +
            'Sestup zpět do Bílého Potoka už byl klidnější, vedený převážně lesem a ideální na to, aby si člověk v hlavě srovnal všechny dojmy z dvoudenního putování. Nicméně závěrečné klesání nám v nižších polohách urychlil mírný deštík'
      },
      {
        title: 'Shrnutí',
        description: 'Celý okruh nabízí kombinaci historie, skalních útvarů, horských lesů a míst, kde panuje opravdové ticho. Přesně ten typ trasy, kde nejde o davy turistů, ale o atmosféru a kontakt s přírodou.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '16,7 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Střední' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '766 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '1218 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '602 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=T1tEuRyBE6c&t',
      title: 'Putování Jeseníky',
      description: 'Dvoudenní zimní čundr kolem Medvědího vrchu nás provedl zříceninou, skalami, vlčími stopami a hustou mlhou, která zakryla všechny výhledy. Přespali jsme u Janových skal, kde Nikča pod převisem uvařila své legendární curry, a cestou jsme objevili i tajnou vyhlídku u Pytláka – i když opět bez výhledu. Přes 16 kilometrů v dešti, sněhu a tichém sněžení nabídlo syrové, ale krásné zimní dobrodružství ;-) '
    }
    ],
    mapyLink: 'https://mapy.com/s/kelanunolo',
  },
  {
    id: 5,
    image: vysadek05Image,
    title: 'Trek přes Malé Karpaty',
    fullTitle: 'Dvoudenní trek přes Malé Karpaty',
    country: 'fi fi-sk',
    location: 'Slovenská Republika / Západní Slovensko',
    description: 'Malé Karpaty jsou ideální volbou pro každého, kdo touží po pohodovém, ale zároveň dobrodružném víkendovém vandru. My jsme se s Nikčou vydali na dvoudenní přechod, který spojil krásu hlubokých žlebů, vyhlídek, hradních zřícenin i jarního lesa. A výsledek? Trasa, na kterou budeme ještě dlouho vzpomínat.\n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Přes den příjemných 14 °C, ideální na pohodový pochod bez zbytečného pocení. V noci teplota klesla na 5,2 °C, což je na jarní přespání tak akorát — ani zima, ani přehnané teplo. Celý víkend provázelo jasno - krásné světlo, které zvýrazňovalo barvy lesa i skal.\n',

    fullInformation: [
      {
        title: 'Putování Malými Karpaty: žleby, vyhlídky, zříceniny a jarní atmosféra',
        description: 'Výpravu jsme odstartovali u vodní nádrže Buková, odkud se stezka stáčí do Přírodní památky Čertov žľab. Hluboký kaňon s typickou syrovou atmosférou nás hned vtáhl do karpatské divočiny. Další zastávkou byla NPR Hlboča se známým Hlbočianským vodopádem. Ať už padá plnou silou, nebo jen jemně prosakuje, vždycky má své kouzlo. Odtud se trasa začala zvedat a nabídla sérii krásných vyhlídek směrem k Molpíru. Na Molpíru nás čekala ikonická houpačka s výhledem na Smolenice — místo, kde se člověk rád zdrží o pár minut déle. Poté následoval seběh serpentinkami ke Smolenickému zámku, který působil skoro pohádkově. Odtud ale přišla i největší výzva dne — prudký výstup na Havraní skálu. Těžký batoh a pozdní odpoledne umí potrápit, ale výhledy nahoře stály za každý krok.\n' +
            '<br><br><strong>Po cestě jsme po oba dny navštívili tyto lokality:</strong> <br>',
        points: [
          '<b>CHKO Malé Karpaty</b>',
          '<b>NPR Záruby</b>',
          '<b>Přírodní památka Čertov žľab</b>',
          '<b>NPR Hlboča</b>',
          '<b>Vrchol Záruby (767 m)</b>',
          '<b>Zřícenina Ostrý Kameň</b>',
        ],
        footer: 'Určitě velmi zajímavá místa, která stojí za návštěvu.'
      },
      {
        title: 'Noc pod Havranicou',
        description: 'Najít místo na spaní tentokrát nebylo jednoduché. Terén byl strmý, kamenitý nebo prostě nepoužitelný. Nakonec jsme objevili krásné místo kousek pod Havranicou, kde jsme postavili nocleh.\n' +
            'Večeře byla jednoduchá, ale perfektní — vajíčka se slaninou, parenicou a čerstvě nasbíraným medvědím česnekem. V lese chutná všechno lépe. Po jídle už jen ticho jarního lesa a zasloužený odpočinek.\n'
      },
      {
        title: 'Druhý den: Havranica, hřebenovka a nejvyšší bod Malých Karpat',
        description: 'Ráno jsme si vyšlápli na vrchol Havranica a pokračovali po hřebeni směrem k Zárubám — nejvyššímu bodu Malých Karpat. Vrchol je hezký, ale shodli jsme se, že některé předchozí vyhlídky nabídly ještě lepší panoramata. I tak ale dodal energii na další postup. Z hřebene jsme pak klesli ke zřícenině Ostrý Kameň, která nás překvapila svou velikostí i atmosférou. Ideální místo na krátkou pauzu. Odtud už následoval závěrečný sestup zpět k vodní nádrži Buková.'
      },
      {
        title: 'Shrnutí',
        description: 'Celý okruh nabízí kombinaci žlebů, vyhlídek, hřebenových úseků, zřícenin a míst, kde panuje opravdové ticho. Přesně ten typ trasy, kde nejde o davy turistů, ale o atmosféru, klid a kontakt s přírodou. Jarní Malé Karpaty mají své kouzlo — a tenhle přechod ho ukázal naplno.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '19,5 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Střední' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '1121 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '771 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '272 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=zcp_zfWj6lU',
      title: 'Výsadek Malé Karpaty',
      description: 'Vyrazili jsme na víkendový přechod Malých Karpat – od Čertova žlebu přes Molpír, Smolenice a Havraní skálu až po Záruby a Ostrý Kameň. Čekaly nás strmé výstupy, nádherné vyhlídky i klidný jarní les. Dva dny v divočině plné dobrodružství a atmosféry, kterou stojí za to zažít ;-) '
    }
    ],
    mapyLink: 'https://mapy.com/s/farorokepu',
  },
  {
    id: 6,
    image: vysadek06Image,
    title: 'Česká Kanada s přespáním v bunkru',
    fullTitle: 'Dvoudenní trek Českou Kanadou',
    country: 'fi fi-cz',
    location: 'Česká Republika / Jižní Čechy',
    description: 'Na výlet do Přírodního parku Česká Kanada jsme se s Nikčou vydali od Valtínovského mlýna. Odtud je to jen kousek k jednomu z nejnavštěvovanějších míst celé oblasti — Rozhledně U Jakuba (33,7 m). Skvělé místo pro rodiny s dětmi, krásné výhledy a příjemné okolí.\n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Přes den kolem 12 °C, občas mrholení, vítr a jen sem tam vykouklo sluníčko. Typická nálada České Kanady, která ale místům dodává zvláštní kouzlo. V noci v bunkru se teplota ustálila na příjemných 12 °C.\n',

    fullInformation: [
      {
        title: 'Žulové útvary, které stojí za to',
        description: 'Česká Kanada je doslova posetá balvany. Ďáblova prdel, Ďáblův chléb i Filipovy kameny či vrchol Skalka patří mezi nejzajímavější. Tajuplné tvary, rozházené balvany a krajina, která nutí přemýšlet, jak tohle všechno vzniklo. Nikča si k tomu později vytvořila vlastní teorii – zazní ve videu.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Kaskádu rybníků</b>',
          '<b>Ďáblovu prdel</b>',
          '<b>Ďáblův chléb</b>',
          '<b>Vrchol Skalka (681 m)</b>',
          '<b>Filipovy kameny</b>',
          '<b>Rozhledna U Jakuba</b>',
        ],
        footer: 'Míst, která stojí za návštěvu, je v této lokalitě nepřeberné množství.'
      },
      {
        title: 'Výhledy, louky a kouzelná atmosféra',
        description: 'Cesta k Radíkovu byla jedním z nejhezčích úseků. Lesní louky, shluky stromů a dramatické mraky vytvořily skoro pohádkovou atmosféru. Na Skalce jsme vytáhli dron a pořídili pár pěkných záběrů.\n'
      },
      {
        title: 'Překvapení na závěr: noc v bunkru',
        description: 'Po návratu k Parkovišti U Jakuba nás čekalo překvapení – Nikča až do poslední chvíle netušila, kam jedeme. A už vůbec nečekala, že přespíme v bunkru.\n' +
            '\n' +
            'Náš nocleh byl v bunkru Jemnice/14/A 110 u Županovic. Uvnitř krásně zařízený prostor s krbovými kamny, venku posezení a ohniště. Nechyběla ani kadibudka s osvěžovačem vzduchu. Večer jsme si opekli klobásky, zatopili a šli spát. Teplota uvnitř se vyšplhala až na 26 °C, i když jsme skoro nepřikládali.\n' +
            '\n' +
            'Ráno jsme si dali snídani – kafčo a Nikčin velikonoční mazanec – a vyrazili domů.'
      },
      {
        title: 'Shrnutí',
        description: 'Dva dny v České Kanadě, minimum náročných úseků, ale maximum zážitků. Tahle oblast je ideální pro rodiny i pohodové výlety, jen je potřeba počítat s delšími přesuny mezi zajímavostmi. A noc v bunkru? Jednoznačně doporučujeme. Česká Kanada má svoje kouzlo – ať je zataženo, mrholí nebo fouká vítr. Tenhle výlet ukázal, že když je dobrá trasa, krásná příroda a trochu dobrodružství, vznikne z toho zážitek, na který se nezapomíná.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '20,9 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Lehká' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '548 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '711 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '588 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=eYPUd8r1Xc4',
      title: 'Výsadek Česká Kanada + Bunkr',
      description: 'Putování Českou Kanadou nás provedlo přes rozhledny, tajuplné žulové balvany, rybníky i kouzelné lesní louky, a nakonec skončilo překvapením v podobě noci v bunkru. I přes zatažené počasí mělo celé dobrodružství parádní atmosféru a ukázalo, jak krásná a rozmanitá tato oblast je. Pokud hledáš nenáročný, ale zážitkový výlet, Česká Kanada tě nezklame. '
    }
    ],
  },
  {
    id: 7,
    image: vysadek07Image,
    title: 'Vandr přes prameny Svratky a Sázavy až na Tisůvku',
    fullTitle: 'Dokonalé lesní Burgry ve Žďárákách',
    country: 'fi fi-cz',
    location: 'Česká Republika / Vysočina',
    description: 'Na výlet do oblasti Žďárských vrchů jsme se s Nikčou vydali z obce Cikháj. Naším hlavním plánem pro tento víkend bylo najít a prozkoumat prameny dvou významných českých řek — Svratky a Sázavy.\n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Tento den bylo velmi přívětivě, teplota se pohybovala kolem 15 °C. V noci to kleslo na pohodových 8,4 °C. Bylo jasno s lehkým větříkem, což vytvořilo ideální podmínky pro putování zdejší krajinou.\n',

    fullInformation: [
      {
        title: 'Vrcholy a prameny, které stojí za to',
        description: 'Žďárské vrchy jsou charakteristické svými osmistovkami a hlubokými lesy. Mezi nejzajímavější body naší trasy patřil Šindelný vrch a především Tisůvka. Právě Tisůvka je parádní kus skály, na který se dá vylézt a který nabízí moc hezký výhled do okolí. Samotné prameny řek mají každý svou specifickou atmosféru – ten Sázavský nás svou podobou oslovil o něco více.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Fryšavský kopec (803 m) s Partizánským bunkrem</b>',
          '<b>Pramen Svratky</b>',
          '<b>NPR Žákova hora</b>',
          '<b>Šindelný vrch (806 m)</b>',
          '<b>Pramen Sázavy</b>',
          '<b>Tisůvka (800 m)</b>',
        ],
        footer: 'Míst, která stojí za návštěvu, je v této lokalitě nepřeberné množství.'
      },
      {
        title: 'Hamaky, testování výbavy a lesní burger',
        description: 'Cesta nebyla jen o kilometrech, ale i o zkoušení nových věcí. Přímo v korytě Svratky jsem otestoval voděodolné ponožky a po dosažení Šindelného vrchu jsme začali hledat místo pro bivak. Jakmile visely hamaky, přišla na řadu odměna v podobě Cideru a Nikčina vynikajícího lesního burgeru. Večer jsme si zpestřili střelbou z praku a pak už jen ulehli na kutě uprostřed tichého lesa.\n'
      },
      {
        title: 'Druhý den ve znamení pramenů a skal',
        description: 'Ráno po snídani jsme pokračovali k našemu druhému hlavnímu cíli — prameni Sázavy. Ten nás svou atmosférou nadchl dokonce o něco víc než ten předchozí. Cesta nás dále vedla přes nádherné hluboké lesy, které nás dovedly až k úpatí Tisůvky (800 m). Nikča po cestě stihla prověřit i jeden z místních posedů, než jsme se pustili do finálního stoupání. Výstup na samotný vrchol byl sice docela vyčerpávající, ale ten pocit, když stojíš na skále s parádním výhledem, za tu námahu rozhodně stál. Na úplný závěr jsme se ještě zastavili u Partyzánského památníku, což byla symbolická tečka za celým putováním.'
      },
      {
        title: 'Shrnutí',
        description: 'Tento dvoudenní vandr nás provedl nádhernými lesy a prověřil naši fyzičku hlavně při výstupu na Tisůvku, který byl sice vyčerpávající, ale výhled za tu námahu rozhodně stál. Celá trasa od Cikháje až k pramenům a památníkům nabízí krásné prostředí a kousek historie v podobě partyzánských úkrytů. Pokud hledáš klid a čistou přírodu Vysočiny, je tato oblast s přespáním pod širákem (nebo v hamace) sázkou na jistotu.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '21,05 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Lehká' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '488 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '818 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '672 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=urYIE9_ezJo',
      title: 'Vandr přes prameny Svratky a Sázavy až na Tisůvku',
      description: 'Slunce, skály a krásné trasy — ideální jarní dobrodružství ve Žďárských vrších.\n '
    }
    ],
    mapyLink: 'https://mapy.com/s/luludahota',
  },
  {
    id: 8,
    image: vysadek08Image,
    title: 'Súľovské skály',
    fullTitle: 'Svačina na vrcholu hradní věže',
    country: 'fi fi-sk',
    location: 'Slovenská Republika / Strážovské vrchy',
    description: 'Na výlet do slovenské Národní přírodní rezervace Súľovské skály jsme vyrazili z obce Hričovské Podhradie. Strážovské vrchy nás přivítaly fascinujícími skalními městy a dechberoucími výhledy, které patří k tomu nejlepšímu, co tato oblast nabízí.\n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Celý den nás provázelo parádní slunečné a teplé počasí. I když bylo horko a extrémní sucho, což nám trochu zkomplikovalo terén, dodalo slunce skalním útvarům tu správnou atmosféru. Den se v tomto směru povedl na jedničku.\n',

    fullInformation: [
      {
        title: 'Skalní brány a útvary, které stojí za to',
        description: 'Súľovské skály jsou doslova přeplněné přírodními unikáty. Hned na začátku nás ohromil 14 metrů vysoký Hlbocký vodopád. Mezi nejvýraznější body však patří Obrovská brána a ikonická Gotická brána. Tyto monumentální skalní útvary působí až nadpozemsky a jsou jasným důkazem síly přírody, která tyhle tvary po staletí formovala.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Hlbocký vodopád (výška vodopádu 14 m)</b>',
          '<b>Obrovskou bránu</b>',
          '<b>Gotickou bránu</b>',
          '<b>Zříceninu hradu Súľov</b>',
          '<b>Štefánikovu vyhlídku</b>',
          '<b>Zříceninu Hričovského hradu</b>',
          '<b>Množství nepojmenovaných vyhlídek po hřebeni</b>',
        ],
        footer: 'Míst, která stojí za návštěvu, je v této lokalitě nepřeberné množství.'
      },
      {
        title: 'Výzvy na cestě a famózní výhledy',
        description: 'Trasa nebyla úplně zadarmo. Sestup od Obrovské brány byl kvůli prachu a suchu docela nebezpečný a kluzký, ale soustředěnost se vyplatila. Skutečnou odměnou však byla Štefánikova vyhlídka kus za Súľovem. Nikča tam nejdřív kvůli stoupání nechtěla, ale jakmile viděla fotky, neodolala – a nakonec byla stejně nadšená jako já. Výhled odtud je totiž naprosto famózní a řadím ho k vrcholům celého dne.\n'
      },
      {
        title: 'Historické zastávky na hřebeni',
        description: 'Kromě přírody jsme prozkoumali i stopy historie. Zřícenina hradu Súľov nám posloužila jako ideální místo pro svačinu; usadili jsme se na jedné z bývalých věží a užívali si panoráma okolní krajiny. Na závěr putování nás čekal Hričovský hrad. I když je momentálně v procesu oprav a lešení trochu kazí dojem z památky, výhledy z něj jsou stále úchvatné a tvoří důstojnou tečku za celým vandrem.'
      },
      {
        title: 'Shrnutí',
        description: 'Jeden den v Súľovských skalách, který byl nabitý zážitky od začátku až do konce. Je to lokalita pro všechny milovníky skal, hradů a panoramatických vyhlídek. I když tě občas čeká prudší stoupání nebo kluzký terén, každý metr cesty stojí za to. Pokud hledáš místo, kde se snoubí trocha dobrodružství s neuvěřitelnou estetickou krásou, slovenské Súľovky jsou jasnou volbou. Rozhodně doporučujeme neskončit jen u hradu, ale dojít až na Štefánikovu vyhlídku – neprohloupíš.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '21,65 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Náročná' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '1386 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '741 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '324 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=5SIbrpVDIMU',
      title: 'Súľovské skály / Svačina na vrcholu hradní věže',
      description: 'Vydali jsme se prozkoumat krásy slovenských Súľovských skal a byl to jeden z nejlepších výletů!\n '
    }
    ],
    mapyLink: 'https://mapy.com/s/hupegafaho',
  },
  {
    id: 9,
    image: vysadek09Image,
    title: 'Na nejvyšší vrchol Strážovských vrchů',
    fullTitle: 'Přes Sokolie a vodopády až na vrchol',
    country: 'fi fi-sk',
    location: 'Slovenská Republika / Strážovské vrchy',
    description: 'Na výlet do slovenské Národní přírodní rezervace Strážov jsme vyrazili z malé vesničky Priedhorie. Strážovské vrchy nás přivítaly hlubokými lesy, skrytými jeskyněmi a dechberoucími výhledy, které patří k tomu nejlepšímu, co tato drsná horská oblast nabízí. \n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Celý den nás provázelo parádní slunečné počasí, které s sebou ale přineslo fascinující hru kontrastů. Zatímco dole v údolí bylo plné, sytě zelené jaro, se stoupající nadmořskou výškou se příroda teprve probouzela. Od půlky kopců už byly stromy zcela bez listí a nahoře na nás dýchal ještě počátek jara. Den se v tomto směru povedl na jedničku.\n',

    fullInformation: [
      {
        title: 'Ticho, slunce a prudká stoupání',
        description: 'NPR Strážov je doslova přeplněná přírodními unikáty. Hned na začátku nás ohromila kouzelná jeskyně Babirátka schovaná v lesním porostu. Mezi nejvýraznější body však patří Horný Strážovský vodopád a monumentální skalní masivy, které se tyčí po obou stranách cesty v závěru trasy za Červíkovou chatou. Tyto skalní útvary působí úchvatně a jsou jasným důkazem síly přírody.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Jeskyni Babirátka</b>',
          '<b>Vrchol Sokolie (1032 m)</b>',
          '<b>Chatu Červíková (600 m)</b>',
          '<b>Horný Strážovský vodopád (863 m)</b>',
          '<b>Skalní vyhlídku nad vodopádem</b>',
          '<b>Pohádkovou horskou louku s výhledem na Tatry</b>',
          '<b>Vrchol Strážov (1213 m)</b>',
        ],
        footer: 'Míst, která stojí za návštěvu, je v této lokalitě nepřeberné množství.'
      },
      {
        title: 'Výzvy na cestě a famózní výhledy',
        description: 'Trasa nebyla úplně zadarmo. Hned na začátku jsme jako vždy lehce sešli z trasy a mimo značenou cestu se vydali doslova vzhůru k nebesům – jinak se toto strmé stoupání na Sokolie ani nazvat nedalo. Náročné bylo i prudké a klikaté klesání v suchém listí a prachu k chatě Červíková, kde se soustředěnost opravdu vyplatila. Skutečnou odměnou však byla horská louka těsně pod vrcholem Strážova. Výhled odtud až na zasněžené vrcholky vzdálených Tater je totiž naprosto famózní a řadím ho k vrcholům celého dne. Ideální místo pro relaxaci.\n'
      },
      {
        title: 'Historické a vrcholové zastávky na hřebeni',
        description: 'Kromě divoké přírody jsme zdolali i samotný vrchol Strážov (1213 m n. m.). Tento nejvyšší bod celého pohoří nám posloužil jako ideální místo pro svačinu; usadili jsme se nahoře a užívali si kruhové panoráma okolní krajiny. Na závěr putování nás čekal sestup kolem Strážovského potoka a již zmíněných monumentálních skal, které tvořily důstojnou a vizuálně nádhernou tečku za celým vandrem.'
      },
      {
        title: 'Shrnutí',
        description: 'Jeden den v NPR Strážov, který byl nabitý zážitky od začátku až do konce. Je to lokalita pro všechny milovníky jeskyní, divokých vodopádů a panoramatických vyhlídek. I když tě občas čeká prudší stoupání mimo značku nebo kluzký terén plný prachu, každý metr cesty stojí za to. Pokud hledáš místo, kde se snoubí trocha dobrodružství s neuvěřitelnou estetickou krásou, slovenské Strážovské vrchy jsou jasnou volbou. Rozhodně doporučujeme neskončit jen v údolí, ale vystoupat až na samotný vrchol Strážov – neprohloupíš.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '19,01 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Náročná' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '1365 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '1214 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '415 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=eOF3ADgH8qc&t',
      title: 'Toulky Strážovskými vrchy',
      description: 'Přes Sokolie a vodopády až na vrchol\n '
    }
    ],
    mapyLink: 'https://mapy.com/s/karohaguka',
  },
  {
    id: 10,
    image: vysadek10Image,
    title: 'Divoká Oslava v 38 °C ☀️',
    fullTitle: 'Do NPR Divoká Oslava za extrémním letním žárem',
    country: 'fi fi-cz',
    location: 'Česká Republika / Vysočina',
    description: 'Na víkendový výsadek do hlubokého kaňonu řeky Oslavy jsme vyrazili z obce Sedlec. Vyhlídky na nekonečné obzory, divoká údolí a historické zříceniny nás přivítaly v plném letním proudu. NPR Divoká Oslava ukázala svou drsnou, ale nádhernou tvář, která prověřila naši připravenost na extrémní teploty. \n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Celý víkend nás provázelo neúprosné slunečné počasí a tropické teploty, které atakovaly hranici 38 stupňů ve stínu. Tento extrém zásadně ovlivnil celou naši taktiku – tentokrát jsme vůbec nevařili a vsadili na předem připravené zásoby z domova. Ani noční pokles teploty na 25 stupňů nám však nezabránil v tom, abychom se v srdci přírody skvěle vyspali a nabrali síly na další den.\n',

    fullInformation: [
      {
        title: 'Vyhlídky, vodopády a lovecký zámeček',
        description: 'Tato lokalita je doslova přeplněná přírodními a historickými unikáty. Hned po prvním kilometru nás okouzlilo rozcestí U Glorietu s dechberoucí Vyhlídkou na nekonečno, odkud se o kousek dál tyčí nádherný novogotický altán Gloriet z let 1829–1830. Výjimečným místem byly také Vodopády Na Kotlíku, které nám posloužily jako klíčový bod pro doplnění vody, a empirový lovecký zámeček na Vlčím kopci.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Vyhlídku na nekonečno (420 m n. m.)</b>',
          '<b>Novogotický altán Gloriet (422 m n. m.)</b>',
          '<b>Skalní útvar Jinošovice s výhledem na Oslavku</b>',
          '<b>Vodopády Na Kotlíku – doplnění vody</b>',
          '<b>Lovecký zámeček Vlčí kopec (400 m n. m.)</b>',
          '<b>Senoradský mlýn (268 m n. m.)</b>',
          '<b>Vyhlídku nad rozcestím Pod Pastýřkou (339 m n. m.)</b>',
          '<b>Zříceninu hradu Lamberk (329 m n. m.)</b>',
          '<b>Zříceninu Sedleckého hradu se třemi kříži (352 m n. m.)</b>',
        ],
        footer: 'Míst, která stojí za návštěvu, je v této lokalitě nepřeberné množství.'
      },
      {
        title: 'Výzvy na trase a stíhací jízda kaňonem',
        description: 'Trasa v tomto horku nebyla vůbec zadarmo. První den končil stíhací jízdou až na mé oblíbené a pravidelně navštěvované místo na spaní, kterému říkám „Balkónek“. Druhý den ráno jsme po sbalení ležení doslova seběhli k Senoradskému mlýnu a podél toku řeky zahájili další rychlý přesun proti proudu po červené turistické značce skrz chatovou oblast a obávané „Údolí žízně“, kde nás naštěstí zachránily dvě funkční pumpy.\n'
      },
      {
        title: 'Historické zastávky a brodění divoké řeky',
        description: 'Kromě skalních vyhlídek a kamenných moří jsme objevovali i stopy historie. Monumentální zřícenina hradu Lamberk nám nabídla několik úchvatných výhledů do údolí. Odtud jsme sestoupili přímo k hladině Oslavky, kterou jsme bez větších obtíží přebrodili na druhý břeh. Kvůli spalujícímu žáru kolem 38 stupňů jsme sice vynechali samotnou prohlídku zříceniny Sedleckého hradu a prohlédli si jen jeho vztyčené tři kříže opředené pověstí, ale závěrečné „smrtelné“ stoupání zpět k Vyhlídce na nekonečno vytvořilo za celým vandrem opravdu důstojnou a fyzicky náročnou tečku.'
      },
      {
        title: 'Shrnutí',
        description: 'Víkendový výsadek v NPR Divoká Oslava byl nabitý zážitky od začátku až do konce. Je to lokalita pro všechny milovníky divokých říčních údolí, skalních vyhlídek a historie skryté v lesích. I když tě v létě prověří extrémní teploty, náročné profily tratě nebo strmá stoupání na závěr, každý metr cesty stojí za to. Pokud hledáš místo, kde se snoubí trocha dobrodružství s estetickou krásou moravské přírody, údolí Oslavy je jasnou volbou. Rozhodně doporučuji toto magické místo navštívit také na podzim, kdy celá rezervace hraje neuvěřitelnými barvami.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '21,75 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Lehká' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '536 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '440 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '280 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=Z52UZIqXp2g',
      title: 'Kolem Oslavky v extrémním horku',
      description: 'Závěrem přes Údolí velké žízně\n '
    }
    ],
    mapyLink: 'https://mapy.com/s/harovapuda',
  },
  {
    id: 11,
    image: vysadek11Image,
    title: 'Vizovická vrchovina',
    fullTitle: 'Spousta hezkých výhledů',
    country: 'fi fi-cz',
    location: 'Česká Republika / Valašsko',
    description: 'Na dvoudenní vandr do Vizovické vrchoviny jsme vyrazili z klidné obce Pozlovice. Kopce nad Luhačovicemi nás přivítaly nádhernou hřebenovou trasou, skrytými lesními zajímavostmi a dechberoucími výhledy, které patří k tomu nejlepšímu, co tato malebná moravská oblast nabízí.\n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Zpočátku nás provázelo velmi proměnlivé počasí a hned několikrát nám na chvíli lehce sprchlo. Nicméně ke konci prvního dne se mraky protrhaly a ukázalo se sluníčko, které s námi vydrželo až do samotného závěru dne druhého. Noc v hamakách byla svěží, teplota klesla na 13,4 stupně, ale v doprovodu intenzivního ptačího koncertu to byla naprostá pohoda.\n',

    fullInformation: [
      {
        title: 'Ticho, zpěv ptáků, slunce a výhledy do dálky',
        description: 'Vizovická vrchovina je doslova přeplněná kouzelnými místy. Hned první den nás díky skvělé viditelnosti ohromila spousta dalekých výhledů. Mezi nejvýraznější body patřil vrchol Komonec, kde jsme zkontrolovali tamní lesní bar a trochu se odreagovali na houpačce. Skutečným klenotem trasy je však vrchol Bába s posezením a ukrytou šachovnicí. Na závěr dne nás pak nadchla návštěva nedalekého skalního útvaru Mlčačky.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Vrchol Komonec (672 m) s lesním barem a houpačkou</b>',
          '<b>Vrchol Bába (636 m) s lesním šachovým stolkem</b>',
          '<b>Skalní útvar Mlčačky (451 m)</b>',
          '<b>Zříceninu hradu Starý Světlov (605 m)</b>',
          '<b>Lesní studánku Sojsínka (535 m)</b>',
          '<b>Naučnou stezku Ekopark Starý Světlov</b>',
          '<b>Minerální pramen Studánka Sirčena (374 m)</b>',
        ],
        footer: 'Míst, která stojí za návštěvu, je v této lokalitě nepřeberné množství.'
      },
      {
        title: 'Výzvy na cestě a nečekané změny',
        description: 'Trasa nebyla úplně zadarmo a občas nás donutila improvizovat. Původně jsme plánovali přespat na stejném místě jako minulý rok, ale realita nás překvapila – prostor byl čerstvě vykácený a zem pokrytá hromadou větví. Museli jsme se proto posunout o kousek dál, kde jsme nakonec úspěšně natáhli hamaky a připravili zaslouženou večeři. Skutečnou odměnou za celodenní chůzi byl pak večerní relax v síti za neutichajícího zpěvu ptáků, což řadím k vrcholům celého dne.\n'
      },
      {
        title: 'Historické a zážitkové zastávky na hřebeni',
        description: 'Druhý den ráno jsme odstartovali kávou a snídaní šampionů, po které nás čekala cesta zpět přes zříceninu hradu Starý Světlov, která se postupně a velmi pěkně opravuje. Následný sestup dolů vedl kolem studánky Sojsínka až na luxusní naučnou stezku Ekopark Starý Světlov. Ta je plná originálních dřevěných figurek zvířat a herních prvků, takže ji vřele doporučujeme i rodinám s dětmi. Na úplný závěr putování jsme ochutnali minerální pramen Sirčena – jeho silně sirná voda je však zážitkem jen pro opravdu silné povahy.'
      },
      {
        title: 'Shrnutí',
        description: 'Víkend ve Vizovické vrchovině, který byl nabitý zážitky od začátku až do konce. Je to lokalita pro všechny milovníky dalekých výhledů, pohody v hamakách a čisté, klidné přírody. I když tě občas potká přeháňka nebo musíš narychlo měnit místo na spaní, každý metr cesty stojí za to. Pokud hledáš místo, kde se snoubí trocha dobrodružství s relaxací a zajímavými zastávkami, kopce nad Luhačovicemi jsou jasnou volbou. Rozhodně doporučujeme neskončit jen ve městě u kolonády, ale vystoupat na okolní hřebeny – neprohloupíš.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '12,65 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Lehká' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '556 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '680 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '340 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=9zp-ScmExCM&t',
      title: 'Vandr nad Luhačovicemi: Od proměnlivého počasí 🌦️ až po luxusní Ekopark 🌳',
      description: 'Vyráželi jsme z Pozlovic po červené turistické značce směrem do kopců nad Luhačovicemi.☀️\n '
    }
    ],
    mapyLink: 'https://mapy.com/s/hevalacuvo',
  },
  {
    id: 12,
    image: vysadek12Image,
    title: 'Adrenalinový den v Tatrách 🏔️',
    fullTitle: 'Polévka na „Téryho chatě“, plesa a řetězy',
    country: 'fi fi-sk',
    location: 'Slovenská Republika / Vysoké Tatry',
    description: 'Na náročný celodenní výsadek do samého srdce Vysokých Tater jsme vyrazili ze Starého Smokovce. Vidina monumentálních žulových štítů, průzračných ledovcových ples a adrenalinového přechodu obávaného sedla nás přivítala v plném horském proudu. Ikonická trasa přes dvě skalní doliny prověřila naši fyzickou kondici i připravenost na strmá stoupání na řetězech. \n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Celým dnem nás provázelo střídavé horské počasí s polojasnou oblohou a příjemnou viditelností, i když se neobvykle často hlásil o slovo vítr. Zatímco dole v údolí se teplota pohybovala kolem příjemných 16 stupňů, nahoře na hřebenech a v sedle klesala až k 6 stupňům. Sem tam nás sice potkala drobná přeháňka a vítr byl na otevřených úsecích neúprosný, ale celkově nám Tatry ukázaly svou přívětivou tvář bez větších bouřkových komplikací.\n',

    fullInformation: [
      {
        title: 'Vodopády, horské chaty a ledovcová plesa',
        description: 'Tato trasa je doslova nabitá přírodními kaskádami, horskými chatami a průzračnými plesy. Hned na začátku nás okouzlila fascinující kaskáda Vodopádů Studeného potoka v záplavě vydatné vody. Klíčovou zastávkou byla Téryho chata ve výšce 2 015 m n. m., kde jsme doplnili síly vynikající česnečkou a nechybělo ani zasloužené pivo. Úchvatná byla také soustava Spišských a Starolesnianskych ples, jejichž hladiny lemovaly naši cestu skrz Velkou a Malou Studenou dolinu.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Pozemní lanovku a Hrebienok (1 285 m n. m.)</b>',
          '<b>Dlhý vodopád Studeného potoka (1 191 m n. m.)</b>',
          '<b>Veľký vodopád (1 229 m n. m.)</b>',
          '<b>Malý vodopád (1 257 m n. m.)</b>',
          '<b>Rainerovu chatu (1 301 m n. m.)</b>',
          '<b>Obrovský vodopád (1 360 m n. m.)</b>',
          '<b>Zamkovského chatu (1 475 m n. m.)</b>',
          '<b>Téryho chatu (2 015 m n. m.) – zasloužené občerstvení</b>',
          '<b>Spišská plesa (přes 2 000 m n. m.)</b>',
          '<b>Priečne sedlo (2 352 m n. m.) – jištěné úseky</b>',
          '<b>Prostredné Sivé pleso (2 013 m n. m.)</b>',
          '<b>Starolesnianské pleso (1 988 m n. m.)</b>',
          '<b>Vyšné Sesterské pleso (1 974 m n. m.)</b>',
          '<b>Zbojnickou chatu (1 960 m n. m.)</b>',
        ],
        footer: 'Míst s dechberoucími výhledy je na tomto okruhu nespočet.'
      },
      {
        title: 'Výzvy na trase a cesta na Téryho chatu',
        description: 'Trasa s parametry 23 km a 1 533 metry převýšení nebyla vůbec zadarmo. Po úvodním rozehřátí podél pozemní lanovky na Hrebienok a kolem kaskád vodopádů následovala ostrá stíhací jízda po zelené značce nahoru přes Zamkovského chatu až na Téryho chatu. Fyzicky náročný výstup nás dokonale prověřil a zpotil, ale horká polévka a odpočinek v chladivém prostředí chaty nám vrátily potřebnou energii před hlavní výzvou dne.\n'
      },
      {
        title: 'Adrenalin na řetězech',
        description: 'Největší zkouška přišla při výstupu ze Spišských ples do Priečneho sedla (2 352 m n. m.). Zde už nastoupil pravý vysokohorský terén – lezení po kovových žebřících, stupech a řetězech. Odměnou v sedle nám byl monumentální kruhový výhled na obě strany hřebene. Závěrečný sestup ze sedla vedl po kamenitých chodnících kolem nehostinných horských ples až k Zbojnické chatě. Odtud jsme zahájili dlouhé klesání k Rázcestí nad Rainerovou chatou a po červené značce bezpečně dokončili celodenní 10hodinový okruh zpět ve Starém Smokovci.'
      },
      {
        title: 'Shrnutí',
        description: 'Vysokohorský výsadek na Priečne sedlo přes Téryho a Zbojnickou chatu byl nabitý zážitky od prvního do posledního metru. Je to trasa pro zkušenější turisty, kteří se nebojí náročných profilů, expozice na řetězech a pořádné porce nastoupaných výškových metrů. Přestože tě prověří studený horský vítr a náročný kamenitý terén, odměna v podobě divokých vodopádů, horských ples a neopakovatelných výhledů z hřebenů Tater za každou kapku potu rozhodně stojí. Tato klasika zůstává jedním z nejkrásnějších a nejrozmanitějších okruhů, které lze ve Vysokých Tatrách absolvovat.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '23,08 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Náročná' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '1533 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '2305 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '1029 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=AUW4Gz_8b4E&t',
      title: 'Adrenalinový den v Tatrách:',
      description: 'Polévka na „Téryho chatě“, plesa a řetězy\n '
    }
    ],
    mapyLink: 'https://mapy.com/s/cucahumaho',
  },
  {
    id: 13,
    stats: { place: 'Kriváň' },
    image: vysadek13Image,
    title: 'Ikonický vrchol Tater - Kriváň 🏔️',
    fullTitle: 'Přípitek na vrcholu',
    country: 'fi fi-sk',
    location: 'Slovenská Republika / Vysoké Tatry',
    description: 'Na celodenní vysokohorský výsadek k jednoznačnému symbolu Vysokých Tater jsme vyrazili kousek od rozcestí Jambrichovo. Vidina dobytí jednoho z nejvyšších a nejvýraznějších vrcholů Vysokých Tater nás přivítala v plném horském proudu. Ikonická trasa přes mírně zarostlé chodníky, horská plesa a strmý kamenitý žlab prověřila naši fyzickou kondici i odhodlání při závěrečném stoupání. \n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Tento den nabídnul vůbec nejteplejší počasí z celého týdne. Teploty v údolí šplhaly vysoko nad průměr a provázelo nás polojasno, což si vyžádalo poctivý pitný režim. Na hřebenech a samotném vrcholu Kriváně se k tomu přidal poměrně silný a chladný vítr. Předpovídané bouřky s krupobitím se nám naštěstí vyhnuly, a tak jsme celý náročný výstup zvládli za sucha a bez komplikací.\n',

    fullInformation: [
      {
        title: 'Prameny, horská plesa a symbolický vrchol',
        description: 'Tato trasa nabízí nádhernou kombinaci klidných lesních pasáží i nehostinného vysokohorského terénu. Hned v úvodu nás okouzlilo tiché Nižné Rakytovské pliesko, odkud se nám naskytl první dechberoucí pohled na náš cílový vrchol. Cestou jsme překračovali dřevěné lávky přes vznikající řeku Biely Váh a prošli jsme i kousek od známého Jamského plesa. Absolutním vyvrcholením byl pak samotný vrchol Kriváně s cyrilometodějským křížem.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Naučný chodník Rakytovské plieska</b>',
          '<b>Nižné Rakytovské pliesko (1 311 m n. m.)</b>',
          '<b>Lávky přes Vznik rieky Biely Váh</b>',
          '<b>Jamské pleso (1 448 m n. m.)</b>',
          '<b>Rázcestie v Krivánskom žľabe (2 120 m n. m.)</b>',
          '<b>Malý Kriváň (2 334 m n. m.)</b>',
          '<b>Kriváň (2 494 m n. m.) – vrcholový přípitek a oběd</b>',
          '<b>Rázcestie Jambrichovo (1 215 m n. m.)</b>',
        ],
        footer: 'Míst s dechberoucími výhledy je na tomto okruhu nespočet.'
      },
      {
        title: 'Výzvy na trase a stoupání Krivánským žlabem',
        description: 'Trasa s parametry 17,5 km a 1 385 metry převýšení nebyla ani v nejmenším zadarmo. Po úvodním průchodu po zarostlých chodnících a přeinstalovaných lávkách nastoupilo ostré a nekonečné stoupání po kamenných blokách přes Krivánsky žľab na Malý Kriváň. Závěrečný úsek na hlavní vrchol vyžadoval soustředění a jistý krok v suťovém terénu, ale zasloužený odpočinek na samotném vrcholu za to stál.\n'
      },
      {
        title: 'Přípitek na vrcholu a sestup k prameni Váhu',
        description: 'Na samotném vrcholku ve výšce 2 494 m n. m. jsme si s Nikčou symbolicky připili na zdolání nejvyššího bodu našeho týdenního putování po Tatrách a užili si oběd složený z poctivých slovenských surovin. Přestože byl vrchol poměrně hojně navštívený dalšími turisty, atmosféra byla skvělá. Sestup vedl stejnou trasou až k rozcestí Jambrichovo, kde jsme odbočili po zelené značce a kolem lávek u prameniště Bieleho Váhu bezpečně po 8 hodinách dokončili celý okruh.'
      },
      {
        title: 'Shrnutí',
        description: 'Výstup na Kriváň je absolutní povinností pro každého milovníka vysokohorské turistiky. Nabízí neopakovatelné výhledy na Liptov i okolní štíty Tater, krásná zastavení u horských ples a nefalšovanou horskou výzvu. Přestože závěrečný sestup dá tradičně zabrat kolenům a nohám, pocit ze zdolání tohoto ikonického vrcholu veškerou únavu okamžitě vymaže.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '17,59 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Náročná' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '1385 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '2494 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '1227 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=nYJFi0Wr2-4',
      title: 'Výstup na Kriváň (2 494 m)',
      description: '🥂 Přípitek na nejvyšším vrcholu týdne! \n '
    },],
    mapyLink: 'https://mapy.com/s/juhugoranu',
  },
  {
    id: 14,
    image: vysadek14Image,
    title: 'Ticho, skály a plné kapsy hub 🌲',
    fullTitle: 'Podzimní výsadek do Jeseníků 🍁',
    country: 'fi fi-cz',
    location: 'Česká Republika / Hrubý Jeseník',
    description: 'Na dvoudenní jesenický výsadek po méně známé a lidmi nezaplněné hřebenovce jsme vyrazili přímo z Vrbna pod Pradědem. Vidina objevování skalnatých vrcholů, sběru hub i bivaku na jednom z nejhezčích výhledových míst nás přivítala hned na startu prvním pořádně ostrým stoupáním. Ikonická trasa plná kamenných útvarů, rozlehlých borůvčat a lesních chodníků prověřila naši fyzickou kondici i houbařské štěstí. \n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Akce nás přivítala příjemným podzimním počasím s polojasnou oblohou a teplotami kolem 17 °C, které v noci klesly k hranici 10 °C. Až na pár drobných výjimek panovalo večer i během noci absolutní bezvětří a dokonalé horské ticho. Přestože probíhala jelení říje, noc pod hvězdami proběhla v úplném klidu, ale bohužel bez jediného zatroubení.\n',

    fullInformation: [
      {
        title: 'Skály, houbaření a výhled na Praděd',
        description: 'Tato trasa nabízí nádhernou kombinaci divokých skalních hřebenů i tichých lesních zákoutí. Hned po úvodním výstupu na Zámeckou horu s malou dřevěnou rozhlednou nás cesta vedla dál k Pytláckým kamenům. Tady se osvědčila houbařská taktika rozdělit se – Nikča po chvíli dorazila s váčkem plným hub a dramatickou historkou z terénu. Následoval skalnatý Žárový vrch s výhledem na Praděd a bivak na nedaleké Lyře. Druhý den nás čekala snídaně na skalní vyhlídce a objevování Rolandova kamene i skalního města.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Zámecká hora (854 m n. m.) – malá rozhledna na hezkém místě</b>',
          '<b>Pytlácké kameny (1 027 m n. m.)</b>',
          '<b>Žárový vrch (1 101 m n. m.) – monumentální šutr se super výhledem na Praděd</b>',
          '<b>Pytlácká skála (1 008 m n. m.)</b>',
          '<b>Sedlová chata (950 m n. m.) & Studánka U Sedlové boudy (953 m n. m.)</b>',
          '<b>Vrchol Lyra (1 092 m n. m.) – nocleh v hamakách a ranní snídaně na vyhlídce</b>',
          '<b>Rolandův kámen (937 m n. m.)</b>',
          '<b>Přístřešek Franze Ludwiga (782 m n. m.) – zápis do návštěvní knihy</b>',
          '<b>Ludvíkovské skalní město (670 m n. m.)</b>',
        ],
        footer: 'Míst s dechberoucími výhledy je na tomto okruhu nespočet.'
      },
      {
        title: 'Výzvy na trase a hřebenové stoupání',
        description: 'Dvoudenní okruh s parametry 22 km a 1 068 metry převýšení nedal nic zadarmo. Hned na začátku nás prověřil prudký výstup na Zámeckou horu a po překonání Pytláckých kamenů nás čekal krátký, ale velmi intenzivní výšvih z odchytové Sedlové chaty k vrcholu Lyra. Hledání ideálního místa na bivak i navigování po neznámých skalních odbočkách vyžadovalo soustředění, ale odměna v podobě večerního klidu za to rozhodně stála.\n'
      },
      {
        title: 'Smaženice u hamak a vánočka na vyhlídce',
        description: 'Po úspěšném pověšení hamak kousek pod vrcholem Lyra jsme z bohatého houbařského úlovku uvařili výbornou večerní smaženici. Absolutním vyvrcholením akce pak byla ranní snídaně na skalní vyhlídce – čerstvé kafe, vánočka s máslem a borůvky nasbírané přímo na místě. Pohodová atmosféra nás prostě provázela celým víkendem.'
      },
      {
        title: 'Shrnutí',
        description: 'Tento zářijový výsadek z Vrbna pod Pradědem je skvělou volbou pro každého, kdo hledá klidnější tvář Jeseníků bez masového turismu. Nabízí neopakovatelné výhledy, skalní zákoutí i bohaté borůvkové a houbařské úlovky. Přestože tělo po 22 kilometrech a tisíci nastoupaných metrech cítí únavu, atmosféra podzimního lesa a nocleh pod širým nebem ji okamžitě vynahradí.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '22 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Střední' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '1068 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '1105 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '565 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=SlIy1uj7sEM',
      title: 'Smaženice na hřebeni Jeseníků!',
      description: 'Vandr plný skal a zážitků! 🧗‍♂️ \n '
    },],
    mapyLink: 'https://mapy.com/s/gagabuhoba',
  },
  {
    id: 15,
    image: vysadek15Image,
    title: 'Podzimní výšlap Moravským krasem 💪',
    fullTitle: '50 km, jeskyně, houbařský úlovek a lesní bar 🍁',
    country: 'fi fi-cz',
    location: 'Česká Republika / Jižní Morava',
    description: 'Na celodenní podzimní pochod napříč zvlněnou a jeskyněmi protkanou krajinou jsme vyrazili z Adamova. Vidina pokoření naší každoroční padesátikilometrové výzvy skrz CHKO Moravský kras nás přivítala v plné síle a s obrovským nadšením. Ikonická trasa přes malebné louky, zalesněná údolí, náročné stoupání i volně přístupné jeskyně prověřila naši fyzickou kondici i odhodlání při závěrečném nočním dojezdu. \n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Tento den nabídnul doslova pohádkové podzimní podmínky. Ráno nás sice přivítalo chladnými 6 °C, ale v průběhu dne se teplota vyšplhala až na úctyhodných 23 °C, což si na sluncem zalitých polních cestách vyžádalo poctivý pitný režim. Ke večeru pak teplota příjemně klesla ke 13 °C. Celý náročný přechod jsme tak zvládli za sucha, bez kapky deště a v kulisách nádherně zbarveného podzimního lesa.\n',

    fullInformation: [
      {
        title: 'Jeskyně, architektura a pravý houbařský rajón',
        description: 'Tato trasa nabízí nádhernou kombinaci hlubokých krasových kaňonů, historických památek i ikonických vyhlídek. Hned v úvodu nás potěšil pohled do Arboreta Řícmanice a odpočinek na parkové Konůpkově louce, kterou jsme oslavili první desítku v nohách. Cestou jsme obdivovali barokní Poutní kostel ve Křtinách, nejvyšší stavbu na Moravě – vysílač Kojál – i historický Větrný mlýn v Rudici. Absolutním vyvrcholením byl pak závěrečný průchod tajemnými jeskyněmi za stmívání a zastávka v komunitním lesním baru.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Arboretum Řícmanice (349 m n. m.)</b>',
          '<b>Konůpkova louka (355 m n. m.)</b>',
          '<b>Farské pole (450 m n. m.)</b>',
          '<b>Poutní kostel Jména Panny Marie a Výletní cukrárna ve Křtinách (411 m n. m.)</b>',
          '<b>Louky u Podomského potoka (490 m n. m.) – houbařský úlovek dne</b>',
          '<b>Vysílač Brno - Kojál (600 m n. m.) – polovina trasy a nejvyšší stavba Moravy</b>',
          '<b>Větrný mlýn Rudice (514 m n. m.) & Studánka Klostermannova (527 m n. m.)</b>',
          '<b>Jeskyně Kostelík (329 m n. m.), Býčí skála (322 m n. m.) a Jeskyně Jáchymka (316 m n. m.)</b>',
          '<b>Lesní bar U poustevníka Jáchyma (291 m n. m.) & Stará huť u Adamova (285 m n. m.)</b>',
        ],
        footer: 'Míst s neopakovatelnou atmosférou a přírodními úkazy je na tomto okruhu nespočet.'
      },
      {
        title: 'Výzvy na trase a křtinské stoupání',
        description: 'Trasa s parametry 51,75 km a 1 096 metry převýšení nebyla ani v nejmenším zadarmo. Jednoznačně nejnáročnějším úsekem byl kopec ve Křtinách přímo za Výletní cukrárnou, kde jsme po červené značce museli na pouhém jednom kilometru překonat 100 výškových metrů. Další prověrkou byla navigace v úseku za Habrůvkou, kde se nám však díky minutí odbočky podařilo najít skvělou a malebnou zkratku panenskou přírodou.\n'
      },
      {
        title: 'Úlovek dne a chmelený cider za odměnu',
        description: 'Cesta přes Louky u Podomského potoka a přilehlé lesy se proměnila v houbařské eldorádo. Nikčin houbařský radar jel na plný výkon a odměnou byl ukázkový pravák – největší úlovek dne. V závěru trasy, po průchodu impozantními jeskyněmi Kostelík a Jáchymka, jsme si v Lesním baru U poustevníka Jáchyma dopřáli zaslouženou odměnu v podobě speciálního chmeleného cideru. Závěrečná stíhací jízda podél Křtinského potoka za tmy nás pak bezpečně přivedla zpět do cesty v Adamově.'
      },
      {
        title: 'Shrnutí',
        description: 'Přechod Moravského krasu v délce přes 50 km je poctivá prověrka vytrvalosti, která ale nabízí to nejlepší z místní přírody. Od sladké zastávky v cukrárně přes monumentální Kojál až po romantické průchozí jeskyně a lesní bar. Přestože závěrečné kilometry dají nohám a kloubům pořádně zabrat, skvělá atmosféra a pocit ze zdolání této podzimní výzvy veškerou únavu okamžitě vymažou.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '51,7 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Náročná' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '1096 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '600 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '239 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://youtu.be/V1fimH-vmJI',
      title: 'Padesátka 2026 🥾',
      description: 'Zkouška naší vytrvalosti a odolnosti 💪️ \n '
    },],
    mapyLink: 'https://mapy.com/s/mogupetulo',
  },
  {
    id: 16,
    shortText: 'Zlaté hory na podzim. Historické štoly ze 16. století, Černé jezero, vyhlídky a houbařské žně.',
    image: vysadek16Image,
    title: 'Štoly, mlha a houbařský ráj ⛏️',
    fullTitle: 'Invaze hub ve Zlatých horách',
    country: 'fi fi-cz',
    location: 'Česká Republika / Severní Morava',
    description: 'Na dvoudenní víkendový výsadek do Zlatých hor jsme vyrazili přímo ze Zlatých hor barevnou podzimní přírodou. Vidina objevování historických štol, sběru hub i bivaku na tichém místě nás přivítala po návštěvě Černého jezera prvním pořádně prudkým stoupáním. Ikonická trasa plná historických důlních děl ze 16. století, skalních vyhlídek a houbařských žní prověřila naši fyzickou kondici i kulinářské dovednosti přímo v lese. \n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Akce nás přivítala příjemným podzimním počasím s denními teplotami kolem 16 °C, které v noci klesly k hranici 6 °C. První den panovala pohoda a klid, nad ránem se však do lesa opřela hustá, tajemná mlha. Přestože probíhal podzimní chlad, noc v hamakách proběhla v úplném tichu a klidu, i když jsme si ve vší té pohodě zapomněli nad hlavy natáhnout celty.\n',

    fullInformation: [
      {
        title: 'Štoly, houbařský ráj a tajemná mlha',
        description: 'Tato trasa nabízí nádhernou kombinaci tajemné historie těžby zlata i tichých podzimních zákoutí. Hned po úvodním prozkoumání Černého jezera a prudkém výstupu na Táborské skály nás cesta vedla dál k unikátním historickým důlním dílům. Nikčina houbařská taktika a zapnutý radar na hříbky fungoval na jedničku – po celé trase nám doslova skákaly pod nohy obrovské kozáky i praváky. Následovaly fascinující štoly, jámy a přechod přes Příčný vrch. Druhý den nás čekala magická atmosférická mlha, která z lesní turistiky vytvořila nezapomenutelný zážitek.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Přírodní památka Černé jezero (550 m n. m.) – dvě nádrže, z nichž jedna skrývá kouzelnou atmosféru</b>',
          '<b>Táborské skály (910 m n. m.) – odlesněný kopec s hezkým výhledem</b>',
          '<b>Bezejmenná Vyhlídka (919 m n. m.) – zajímavé místo se zábradlím a vrzající brankou</b>',
          '<b>Bývalá Olověná štola (925 m n. m.) & zlaté štoly ze 16. století</b>',
          '<b>Důlní propadlina Langepinge (939 m n. m.) & Bývalá jáma Kunstschacht (911 m n. m.)</b>',
          '<b>Velké pinky (929 m n. m.) – pozůstatky rozsáhlé historické těžby</b>',
          '<b>Příčný vrch (975 m n. m.) – nejvyšší bod na trase</b>',
          '<b>Hornické skály (914 m n. m. a 904 m n. m.) – vyhlídkové místo a houbařský rajón</b>',
          '<b>Studánka Nad Mírem (725 m n. m.) – parádní studánka (10 bodů z 10!)</b>',
          '<b>Přístřešek Svatá Anna (610 m n. m.)</b>',
          '<b>Zřícenina hradu Edelštejn (679 m n. m.) – zbytky zdiva a dochovaný hradní příkop</b>',
        ],
        footer: 'Míst s historickým duchem i dechberoucí atmosférou je na tomto okruhu nespočet.'
      },
      {
        title: 'Výzvy na trase a stoupání po štolách',
        description: 'Trasa přes nejvyšší partie Zlatohorské vrchoviny nedala nic zadarmo. Hned v první části nás prověřilo prudké stoupání k Táborským skálám, po kterém následovalo neustálé kličkování mezi historickými propadlinami a hledání ideálního místa na bivak. Navigování mlžným lesem druhý den sice zakrylo výhledy z vyhlídek, ale odměna v podobě pohádkových scenérií a absolutního ticha za to rozhodně stála.\n'
      },
      {
        title: 'Houbové kapsičky a lesní štrúdl z tortily',
        description: 'Po úspěšném pověšení hamak v tichém podzimním smrkovém lese jsme z bohatého houbařského úlovku uvařili výbornou večeři – pečivové kapsičky plněné směsí masa a čerstvých hub. Absolutním vyvrcholením akce pak byla ranní snídaně v mlžném lese. Nikčin vařící skill se opět předvedl v plné parádě: křupavá tortila na másle, plněná jemně nakrájenými jablky, cukrem a skořicí. Tento jednoduchý lesní štrúdl perfektně doplnil pohodovou atmosféru celého víkendu.'
      },
      {
        title: 'Shrnutí',
        description: 'Tento podzimní výsadek do Zlatých hor je skvělou volbou pro každého, kdo hledá spojení bohaté historie, tichých smrkových lesů a zálesácké pohody. Nabízí unikátní náhled do starých důlních děl, bohaté houbařské úlovky i neopakovatelnou atmosféru mlžného rána v hamace. Přestože tělo po náročném stoupání cítí únavu, večerní vaření u hamak a čerstvý horský vzduch ti všechno okamžitě vynahradí.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '19,95 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Střední' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '735 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '978 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '446 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=DZfRcXqdyuA',
      title: 'Zlaté hory ⚒️',
      description: 'Stará důlní díla a parádní lesní vaření️ \n '
    },],
    mapyLink: 'https://mapy.com/s/kalugugohe',
  },
  {
    id: 17,
    shortText: 'Podzimní výsadek z Lužné. Pískovcové labyrinty, vyhlídky na hřebenech a bivak na tichém místě.',
    image: vysadek17Image,
    title: 'Vizovické vrchy a Beskydy 🍂',
    fullTitle: 'Lačnovské a Pulčínské skály',
    country: 'fi fi-cz',
    location: 'Česká Republika / Valašsko',
    description: 'Na dvoudenní víkendový výsadek do Vizovických vrchů a Beskyd jsme vyrazili přímo z Lužné barevnou podzimní přírodou. Vidina objevování pískovcových labyrintů, vyhlídek na hřebenech i bivaku na tichém místě nás přivítala po úvodním stoupání prvním pořádně ostrým protažením noh. Ikonická trasa plná majestátních skalních útvarů, atmosférických lesů a barevného listí prověřila naši fyzickou kondici i odhodlání čelit nastupujícímu chladu přímo v terénu. \n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Akce nás přivítala proměnlivým podzimním počasím s denními teplotami kolem 5 až 6 °C, které přes noc klesly k hranici 1,8 °C. První den panovala syrová atmosféra s občasným deštěm a hustou mlhou, kterou později prorazilo slunce i druhá duha dne. Noc v hamakách na Větrné hůrce proběhla ve znamení nastupující studené fronty, ale ranní studené bezvětří s prvním slunečním svitem vytvořilo dokonalou odměnu.\n',

    fullInformation: [
      {
        title: 'Lačnovské skály, Pulčínské řetězy a podzimní barvy',
        description: 'Tato trasa nabízí nádhernou kombinaci divoké pískovcové přírody i tichých podzimních zákoutí. Po počátečním zahřátí kolem Žítkova buku a rozcestí U Oběšeného nás cesta vedla k Horním i Dolním Lačnovským skalám s unikátním pískovcovým „ementálem“. Druhý den po přechodu do CHKO Beskydy na nás čekaly vyhlášené Pulčínské skály s jednosměrným výstupem po řetězech, úzkými průrvami a skalními průchody. Celý přechod podtrhly neuvěřitelně kontrastní barvy končícího podzimu a zachovalé studánky po cestě.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Žítkův buk (660 m n. m.) – magický starý strom s neopakovatelnou atmosférou</b>',
          '<b>Horní Lačnovské skály (674 m n. m.) – majestátní pískovcové útvary s výhledem</b>',
          '<b>Prostřední Lačnovské skály (608 m n. m.) – boží místo pro hamaky s řadou stromů za sebou</b>',
          '<b>Dolní Lačnovské skály (602 m n. m.) – impozantní pískovcová stěna</b>',
          '<b>Vrchkopec (699 m n. m.) – klidné místo pro noční bivak</b>',
          '<b>Čertovy skály / Čertova skála (467 m n. m.) – menší skalní masiv po cestě</b>',
          '<b>Pulčínské skály (657 m n. m.) – národní přírodní rezervace s jednosměrným řetězovým výstupem</b>',
          '<b>Vrch Hradisko (773 m n. m.) – nejvyšší bod celého víkendového přechodu</b>',
          '<b>Dřevěná Útulňa Skaličí (704 m n. m.) – nová, čistá lesní stavba ideální na odpočinek i přespání</b>',
        ],
        footer: 'Míst s historickým duchem i dechberoucí atmosférou je na tomto okruhu nespočet.'
      },
      {
        title: 'Výzvy na trase a stoupání po skalách',
        description: 'Trasa přes hřebeny Vizovických vrchů a Beskyd nedala nic zadarmo. Hned první den prověřila naši kondici váha batohů (14 kg u Nikči a 17 kg u Defa) v kombinaci s ostrým stoupáním na hřebeny. Nejhustší výzvou byl technický výstup po řetězech na Pulčínských skalách s plnou zálesáckou náloží na zádech, kde flexibilita dostala zabrat. V závěru trasy nás navíc prověřila docházející zásoba jídla a dobrůtek před návratem k autu.\n'
      },
      {
        title: 'Snídaně šampionů a oběť lesu',
        description: 'Ranní balení hamak při 1,8 °C prověřilo naši odolnost vůči zkřehlým prstům. Snídaně se nesla v duchu rychlého doplnění energie v podobě snídaně šampionů a horké kávy. Výsadek se však neobešel bez drobné nehody, kdy Nikčino kafe nevydrželo na mechu a stalo se nedobrovolnou obětí lesu – kávová solidarita však zafungovala a o zbylý šálek jsme se bratrsky podělili.'
      },
      {
        title: 'Shrnutí',
        description: 'Tento podzimní přechod Vizovických vrchů a Pulčínských skal je perfektní volbou pro každého, kdo hledá rozmanitou lesní turistiku, skalní výstupy a čundráckou pohodu. Nabízí krásné pískovcové labyrinty, parádní rána v hamakách i neopakovatelné podzimní výhledy do krajiny. I když kopce prověří tvoje síly, syrová krása přírody v barvách podzimu ti veškerou námahu bohatě vynahradí.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '24,99 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Střední' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '1126 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '781 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '399 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://youtu.be/PmG2wnb1ev8',
      title: 'Čundr v barvách podzimu 🍂',
      description: 'Spousta skal a výhledů \n '
    },],
    mapyLink: 'https://mapy.com/s/ketoludula',
  },
  {
    id: 18,
    shortText: 'Dvoudenní zimní výsadek do Žďárských vrchů. Deset centimetrů prašanu, skalní vyhlídky a první pořádně mrazivá noc v hamakách.',
    stats: { place: 'Štarkov', nightTemp: -10.6 },
    image: vysadek18Image,
    title: 'Přes Prosíčka na Štarkov ❄️',
    fullTitle: 'Prosíčka, Smutná skála a Štarkov',
    country: 'fi fi-cz',
    location: 'Česká Republika / Vysočina',
    description: 'Na dvoudenní zimní výsadek do Žďárských vrchů jsme vyrazili z obce Javorek čerstvě zasněženou krajinou. Vidina skalních vyhlídek, první pořádně mrazivé noci v hamakách i zříceniny hradu na Štarkově nás přivítala deseti centimetry prašanu a stoupáním na Prosíčka. Trasa plná skal, zasněžených smrkových lesů a tichých míst bez jediné stopy prověřila naši fyzickou kondici i zimní výbavu. \n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Sobota nás přivítala zataženou oblohou a drobným sněžením, přestože předpověď slibovala polojasno. Na zemi leželo zhruba 10 cm čerstvého sněhu a na noc hlásili kolem −10 °C – deset centimetrů sněhu a deset pod nulou, náhoda? Skutečnost předpověď ještě překonala a ráno teploměr ukazoval −10,6 °C. Byl to náš první zimní výsadek této sezóny a hned jsme ho vzali zostra. Neděle se nám odměnila modrou oblohou, východem slunce nad zasněženou krajinou a super výhledy do všech stran, jen při ranním balení se ukázal nepříjemný vítr.\n',

    fullInformation: [
      {
        title: 'Skály, Broučci a první stopy ve sněhu',
        description: 'Tato trasa nabízí nádhernou kombinaci skalních útvarů, malebného Jimramova a tichých zimních lesů. Hned po startu v Javorku nás cesta vedla na Prosíčka, kde na vrcholu stojí skála s křížem a jedním z nejhezčích výhledů v okolí. Odtud jsme poprvé zahlédli i kopec, na kterém jsme měli večer spát. Po sestupu jsme prošli Jimramovem, kde na zdi parkuje brouk – pocta Janu Karafiátovi, autorovi Broučků, který se tu narodil. U studánky v Hoře jsme byli první, kdo ten den šlapal po žluté, a celou cestu jsme razili stopu v neporušeném sněhu. Den zakončila Smutná skála, která svému jménu dostála, a za tmy s čelovkami výstup na Pavlův kopec. Druhý den nás čekal výšlap na Štarkov se zbytky hradu a skalními útvary, kde se o skálu opírá unavený strom.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Javorek – start trasy a dřevěná socha „kluka a holky“</b>',
          '<b>Vrchol Prosíčka (748 m n. m.) – Přírodní památka Prosíčka</b>',
          '<b>Skála Prosíčka (732 m n. m.) – skalní vyhlídka s křížem a výhledem do kraje</b>',
          '<b>Jimramov – brouk na zdi na počest Jana Karafiáta a strašidelná ulice (tu necháváme objevit tobě)</b>',
          '<b>Studánka v Hoře (558 m n. m.) – studánka přímo na žluté turistické značce</b>',
          '<b>Smutná skála (637 m n. m.) – skála se smutným výhledem, jak název napovídá</b>',
          '<b>Pavlův kopec (714 m n. m.) – místo našeho bivaku s výhledem do tří stran</b>',
          '<b>Štarkov (679 m n. m.) – Přírodní památka Štarkov se zříceninou hradu a skalní branou</b>',
          '<b>Rozcestí pod Štarkovem – konec našeho víkendového výsadku</b>',
        ],
        footer: 'Míst se skalním duchem i zimní atmosférou je na tomto okruhu víc, než by člověk ve Žďárských vrších čekal.'
      },
      {
        title: 'Výzvy na trase a stoupání ve sněhu',
        description: 'Zimní trasa nedala nic zadarmo. Hned první den prověřila naši kondici váha batohů (14,5 kg u Nikči a 19,5 kg u Defa) v kombinaci s hlubším sněhem, ve kterém se šlape výrazně hůř. Po žluté jsme stoupali v nedotčeném sněhu až na Smutnou skálu a závěr dne jsme šli za tmy s čelovkami. Druhý den nás čekalo stoupání na Štarkov a hlavně sestup k rozcestí pod ním, který byl na zasněžených kamenech náročnější než samotný výstup – zvlášť bez nesmeků, které zůstaly v batohu. Na nádvoří hradu jsme se tentokrát nedostali: přístup podloubím vypadal zavalený a cesta přes hradby byla ve sněhu příliš krkolomná, takže skalní brána počká na příště. Shodli jsme se, že v zimě s plnými batohy je zhruba 10 km denně ideální maximum.\n'
      },
      {
        title: 'Jelítka na sněhu a paní ovečka',
        description: 'Po setmění a pověšení hamak jsme roztopili benzínový vařič, který je v mrazech kolem −10 °C podle nás nejspolehlivější volba. K večeři byla jelítka „na sněhu“, do poslední chvíle schovaná pod jeho vrstvou, s chlebem. Celým výsadkem nás provázel horký čaj z termosek a na cestu ovesné kokosové sušenky, které mají v zimě jednu velkou výhodu – nezmrznou. Hlavní novinkou výbavy ale byla „paní ovečka“, kus ovčí kůže. Nikča ji večer použila na sedátko, protože jí zespodu i přes péřovou sukni vždycky táhne chlad, a v noci si ji dala do hamaky k zádům. Výsledek? Žádné studění a ráno nadšený verdikt: máme spoustu moderních technologií a vychytávek, ale občas stačí prostě kus přírody. Jedinou nevýhodou je velikost, i když se dá překvapivě dobře zmuchlat a je lehká. K pohodlné noci přispěly i vyhřívané ponožky na nejnižší stupeň a láhev s vodou nahřátou od ohně.'
      },
      {
        title: 'Shrnutí',
        description: 'Tento zimní výsadek přes Prosíčka na Štarkov je skvělou volbou pro každého, kdo hledá kratší, ale atmosférickou trasu se skalními vyhlídkami, zasněženými lesy a kouskem historie. Nabízí výhledy ze skály s křížem, procházku malebným Jimramovem, zříceninu hradu na Štarkově i neopakovatelné ráno v hamace s východem slunce nad Vysočinou. A pokud chceš vidět, jak to tu vypadá v létě, mrkněte na Defovo video z této oblasti natočené před šesti lety.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '20,17 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Střední' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '883 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '748 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '490 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=aMJjSYGSCoU',
      title: 'Zimní výsadek přes Prosíčka na Štarkov ❄️',
      description: 'Skály, mráz −10,6 °C a noc v hamakách \n '
    },],
    mapyLink: 'https://mapy.com/s/nejolatefo',
  },
  {
    id: 19,
    shortText: 'Dvoudenní vánoční výsadek po hřebeni Králického Sněžníku. Půl metru sněhu, Kraličák za tmy jen pro nás a noc v hamakách, při které se ozývaly hlasy.',
    image: vysadek19Image,
    title: 'Přes Klepáč na Kraličák 🌌',
    fullTitle: 'Klepáč, Malý Sněžník a Králický Sněžník',
    country: 'fi fi-cz',
    location: 'Česká Republika / Králický Sněžník',
    description: 'Na druhý svátek vánoční jsme hodili na záda batohy a vyrazili po hřebeni přes Klepáč, Puchacz a Malý Sněžník až na Králický Sněžník. Nahoru jsme dorazili trochu neplánovaně až za tmy – a bylo to to nejlepší, co se nám mohlo stát. Celý vrchol jen pro sebe, pod námi mlha a nad hlavou hvězdy. Noc v hamakách pak přidala i trochu mystiky. \n',
    basicInformation: '<strong>Počasí na výsadku</strong> <br>' +
        'Dva dny před startem sněžilo a my se navlékli na pořádnou zimu. Místo ní nás na parkovišti čekaly dva stupně nad nulou, zataženo a „světlé šero“, jak to pojmenovala Nikča: slunce se snažilo vylézt, ale ten den mu to prostě nešlo. Ještě kilometr pod vrcholem bylo nad nulou a ze stromů kapal tající sníh. Nad mlhu jsme se dostali až těsně pod Kraličákem. Předpověď slibovala na noc −5 °C, ráno ale teploměr ukázal jen −0,9 °C. Noc byla teplá, zato pořádně mokrá: nepršelo, jen z mlhy ve smrcích kapalo tak, že to znělo jako průtrž.\n',

    fullInformation: [
      {
        title: 'Po hřebeni přes Klepáč až na Kraličák',
        description: 'Vyrazili jsme z parkoviště, kam moc lidí nejezdí, takže odpadlo hledání místa. Čerstvý sníh na začátku pěkně klouzal, a tak byl první cíl jasný: Klepáč s rozhlednou. Většina lidí došla sem a vrátila se zpátky. My jsme pokračovali dál po hřebeni a na Puchaczi už nebyla ani noha. Byli jsme tu o necelých 50 metrů výš než na Klepáči, jen abychom vzápětí všechno poctivě sešli do sedla Puchacza. Stojí tu přístřešek, kde se dá v klidu posvačit, a hlavně se tu rozhoduje kudy dál. Volba padla na Malý Sněžník: má to být kratší, ale o to ostřejší. Cestou jsme přešli Goworek s Hraničními skalami a závěr na Králický Sněžník už šli s čelovkami.\n' +
            '<br><br><strong>Po cestě jsme míjeli:</strong> <br>',
        points: [
          '<b>Klepáč (1144 m n. m.) – první vrchol dne s rozhlednou</b>',
          '<b>Puchacz (1190 m n. m.) – vrchol na hřebeni, o necelých 50 metrů vyšší než Klepáč</b>',
          '<b>Sedlo Puchacza (1106 m n. m.) – přístřešek a rozcestí, kde si vybereš trasu</b>',
          '<b>Goworek (1320 m n. m.) – Hraniční skály</b>',
          '<b>Malý Sněžník (1326 m n. m.) – značka byla někde pod sněhem, hledat jsme ji nešli</b>',
          '<b>Králický Sněžník (1423 m n. m.) – vrchol celého výsadku, tentokrát za tmy</b>',
          '<b>Pramen Moravy (1380 m n. m.) – v noci ještě fotogeničtější než ve dne</b>',
          '<b>Slůně – sloník, pro kterého sem chodí spousta lidí, vykoukl z mlhy</b>',
        ],
        footer: 'Většina lidí končí na Klepáči. To nejhezčí na nás ale čekalo až za ním.'
      },
      {
        title: 'Kraličák za tmy',
        description: 'Že na vrchol dojdeme až s čelovkami, jsme v plánu neměli. Ani jeden z nás předtím Kraličák za tmy nezažil a teď víme, že to stojí za to. Kousek pod vrcholem jsme vyšli nad mlhu, nad námi svítily hvězdy a široko daleko nikdo. To se na Kraličáku jen tak nestane. Rozhledna je potmě docela strašidelná. Praskalo a vrzalo to v ní tak, že jsme si nejdřív mysleli, že tam někdo je. Byla to jen kapající voda a konstrukce, která vydává zvuky sama od sebe. Cestou dolů jsme se zastavili u pramene Moravy a zkontrolovali, jestli Slůně pořád stojí na svém místě. Stojí.\n'
      },
      {
        title: 'Výzvy na trase a stoupání ve sněhu',
        description: 'První den se prakticky jen stoupalo, zvlášť pod Malým Sněžníkem. K tomu batohy, 19,5 kg u Defa a 14,5 kg u Nikči. Mimo vyšlapanou cestu leželo 40 až 50 centimetrů sněhu a noha v něm co chvíli ujela kousek zpátky. Jeden z nás nasadil nesmeky hned po startu, druhý vydržel až za Malý Sněžník, než ho ten „kontrolovaný pád“ přestal bavit. S nesmeky to pak šlo jako přilepené. Kdo jde v zimě s plnou polní, ať počítá s čelovkou, dny jsou krátké. Druhý den nás čekalo už jen klesání, hodinu až hodinu a půl mlžným lesem kolem dřevěné chatičky a vyřezávaného trpaslíka. Teprve při něm nám došlo, co jsme den předtím vlastně vystoupali.\n'
      },
      {
        title: 'Řízky, česnečka a hlasy v noci',
        description: 'Hamaky jsme pověsili až pod Kraličákem. K večeři byly řízky se salátem ze Štědrého dne a přípitek na nový rok. V noci to pak začalo být zajímavé. Nikče se zdálo, že kousek od nás slyší hlasy a nějakou akci. Def zase úplně jasně cítil česnečku a byl přesvědčený, že Nikča už vaří snídani. Nevařila. Místo má prostě svou sílu. Spalo se nám přesto skvěle a proti předpovědi až moc teplo: Def si v noci vypínal vyhřívané ponožky a Nikča se budila vedrem, protože její „paní ovečka“ hřála až moc. A jeden tip na závěr: láhev s horkou vodou dej do ponožky, nepálí a krásně hřeje ruce. Vodu jsme tentokrát ohřívali na lihovém vařiči.'
      },
      {
        title: 'Shrnutí',
        description: 'Zimní přechod přes Klepáč na Králický Sněžník je pořádná porce stoupání, která se ale umí odměnit. Klidný hřeben za Klepáčem, mlha pod nohama, hvězdy nad vrcholem a hromada sněhu. Doporučíme ho každému, kdo má nesmeky, čelovku a nevadí mu dorazit do cíle po setmění. Byl to náš poslední výsadek roku 2026 a líp jsme ho zakončit nemohli. A co ty, už jsi byl na Kraličáku za tmy? Dej nám vědět, jaké to bylo.'
      }
    ],
    chips: [
      { icon: 'mdi-walk', type: 'vzdalenost', text: '24 km' },
      { icon: 'mdi-arm-flex', type: 'obtiznost', text: 'Střední' },
      { icon: 'mdi-arrow-top-right', type: 'nastoupano', text: '1077 m' },
      { icon: 'mdi-elevation-rise', type: 'nejvyssi-bod', text: '1426 m n.m.' },
      { icon: 'mdi-elevation-decline', type: 'nejnizsi-bod', text: '657 m n.m.' },
    ],
    videoSectionTitle: 'Video z výsadku',
    videoLinks: [ {
      href: 'https://www.youtube.com/watch?v=JHgMOENHuEs',
      title: 'Sami na Králickém Sněžníku ❄️',
      description: 'Hvězdy nad mlhou, půl metru sněhu a řízečky k večeři \n '
    },],
    mapyLink: 'https://mapy.com/s/mafejogoda',
  },
];

export default trips;

function chipText(trip, type) {
  return trip.chips?.find(chip => chip.type === type)?.text ?? '';
}

// 'vzdalenost' => 20.17, když štítek chybí nebo v něm není číslo, vrátí null
function chipNumber(trip, type) {
  const match = chipText(trip, type).replace(/\s/g, '').replace(',', '.').match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : null;
}

// Výprava s nejvyšší hodnotou, výpravy bez údaje se přeskočí
function findTop(list, getValue) {
  return list
      .map(trip => ({ value: getValue(trip), place: trip.stats?.place }))
      .filter(item => item.value != null)
      .sort((a, b) => b.value - a.value)[0];
}

export function getTripStats(list = trips) {
  const coldest = findTop(list, trip => trip.stats?.nightTemp == null ? null : -trip.stats.nightTemp);
  return {
    count: list.length,
    distance: list.reduce((sum, trip) => sum + (chipNumber(trip, 'vzdalenost') ?? 0), 0),
    highest: findTop(list, trip => chipNumber(trip, 'nejvyssi-bod')),
    coldest: coldest && { value: -coldest.value, place: coldest.place }
  };
}

// Zkrátí text na celé slovo a přidá tři tečky
function shorten(text, max = 130) {
  const clean = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max).replace(/[\s,.–—-]+\S*$/, '') + '…';
}

// Nejnovější výpravy pro karty na úvodní stránce
export function getLatestTrips(count = 3, list = trips) {
  return [...list]
      .sort((a, b) => b.id - a.id)
      .slice(0, count)
      .map(trip => {
        const emoji = trip.title.match(/\p{Extended_Pictographic}[\p{Extended_Pictographic}\u{FE0F}\u{200D}]*\s*$/u)?.[0] ?? '';
        return {
          id: trip.id,
          emoji: emoji.trim() || '🌲',
          title: trip.title.slice(0, trip.title.length - emoji.length).trim(),
          region: (trip.location ?? '').split('/').pop().trim(),
          text: trip.shortText || shorten(trip.description ?? ''),
          distance: chipText(trip, 'vzdalenost'),
          difficulty: chipText(trip, 'obtiznost'),
          maxAltitude: chipText(trip, 'nejvyssi-bod').replace('n.m.', 'n. m.')
        };
      });
}
