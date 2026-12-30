<template>
  <v-container class="page">
    <v-btn to="/priroda" variant="text" color="#593b15" rounded="xl" class="text-none back" prepend-icon="mdi-arrow-left">
      Příroda
    </v-btn>

    <!-- ÚVOD a filtr -->
    <div class="text-center">
      <h4 class="mb-4">Bylinky a stromy</h4>
      <h5 class="mb-4">Víš, kolem čeho v lese chodíš?</h5>
      <p class="intro mb-6">
        U každé rostliny najdeš, podle čeho ji poznáš, čím je zajímavá, a video přímo z terénu.
      </p>

      <div class="filters" role="group" aria-label="Filtr rostlin">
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

    <!-- PŘEHLED ROSTLIN -->
    <section class="items" aria-label="Přehled rostlin">
      <v-row>
        <v-col v-for="plant in visiblePlants" :key="plant.id" cols="12" sm="6" md="4">
          <v-card tag="button" type="button" class="item-card h-100" rounded="xl" elevation="3" @click="open(plant)">
            <div class="item-img">
              <v-img :src="plant.image" :aspect-ratio="16 / 9" cover />
              <span v-if="plant.invasive" class="badge">Invazní</span>
            </div>
            <div class="item-body">
              <div class="item-title">{{ plant.name }}</div>
              <div class="latin">{{ plant.latin }}</div>
              <p class="item-text">{{ plant.summary }}</p>
              <p class="item-foot">Dozvědět se víc<v-icon icon="mdi-arrow-right" size="18" class="ml-1" /></p>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- KOMUNITA -->
    <section class="block cta text-center">
      <v-icon icon="mdi-leaf" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">Kterou rostlinu máme přidat příště?</h4>
      <p class="intro mb-6">
        Napiš ji do FB skupiny <b>Deflector a Procházkáři</b>. A když venku na něco narazíš a nevíš, co to je,
        pošli tam fotku.
      </p>
      <div class="cta-buttons">
        <v-btn :href="links.facebook" target="_blank" rel="noopener" color="#7b8f3b" size="large" rounded="xl" prepend-icon="mdi-facebook">
          Napsat do skupiny
        </v-btn>
        <v-btn to="/priroda/vzdelavani" color="#593b15" size="large" rounded="xl" prepend-icon="mdi-school-outline">
          Videa o přírodě
        </v-btn>
      </div>
    </section>

    <!-- DETAIL ROSTLINY -->
    <v-dialog v-model="dialog" max-width="820" scrollable>
      <v-card v-if="selected" class="detail" rounded="xl" role="dialog" aria-labelledby="rostlina-nazev">
        <div class="detail-bar">
          <div>
            <div id="rostlina-nazev" class="detail-title">{{ selected.name }}</div>
            <div class="detail-latin">{{ selected.latin }}</div>
          </div>
          <v-btn icon="mdi-close" variant="text" color="#fff" aria-label="Zavřít rostlinu" @click="dialog = false" />
        </div>

        <v-card-text class="detail-body">
          <img :src="selected.image" :alt="selected.name" class="detail-img">

          <dl class="facts">
            <div v-for="fact in selected.facts" :key="fact.label">
              <dt>{{ fact.label }}</dt>
              <dd>{{ fact.text }}</dd>
            </div>
          </dl>

          <p>{{ selected.summary }}</p>

          <div v-if="selected.warning" class="warning">
            <v-icon icon="mdi-alert-outline" size="22" />
            <span>{{ selected.warning }}</span>
          </div>

          <div class="part-title" role="heading" aria-level="3">Jak vypadá</div>
          <ul>
            <li v-for="point in selected.look" :key="point">{{ point }}</li>
          </ul>

          <template v-for="part in selected.sections" :key="part.title">
            <div class="part-title" role="heading" aria-level="3">{{ part.title }}</div>
            <p v-for="paragraph in part.text" :key="paragraph">{{ paragraph }}</p>
          </template>

          <div class="part-title" role="heading" aria-level="3">Video z terénu</div>
          <VideoPlayer :video-id="selected.videoId" :title="selected.name" :active="dialog" />

          <div v-if="selected.links" class="more">
            <v-btn
                v-for="link in selected.links"
                :key="link.label"
                :to="link.to"
                :href="link.href"
                :target="link.href ? '_blank' : undefined"
                :rel="link.href ? 'noopener' : undefined"
                :prepend-icon="link.icon"
                color="#593b15"
                variant="outlined"
                rounded="xl"
                class="text-none"
            >
              {{ link.label }}
            </v-btn>
          </div>

          <details class="taxonomy">
            <summary>Zařazení a další názvy</summary>
            <ul>
              <li v-for="row in selected.taxonomy" :key="row.label"><b>{{ row.label }}:</b> {{ row.text }}</li>
            </ul>
          </details>

          <p class="note">
            Informace o jedlosti a léčivých účincích ber jako zajímavost, ne jako návod. Co stoprocentně nepoznáš, nejez.
          </p>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
