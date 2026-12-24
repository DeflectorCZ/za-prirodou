<template>
  <v-container class="page">
    <!-- ÚVOD a filtr podle toho, co kdo hledá -->
    <div class="hero text-center">
      <h4 class="mb-4">Recenze výbavy</h4>
      <h5 class="mb-4">Co vydrží venku a co se vyplatí nosit?</h5>
      <p class="intro mb-6">
        Výbava, kterou jsme vzali ven a vyzkoušeli v terénu. U každé věci najdeš krátké shrnutí,
        to hlavní v bodech a video, kde ji uvidíš v akci.
      </p>

      <div class="filters" role="group" aria-label="Filtr recenzí">
        <v-chip
            v-for="filter in filters"
            :key="filter.id"
            tag="button"
            type="button"
            :prepend-icon="filter.icon"
            :color="filter.id === activeFilter ? '#7b8f3b' : '#593b15'"
            :variant="filter.id === activeFilter ? 'flat' : 'outlined'"
            :aria-pressed="filter.id === activeFilter"
            @click="activeFilter = filter.id"
        >
          {{ filter.label }}<span class="chip-count">{{ filter.count }}</span>
        </v-chip>
      </div>
    </div>

    <!-- PŘEHLED RECENZÍ -->
    <section class="reviews" aria-label="Přehled recenzí">
      <v-row>
        <v-col v-for="review in visibleReviews" :key="review.id" cols="12" sm="6" md="4">
          <v-card
              tag="button"
              type="button"
              class="review-card h-100"
              rounded="xl"
              elevation="3"
              @click="open(review)"
          >
            <div class="review-img">
              <v-img :src="review.image" :aspect-ratio="16 / 9" cover />
              <span v-if="review.id === reviews[0].id" class="badge-new">Nejnovější</span>
            </div>

            <div class="review-body">
              <div class="review-title">{{ review.title }}</div>
              <p class="review-text">{{ review.summary }}</p>
              <p class="review-foot">
                <v-icon icon="mdi-play-circle-outline" size="18" class="mr-1" />Recenze a video
              </p>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- KOMUNITA -->
    <section class="block cta text-center">
      <v-icon icon="mdi-campfire" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">Co máme vyzkoušet příště?</h4>
      <p class="intro mb-6">
        Napiš do FB skupiny <b>Deflector a Procházkáři</b>, co tě zajímá, nebo jak se některá z těchhle věcí
        osvědčila tobě. Všechno, co s sebou nosíme, najdeš ve Výbavě.
      </p>
      <div class="cta-buttons">
        <v-btn :href="links.facebook" target="_blank" rel="noopener" color="#7b8f3b" size="large" rounded="xl" prepend-icon="mdi-facebook">
          Napsat do skupiny
        </v-btn>
        <v-btn to="/vybava" color="#593b15" size="large" rounded="xl" prepend-icon="mdi-bag-personal-outline">
          Naše výbava
        </v-btn>
      </div>
    </section>

    <!-- DETAIL RECENZE: přehrávač YouTube se načte až po kliknutí na video -->
    <v-dialog v-model="dialog" max-width="820" scrollable>
      <v-card v-if="selected" class="detail" rounded="xl" role="dialog" aria-labelledby="recenze-nazev">
        <div class="detail-bar">
          <div>
            <div id="recenze-nazev" class="detail-title">{{ selected.title }}</div>
            <div class="detail-date">{{ formatDate(selected.date) }}</div>
          </div>
          <v-btn icon="mdi-close" variant="text" color="#fff" aria-label="Zavřít recenzi" @click="dialog = false" />
        </div>

        <v-card-text class="detail-body" :class="{ 'detail-body--short': selected.short }">
          <div class="player" :class="{ 'player--short': selected.short }">
            <iframe
                v-if="playing"
                :src="`https://www.youtube-nocookie.com/embed/${selected.videoId}?autoplay=1&rel=0`"
                :title="`Video: ${selected.title}`"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
            />
            <button
                v-else
                type="button"
                class="poster"
                :aria-label="`Přehrát video: ${selected.title}`"
                @click="playing = true"
            >
              <img :src="`https://i.ytimg.com/vi/${selected.videoId}/maxresdefault.jpg`" alt="">
              <v-icon icon="mdi-play-circle" size="68" class="poster-play" />
            </button>
          </div>

          <div class="detail-text">
            <div class="facts">
              <span v-for="fact in selected.facts" :key="fact">{{ fact }}</span>
            </div>

            <p v-for="paragraph in selected.text" :key="paragraph">{{ paragraph }}</p>

            <div class="detail-actions">
              <v-btn
                  :href="`https://www.youtube.com/watch?v=${selected.videoId}`"
                  target="_blank"
                  rel="noopener"
                  color="#593b15"
                  rounded="xl"
                  class="text-none"
                  prepend-icon="mdi-youtube"
              >
                Otevřít na YouTube
              </v-btn>
              <v-btn
                  v-if="selected.inGear"
                  to="/vybava"
                  color="#7b8f3b"
                  rounded="xl"
                  class="text-none"
                  prepend-icon="mdi-bag-personal-outline"
              >
                Najdeš ve Výbavě
              </v-btn>
            </div>
          </div>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
