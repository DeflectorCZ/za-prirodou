<template>
  <v-container class="page">
    <!-- ÚVOD a filtry -->
    <div class="hero text-center">
      <h4 class="mb-4">Naše trasy</h4>
      <h5 class="mb-4">Kam vyrazit na vandr?</h5>
      <p class="intro mb-6">
        {{ stats.count }} výprav a {{ totalDistance }} km, které máme v nohách. U každé najdeš, jak je náročná,
        co jsme cestou viděli, a video. Skoro u všech i mapu.
      </p>

      <div class="filters" role="group" aria-label="Filtr podle obtížnosti">
        <v-chip
            v-for="filter in difficultyFilters"
            :key="filter.id"
            tag="button"
            type="button"
            :color="filter.id === activeDifficulty ? '#7b8f3b' : '#593b15'"
            :variant="filter.id === activeDifficulty ? 'flat' : 'outlined'"
            :aria-pressed="filter.id === activeDifficulty"
            @click="activeDifficulty = filter.id"
        >
          {{ filter.label }}<span class="chip-count">{{ filter.count }}</span>
        </v-chip>
      </div>

      <div class="filters mt-3" role="group" aria-label="Filtr podle země">
        <v-chip
            v-for="filter in countryFilters"
            :key="filter.id"
            tag="button"
            type="button"
            :color="filter.id === activeCountry ? '#7b8f3b' : '#593b15'"
            :variant="filter.id === activeCountry ? 'flat' : 'outlined'"
            :aria-pressed="filter.id === activeCountry"
            @click="activeCountry = filter.id"
        >
          <span v-if="filter.flag" :class="filter.flag" class="mr-2" aria-hidden="true" />{{ filter.label }}
        </v-chip>
      </div>

      <v-btn
          variant="text"
          color="#593b15"
          rounded="xl"
          class="text-none mt-3"
          prepend-icon="mdi-help-circle-outline"
          @click="helpDialog = true"
      >
        Co znamená která obtížnost?
      </v-btn>
    </div>

    <!-- PŘEHLED VÝPRAV -->
    <section class="trips" aria-label="Přehled výprav">
      <v-row v-if="visibleTrips.length">
        <v-col v-for="trip in visibleTrips" :key="trip.id" cols="12" sm="6" md="4">
          <v-card
              tag="button"
              type="button"
              class="trip-card h-100"
              rounded="xl"
              elevation="3"
              @click="open(trip)"
          >
            <div class="trip-img">
              <v-img :src="trip.image" :aspect-ratio="16 / 9" cover />
              <span v-if="trip.id === trips[0].id" class="badge-new">Nejnovější</span>
            </div>

            <div class="trip-body">
              <div class="trip-title">{{ trip.title }}</div>
              <div class="trip-region">
                <span :class="trip.country" class="mr-1" aria-hidden="true" />{{ trip.region }}
              </div>
              <p class="trip-text">{{ trip.text }}</p>
              <div class="trip-stats">
                <span v-for="fact in trip.facts.slice(0, 3)" :key="fact.type" :title="fact.label">
                  <v-icon :icon="fact.icon" size="16" class="mr-1" />{{ fact.text }}
                </span>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <div v-else class="empty text-center">
        <p class="mb-4">Takovou výpravu tu zatím nemáme.</p>
        <v-btn color="#7b8f3b" rounded="xl" @click="resetFilters">Ukázat všechny</v-btn>
      </div>
    </section>

    <!-- KOMUNITA -->
    <section class="block cta text-center">
      <v-icon icon="mdi-map-marker-plus-outline" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">Víš o trase, která stojí za to?</h4>
      <p class="intro mb-6">
        Hoď tip do FB skupiny <b>Deflector a Procházkáři</b>. A jestli jsi prošel některou z našich tras,
        napiš, jaké to bylo.
      </p>
      <div class="cta-buttons">
        <v-btn :href="links.facebook" target="_blank" rel="noopener" color="#7b8f3b" size="large" rounded="xl" prepend-icon="mdi-facebook">
          Napsat do skupiny
        </v-btn>
        <v-btn :href="links.youtubeSubscribe" target="_blank" rel="noopener" color="#593b15" size="large" rounded="xl" prepend-icon="mdi-youtube">
          Odebírat na YouTube
        </v-btn>
      </div>
    </section>

    <!-- DETAIL VÝPRAVY: přehrávač i mapa se načtou až po kliknutí -->
    <v-dialog v-model="dialog" max-width="820" scrollable>
      <v-card v-if="selected" class="detail" rounded="xl" role="dialog" aria-labelledby="vyprava-nazev">
        <div class="detail-bar">
          <div>
            <div id="vyprava-nazev" class="detail-title">{{ selected.title }}</div>
            <div class="detail-region">
              <span :class="selected.country" class="mr-1" aria-hidden="true" />{{ selected.region }}
            </div>
          </div>
          <v-btn icon="mdi-close" variant="text" color="#fff" aria-label="Zavřít výpravu" @click="dialog = false" />
        </div>

        <v-card-text class="detail-body">
          <img :src="selected.image" alt="" class="detail-img">

          <dl class="facts">
            <div v-for="fact in selected.facts" :key="fact.type">
              <dt><v-icon :icon="fact.icon" size="18" class="mr-1" />{{ fact.label }}</dt>
              <dd>{{ fact.text }}</dd>
            </div>
          </dl>

          <div class="detail-actions">
            <v-btn v-if="selected.videos.length" color="#593b15" rounded="xl" class="text-none" prepend-icon="mdi-play-circle-outline" @click="scrollTo('videa')">
              Video
            </v-btn>
            <v-btn v-if="selected.mapyLink" color="#7b8f3b" rounded="xl" class="text-none" prepend-icon="mdi-map-outline" @click="scrollTo('mapa')">
              Mapa trasy
            </v-btn>
          </div>

          <!-- Texty výprav jsou naše vlastní a mají v sobě tučné písmo, proto v-html -->
          <div class="story">
            <div class="story-lead">{{ selected.fullTitle }}</div>
            <p v-html="selected.description" />
            <div v-if="selected.basicInformation" class="note" v-html="selected.basicInformation" />

            <section v-for="part in selected.fullInformation" :key="part.title" class="story-part">
              <div class="story-title" role="heading" aria-level="3">{{ part.title }}</div>
              <p v-if="part.description" v-html="part.description" />
              <ul v-if="part.points?.length">
                <li v-for="point in part.points" :key="point" v-html="point" />
              </ul>
              <p v-if="part.footer">{{ part.footer }}</p>
            </section>
          </div>

          <section v-if="selected.videos.length" ref="videa" class="media">
            <div class="story-title" role="heading" aria-level="3">{{ selected.videoSectionTitle || 'Video z výsadku' }}</div>
            <div v-for="video in selected.videos" :key="video.id" class="video">
              <div class="player">
                <iframe
                    v-if="playing === video.id"
                    :src="`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`"
                    :title="`Video: ${video.title}`"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                />
                <button v-else type="button" class="poster" :aria-label="`Přehrát video: ${video.title}`" @click="playing = video.id">
                  <img :src="`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`" alt="" loading="lazy">
                  <v-icon icon="mdi-play-circle" size="68" class="poster-play" />
                </button>
              </div>
              <p v-if="selected.videos.length > 1" class="video-title">{{ video.title }}</p>
            </div>
          </section>

          <section v-if="selected.mapyLink" ref="mapa" class="media">
            <div class="story-title" role="heading" aria-level="3">Mapa trasy</div>
            <iframe v-if="showMap" :src="selected.mapyLink" :title="`Mapa trasy: ${selected.title}`" class="map" />
            <button v-else type="button" class="map map-poster" @click="showMap = true">
              <v-icon icon="mdi-map-search-outline" size="48" />
              <span>Zobrazit mapu</span>
            </button>
            <v-btn
                :href="selected.mapyLink"
                target="_blank"
                rel="noopener"
                color="#7b8f3b"
                variant="outlined"
                rounded="xl"
                class="text-none mt-3"
                append-icon="mdi-open-in-new"
            >
              Otevřít v Mapy.com
            </v-btn>
          </section>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- NÁPOVĚDA K OBTÍŽNOSTI -->
    <v-dialog v-model="helpDialog" max-width="560" scrollable>
      <v-card class="detail" rounded="xl" role="dialog" aria-labelledby="napoveda-nazev">
        <div class="detail-bar">
          <div id="napoveda-nazev" class="detail-title">Jak hodnotíme obtížnost</div>
          <v-btn icon="mdi-close" variant="text" color="#fff" aria-label="Zavřít nápovědu" @click="helpDialog = false" />
        </div>
        <v-card-text class="detail-body">
          <div v-for="level in difficulties" :key="level.id" class="level">
            <div class="story-title" role="heading" aria-level="3">{{ level.id }}</div>
            <p>{{ level.text }}</p>
          </div>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