// Rostliny se přidávají v src/data/rostliny.js, tady se nic neupravuje
import plants from '@/data/rostliny.js'
import VideoPlayer from '@/components/VideoPlayer.vue'

const filters = [
  { id: 'vse', label: 'Vše', icon: 'mdi-sprout-outline', match: () => true },
  { id: 'bylina', label: 'Byliny', icon: 'mdi-flower-outline', match: (plant) => plant.group === 'bylina' },
  { id: 'strom', label: 'Stromy', icon: 'mdi-tree-outline', match: (plant) => plant.group === 'strom' },
  { id: 'invazni', label: 'Invazní', icon: 'mdi-alert-outline', match: (plant) => plant.invasive === true }
]

export default {
  components: { VideoPlayer },
  data() {
    return {
      links: {
        facebook: 'https://www.facebook.com/groups/deflectoraprochazkari'
      },
      filters: filters.map((filter) => ({ ...filter, count: plants.filter(filter.match).length })),
      activeFilter: 'vse',
      dialog: false,
      selected: null
    }
  },
  computed: {
    visiblePlants() {
      return plants.filter(filters.find((filter) => filter.id === this.activeFilter).match)
    }
  },
  mounted() {
    // Přímý odkaz na jednu rostlinu, třeba do popisku videa: /priroda/bylinky?otevrit=habr
    const linked = plants.find((plant) => plant.id === this.$route.query.otevrit)
    if (linked) this.open(linked)
  },
  methods: {
    open(plant) {
      this.selected = plant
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

.badge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 3px 10px;
  border-radius: 999px;
  background: #b3261e;
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
}

.latin {
  margin-bottom: 8px;
  font-size: 0.88rem;
  font-style: italic;
  opacity: 0.85;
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

.detail-body ul {
  margin-bottom: 12px;
  padding-left: 20px;
}

.detail-body li {
  margin: 4px 0;
}

.detail-latin {
  font-size: 0.88rem;
  font-style: italic;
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
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 8px;
  margin: 16px 0;
}

.facts > div {
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(123, 143, 59, 0.18);
}

.facts dt {
  font-size: 0.8rem;
}

.facts dd {
  margin: 2px 0 0;
  font-weight: 700;
  line-height: 1.4;
}

.warning {
  display: flex;
  gap: 10px;
  margin: 16px 0;
  padding: 12px 14px;
  border-left: 4px solid #b3261e;
  border-radius: 0 14px 14px 0;
  background: rgba(179, 38, 30, 0.08);
  font-weight: 500;
  line-height: 1.5;
}

.warning .v-icon {
  flex: none;
  color: #b3261e;
}

.part-title {
  margin: 22px 0 8px;
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--brown);
}

.more {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.taxonomy {
  margin-top: 20px;
}

.taxonomy summary {
  font-weight: 700;
  color: var(--brown);
  cursor: pointer;
}

.taxonomy ul {
  margin-top: 8px;
}

.detail-body .note {
  margin: 16px 0 0;
  font-size: 0.85rem;
  opacity: 0.8;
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