const categories = [
  { id: 'vareni', label: 'Vaření a pití', icon: 'mdi-coffee-outline' },
  { id: 'nohy', label: 'Boty a ponožky', icon: 'mdi-shoe-print' },
  { id: 'svetlo', label: 'Čelovky', icon: 'mdi-flashlight' },
  { id: 'nastroje', label: 'Nůž a pila', icon: 'mdi-hand-saw' },
  { id: 'strelba', label: 'Střelba', icon: 'mdi-target' }
]

/*
  Novou recenzi přidej NAHORU, dostane štítek "Nejnovější".
    id        krátký název bez diakritiky; přímý odkaz na recenzi je /recenze?otevrit=ID
    photo     název souboru ve složce src/assets/recenze (na pořadí souborů už nezáleží)
    videoId   část adresy YouTube za "v=" nebo za "shorts/"
    short     true, když je video na výšku
    inGear    true přidá tlačítko do Výbavy
*/
const reviews = [
  {
    id: 'cold-steel-luzon',
    title: 'Zavírák Cold Steel Luzon Large',
    category: 'nastroje',
    photo: '13-coldSteelLuzon.jpg',
    videoId: 'pt7XeDQdBiw',
    date: '2026-11-02',
    summary: 'Obří zavírák, který nosím už 4 roky. Do každé kapsy ale není.',
    facts: ['Čepel 15,2 cm', 'Tloušťka 3,5 mm', 'Celkem 34 cm', 'Zavřený 18,8 cm', 'Nerez 8Cr13MoV', 'Rukojeť GFN'],
    text: [
      'Tenhle zavírák nosím už 4 roky, hlavně na lítačku do města a na jednodenní akce. Je fakt obří: čepel má 15,2 centimetru a otevřený měří 34.',
      'Velikost je jeho kouzlo i háček. Zavřený má 18,8 centimetru a váží kolem 270 gramů, takže jestli hledáš malý nožík, o kterém v kapse nevíš, tohle není on. Ocel 8Cr13MoV patří k těm levnějším, zázraky od ní nečekej.',
      'Ve videu s ním krájím chleba, rohlík, jablko, cibuli i rajče, ořezávám dřevo a dojde i na sekání :-) Ukazuju taky, k čemu má druhou pojistku. Jestli ti takhle velký zavírák dává smysl, posuď sám.'
    ]
  },
  {
    id: 'salomon-elixir-activ',
    title: 'Boty Salomon Elixir Activ Mid GTX',
    category: 'nohy',
    photo: '14-salomonElixir.jpg',
    videoId: 'Rl9pTk53WeM',
    date: '2026-09-27',
    summary: 'Lehké a nepromokavé kotníkové boty. V terénu dostaly zabrat i pod těžkým batohem.',
    facts: ['375 g jedna bota', 'Gore-Tex', 'Drop 8 mm', 'Kotníkové'],
    text: [
      'Kotníkové trekové boty, které jsou pohodlné, lehké a nepromokavé. A ještě k tomu dobře vypadají, což se u treku úplně nevidí :-)',
      'Vzal jsem je do terénu a zajímaly mě hlavně tři věci: ostré kameny, vlhko a chůze s těžkým batohem.',
      'Počítej s tím, že Gore-Tex je v horku vždycky teplejší než bota bez membrány. Když ti do bot nateče vrchem, schnou dlouho.',
      'Jestli je to nejlepší lehká treková bota? Ve videu uvidíš, jak obstály. A v čem chodíš ty? Napiš do skupiny.'
    ]
  },
  {
    id: 'mestic-mk-90',
    title: 'Přenosný kávovar Mestic MK-90',
    category: 'vareni',
    photo: '10-MK90.jpg',
    videoId: '5HaLw5-XYQc',
    short: true,
    date: '2026-09-12',
    summary: 'Espresso na skále bez zásuvky. Bere mletou kávu i kapsle a vodu si ohřeje sám.',
    facts: ['19 barů', 'Baterie 7500 mAh', 'Nádržka 80 ml', 'Mletá káva i kapsle'],
    text: [
      'Kávovar pro toho, kdo se ani venku nechce vzdát espressa. Vestavěná baterie zvládne kávu uvařit i ohřát vodu, takže nepotřebuješ zásuvku ani vařič.',
      'Nádržka má 80 ml, tedy akorát na jednu silnou kávu. Tělo je z ABS plastu a nerezové oceli. Je štíhlý, takže se vejde do batohu, a ovládání je jednoduché.',
      'A upřímně, espresso s výhledem ze skály má úplně jiné kouzlo než doma u kuchyňského stolu.'
    ]
  },
  {
    id: 'warg-flametower',
    title: 'Vařič Warg Flametower',
    category: 'vareni',
    photo: '09-flametower.jpg',
    videoId: 'Ae4woNgT6JY',
    inGear: true,
    date: '2026-08-12',
    summary: 'Rychle uvaří vodu na kávu i jídlo a celý se složí do vlastního hrnce.',
    facts: ['Asi 600 g', 'Hrnec 1 l', 'Piezo zapalování', 'Trojnožka v balení'],
    text: [
      'Varný systém na rychlou vodu na kávu, čaj nebo dehydrované jídlo. Celý se složí do hrnce, takže se hodí na trek, víkendový bivak i delší pobyt venku.',
      'Hrnec má na dně tepelný výměník, který zkracuje dobu varu a šetří plyn. Neoprenový obal chrání před popálením a drží obsah déle teplý. Rukojeť je sklopná s aretací a poklice průhledná s pítkem.',
      'V balení je i trojnožka pod kartuši a adaptér, díky kterému na hořák postavíš i běžné nádobí. Za mě dobrý poměr ceny a výkonu.'
    ]
  },
  {
    id: 'morakniv-2000',
    title: 'Nůž Morakniv 2000',
    category: 'nastroje',
    photo: '12-morakniv2000.jpg',
    videoId: 'JIhUPpteC5s',
    inGear: true,
    date: '2026-08-09',
    summary: 'Ve výbavě ho mám spoustu let. Na jídlo, vyřezávání a běžnou práci v táboře.',
    facts: ['Čepel 109 mm', 'Tloušťka 2,5 mm', '140 g', 'Nerez 12C27'],
    text: [
      'Morakniv 2000 mám ve výbavě už spoustu let a pořád patří k mým nejoblíbenějším nožům do lesa. Žádná parádička na poličku, prostě nůž na práci.',
      'Hlavní je na něm výbrus čepele. Díky němu výborně krájí jídlo, dobře se s ním vyřezává a zvládne běžné věci kolem tábořiště.',
      'Počítej ale s tím, že čepel má jen 2,5 milimetru. Na krájení super, na páčení nebo štípání polen si vezmi něco pořádnějšího.',
      'Jestli je to nejlepší nůž do lesa za ty peníze? Mrkni na video a svůj názor napiš do skupiny :-)'
    ]
  },
  {
    id: 'prabos-greyman-high',
    title: 'Boty Prabos Greyman High',
    category: 'nohy',
    photo: '07-greymen.jpg',
    videoId: 'PMHqVtp-XEY',
    date: '2026-05-22',
    summary: 'Celokožené boty české výroby bez membrány. Dýchají a hodí se do lesa i do města.',
    facts: ['600 g', 'Bez membrány', 'Podšívka Coolmax', 'Ochrana proti propíchnutí'],
    text: [
      'Něco mezi taktickou obuví a pohodlnou outdoorovou botou na každý den. Svršek je z hydrofobní lícové kůže, která dlouho vydrží a snadno se udržuje.',
      'Membránu nemají, a to je právě výhoda: s podšívkou Coolmax dobře dýchají a rychle odvádí vlhkost, což oceníš hlavně v létě a při pohybu. Neznamená to, že hned promokneš. Kůže a všitý jazyk odolají ranní rose i dešti.',
      'Podešev Freerunner je ze dvou různě tvrdých směsí. Tlumí nárazy na asfaltu a drží i v lese a na skále. Před hřebíky a střepy chrání planžeta ZeroFear 2.0.'
    ]
  },
  {
    id: 'vodeodolne-ponozky',
    title: 'Voděodolné ponožky Synaptic Wear',
    category: 'nohy',
    photo: '06-IMG_20260413_173654.jpg',
    videoId: 'KYSo5eaWCXw',
    short: true,
    date: '2026-04-29',
    summary: 'Suché nohy v dešti, mokré trávě i sněhu. Pro mě osobně úplný gamechanger.',
    facts: ['Tři vrstvy s membránou', 'Do půli lýtek', 'Odvádí vlhkost'],
    text: [
      'Ponožky mají tři vrstvy s prodyšnou membránou, takže nohy zůstanou v suchu, ať jdeš v dešti, mokré trávě nebo sněhu.',
      'Sahají do půli lýtek, drží na místě a netlačí ani po celém dni. Odvádí vlhkost, takže je v nich noha v teple a příjemně i při chůzi.',
      'Pro mě osobně je to úplný gamechanger. S promočenými botami najednou nemusíš řešit mokré nohy.'
    ]
  },
  {
    id: 'fenix-hl45r',
    title: 'Čelovka Fenix HL45R',
    category: 'svetlo',
    photo: '01-fenixHL45R.jpg',
    videoId: 'o-6K6-LbOVQ',
    date: '2025-10-31',
    summary: 'Kompaktní čelovka s výkonem až 1000 lumenů a plynulým zaostřením.',
    facts: ['Až 1000 lumenů', 'Plynulé zaostření'],
    text: [
      'Malá, ale hodně výkonná čelovka, u které si plynule nastavíš šířku světelného kužele.',
      'Ve videu uvidíš, jak svítí v terénu, jak se přepínají režimy, kam dosvítí a jak funguje zaostření. Dojde i na ovládání, výdrž a na to, jak se hodí na bushcraft i běžné použití.'
    ]
  },
  {
    id: 'prabos-striker',
    title: 'Boty Prabos Striker Summer Mid',
    category: 'nohy',
    photo: '02-prabosStrikerSummerMid.jpg',
    videoId: 'b9qVsvSxhvU',
    inGear: true,
    date: '2025-10-10',
    summary: 'Lehké třísezónní boty, které dýchají a rychle schnou. Na bushcraft, turistiku i každý den.',
    facts: ['Třísezónní', 'Kůže a textil', 'Rychle schnou'],
    text: [
      'Zaměřil jsem se na to, jak sedí na noze, jak se chovají při delší chůzi a co zvládnou v náročnějším terénu.',
      'Jsou lehké, prodyšné a rychle schnou. Kombinace kůže a textilu drží tvar i při zátěži a podešev má dobrý záběr na suchu i ve vlhku.',
      'Ve videu uvidíš detaily konstrukce, boty v pohybu a moje dojmy z používání.'
    ]
  },
  {
    id: 'ruike-p122',
    title: 'Zavírák Ruike P122',
    category: 'nastroje',
    photo: '17-ruikeP122.jpg',
    videoId: 'ebt1JajG6ao',
    inGear: true,
    date: '2025-09-03',
    summary: 'Lehký zavírák do kapsy. Váží 76 gramů a otevřeš ho jednou rukou.',
    facts: ['Čepel 9,2 cm', 'Tloušťka 3,1 mm', 'Celkem 21,4 cm', '76 g', 'Nerez 14C28N', 'Rukojeť micarta'],
    text: [
      'Lehký zavírák od Ruike, který najdeš i v naší výbavě. Váží jen 76 gramů, takže o něm v kapse skoro nevíš.',
      'Otevřeš ho jednou rukou přes výstupek na čepeli (flipper) a otevřenou čepel drží pojistka liner lock. Rukojeť je z micarty, tedy z tkaniny a pryskyřice, a vroubkování na ní pomáhá, aby neklouzala. Na kapsu má ocelový klip.',
      'Čepel má 9,2 centimetru a je ze švédské nerezové oceli Sandvik 14C28N. Na jídlo, provázek a drobnou práci v táboře super. Na páčení nebo štípání dřeva ho ale neber, od toho jsou pevné nože.',
      'Ve videu ti ho ukážu zblízka. Nosíš radši zavírák, nebo pevný nůž? Napiš do skupiny :-)'
    ]
  },
  {
    id: 'fenix-hl12r',
    title: 'Čelovka Fenix HL12R V2.0',
    category: 'svetlo',
    photo: '08-HL12R.jpg',
    videoId: 'goLBN6TgJ3I',
    date: '2025-08-19',
    summary: 'Lehká čelovka na běh, výšlapy i kempování. Testováno Nikčou.',
    facts: ['72,5 g', 'Až 500 lumenů', 'Dosvit 125 m', 'IP66', 'Nabíjení USB-C'],
    text: [
      'Testováno Nikčou. Čelovka váží jen 72,5 gramu, takže o ní na hlavě skoro nevíš. Hodí se na noční běh, výšlapy i kempování.',
      'Má čtyři intenzity bílého světla a červenou diodu, která svítí nebo bliká a neoslní oči zvyklé na tmu. Bílé a červené světlo mají vlastní spínač. Kolik zbývá energie, ukáže čtyřdílný indikátor.',
      'Zvládne déšť, prach i pád z metru. Popruh má reflexní prvky a uvnitř silikonový proužek, takže z čela nesklouzává. Baterie má 950 mAh.'
    ]
  },
  {
    id: 'hatsan-invader',
    title: 'Vzduchovka Hatsan Invader',
    category: 'strelba',
    photo: '03-vzduchovkaHatsanInvader.jpg',
    videoId: 'o_oBdNlPRbM',
    date: '2025-04-27',
    summary: 'Robustní a výkonná vzduchovka na rekreační střelbu i trénink.',
    facts: ['Zásobník', 'Lišty Picatinny'],
    text: [
      'Zaměřil jsem se na přesnost, ergonomii, chování při rychlé střelbě a celkový pocit z používání.',
      'Invader má robustní konstrukci, vysoký výkon a pohodlné ovládání. Na lišty Picatinny přiděláš příslušenství. Díky zásobníku a dobré stabilitě se hodí na rekreační střelbu, trénink i dynamické disciplíny.',
      'Ve videu uvidíš střelbu, detaily konstrukce a moje dojmy z testování.'
    ]
  },
  {
    id: 'ruike-f186',
    title: 'Nůž Ruike F186',
    category: 'nastroje',
    photo: '04-RuikeF186.jpg',
    videoId: 'dXAip-hoiQE',
    date: '2024-11-10',
    summary: 'Spolehlivý univerzální nůž na bushcraft a do přírody.',
    facts: ['Kvalitní čepel', 'Ergonomická rukojeť'],
    text: [
      'Spolehlivý nůž s kvalitní čepelí a rukojetí, která dobře padne do ruky. Pokud hledáš jeden univerzální nůž na bushcraft a do přírody, je to dobrá volba.',
      'Ve videu ho představím a rovnou otestuju.'
    ]
  },
  {
    id: 'titanova-cutora',
    title: 'Titanová čutora SilverAnt',
    category: 'vareni',
    photo: '05-cutoraSilverAnt.jpg',
    videoId: 'S54KpBHcHPY',
    date: '2024-09-08',
    summary: 'Lehká a odolná čutora z titanu, která neovlivňuje chuť vody.',
    facts: ['100% titan', 'Široké hrdlo', 'Nekoroduje'],
    text: [
      'Zaměřil jsem se na to, co čutora vydrží, jak je praktická a jak se chová při každodenním používání venku.',
      'Je z čistého titanu, takže je lehká, hodně odolná a voda z ní nemá žádnou pachuť. Snadno se čistí a díky širokému hrdlu se dobře plní i v přírodě.',
      'Ve videu uvidíš detaily, použití v terénu a moje dojmy.'
    ]
  },
  {
    id: 'praky-ttf',
    title: 'České praky Marco Polo a Trojan',
    category: 'strelba',
    photo: '16-prakyTTF.jpg',
    videoId: 'VZCc0JNEIx8',
    date: '2024-07-30',
    summary: 'Dva české praky na sport i lov, přesné a výkonné. Menší a větší, každý sedne jiné ruce.',
    facts: ['Česká výroba', 'Typ TTF', 'Marco Polo 90 × 123 mm', 'Trojan 108 × 135 mm'],
    text: [
      'Parádní praky české výroby, přesné a výkonné. Na klacek s gumou z dětství zapomeň :-)',
      'Marco Polo je menší, Trojan větší a má širší rozteč ramen, 60 milimetrů proti 55. Oba jsou typu TTF, takže guma s kuličkou prochází mezi rameny.',
      'Hračka to ale není. Vždycky měj za cílem něco, co kuličku bezpečně zastaví, a chraň si oči.',
      'Ve videu ti ukážu oba. Který by ti sedl víc do ruky?'
    ]
  },
  {
    id: 'fenix-hm75r',
    title: 'Čelovka Fenix HM75R',
    category: 'svetlo',
    photo: '15-fenixHM75R.jpg',
    videoId: 'px-JvZShNmc',
    date: '2024-07-12',
    summary: 'Prostě špica. Silná nabíjecí čelovka, u které se Fenix vytáhl.',
    facts: ['Až 1600 lumenů', 'Dosvit 223 m', 'IP68', 'Baterie 18650', '170 g, s přídavnou baterií 321 g'],
    text: [
      'Tahle čelovka je prostě špica, Fenix se vytáhl :-D',
      'Svítí až 1600 lumeny a dosvítí 223 metrů. Krytí IP68 znamená, že jí nevadí prach ani voda. Napájí ji nabíjecí článek 18650 a jde k ní připojit i přídavná baterie na delší svícení. Samotná váží 170 gramů, s přídavnou baterií 321.',
      'Na čtení ve stanu je to zbytečně velký kalibr. Smysl dává tam, kde potřebuješ v noci opravdu vidět, do lesa, na cestu nebo na práci.',
      'Jestli po ní taky nebudeš chtít jinak, posuď podle videa.'
    ]
  },
  {
    id: 'bushcraft-pila',
    title: 'Skládací pila Outdoor Hand Saw',
    category: 'nastroje',
    photo: '11-bushcraftPila.jpg',
    videoId: 'ZXOWcHIvpiI',
    date: '2024-07-05',
    summary: 'Rámová pilka, která se složí do batohu. Použití snad na milion způsobů :-)',
    facts: ['Rámová', 'Skládací'],
    text: [
      'Skládací rámová pilka, velmi užitečná věc a za mě i dobře zkonstruovaná :-)',
      'Použití má snad na milion způsobů :-D Podívej se na video.'
    ]
  }
]

