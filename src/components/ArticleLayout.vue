<template>
  <v-container class="page">
    <v-btn to="/blog" variant="text" color="#593b15" rounded="xl" class="text-none back" prepend-icon="mdi-arrow-left">
      Všechny články
    </v-btn>

    <article>
      <!-- ÚVOD ČLÁNKU -->
      <header class="text-center">
        <h4 class="mb-3">{{ title || article.title }}</h4>
        <p class="meta mb-6">
          <span><v-icon icon="mdi-account-outline" size="18" class="mr-1" />{{ article.author }}</span>
          <span v-if="minutes"><v-icon icon="mdi-clock-outline" size="18" class="mr-1" />{{ minutes }} min čtení</span>
        </p>
        <img :src="article.image" alt="" width="1200" height="800" class="cover">
      </header>

      <!-- OBSAH se poskládá sám z nadpisů h5 v článku -->
      <nav v-if="chapters.length > 2" class="toc" aria-label="Obsah článku">
        <div class="toc-title">V článku najdeš</div>
        <ol>
          <li v-for="(chapter, index) in chapters" :key="chapter">
            <button type="button" @click="scrollTo(index)">{{ chapter }}</button>
          </li>
        </ol>
      </nav>

      <div ref="text" class="text">
        <slot />
      </div>
    </article>

    <!-- DALŠÍ ČLÁNKY -->
    <section class="block">
      <h4 class="text-center mb-6">Další články</h4>
      <v-row justify="center">
        <v-col v-for="other in others" :key="other.slug" cols="12" sm="4">
          <v-card :to="other.to" class="other-card h-100" rounded="xl" elevation="2">
            <v-icon :icon="other.icon" size="28" class="other-icon" />
            <div class="other-title">{{ other.title }}</div>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- KOMUNITA -->
    <section class="block cta text-center">
      <v-icon icon="mdi-campfire" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">Jak to máš ty?</h4>
      <p class="intro mb-6">
        Napiš svoji zkušenost do FB skupiny <b>Deflector a Procházkáři</b>. Nová videa z lesa najdeš na YouTube.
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
  </v-container>
</template>

<script>
/*
  Společný vzhled všech článků na Blogu.
    slug    název souboru článku bez .vue, podle něj se najde obrázek a autor v src/data/clanky.js
    title   nepovinný delší nadpis, jinak se vezme ten z clanky.js

  Co jde použít uvnitř článku:
    <h5>              nadpis kapitoly, sám se objeví v obsahu
    <h6>              menší nadpis
    <div class="tip"> zvýrazněný rámeček
    <div class="duo"> text a fotka vedle sebe
    <img class="photo">  fotka přes celou šířku
*/
import articles from '@/data/clanky.js'

export default {
  name: 'ArticleLayout',
  props: {
    slug: { type: String, required: true },
    title: { type: String, default: '' }
  },
  data() {
    return {
      links: {
        facebook: 'https://www.facebook.com/groups/deflectoraprochazkari',
        youtubeSubscribe: 'https://www.youtube.com/c/DeflectorBushcraft?sub_confirmation=1'
      },
      chapters: [],
      minutes: 0
    }
  },
  computed: {
    article() {
      return articles.find((article) => article.slug === this.slug) ?? {}
    },
    others() {
      return articles.filter((article) => article.slug !== this.slug).slice(0, 3)
    }
  },
  mounted() {
    // Číslo na začátku nadpisu („1) “) se vynechá, obsah čísluje sám
    this.chapters = this.headings().map((heading) => heading.textContent.trim().replace(/^\d+\)\s*/, ''))
    // Běžné tempo čtení je kolem 200 slov za minutu
    this.minutes = Math.max(1, Math.round(this.$refs.text.textContent.trim().split(/\s+/).length / 200))
  },
  methods: {
    headings() {
      return [...this.$refs.text.querySelectorAll('h5')]
    },
    scrollTo(index) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      this.headings()[index]?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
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

.back {
  margin-bottom: 16px;
}

.intro {
  max-width: 640px;
  margin-inline: auto;
  line-height: 1.6;
}

article {
  max-width: 720px;
  margin-inline: auto;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px 18px;
  font-size: 0.92rem;
}

.cover {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 24px;
}

/* --- Obsah článku --- */
.toc {
  margin-top: 28px;
  padding: 18px 22px;
  border-left: 4px solid var(--olive);
  border-radius: 16px;
  background: var(--paper);
  color: var(--ink);
}

.toc-title {
  margin-bottom: 6px;
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
}

.toc ol {
  margin: 0;
  padding-left: 22px;
}

.toc button {
  vertical-align: top;
  padding: 5px 0;
  color: var(--brown);
  font-weight: 500;
  line-height: 1.4;
  text-align: left;
  cursor: pointer;
}

.toc button:hover {
  text-decoration: underline;
}

.toc button:focus-visible {
  outline: 3px solid var(--brown);
  outline-offset: 2px;
}

/* --- Text článku --- */
.text {
  margin-top: 28px;
  font-size: 1.05rem;
  line-height: 1.7;
}

.text :deep(p) {
  margin-bottom: 14px;
}

.text :deep(h5) {
  margin: 44px 0 14px;
  padding-top: 4px;
  font-size: 1.45rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--brown);
  scroll-margin-top: 56px;
}

.text :deep(h6) {
  margin: 22px 0 8px;
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.3;
}

.text :deep(ul),
.text :deep(ol) {
  margin: 0 0 16px;
  padding-left: 24px;
}

.text :deep(li) {
  margin: 6px 0;
}

.text :deep(a) {
  color: var(--brown);
  font-weight: 700;
}

.text :deep(.tip) {
  margin: 20px 0;
  padding: 18px 20px 6px;
  border-left: 4px solid var(--olive);
  border-radius: 16px;
  background: var(--paper);
  color: var(--ink);
}

.text :deep(.tip h6) {
  margin-top: 0;
}

.text :deep(.duo) {
  display: grid;
  gap: 20px;
  margin: 20px 0;
}

.text :deep(.duo h6:first-child) {
  margin-top: 0;
}

.text :deep(.duo img),
.text :deep(.photo) {
  display: block;
  width: 100%;
  height: auto;
  max-height: 420px;
  border-radius: 16px;
  object-fit: cover;
}

.text :deep(.photo) {
  margin: 20px 0;
}

@media (min-width: 700px) {
  .text :deep(.duo) {
    grid-template-columns: 1fr 260px;
    align-items: start;
  }
}

/* --- Další články --- */
.other-card {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 16px;
  border-left: 4px solid var(--olive);
  background: var(--paper);
  color: var(--ink);
  transition: transform 0.2s ease;
}

.other-card:hover {
  transform: translateY(-3px);
}

.other-icon {
  color: var(--olive-dark);
}

.other-title {
  font-family: 'Josefin Sans', sans-serif;
  font-weight: 700;
  line-height: 1.35;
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
  .other-card {
    transition: none;
  }
}
</style>
