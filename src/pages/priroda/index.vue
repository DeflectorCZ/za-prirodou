<template>
  <v-container class="page">
    <!-- ÚVOD -->
    <div class="hero text-center">
      <h4 class="mb-4">Příroda</h4>
      <h5 class="mb-4">Co kolem tebe roste a proč to v lese funguje?</h5>
      <p class="intro">
        Když víš, kolem čeho jdeš, je z obyčejné procházky úplně jiný zážitek. Tady poznáš
        stromy a byliny z našich lesů a podíváš se, co se v přírodě děje.
      </p>
    </div>

    <!-- ROZCESTNÍK: dvě hlavní části -->
    <section class="tiles" aria-label="Části sekce Příroda">
      <v-row>
        <v-col v-for="tile in tiles" :key="tile.to" cols="12" md="6">
          <v-card :to="tile.to" class="tile-card h-100" rounded="xl" elevation="4">
            <img :src="tile.image" alt="" class="tile-img">
            <div class="tile-body">
              <div class="tile-head">
                <v-icon :icon="tile.icon" size="30" class="tile-icon" />
                <span class="tile-title">{{ tile.title }}</span>
              </div>
              <p class="tile-text">{{ tile.text }}</p>
              <div class="tile-tags">
                <span v-for="tag in tile.tags" :key="tag">{{ tag }}</span>
              </div>
              <p class="tile-foot">
                {{ tile.cta }}<v-icon icon="mdi-arrow-right" size="18" class="ml-1" />
              </p>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- POZNÁVAČKA: přepínač dvou videí. Přehrávač YouTube se načte až po kliknutí. -->
    <section class="block text-center" aria-labelledby="poznavacka">
      <p class="eyebrow">
        <v-icon icon="mdi-help-circle-outline" size="18" class="mr-1" />Poznávačka
      </p>
      <h4 id="poznavacka" class="mb-3">Kolik stromů poznáš?</h4>
      <p class="intro mb-5">Vyber si video, tipuj a spočítej si, kolik jsi jich uhodl.</p>

      <div class="switch mb-5" role="group" aria-label="Výběr poznávačky">
        <v-btn
            v-for="item in quizzes"
            :key="item.id"
            :prepend-icon="item.icon"
            :variant="item.id === quiz.id ? 'flat' : 'outlined'"
            :color="item.id === quiz.id ? '#7b8f3b' : '#593b15'"
            :aria-pressed="item.id === quiz.id"
            rounded="xl"
            @click="selectQuiz(item)"
        >
          {{ item.label }}
        </v-btn>
      </div>

      <div class="player">
        <iframe
            v-if="playing"
            :key="quiz.id"
            :src="`https://www.youtube-nocookie.com/embed/${quiz.id}?autoplay=1&rel=0`"
            :title="quiz.title"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
        />
        <button
            v-else
            type="button"
            class="poster"
            :aria-label="`Přehrát video: ${quiz.title}`"
            @click="playing = true"
        >
          <img :src="`https://i.ytimg.com/vi/${quiz.id}/maxresdefault.jpg`" alt="">
          <v-icon icon="mdi-play-circle" size="76" class="poster-play" />
        </button>
      </div>

      <p class="intro mt-4">{{ quiz.text }}</p>
    </section>

    <!-- OTÁZKY Z LESA: výběr tří videí -->
    <section class="block">
      <h4 class="text-center mb-2">Otázky z lesa</h4>
      <p class="intro text-center mb-6">Tři zajímavosti z našich videí o přírodě.</p>

      <v-row>
        <v-col v-for="topic in topics" :key="topic.id" cols="12" sm="6" md="4">
          <v-card
              :href="`https://www.youtube.com/watch?v=${topic.id}`"
              target="_blank"
              rel="noopener"
              class="topic-card h-100"
              rounded="xl"
              elevation="3"
          >
            <div class="topic-img">
              <img :src="`https://i.ytimg.com/vi/${topic.id}/hqdefault.jpg`" alt="" loading="lazy">
              <v-icon icon="mdi-play-circle" size="44" class="topic-play" />
            </div>
            <div class="topic-body">
              <div class="topic-title">{{ topic.question }}</div>
              <p class="topic-text">{{ topic.text }}</p>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <div class="text-center mt-6">
        <v-btn to="/priroda/vzdelavani" color="#7b8f3b" variant="outlined" rounded="xl" append-icon="mdi-arrow-right">
          Všechna videa o přírodě
        </v-btn>
      </div>
    </section>

    <!-- KOMUNITA -->
    <section class="block cta text-center">
      <v-icon icon="mdi-leaf" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">Našel jsi něco a nevíš, co to je?</h4>
      <p class="intro mb-6">
        Vyfoť to a hoď do FB skupiny <b>Deflector a Procházkáři</b>. Určitě se najde někdo, kdo to zkusí určit.
        A napiš, kolik stromů jsi v poznávačce uhodl.
      </p>
      <div class="cta-buttons">
        <v-btn :href="links.facebook" target="_blank" rel="noopener" color="#7b8f3b" size="large" rounded="xl" prepend-icon="mdi-facebook">
          Zeptat se ve skupině
        </v-btn>
        <v-btn :href="links.youtubeSubscribe" target="_blank" rel="noopener" color="#593b15" size="large" rounded="xl" prepend-icon="mdi-youtube">
          Odebírat na YouTube
        </v-btn>
      </div>
    </section>
  </v-container>
