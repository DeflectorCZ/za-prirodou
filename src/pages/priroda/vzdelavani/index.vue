<template>
  <v-container class="page">
    <v-btn to="/priroda" variant="text" color="#593b15" rounded="xl" class="text-none back" prepend-icon="mdi-arrow-left">
      Příroda
    </v-btn>

    <!-- ÚVOD -->
    <div class="text-center">
      <h4 class="mb-4">Vzdělávání o přírodě</h4>
      <h5 class="mb-4">Jak to v lese vlastně funguje?</h5>
      <p class="intro">
        Krátká videa o tom, co se v lese děje a co se z něj dá vyčíst. A dvě poznávačky, kde si vyzkoušíš,
        kolik stromů znáš.
      </p>
    </div>

    <!-- PŘEHLED VIDEÍ -->
    <section class="items" aria-label="Přehled videí">
      <v-row>
        <v-col v-for="topic in topics" :key="topic.id" cols="12" sm="6" md="4">
          <v-card v-bind="cardProps(topic)" class="item-card h-100" rounded="xl" elevation="3">
            <div class="item-img">
              <v-img :src="`https://i.ytimg.com/vi/${topic.videoId}/hqdefault.jpg`" :aspect-ratio="16 / 9" cover />
              <v-icon icon="mdi-play-circle" size="44" class="item-play" />
            </div>
            <div class="item-body">
              <div class="item-title">{{ topic.title }}</div>
              <p class="item-text">{{ topic.summary }}</p>
              <p class="item-foot">{{ topic.quiz ? 'Vyzkoušet se' : 'Dozvědět se víc' }}<v-icon icon="mdi-arrow-right" size="18" class="ml-1" /></p>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- KOMUNITA -->
    <section class="block cta text-center">
      <v-icon icon="mdi-school-outline" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">Co tě v lese zajímá?</h4>
      <p class="intro mb-6">
        Napiš do FB skupiny <b>Deflector a Procházkáři</b>, co máme natočit příště. Nová videa o přírodě
        vychází na YouTube.
      </p>
      <div class="cta-buttons">
        <v-btn :href="links.youtubeSubscribe" target="_blank" rel="noopener" color="#7b8f3b" size="large" rounded="xl" prepend-icon="mdi-youtube">
          Odebírat na YouTube
        </v-btn>
        <v-btn :href="links.facebook" target="_blank" rel="noopener" color="#593b15" size="large" rounded="xl" prepend-icon="mdi-facebook">
          Napsat do skupiny
        </v-btn>
      </div>
    </section>

    <!-- DETAIL: video a text -->
    <v-dialog v-model="dialog" max-width="820" scrollable>
      <v-card v-if="selected" class="detail" rounded="xl" role="dialog" aria-labelledby="tema-nazev">
        <div class="detail-bar">
          <div id="tema-nazev" class="detail-title">{{ selected.title }}</div>
          <v-btn icon="mdi-close" variant="text" color="#fff" aria-label="Zavřít video" @click="dialog = false" />
        </div>
        <v-card-text class="detail-body">
          <VideoPlayer :video-id="selected.videoId" :title="selected.title" :active="dialog" />
          <div class="detail-text">
            <p v-for="paragraph in selected.text" :key="paragraph">{{ paragraph }}</p>
          </div>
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
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
import VideoPlayer from '@/components/VideoPlayer.vue'