// Výpravy se přidávají v src/data/vypravy.js, tady se nic neupravuje
import allTrips, { getTripStats } from '@/data/vypravy.js'

// Stupnice od nejlehčí. Ve filtru se ukážou jen stupně, které některá výprava má.
const difficulties = [
  { id: 'Velmi lehká', text: 'Krátká, pohodová trasa s minimálním převýšením a bez technicky náročných úseků. Vhodná pro začátečníky a rodiny.' },
  { id: 'Lehká', text: 'Delší chůze, ale bez větší námahy. Mírné stoupání a jednoduchý terén, občas kořeny nebo kameny. Pro běžné turisty.' },
  { id: 'Střední', text: 'Delší vzdálenost nebo výraznější převýšení, místy náročnější terén jako skály a prudší úseky. Chce to lepší fyzičku.' },
  { id: 'Náročná', text: 'Výrazné převýšení nebo dlouhé úseky v těžkém terénu a pasáže, kde potřebuješ jistý krok. Chce to dobrou kondici a zkušenosti.' },
  { id: 'Velmi náročná', text: 'Dlouhá trasa, těžká fyzicky i technicky. Strmá stoupání, exponované úseky a náročné podmínky. Jen pro zkušené a dobře připravené.' }
]

// Filtr zemí ukáže jen ty, kde už nějaká výprava byla. Klíč je hodnota country z vypravy.js.
const countries = [
  { id: 'fi fi-cz', label: 'Česko' },
  { id: 'fi fi-sk', label: 'Slovensko' },
  { id: 'fi fi-pl', label: 'Polsko' },
  { id: 'fi fi-at', label: 'Rakousko' },
  { id: 'fi fi-de', label: 'Německo' }
]

