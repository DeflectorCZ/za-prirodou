<template>
  <v-container class="page">
    <!-- ÚVOD: nadpis, krátká definice a rychlé odkazy na části stránky -->
    <div class="hero text-center">
      <h4 class="mb-6">Bushcraft</h4>
      <h5 class="mb-4">Co to vlastně ten bushcraft je?</h5>

      <p class="intro mb-6">
        Bushcraft je soubor dovedností a znalostí, díky kterým v přírodě nejen přežiješ, ale můžeš v ní
        i pohodlně a <b>dlouhodoběji</b> žít s využitím <b>přírodních zdrojů</b>.
      </p>

      <nav class="jump" aria-label="Obsah stránky">
        <v-chip
            v-for="link in jumpLinks"
            :key="link.id"
            :prepend-icon="link.icon"
            color="#593b15"
            variant="outlined"
            @click="scrollTo(link.id)"
        >
          {{ link.label }}
        </v-chip>
      </nav>
    </div>

    <!-- ZAČNI TADY: hlavní video. Přehrávač YouTube se načte až po kliknutí,
         aby stránka zbytečně nestahovala stovky kB hned při otevření. -->
    <section class="featured block" aria-labelledby="zacni-tady">
      <p id="zacni-tady" class="eyebrow">
        <v-icon icon="mdi-play-circle-outline" size="18" class="mr-1" />Začni tady
      </p>

      <div class="player">
        <iframe
            v-if="playing"
            :src="`https://www.youtube-nocookie.com/embed/${featured.id}?autoplay=1&rel=0`"
            :title="featured.title"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
        />
        <button
            v-else
            type="button"
            class="poster"
            :aria-label="`Přehrát video: ${featured.title}`"
            @click="playing = true"
        >
          <img :src="`https://i.ytimg.com/vi/${featured.id}/maxresdefault.jpg`" alt="">
          <v-icon icon="mdi-play-circle" size="76" class="poster-play" />
        </button>
      </div>

      <h5 class="mt-4 mb-2">{{ featured.title }}</h5>
      <p class="featured-desc">{{ featured.description }}</p>
    </section>

    <!-- HLAVNÍ OBLASTI: šest dlaždic, ty s videem odkazují na příslušnou sekci -->
    <section id="oblasti" class="block">
      <h4 class="text-center mb-2">Hlavní oblasti bushcraftu</h4>
      <p class="lead text-center mb-6">Šest dovedností, na kterých bushcraft stojí.</p>

      <v-row>
        <v-col v-for="area in areas" :key="area.title" cols="12" sm="6" md="4">
          <v-card
              class="area-card h-100"
              :class="{ 'area-card--link': area.target || area.to }"
              rounded="xl"
              elevation="3"
              :to="area.to"
              :link="Boolean(area.target || area.to)"
              :tabindex="area.target ? 0 : undefined"
              :role="area.target ? 'link' : undefined"
              @click="area.target && scrollTo(area.target)"
              @keyup.enter="area.target && scrollTo(area.target)"
          >
            <div class="area-head">
              <v-icon :icon="area.icon" size="30" class="area-icon" />
              <span class="area-title">{{ area.title }}</span>
            </div>
            <p class="area-text">{{ area.text }}</p>
            <p v-if="area.target" class="area-foot">
              <v-icon icon="mdi-play-circle" size="18" class="mr-1" />{{ videoCountLabel(area.target) }}
            </p>
            <p v-else-if="area.to" class="area-foot">
              <v-icon icon="mdi-book-open-variant" size="18" class="mr-1" />Přečíst článek
            </p>
            <p v-else class="area-foot area-foot--muted">
              Video zatím není.
              <a :href="links.facebook" target="_blank" rel="noopener" @click.stop>Napiš, co tě zajímá</a>
            </p>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- BUSHCRAFT VS. SURVIVAL: srovnání ve dvou sloupcích -->
    <section class="block">
      <h4 class="text-center mb-6">Bushcraft vs. survival</h4>

      <v-row>
        <v-col v-for="side in comparison" :key="side.title" cols="12" sm="6">
          <v-card class="compare-card h-100" :class="side.variant" rounded="xl" elevation="3">
            <div class="compare-head">
              <v-icon :icon="side.icon" size="26" class="mr-2" />{{ side.title }}
            </div>
            <ul class="compare-list">
              <li v-for="point in side.points" :key="point">{{ point }}</li>
            </ul>
          </v-card>
        </v-col>
      </v-row>

      <p class="lead text-center mt-6">
        Dovednosti se do velké míry překrývají. Kdo má za sebou pár nocí v lese a umí rozdělat oheň,
        zvládne i nečekanou situaci s mnohem větším klidem.
      </p>
    </section>

    <!-- Zbytek stránky: videa prokládaná textem. Pořadí se mění jen v poli "blocks". -->
    <template v-for="block in blocks" :key="block.key">
      <!-- Skupina videí -->
      <section v-if="block.type === 'videos'" :id="block.group.id" class="block">
        <h4 class="text-center mb-2">
          <v-icon :icon="block.group.icon" size="28" class="mr-1 heading-icon" />{{ block.group.title }}
        </h4>
        <p class="lead text-center mb-6">{{ block.group.lead }}</p>

        <v-row justify="center">
          <v-col
              v-for="video in visibleVideos(block.group.id)"
              :key="video.id"
              cols="12"
              sm="6"
              class="d-flex justify-center"
          >
            <VideoCard :href="video.href" :title="video.title" :description="video.description" />
          </v-col>
        </v-row>

        <div v-if="videosIn(block.group.id).length > previewCount" class="text-center mt-4">
          <v-btn
              color="#593b15"
              variant="outlined"
              rounded="xl"
              :append-icon="expanded[block.group.id] ? 'mdi-chevron-up' : 'mdi-chevron-down'"
              :aria-expanded="Boolean(expanded[block.group.id])"
              @click="toggleGroup(block.group.id)"
          >
            {{ expanded[block.group.id] ? 'Zobrazit méně' : `Zobrazit další (${videosIn(block.group.id).length - previewCount})` }}
          </v-btn>
        </div>
      </section>

      <!-- Textové oddíly -->
      <section v-else class="block">
        <v-row>
          <v-col
              v-for="section in block.sections"
              :key="section.title"
              cols="12"
              :md="block.sections.length > 1 ? 6 : 12"
          >
            <div class="text-section" :class="{ 'text-section--note': section.note }">
              <h5 class="mb-3">
                <v-icon v-if="section.icon" :icon="section.icon" size="22" class="mr-1 heading-icon" />{{ section.title }}
              </h5>
              <ul>
                <li v-for="(point, idx) in section.points" :key="idx">
                  <b v-if="point.label">{{ point.label }}:</b>
                  {{ point.text }}
                  <router-link v-if="point.link" :to="point.link.to">{{ point.link.label }}</router-link>
                </li>
              </ul>
            </div>
          </v-col>
        </v-row>
      </section>
    </template>

    <!-- KOMUNITA: výzva na konec stránky -->
    <section id="komunita" class="block cta text-center">
      <v-icon icon="mdi-campfire" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">Přisedni si k ohni</h4>
      <p class="cta-text mb-6">
        Máš vlastní fintu na rozdělání ohně, závěs na kotlík nebo jinou táborovou vychytávku?
        Ukaž ji ostatním ve FB skupině <b>Deflector a Procházkáři</b>. A jestli tě videa baví,
        odebírej kanál, ať ti neuteče další.
      </p>
      <div class="cta-buttons">
        <v-btn
            :href="links.facebook"
            target="_blank"
            rel="noopener"
            color="#7b8f3b"
            size="large"
            rounded="xl"
            prepend-icon="mdi-facebook"
        >
          Přidat se do skupiny
        </v-btn>
        <v-btn
            :href="links.youtubeSubscribe"
            target="_blank"
            rel="noopener"
            color="#593b15"
            size="large"
            rounded="xl"
            prepend-icon="mdi-youtube"
        >
          Odebírat na YouTube
        </v-btn>
      </div>
    </section>
  </v-container>