</template>

<script>
import plants from "@/data/rostliny.js";
import bylinkyImage from "@/assets/sekce-rostliny.jpg";
import vzdelavaniImage from "@/assets/sekce-vzdelavani.jpg";

const quizzes = [
  {
    id: 'HsSMggVVL7g',
    label: 'Listnáče',
    icon: 'mdi-tree',
    title: 'Poznávání listnatých stromů',
    text: '25 druhů listnáčů, od těch běžných až po pár méně známých na konec.'
  },
  {
    id: '6o1TNVGPnX0',
    label: 'Jehličnany',
    icon: 'mdi-pine-tree',
    title: 'Poznávání jehličnatých stromů',
    text: '11 druhů jehličnanů, které můžeš potkat v našich lesích. Čtyři z nich dají zabrat.'
  }
]

export default {
  data() {
    return {
      links: {
        facebook: 'https://www.facebook.com/groups/deflectoraprochazkari',
        youtubeSubscribe: 'https://www.youtube.com/c/DeflectorBushcraft?sub_confirmation=1'
      },

      // Štítky (tags) jsou ochutnávka obsahu. U Bylinek se berou samy ze src/data/rostliny.js, u Vzdělávání se píšou ručně.
      tiles: [
        {
          to: '/priroda/bylinky',
          image: bylinkyImage,
          icon: 'mdi-flower-outline',
          title: 'Bylinky',
          text: 'Atlas bylin, stromů a léčivých rostlin. U každé najdeš fotku, popis a video.',
          tags: plants.slice(0, 6).map((plant) => plant.short),
          cta: 'Otevřít atlas'
        },
        {
          to: '/priroda/vzdelavani',
          image: vzdelavaniImage,
          icon: 'mdi-school-outline',
          title: 'Vzdělávání o přírodě',
          text: 'Zajímavosti a videa o tom, jak les funguje a co se z něj dá vyčíst.',
          tags: ['Voda z mlhy', 'Letokruhy', 'Doupné stromy', 'Sukcese', 'Narušení', 'Sekvoje u Brna'],
          cta: 'Dozvědět se víc'
        }
      ],

      quizzes,
      quiz: quizzes[0],
      playing: false,

      topics: [
        {
          id: 'g6E_0hB_5Pc',
          question: 'Jak se ze spáleniště stane prales?',
          text: 'Příroda se obnovuje postupně a v každé fázi nastupují jiné druhy. Říká se tomu ekologická sukcese.'
        },
        {
          id: 'Gprqw4n9eKQ',
          question: 'Kdo dělá do stromů díry?',
          text: 'Dutiny vydlabou hlavně datlovití ptáci, nebo vzniknou hnilobou. Takovým stromům se říká doupné.'
        },
        {
          id: 'yDUJnRsS2ao',
          question: 'Co všechno prozradí pařez?',
          text: 'Podle letokruhů zjistíš přibližné stáří stromu a poznají se na nich i rozdíly v počasí.'
        }
      ]
    }
  },
  methods: {
    selectQuiz(item) {
      if (item.id === this.quiz.id) return
      this.quiz = item
      this.playing = false
    }
  }
}
</script>

<style scoped>
/* Barvy webu: olivová lišta a karty, hnědé nadpisy, krémové pozadí */
.page {
  --olive: #7b8f3b;
  --olive-dark: #5d6d2b;
  --brown: #593b15;
  --ink: #0f1a0f;
  --paper: #fffdf0;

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

/* --- Rozcestník --- */
.tiles {
  margin-top: 32px;
}

.tile-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--paper);
  color: var(--ink);
  transition: transform 0.2s ease;
}

.tile-card:hover {
  transform: translateY(-3px);
}

/* Ořez od spodku schová nápis v horní části obrázku, název je v kartě pod ním */
.tile-img {
  display: block;
  width: 100%;
  aspect-ratio: 2 / 1;
  object-fit: cover;
  object-position: bottom;
}

.tile-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 18px 18px 14px;
  border-top: 4px solid var(--olive);
}

.tile-card:hover .tile-body {
  border-top-color: var(--brown);
}

.tile-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.tile-icon {
  color: var(--olive-dark);
}

.tile-title {
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.2;
}

.tile-text {
  margin-bottom: 12px;
  line-height: 1.5;
}

.tile-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 16px;
}

.tile-tags span {
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(123, 143, 59, 0.2);
  font-size: 0.82rem;
}

.tile-foot {
  display: flex;
  align-items: center;
  margin: auto 0 0;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--brown);
}

/* --- Poznávačka --- */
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

.switch {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.player {
  position: relative;
  max-width: 820px;
  margin-inline: auto;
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
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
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

/* --- Otázky z lesa --- */
.topic-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--paper);
  color: var(--ink);
}

.topic-img {
  position: relative;
  aspect-ratio: 16 / 9;
  background: var(--ink);
}

/* Náhledy z YouTube mají nahoře a dole černé pruhy, ořez na 16 : 9 je schová */
.topic-img img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.topic-play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.5));
}

.topic-body {
  flex: 1;
  padding: 14px 16px 16px;
  border-top: 4px solid var(--olive);
}

.topic-title {
  margin-bottom: 6px;
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.3;
}

.topic-text {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.5;
  opacity: 0.85;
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
  .tile-card,
  .poster img,
  .poster-play {
    transition: none;
  }
}
</style>
