<template>
  <v-container class="page">
    <!-- ÚVOD -->
    <div class="text-center">
      <h4 class="mb-4">Blog</h4>
      <h5 class="mb-4">Co bychom rádi věděli, když jsme začínali</h5>
      <p class="intro">
        Tipy a zkušenosti z bushcraftu a pobytu venku. Vyber si, co zrovna řešíš.
      </p>
    </div>

    <!-- ČLÁNKY -->
    <section class="articles" aria-label="Přehled článků">
      <v-row>
        <v-col v-for="(article, index) in articles" :key="article.slug" cols="12" sm="6">
          <v-card :to="article.to" class="article-card h-100" rounded="xl" elevation="3">
            <div class="article-img">
              <v-img :src="article.image" :aspect-ratio="3 / 2" cover />
              <span v-if="index === 0" class="badge-new">Nejnovější</span>
            </div>
            <div class="article-body">
              <div class="article-title">{{ article.title }}</div>
              <p class="article-text">{{ article.text }}</p>
              <p class="article-foot">
                <span>Přečíst článek<v-icon icon="mdi-arrow-right" size="18" class="ml-1" /></span>
                <span class="article-author">{{ article.author }}</span>
              </p>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- KOMUNITA -->
    <section class="block cta text-center">
      <v-icon icon="mdi-lightbulb-on-outline" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">O čem máme napsat příště?</h4>
      <p class="intro mb-6">
        Hoď téma do FB skupiny <b>Deflector a Procházkáři</b>. Co se líp ukazuje, než píše, najdeš na YouTube.
      </p>
      <div class="cta-buttons">
        <v-btn :href="links.facebook" target="_blank" rel="noopener" color="#7b8f3b" size="large" rounded="xl" prepend-icon="mdi-facebook">
          Navrhnout téma
        </v-btn>
        <v-btn :href="links.youtubeSubscribe" target="_blank" rel="noopener" color="#593b15" size="large" rounded="xl" prepend-icon="mdi-youtube">
          Odebírat na YouTube
        </v-btn>
      </div>
    </section>
  </v-container>
</template>

<script>
// Články se přidávají v src/data/clanky.js, tady se nic neupravuje
import articles from '@/data/clanky.js'

export default {
  data() {
    return {
      articles,
      links: {
        facebook: 'https://www.facebook.com/groups/deflectoraprochazkari',
        youtubeSubscribe: 'https://www.youtube.com/c/DeflectorBushcraft?sub_confirmation=1'
      }
    }
  }
}
</script>

<style scoped>
/* Barvy webu: olivová lišta a karty, hnědé nadpisy, krémové pozadí */
.page {
  --olive: #7b8f3b;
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

.articles {
  margin-top: 32px;
}

.article-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--paper);
  color: var(--ink);
  transition: transform 0.2s ease;
}

.article-card:hover {
  transform: translateY(-3px);
}

.article-card:focus-visible {
  outline: 3px solid var(--brown);
  outline-offset: 2px;
}

.article-img {
  position: relative;
  background: rgba(123, 143, 59, 0.15);
}

/* Obrázky mají nahoře vlastní nápis, štítek je proto dole */
.badge-new {
  position: absolute;
  bottom: 10px;
  left: 10px;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--brown);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.article-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 16px 18px 18px;
  border-top: 4px solid var(--olive);
}

.article-title {
  margin-bottom: 6px;
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.3;
}

.article-text {
  margin-bottom: 14px;
  line-height: 1.5;
  opacity: 0.85;
}

.article-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 12px;
  margin: auto 0 0;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--brown);
}

.article-author {
  font-weight: 400;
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
  .article-card {
    transition: none;
  }
}
</style>