</template>


<script>
import VideoCard from '@/components/VideoCard.vue'

const youtubeHref = (id) => `https://www.youtube.com/watch?v=${id}`

export default {
  components: {
    VideoCard
  },
  data() {
    return {
      playing: false,

      // Kolik videí je ve skupině vidět hned, zbytek se ukáže tlačítkem "Zobrazit další".
      previewCount: 4,
      expanded: {},

      links: {
        facebook: 'https://www.facebook.com/groups/deflectoraprochazkari',
        youtubeSubscribe: 'https://www.youtube.com/c/DeflectorBushcraft?sub_confirmation=1'
      },

      jumpLinks: [
        { id: 'oblasti', label: 'Oblasti', icon: 'mdi-view-grid-outline' },
        { id: 'ohen', label: 'Oheň', icon: 'mdi-fire' },
        { id: 'pristresek', label: 'Přístřešek', icon: 'mdi-home-roof' },
        { id: 'rezani', label: 'Vyřezávání', icon: 'mdi-knife' },
        { id: 'vyroba', label: 'Do tábora', icon: 'mdi-axe' },
        { id: 'vareni', label: 'Vaření', icon: 'mdi-pot-steam' },
        { id: 'nouze', label: 'Pro nouzi', icon: 'mdi-lifebuoy' },
        { id: 'komunita', label: 'Komunita', icon: 'mdi-account-group' }
      ],

      // Dlaždice "Hlavní oblasti". target = id sekce s videi, to = odkaz na článek, obojí prázdné = video zatím není.
      // Počet videí na dlaždici se počítá sám.
      areas: [
        {
          icon: 'mdi-fire',
          title: 'Oheň',
          text: 'Rozdělání ohně bez zápalek (křesadlo, tření), výběr troudu a podpalu, bezpečné ohniště a jeho důkladné uhašení.',
          target: 'ohen'
        },
        {
          icon: 'mdi-home-roof',
          title: 'Přístřeší',
          text: 'Stavba přístřešku z přírodních materiálů, ale i práce s plachtou (tarpem) a spaní v hamace.',
          target: 'pristresek'
        },
        {
          icon: 'mdi-water',
          title: 'Voda',
          text: 'Hledání vody a její úprava: převaření, filtrace nebo chemická dezinfekce. Bez vody to v lese dlouho nejde.',
          target: null,
          to: '/blog/05-voda'
        },
        {
          icon: 'mdi-fish',
          title: 'Potrava',
          text: 'Sběr jedlých rostlin a plodů, rybolov a vaření na ohni. Rybaření i lov mají v Česku svá pravidla a povolenky.',
          target: 'vareni'
        },
        {
          icon: 'mdi-axe',
          title: 'Nástroje',
          text: 'Bezpečná práce s nožem, sekerou a pilou, výroba nástrojů a vybavení tábora.',
          target: 'rezani'
        },
        {
          icon: 'mdi-compass-outline',
          title: 'Orientace',
          text: 'Mapa a buzola jako základ, k tomu orientace podle slunce a hvězd. Mech na kmenech jako „ukazatel severu“ spolehlivě nefunguje.',
          target: null
        }
      ],

      comparison: [
        {
          title: 'Bushcraft',
          icon: 'mdi-pine-tree',
          variant: 'compare-card--bushcraft',
          points: [
            'Dobrovolný a dlouhodobější pobyt v přírodě.',
            'Cílem je pohodlí a pohoda, ne jen přežít.',
            'Máš čas, plán i vybavení.',
            'Jde o znalost přírody a poctivé řemeslo.'
          ]
        },
        {
          title: 'Survival',
          icon: 'mdi-alert-outline',
          variant: 'compare-card--survival',
          points: [
            'Nečekaná krizová situace.',
            'Cílem je přežít a dostat se do bezpečí.',
            'Rozhoduje čas a co nejmenší riziko.',
            'Často jen s tím, co máš zrovna u sebe.'
          ]
        }
      ],

      // Skupiny videí. Každé video níže má "group" s jedním z těchto id.
      videoGroups: [
        {
          id: 'ohen',
          icon: 'mdi-fire',
          title: 'Oheň',
          lead: 'Křesadlo je základ. Dva díly o tom, jak z jiskry udělat oheň, a k tomu finská svíce.'
        },
        {
          id: 'pristresek',
          icon: 'mdi-home-roof',
          title: 'Přístřešek',
          lead: 'Trvalý přístřešek v šesti dílech, od kostry přes střechu a postel až po stolek. Základ je skládací pila, sekera, nůž a jutový provázek.'
        },
        {
          id: 'rezani',
          icon: 'mdi-knife',
          title: 'Vyřezávání a nářadí',
          lead: 'Začni základy vyřezávání. Pak si zkus vařečku, misku nebo vlastní nářadí.'
        },
        {
          id: 'vyroba',
          icon: 'mdi-axe',
          title: 'Výroba a vychytávky do tábora',
          lead: 'Na čem sedět, kam pověsit kotlík a jak přinést hromadu dřeva najednou.'
        },
        {
          id: 'vareni',
          icon: 'mdi-pot-steam',
          title: 'Vaření v lese',
          lead: 'Maso na provizorním grilu, polévka z ešusu, omeleta, kuře na paprice i buchta z ohně.'
        },
        {
          id: 'nouze',
          icon: 'mdi-lifebuoy',
          title: 'Dovednosti pro nouzi',
          lead: 'Tady už se bushcraft potkává se survivalem. Většinu z toho snad nikdy potřebovat nebudeš, ale je dobré vědět, jak na to.'
        }
      ],

      // Textové oddíly. label = tučný začátek bodu, link = interní odkaz na jinou stránku webu.
      textSections: {
        definice: {
          title: 'Definice bushcraftu',
          icon: 'mdi-book-open-variant',
          points: [
            { label: 'Bushcraft', text: 'se skládá z anglických slov „bush“ (buš, divočina) a „craft“ (řemeslo, dovednost).' },
            { text: 'Jde o praktické dovednosti, díky kterým v přírodě obstojíš a nejsi závislý na moderních technologiích.' },
            { text: 'Cílem není jen přežít, ale hlavně v přírodě pohodlně pobývat a chovat se k ní s respektem.' }
          ]
        },
        historie: {
          title: 'Historie a původ',
          icon: 'mdi-history',
          points: [
            { text: 'Kořeny sahají k původním obyvatelům Severní Ameriky, Austrálie nebo severu Evropy, kteří s přírodou žili v souladu a uměli využít její zdroje.' },
            { text: 'Samotné slovo se v angličtině používalo už v 19. století v Austrálii a jižní Africe pro dovednosti potřebné k životu v buši.' },
            { text: 'Moderní podobu mu daly knihy a kurzy, například kanadského instruktora Morse Kochanského a britského průvodce Raye Mearse, jehož televizní pořady bushcraft proslavily po celém světě.' },
            { text: 'U nás má podobného ducha trampování, které se v českých lesích rozvíjí od začátku 20. století.' }
          ]
        },
        etika: {
          title: 'Etika a filozofie bushcraftu',
          icon: 'mdi-leaf',
          points: [
            { label: 'Respekt k přírodě', text: 'zásady „Leave No Trace“ (nezanechávej stopy). Co doneseš, to odneseš, a místo opustíš tak, jak jsi ho našel.' },
            { label: 'Udržitelnost', text: 'na oheň sbírej suché a spadlé dřevo, živé stromy nech na pokoji.', link: { to: '/priroda/bylinky?otevrit=briza', label: 'Proč se hodí bříza' } },
            { label: 'Psychologický aspekt', text: 'návrat k jednoduchosti, klid a odpočinek od civilizace.' }
          ]
        },
        pravidla: {
          title: 'Pravidla v Česku',
          icon: 'mdi-scale-balance',
          note: true,
          points: [
            { text: 'Každý les má svého vlastníka. Rozdělávat oheň v lese a do 50 m od jeho okraje zakazuje lesní zákon, pokud nemáš souhlas vlastníka.' },
            { text: 'Lámat nebo kácet živé stromy bez souhlasu vlastníka nesmíš.' },
            { text: 'V národních parcích a chráněných krajinných oblastech platí přísnější pravidla, nocovat se často smí jen na vyhrazených místech.' },
            { text: 'Za sucha a při vyhlášeném nebezpečí požáru oheň nerozdělávej vůbec.' }
          ]
        },
        nuz: {
          title: 'Práce s nožem a sekerou',
          icon: 'mdi-knife',
          points: [
            { label: 'Řež od sebe', text: 'prsty, dlaň ani stehno nesmí být v dráze čepele.' },
            { label: 'Drž odstup', text: 'než se rozmáchneš sekerou, zkontroluj, že kolem tebe nikdo není a nad hlavou nemáš větve.' },
            { label: 'Nabruš si ostří', text: 'tupý nůž potřebuje víc síly a snáz ti sklouzne.' },
            { label: 'Vyber dřevo', text: 'na začátek je dobrá měkká lípa. Čerstvé dřevo se řeže líp, ale při rychlém schnutí praská.', link: { to: '/priroda/bylinky?otevrit=lipa', label: 'Jak poznáš lípu' } },
            { label: 'Pozor na jedovaté dřeviny', text: 'na misky, vařečky a lžíce nepoužívej třeba tis.' }
          ]
        },
        vareni: {
          title: 'Než začneš vařit na ohni',
          icon: 'mdi-pot-steam',
          points: [
            { label: 'Peč na žáru, ne v plameni', text: 'na uhlících se jídlo propeče rovnoměrněji, v plameni zvenku zuhelnatí a uvnitř zůstane syrové.' },
            { label: 'Přikládej tvrdé dřevo', text: 'buk, dub nebo habr drží žár déle. Smrk a borovice rychle prohoří a víc čadí.' },
            { label: 'Sbírej jen to, co bezpečně poznáš', text: 'když si nejsi jistý, nech to být.', link: { to: '/priroda/bylinky', label: 'Mrkni na bylinky' } },
            { label: 'Ukliď po sobě', text: 'zbytky jídla ani obaly v lese nenechávej.' }
          ]
        },
        nouze: {
          title: 'Než to zkusíš',
          icon: 'mdi-alert-outline',
          note: true,
          points: [
            { label: 'Oštěp', text: 'ber ho jako ukázku řemesla, ne jako návod k lovu. Lovit v Česku smí jen ten, kdo má lovecký lístek a povolenku.' },
            { label: 'Nouzový sedák', text: 'je to nouzovka, lezecký úvazek nenahradí. Nauč se ho doma na zemi, ne až na skále.' },
            { label: 'Vápno', text: 'pálené vápno je žíravé a při hašení se prudce zahřívá. Chraň si oči i ruce a pracuj venku.' }
          ]
        },
        moderni: {
          title: 'Moderní význam',
          icon: 'mdi-youtube',
          points: [
            { text: 'Bushcraft je dnes populární díky YouTube kanálům, knihám a kurzům.' },
            { text: 'Slouží jako relaxace, trénink dovedností i příprava na krizové situace.' },
            { text: 'Začít se dá hned, nejlépe víkendem v lese.', link: { to: '/vybava', label: 'Co si vzít s sebou?' } }
          ]
        }
      },

      // Video "Začni tady" je nahoře zvlášť, ostatní jsou rozdělené do skupin.
      featuredId: 'AY18GcgunJg',
      videos: [
        {
          id: 'AY18GcgunJg',
          group: 'start',
          title: 'Základy Bushcraftu ➠ První kroky ve světě přežití v divočině',
          description: 'V tomto videu ti řeknu svůj pohled na to, co je to bushcraft. Video je úvodem do této problematiky a slouží k osvětlení toho, co to vlastně ten bushcraft je :-)'
        },
        {
          id: 'XSjKYrwxtWM',
          group: 'ohen',
          title: 'Bushcraft: Rozdělání ohně křesadlem ➠ I. Březová kůra',
          description: 'Toto video je spíše pro začínající bushcrafťáky. Nicméně si myslím, že si v něm může každý něco najít, a když ne, tak aspoň uvidí, jak s březovkou bojuju já :-D'
        },
        {
          id: 'x9kxMWrhWgs',
          group: 'ohen',
          title: 'Bushcraft: Rozdělání ohně křesadlem ➠ II. Jutový provázek',
          // Původně tu byl stejný popis jako u dílu s březovou kůrou – zkontroluj, jestli sedí.
          description: 'Druhý díl o rozdělávání ohně křesadlem, tentokrát s jutovým provázkem. Video je spíše pro začínající bushcrafťáky, ale něco si v něm najde každý :-)'
        },
        {
          id: 'E6eXrUvoYug',
          group: 'ohen',
          title: 'Bushcraft vrták ➠ Výroba finské svíce',
          description: 'Recenze pomůcky, která ulehčí výrobu různých udělátek ze dřeva. Ukazuju na ní i výrobu finské svíce :-)'
        },
        {
          id: 'QdjKDEeYK2E',
          group: 'pristresek',
          title: 'Stavba přístřešku ➠ 1. díl: základní konstrukce',
          description: 'Společně začínáme nový projekt – stavbu trvalého přístřešku. Používám jen základní nářadí: skládací pilu, sekeru a nůž :-) A k tomu silnější jutový provázek :-)'
        },
        {
          id: 'AVx0YlNAuTY',
          group: 'pristresek',
          title: 'Stavba přístřešku ➠ 2. díl: střecha a boky',
          description: 'Střecha měla být původně jen z listí, ale kvůli delší výdrži jsem zvolil jinou variantu. A pořád bez hřebíků :-)'
        },
        {
          id: 'EGK7eX8V_zM',
          group: 'pristresek',
          title: 'Stavba přístřešku ➠ 3. díl: bushcraft postel',
          description: 'Postel je hned po střeše to nejdůležitější :-) Stačí pilka, sekera a za dopoledne je hotovo.'
        },
        {
          id: 'cHVeIXVIn2Q',
          group: 'pristresek',
          title: 'Stavba přístřešku ➠ 4. díl: boční maskování',
          description: 'Stavím bočnice a zpevňuju zadní stěnu, o kterou je opřená střecha :-)'
        },
        {
          id: '37cfUPum6iM',
          group: 'pristresek',
          title: 'Stavba přístřešku ➠ 5. díl: sklápěcí stolek',
          description: 'Stolek mi u přístřešku docela chyběl. Posuď, jestli se mi povedl :-)'
        },
        {
          id: 'zERVpVYe5ds',
          group: 'pristresek',
          title: 'Stavba přístřešku ➠ 6. díl: trojnožka',
          description: 'Na co si sednout u ohně? Trojnožka je rychlejší než křeslo a pořád pohodlná :-)'
        },
        {
          id: 'VofFj1AEZGY',
          group: 'pristresek',
          title: 'Výroba kolíku a připevnění celty',
          description: 'Každý si řekne, že je to blbůstka. Ale i taková blbůstka ulehčí stavbu přístřešku :-)'
        },
        {
          id: 'nifi5iS0GN4',
          group: 'rezani',
          title: 'Základy vyřezávání',
          description: 'Co je dobré znát, když chceš začít s vyřezáváním :-)'
        },
        {
          id: 'o4VYjDkgf7w',
          group: 'rezani',
          title: 'Výroba vařečky ➠ Jednoduše a rychle',
          description: 'Vařeček není nikdy dost. Tedy pokud nechceš míchat jídlo klacíkem :-)'
        },
        {
          id: 'xZEdXgcslSc',
          group: 'rezani',
          title: 'Bushcraft miska ➠ Vychytávky a tipy',
          description: 'Dva druhy misek a k tomu pár mých postřehů o vyřezávání :-)'
        },
        {
          id: 'FSqhNuaD3A8',
          group: 'rezani',
          title: 'Bushcraft palička ➠ Nářadí přímo z lesa',
          description: 'Jak si vyrobit užitečný kus nářadí přímo v lese :-)'
        },
        {
          id: 'uLj4RiDVu5k',
          group: 'rezani',
          title: 'Výroba bushcraft kořenky ➠ Výroba, rady a vychytávky',
          description: 'V tomto videu jsem se pokusil vyrobit kořenky a myslím, že se mi to i povedlo :-) Tak snad se vám bude návod líbit ;-)'
        },
        {
          id: 'DpsoC1MfsJY',
          group: 'rezani',
          title: 'Bushcraft pouzdro na sekeru',
          description: 'To si tak jednou jdete lesem a ztratíte pouzdro na sekeru… Co budete dělat? Toto videjko vám snad poskytne radu, či alespoň inspiraci :-)'
        },
        {
          id: 'OeqQWl6lbtE',
          group: 'rezani',
          title: 'Bushcraft oblouková pila',
          description: 'Šikovný a lehký pomocník na dlouhé cesty, když potřebuješ odlehčit batoh :-)'
        },
        {
          id: 'OBj3EotBtyY',
          group: 'rezani',
          title: 'Kostěný nůž ➠ Historie, výroba a použití',
          description: 'Nevypadá na to, ale je docela funkční :-)'
        },
        {
          id: 'P-hpZB0WN48',
          group: 'vyroba',
          title: 'BUSHCRAFT: 5 vychytávek do lesa',
          description: '5 druhů malých vychytávek, které vám zvýší pohodu při lesních aktivitách, nebo vám můžou pomoci v obtížných situacích :-)'
        },
        {
          id: 'g8aEkhB3-3E',
          group: 'vyroba',
          title: 'Jak vyrobit závěs na KOTLÍK ➠ 3 druhy',
          description: 'V tomto videu uvidíte výrobu tří druhů závěsů na kotlík, od jednoduchého po složitější. Pokud používáte jiné, budu moc rád, když nám je ukážete ve FB skupině „Deflector a Procházkáři“ :-)'
        },
        {
          id: 'XVKbS7lEqN4',
          group: 'vyroba',
          title: 'Bushcraft křeslo bez hřebíků ➠ Just Relax :-)',
          description: 'Křeslo bez jediného hřebíku :-) Stačí sekera, pila, nůž a kus provázku a máte velké křeslo s pořádnou nosností. Výroba zabere zhruba hodinu :-)'
        },
        {
          id: 'XrH1DjzlQSA',
          group: 'vyroba',
          title: 'Bushcraft nosič ➠ Hromada dřeva najednou',
          description: 'Drobná vychytávka, která ti ulehčí nošení dřeva na tábořiště :-)'
        },
        {
          id: 'jJtCzgYgaLY',
          group: 'vyroba',
          title: 'Bushcraft stolička ➠ Snadněji už to nejde',
          description: 'Tak jsem si řekl, že bych mohl vyrobit stoličku k ohni, a to co nejjednodušeji. Pořád to ale musí být stolička, a ne jen kláda hozená na zem. Druhou podmínkou bylo použít co nejméně nástrojů :-) No a výsledek vidíte ve videu :-)'
        },
        {
          id: 'OrPegGn-3x8',
          group: 'vyroba',
          title: 'Bushcraft křeslo II ➠ Vylepšený design',
          description: 'Tentokrát stačí jen pilka, nožík a kousek provázku. Lehké a pohodlné křeslo je hotové zhruba za 40 minut :-)'
        },
        {
          id: 'ZR5MJIc4MVc',
          group: 'vyroba',
          title: 'Bushcraft hrábě ➠ Na spadané listí',
          description: 'Ráno jsem se podíval ven, viděl spoustu spadaného listí a nápad byl na světě :-)'
        },
        {
          id: 'XcUlKE4OclI',
          group: 'vyroba',
          title: 'Výroba provizorní keramiky',
          description: 'Z jílu jde vyrobit skoro všechno. Já si z něj udělal téměř celou jídelní sadu :-)'
        },
        {
          id: 'zurx9H_yQJA',
          group: 'vareni',
          title: 'Provizorní gril ➠ Maso bez vybavení',
          description: 'Jak rychle a snadno grilovat v přírodě. Není nad pořádný stejk :-)'
        },
        {
          id: 'lHYU-7UCAbE',
          group: 'vareni',
          title: 'Vaření v lese ➠ Tradiční chlebová polévka',
          description: 'Skromné jídlo z ešusu. Chlebovku jsem do té doby nikdy nejedl, tak jsem ji zkusil uvařit rovnou v lese.'
        },
        {
          id: 'HVsPpKfnSDY',
          group: 'vareni',
          title: 'Vaření v lese ➠ Vytuněná lesní omeleta',
          description: 'Jednoduchá, ale výborná omeleta z pánvičky, připravená rovnou v lese :-)'
        },
        {
          id: 'AwdzqHQxuHE',
          group: 'vareni',
          title: 'Vaření v lese ➠ Kuře na paprice za 20 minut',
          description: 'Kuře s paprikou, smetanou a těstovinami pro dva. Chutí překvapí i ty, co milují guláš.'
        },
        {
          id: 'mfbK93alRY0',
          group: 'vareni',
          title: 'Vaření v lese ➠ Buchta s ostružinami',
          description: 'Cestou nasbíráme ostružiny a upečeme z nich buchtu na otevřeném ohni. Celý postup krok za krokem.'
        },
        {
          id: '_Yrh95-k2bU',
          group: 'nouze',
          title: 'Oštěp ➠ Druhy, výroba a test',
          description: 'Čtyři druhy nouzových oštěpů: jak je vyrobit, k čemu slouží a jak obstály v testu :-)'
        },
        {
          id: '3JN5cve3tYM',
          group: 'nouze',
          title: 'Jak uvázat nouzový sedák',
          description: 'Improvizovaný sedací úvazek. Je to jednoduché a může pomoct v nečekané situaci :-)'
        },
        {
          id: '_jTkJmzp3YU',
          group: 'nouze',
          title: 'Výroba vápna v polních podmínkách',
          description: 'Pálené i hašené vápno. Hodí se třeba na výrobu cihel z jílu a vápna :-)'
        }
      ]
    }
  },

  computed: {
    featured() {
      return this.videos.find((video) => video.id === this.featuredId)
    },

    // Pořadí zbytku stránky: videa a text se střídají, aby návštěvník nečetl dlouhý blok bez obrázku.
    blocks() {
      const group = (id) => this.videoGroups.find((g) => g.id === id)
      const text = (...keys) => keys.map((key) => this.textSections[key])

      return [
        { key: 'v-ohen', type: 'videos', group: group('ohen') },
        { key: 't-zaklad', type: 'text', sections: text('definice', 'historie') },
        { key: 'v-pristresek', type: 'videos', group: group('pristresek') },
        { key: 't-etika', type: 'text', sections: text('etika', 'pravidla') },
        { key: 'v-rezani', type: 'videos', group: group('rezani') },
        { key: 't-nuz', type: 'text', sections: text('nuz') },
        { key: 'v-vyroba', type: 'videos', group: group('vyroba') },
        { key: 'v-vareni', type: 'videos', group: group('vareni') },
        { key: 't-vareni', type: 'text', sections: text('vareni') },
        { key: 'v-nouze', type: 'videos', group: group('nouze') },
        { key: 't-nouze', type: 'text', sections: text('nouze') },
        { key: 't-moderni', type: 'text', sections: text('moderni') }
      ]
    }
  },

  methods: {
    videosIn(groupId) {
      return this.videos
          .filter((video) => video.group === groupId)
          .map((video) => ({ ...video, href: youtubeHref(video.id) }))
    },

    visibleVideos(groupId) {
      const videos = this.videosIn(groupId)
      return this.expanded[groupId] ? videos : videos.slice(0, this.previewCount)
    },

    toggleGroup(groupId) {
      this.expanded[groupId] = !this.expanded[groupId]
      // Po sbalení by čtenář zůstal o několik obrazovek níž, vrátíme ho na začátek skupiny.
      if (!this.expanded[groupId]) this.$nextTick(() => this.scrollTo(groupId))
    },

    // 1 video, 2–4 videa, 5 a víc videí
    videoCountLabel(groupId) {
      const count = this.videosIn(groupId).length
      if (count === 1) return '1 video'
      return count < 5 ? `${count} videa` : `${count} videí`
    },

    scrollTo(id) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}
</script>

<style scoped>
/* Barvy webu: olivová lišta a videokarty, hnědé nadpisy, krémové pozadí */
.page {
  --olive: #7b8f3b;
  --olive-dark: #5d6d2b;
  --brown: #593b15;
  --ink: #0f1a0f;
  --paper: #fffdf0;

  max-width: 820px;
  padding-inline: 0;
}

/* Sekce, na které se skáče z odkazů – rezerva pro lepivé menu nahoře */
.block {
  margin-top: 64px;
  scroll-margin-top: 64px;
}

.intro,
.lead,
.featured-desc,
.cta-text {
  max-width: 640px;
  margin-inline: auto;
  line-height: 1.6;
}

.lead {
  opacity: 0.85;
}

.heading-icon {
  color: var(--olive-dark);
  vertical-align: -3px;
}

/* Delší názvy videí se zalomí (nejvýš na tři řádky), jinak by nebylo vidět, o který díl jde */
:deep(.tile .v-card-title) {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  white-space: normal;
}

/* Popisek končí třetím řádkem, jinak pod třemi tečkami vykukuje kus čtvrtého */
:deep(.tile .desc) {
  padding-bottom: 0;
  margin-bottom: 12px;
}

/* --- Rychlé odkazy --- */
.jump {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

/* --- Začni tady --- */
.featured {
  margin-top: 40px;
  text-align: center;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  margin-bottom: 12px;
  padding: 4px 14px;
  border-radius: 999px;
  background: var(--olive);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.player {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  background: var(--ink);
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
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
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

.poster:hover img {
  transform: scale(1.03);
}

.poster:hover .poster-play {
  transform: translate(-50%, -50%) scale(1.1);
}

.poster:focus-visible {
  outline: 3px solid var(--olive);
  outline-offset: -3px;
}

/* --- Hlavní oblasti --- */
.area-card {
  display: flex;
  flex-direction: column;
  padding: 18px 18px 14px;
  background: var(--paper);
  color: var(--ink);
  border-top: 4px solid var(--olive);
}

.area-card--link:hover {
  border-top-color: var(--brown);
}

.area-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.area-icon {
  color: var(--olive-dark);
}

.area-title {
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
}

.area-text {
  flex: 1;
  margin-bottom: 12px;
  line-height: 1.5;
  font-size: 0.95rem;
}

.area-foot {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  margin: 0;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--olive-dark);
}

.area-foot--muted {
  font-weight: 400;
  opacity: 0.8;
  color: var(--ink);
}

.area-foot a {
  color: var(--brown);
  font-weight: 700;
}

/* --- Bushcraft vs. survival --- */
.compare-card {
  padding: 18px 20px;
  color: #fff;
}

.compare-card--bushcraft {
  background: var(--olive);
}

.compare-card--survival {
  background: var(--brown);
}

.compare-head {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.4rem;
  font-weight: 700;
}

.compare-list {
  padding-inline-start: 1.25rem;
  margin: 0;
}

.compare-list li {
  line-height: 1.55;
  margin-bottom: 0.35rem;
}

/* --- Textové oddíly --- */
.text-section {
  height: 100%;
  padding: 4px 0 4px 16px;
  border-left: 4px solid var(--olive);
}

.text-section--note {
  padding: 14px 16px 10px 16px;
  border-left-color: var(--brown);
  border-radius: 0 12px 12px 0;
  background: rgba(89, 59, 21, 0.07);
}

.text-section ul {
  list-style-position: outside;
  padding-inline-start: 1.25rem;
  margin: 0;
}

.text-section li {
  line-height: 1.6;
  margin-bottom: 0.5rem;
}

.text-section a {
  color: var(--brown);
  font-weight: 700;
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

/* VideoCard má napevno šířku 380 px – na úzkém mobilu ji nenecháme přetéct */
.page :deep(.v-card) {
  max-width: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .poster img,
  .poster-play {
    transition: none;
  }
}
</style>