export default {
  data() {
    return {
      links: {
        facebook: 'https://www.facebook.com/groups/deflectoraprochazkari'
      },
      reviews: [],
      activeFilter: 'vse',
      dialog: false,
      selected: null,
      playing: false
    }
  },
  computed: {
    filters() {
      return [
        { id: 'vse', label: 'Vše', icon: 'mdi-star-outline', count: this.reviews.length },
        ...categories.map((category) => ({
          ...category,
          count: this.reviews.filter((review) => review.category === category.id).length
        }))
      ]
    },
    visibleReviews() {
      if (this.activeFilter === 'vse') return this.reviews
      return this.reviews.filter((review) => review.category === this.activeFilter)
    }
  },
  watch: {
    // Po zavření okna se video vypne
    dialog(isOpen) {
      if (!isOpen) this.playing = false
    }
  },
  created() {
    const photos = import.meta.glob('/src/assets/recenze/*.{jpg,jpeg,png,webp,avif}', {
      eager: true,
      import: 'default'
    })
    this.reviews = reviews.map((review) => ({
      ...review,
      image: photos[`/src/assets/recenze/${review.photo}`] ?? ''
    }))
  },
  mounted() {
    // Přímý odkaz na jednu recenzi, třeba do popisku videa
    const linked = this.reviews.find((review) => review.id === this.$route.query.otevrit)
    if (linked) this.open(linked)
  },
  methods: {
    open(review) {
      this.selected = review
      this.playing = false
      this.dialog = true
    },
    formatDate(date) {
      return new Date(date).toLocaleDateString('cs-CZ', { month: 'long', year: 'numeric' })
    }
  }
}
</script>