const factTypes = [
  { type: 'vzdalenost', label: 'Vzdálenost', icon: 'mdi-map-marker-distance' },
  { type: 'obtiznost', label: 'Obtížnost', icon: 'mdi-gauge' },
  { type: 'nastoupano', label: 'Nastoupáno', icon: 'mdi-arrow-top-right' },
  { type: 'nejvyssi-bod', label: 'Nejvyšší bod', icon: 'mdi-image-filter-hdr' },
  { type: 'nejnizsi-bod', label: 'Nejnižší bod', icon: 'mdi-arrow-collapse-down' }
]

// '1152 m n.m.' => '1 152 m n. m.'
function formatFact(text) {
  return text
      .replace(/\d{4,}/, (number) => Number(number).toLocaleString('cs-CZ'))
      .replace('n.m.', 'n. m.')
}

function youtubeId(url) {
  return url.match(/(?:[?&]v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/)?.[1]
}

function prepareTrip(trip) {
  const facts = factTypes
      .map((fact) => ({ ...fact, text: trip.chips?.find((chip) => chip.type === fact.type)?.text }))
      .filter((fact) => fact.text)
      .map((fact) => ({ ...fact, text: formatFact(fact.text) }))

  return {
    ...trip,
    facts,
    difficulty: facts.find((fact) => fact.type === 'obtiznost')?.text ?? '',
    region: (trip.location ?? '').split('/').pop().trim(),
    text: trip.shortText || (trip.description ?? '').replace(/<[^>]*>/g, ' '),
    videos: (trip.videoLinks ?? [])
        .map((video) => ({ id: youtubeId(video.href), title: video.title }))
        .filter((video) => video.id)
  }
}

export default {
  data() {
    return {
      links: {
        facebook: 'https://www.facebook.com/groups/deflectoraprochazkari',
        youtubeSubscribe: 'https://www.youtube.com/c/DeflectorBushcraft?sub_confirmation=1'
      },
      difficulties,
      stats: getTripStats(),
      // Nejvyšší id (nejnovější výprava) nahoře
      trips: allTrips.map(prepareTrip).sort((a, b) => b.id - a.id),
      activeDifficulty: 'vse',
      activeCountry: 'vse',
      dialog: false,
      helpDialog: false,
      selected: null,
      playing: null,
      showMap: false
    }
  },
  computed: {
    totalDistance() {
      return Math.round(this.stats.distance).toLocaleString('cs-CZ')
    },
    tripsInCountry() {
      return this.trips.filter((trip) => this.activeCountry === 'vse' || trip.country === this.activeCountry)
    },
    // Počty u obtížnosti platí pro právě vybranou zemi
    difficultyFilters() {
      return [
        { id: 'vse', label: 'Všechny', count: this.tripsInCountry.length },
        ...difficulties
            .filter((level) => this.trips.some((trip) => trip.difficulty === level.id))
            .map((level) => ({
              id: level.id,
              label: level.id,
              count: this.tripsInCountry.filter((trip) => trip.difficulty === level.id).length
            }))
      ]
    },
    countryFilters() {
      return [
        { id: 'vse', label: 'Všude' },
        ...countries
            .filter((country) => this.trips.some((trip) => trip.country === country.id))
            .map((country) => ({ ...country, flag: country.id }))
      ]
    },
    visibleTrips() {
      if (this.activeDifficulty === 'vse') return this.tripsInCountry
      return this.tripsInCountry.filter((trip) => trip.difficulty === this.activeDifficulty)
    }
  },
  watch: {
    // Po zavření okna se video vypne
    dialog(isOpen) {
      if (!isOpen) this.playing = null
    }
  },
  mounted() {
    // Přímý odkaz na jednu výpravu, třeba do popisku videa: /trasy-tipy?otevrit=18
    const linked = this.trips.find((trip) => String(trip.id) === this.$route.query.otevrit)
    if (linked) this.open(linked)
  },
  methods: {
    open(trip) {
      this.selected = trip
      this.playing = null
      this.showMap = false
      this.dialog = true
    },
    resetFilters() {
      this.activeDifficulty = 'vse'
      this.activeCountry = 'vse'
    },
    scrollTo(name) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      this.$refs[name]?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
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

/* --- Filtry --- */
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

/* --- Karta výpravy --- */
.trips {
  margin-top: 32px;
}

.empty {
  padding: 32px 16px;
}

.trip-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  background: var(--paper);
  color: var(--ink);
  text-align: left;
  transition: transform 0.2s ease;
}

.trip-card:hover {
  transform: translateY(-3px);
}

.trip-card:focus-visible {
  outline: 3px solid var(--brown);
  outline-offset: 2px;
}

.trip-img {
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

.trip-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  padding: 14px 16px 16px;
  border-top: 4px solid var(--olive);
}

.trip-title {
  margin-bottom: 4px;
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.3;
}

.trip-region {
  margin-bottom: 8px;
  font-size: 0.85rem;
  opacity: 0.85;
}

.trip-text {
  display: -webkit-box;
  margin-bottom: 12px;
  overflow: hidden;
  font-size: 0.92rem;
  line-height: 1.5;
  opacity: 0.85;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

.trip-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  margin-top: auto;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--brown);
}

.trip-stats span {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
}

/* Na mobilu karta naležato, stejně jako ve Výbavě a Recenzích */
@media (max-width: 599px) {
  .trip-card {
    flex-direction: row;
  }

  .trip-img {
    flex: 0 0 122px;
  }

  .trip-img :deep(.v-responsive__sizer) {
    padding-bottom: 0 !important;
  }

  .trip-img :deep(.v-img) {
    height: 100%;
    min-height: 122px;
  }

  .trip-body {
    padding: 12px 14px;
    border-top: 0;
    border-left: 4px solid var(--olive);
  }

  .trip-text {
    margin-bottom: 8px;
    -webkit-line-clamp: 2;
  }

  .badge-new {
    top: 6px;
    left: 6px;
    padding: 2px 8px;
    font-size: 0.68rem;
  }
}

/* --- Detail výpravy --- */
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

.detail-region {
  font-size: 0.85rem;
  opacity: 0.95;
}

.detail .detail-body {
  padding: 20px;
}

.detail-img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  object-fit: cover;
}

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 8px;
  margin: 16px 0;
}