/*
  Nové video přidej NAHORU.
    id        krátký název bez diakritiky; přímý odkaz je /priroda/vzdelavani?otevrit=ID
    summary   jedna až dvě věty na kartu
    text      delší text do okna pod video, každý odstavec zvlášť
    videoId   část adresy YouTube za "v="
    quiz      true u poznávaček
    to        nepovinné: adresa vlastní stránky. Karta pak vede na ni a text se nevyplňuje.
*/
const topics = [
  {
    id: 'okultni-srazky',
    title: 'Déšť, co nepadá z mraků',
    summary: 'Jak les vyčesá vodu z mlhy a kolik jí za rok zachytí.',
    videoId: 'immqKCTQs4s',
    to: '/priroda/vzdelavani/okultni-srazky'
  },
  {
    id: 'sekvoje',
    title: 'Sekvojový lesopark',
    summary: 'Prohlídka s průvodcem kousek za Brnem.',
    videoId: 'RziSD9M_wCw',
    text: [
      'Kousek za Brnem se ukrývá nádherný sekvojový lesopark plný tajemných zákoutí, který rozhodně stojí za návštěvu.',
      'Ve videu tě tam vezmu na prohlídku s průvodcem. Zjistíš, že les není jen tichý soubor kmenů, ale živý organismus.'
    ]
  },
  {
    id: 'sukcese',
    title: 'Ekologická sukcese',
    summary: 'Jak se krajina sama obnovuje, od spáleniště až po prales.',
    videoId: 'g6E_0hB_5Pc',
    text: [
      'Krajina se postupně mění a v každé fázi se objevují jiné rostliny a živočichové. Díky tomu se příroda dokáže obnovit.',
      'Ukazuju rozdíl mezi primární a sekundární sukcesí a jakou roli v tom hrají půdní organismy, pionýrské druhy a stabilní ekosystémy. Ve videu najdeš ukázky jednotlivých stádií z terénu a moje postřehy z pozorování.'
    ]
  },
  {
    id: 'letokruhy',
    title: 'Letokruhy',
    summary: 'Co všechno se dá vyčíst z pařezu.',
    videoId: 'yDUJnRsS2ao',
    text: [
      'Letokruh je dřevo, které strom vytvoří za jedno vegetační období. U nás to znamená jeden letokruh za rok, takže když je na pařezu spočítáš, zjistíš přibližné stáří stromu.',
      'Letokruhy nejsou stejné, protože každý rok bylo jiné počasí. Právě podle těch rozdílů umí obor zvaný dendrochronologie určit, z jaké doby dřevo pochází.'
    ]
  },
  {
    id: 'jehlicnany',
    title: 'Poznávačka jehličnanů',
    summary: 'Poznáš 11 druhů? Čtyři z nich dají zabrat.',
    videoId: '6o1TNVGPnX0',
    quiz: true,
    text: [
      'Vyzkoušej si, jestli poznáš naše běžně rozšířené jehličnany. Neboj, až na 4 výjimky to nejsou nijak zvlášť těžké druhy a se všemi se můžeš v našich lesích potkat :-)',
      'A když nechceš tipovat, tak se aspoň podívej, co u nás všechno roste.'
    ]
  },
  {
    id: 'listnace',
    title: 'Poznávačka listnatých stromů',
    summary: 'Poznáš 25 druhů listnáčů?',
    videoId: 'HsSMggVVL7g',
    quiz: true,
    text: [
      'Vyzkoušej si, jestli poznáš naše běžně rozšířené listnáče. Pro zdatnější mám na konec i několik méně známých druhů :-)',
      'A když nechceš tipovat, tak se aspoň podívej, co u nás všechno roste.'
    ]
  },
  {
    id: 'doupne-stromy',
    title: 'Doupné stromy',
    summary: 'Kdo dělá do stromů díry a jak takový strom poznáš.',
    videoId: 'Gprqw4n9eKQ',
    text: [
      'Doupné stromy mají v kmeni dobře vyvinuté přírodní dutiny. Vydlabou je hlavně datlovití ptáci, nebo vzniknou tím, že hniloba naruší jádrové dřevo.',
      'Dutinu ti prozradí i otevřený suk po vypadlé větvi.'
    ]
  },
  {
    id: 'disturbance',
    title: 'Disturbance (narušení)',
    summary: 'Co se stane, když se les naráz nebo postupně promění.',
    videoId: 'Nat97yYJ1YQ',
    text: [
      'Disturbance je dočasná změna obvyklých podmínek, která ekosystém podstatně promění. Může přijít náhle, nebo postupně.',
      'Výsledek je stejný: zmizí velké množství biomasy i živočichů a změní se složení, struktura i fungování celého ekosystému.'
    ]
  }
]

export default {
  components: { VideoPlayer },
  data() {
    return {
      links: {
        facebook: 'https://www.facebook.com/groups/deflectoraprochazkari',
        youtubeSubscribe: 'https://www.youtube.com/c/DeflectorBushcraft?sub_confirmation=1'
      },
      topics,
      dialog: false,
      selected: null
    }
  },
  mounted() {
    // Přímý odkaz na jedno video, třeba /priroda/vzdelavani?otevrit=letokruhy
    const linked = topics.find((topic) => topic.id === this.$route.query.otevrit)
    if (linked?.to) this.$router.replace(linked.to)
    else if (linked) this.open(linked)
  },
  methods: {
    // Téma s vlastní stránkou je odkaz, ostatní otevřou okno s videem
    cardProps(topic) {
      return topic.to ? { to: topic.to } : { tag: 'button', type: 'button', onClick: () => this.open(topic) }
    },
    open(topic) {
      this.selected = topic
      this.dialog = true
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

.back {
  margin-bottom: 16px;
}

.intro {
  max-width: 640px;
  margin-inline: auto;
  line-height: 1.6;
}

.item-play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.5));
}

/* --- Karta --- */
.items {
  margin-top: 32px;
}

.item-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  background: var(--paper);
  color: var(--ink);
  text-align: left;
  transition: transform 0.2s ease;
}

.item-card:hover {
  transform: translateY(-3px);
}

.item-card:focus-visible {
  outline: 3px solid var(--brown);
  outline-offset: 2px;
}

.item-img {
  position: relative;
  background: rgba(123, 143, 59, 0.15);
}

.item-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  padding: 14px 16px 16px;
  border-top: 4px solid var(--olive);
}

.item-title {
  margin-bottom: 4px;
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.3;
}

.item-text {
  margin-bottom: 12px;
  font-size: 0.92rem;
  line-height: 1.5;
  opacity: 0.85;
}

.item-foot {
  display: flex;
  align-items: center;
  margin: auto 0 0;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--brown);
}

/* Na mobilu karta naležato, stejně jako ve Výbavě a Recenzích */
@media (max-width: 599px) {
  .item-card {
    flex-direction: row;
  }

  .item-img {
    flex: 0 0 122px;
  }

  .item-img :deep(.v-responsive__sizer) {
    padding-bottom: 0 !important;
  }

  .item-img :deep(.v-img) {
    height: 100%;
    min-height: 122px;
  }

  /* Náhled z YouTube má nahoře a dole černé pruhy, zvětšením se schovají */
  .item-img :deep(.v-img__img) {
    transform: scale(1.35);
  }

  .item-body {
    padding: 12px 14px;
    border-top: 0;
    border-left: 4px solid var(--olive);
  }

  .item-text {
    margin-bottom: 8px;
  }
}

/* --- Detail --- */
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

.detail .detail-body {
  padding: 20px;
  font-size: 1rem;
  line-height: 1.6;
}

.detail-body p {
  margin-bottom: 12px;
}

.detail-text {
  margin-top: 18px;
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
  .item-card {
    transition: none;
  }
}
</style>