<style scoped>
/* Barvy webu: olivová lišta a karty, hnědé nadpisy, krémové pozadí */
.page,
.detail {
  --olive: #7b8f3b;
  --olive-dark: #5d6d2b;
  --brown: #593b15;
  --ink: #0f1a0f;
  --paper: #fffdf0;
}

.page {
  max-width: 960px;
  padding-inline: 16px;
}

.block {
  margin-top: 64px;
}

.intro {
  max-width: 640px;
  margin-inline: auto;
  line-height: 1.6;
}

/* --- Filtr --- */
.filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.chip-count {
  margin-left: 6px;
  padding: 0 7px;
  border-radius: 999px;
  background: rgba(89, 59, 21, 0.12);
  font-size: 0.75rem;
  font-weight: 700;
}

[aria-pressed='true'] .chip-count {
  background: rgba(255, 255, 255, 0.25);
}

/* --- Karta recenze --- */
.reviews {
  margin-top: 32px;
}

.review-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  background: var(--paper);
  color: var(--ink);
  text-align: left;
  transition: transform 0.2s ease;
}

.review-card:hover {
  transform: translateY(-3px);
}

.review-card:focus-visible {
  outline: 3px solid var(--brown);
  outline-offset: 2px;
}

.review-img {
  position: relative;
  background: rgba(123, 143, 59, 0.15);
}