.facts > div {
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(123, 143, 59, 0.18);
}

.facts dt {
  display: flex;
  align-items: center;
  font-size: 0.8rem;
}

.facts dd {
  margin: 2px 0 0;
  font-size: 1.05rem;
  font-weight: 700;
}

.detail-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.story {
  margin-top: 24px;
  font-size: 1rem;
  line-height: 1.65;
}

.story p {
  margin-bottom: 12px;
}

.story ul {
  margin: 0 0 12px;
  padding-left: 20px;
}

.story li {
  margin: 4px 0;
}

.story-lead {
  margin-bottom: 8px;
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--brown);
}

.note {
  margin-bottom: 16px;
  padding: 14px 16px;
  border-left: 4px solid var(--olive);
  border-radius: 0 14px 14px 0;
  background: rgba(123, 143, 59, 0.12);
}

.story-part {
  margin-top: 24px;
}

.story-title {
  margin-bottom: 8px;
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.3;
}

.level + .level {
  margin-top: 18px;
}

.level p {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.55;
}

/* --- Video a mapa --- */
.media {
  margin-top: 28px;
  scroll-margin-top: 12px;
}

.video + .video {
  margin-top: 18px;
}

.video-title {
  margin: 8px 0 0;
  font-size: 0.95rem;
}

.player {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  overflow: hidden;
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

.poster:focus-visible,
.map-poster:focus-visible {
  outline: 3px solid var(--brown);
  outline-offset: -3px;
}

.map {
  display: block;
  width: 100%;
  height: 360px;
  border: 0;
  background: rgba(123, 143, 59, 0.2);
  border-radius: 16px;
}

.map-poster {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 180px;
  background: rgba(123, 143, 59, 0.2);
  color: var(--olive-dark);
  font-weight: 700;
  cursor: pointer;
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
  .trip-card,
  .poster-play {
    transition: none;
  }
}
</style>