.badge-new {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--brown);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.review-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 14px 16px 16px;
  border-top: 4px solid var(--olive);
}

.review-title {
  margin-bottom: 6px;
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.3;
}

.review-text {
  margin-bottom: 12px;
  font-size: 0.92rem;
  line-height: 1.5;
  opacity: 0.85;
}

.review-foot {
  display: flex;
  align-items: center;
  margin: auto 0 0;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--brown);
}

/* Na mobilu karta naležato, stejně jako ve Výbavě */
@media (max-width: 599px) {
  .review-card {
    flex-direction: row;
  }

  .review-img {
    flex: 0 0 122px;
  }

  .review-img :deep(.v-responsive__sizer) {
    padding-bottom: 0 !important;
  }

  .review-img :deep(.v-img) {
    height: 100%;
    min-height: 122px;
  }

  .review-body {
    padding: 12px 14px;
    border-top: 0;
    border-left: 4px solid var(--olive);
  }

  .review-text {
    margin-bottom: 8px;
  }

  .badge-new {
    top: 6px;
    left: 6px;
    padding: 2px 8px;
    font-size: 0.68rem;
  }
}

/* --- Detail recenze --- */
.detail {
  background: var(--paper);
  color: var(--ink);
}

.detail-bar {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 10px 10px 20px;
  background: var(--olive);
  color: #fff;
}

.detail-title {
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.25;
}

.detail-date {
  font-size: 0.82rem;
  opacity: 0.9;
}

.detail .detail-body {
  padding: 20px;
}

.detail-text {
  margin-top: 18px;
  font-size: 1rem;
  line-height: 1.6;
}

.detail-text p {
  margin-bottom: 12px;
}

.facts {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
}

.facts span {
  padding: 3px 11px;
  border-radius: 999px;
  background: rgba(123, 143, 59, 0.22);
  font-size: 0.85rem;
  font-weight: 700;
}

.detail-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.player {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  overflow: hidden;
  background: var(--ink);
}

.player--short {
  width: min(100%, 250px);
  margin-inline: auto;
  aspect-ratio: 9 / 16;
}

.player iframe,
.poster {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.poster {
  padding: 0;
  cursor: pointer;
  background: none;
}

.poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.poster-play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5));
  transition: transform 0.2s ease;
}

.poster:hover .poster-play {
  transform: translate(-50%, -50%) scale(1.1);
}

.poster:focus-visible {
  outline: 3px solid var(--olive);
  outline-offset: -3px;
}

/* Video na výšku má na počítači text vedle sebe */
@media (min-width: 700px) {
  .detail-body--short {
    display: grid;
    grid-template-columns: 250px 1fr;
    gap: 24px;
    align-items: start;
  }

  .detail-body--short .detail-text {
    margin-top: 0;
  }
}

/* --- Komunita --- */
.cta {
  padding: 36px 20px;
  border-radius: 24px;
  background: rgba(123, 143, 59, 0.14);
}

.cta-icon {
  color: var(--brown);
}

.cta-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

@media (prefers-reduced-motion: reduce) {
  .review-card,
  .poster-play {
    transition: none;
  }
}
</style>
