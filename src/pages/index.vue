<template>
  <v-container class="page">
    <!-- HERO: přivítání, krátký text, dvě hlavní cesty dál a logo -->
    <div class="hero">
      <div class="hero-text">
        <h3 class="welcome-title">Vítej ve světě lesů, hor a luk :-)</h3>
        <p class="hero-lead">
          Pro všechny, kdo vyrážejí za přírodou – ať už s batohem, či bez něj.
          S hamakou, nebo jen pod širák.
        </p>
        <p class="hero-sub">
          Sdílíme tipy na výlety, recenze výbavy, vychytávky do lesa a zkušenosti s přespáním v přírodě.
        </p>

        <div class="hero-buttons">
          <v-btn to="/trasy-tipy" color="#7b8f3b" size="large" rounded="xl" prepend-icon="mdi-map-marker-path">
            Kam vyrazit
          </v-btn>
          <v-btn to="/bushcraft" color="#593b15" size="large" rounded="xl" variant="outlined" prepend-icon="mdi-campfire">
            Co je bushcraft
          </v-btn>
        </div>
      </div>

      <img :src="logo" alt="Logo Deflector Bushcraft" class="hero-logo">
    </div>

    <!-- KAM DÁL: rozcestník na hlavní části webu -->
    <section class="block">
      <h4 class="text-center mb-2">Kam dál?</h4>
      <p class="lead text-center mb-6">Vyber si, co tě zajímá. Všechno je z praxe a z našich vandrů.</p>

      <v-row>
        <v-col v-for="tile in tiles" :key="tile.to" cols="12" sm="6" md="4">
          <v-card :to="tile.to" class="tile-card h-100" rounded="xl" elevation="3">
            <div class="tile-head">
              <v-icon :icon="tile.icon" size="30" class="tile-icon" />
              <span class="tile-title">{{ tile.title }}</span>
            </div>
            <p class="tile-text">{{ tile.text }}</p>
            <p class="tile-foot">
              {{ tile.cta }}<v-icon icon="mdi-arrow-right" size="18" class="ml-1" />
            </p>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- NOVÝ TADY? Hlavní video. Přehrávač YouTube se načte až po kliknutí. -->
    <section class="featured block" aria-labelledby="novy-tady">
      <p id="novy-tady" class="eyebrow">
        <v-icon icon="mdi-play-circle-outline" size="18" class="mr-1" />Nový tady? Začni tímhle videem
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
      <p class="lead">{{ featured.description }}</p>
    </section>

    <!-- POSLEDNÍ VÝPRAVY: tři nejnovější trasy ze stránky Naše trasy -->
    <section class="block">
      <h4 class="text-center mb-2">Poslední výpravy</h4>
      <p class="lead text-center mb-6">Kde jsme byli naposledy a jak to tam vypadalo.</p>

      <v-row>
        <v-col v-for="trip in trips" :key="trip.title" cols="12" md="4">
          <v-card to="/trasy-tipy" class="trip-card h-100" rounded="xl" elevation="4">
            <div class="trip-head">
              <span class="trip-emoji" aria-hidden="true">{{ trip.emoji }}</span>
              <div>
                <div class="trip-title">{{ trip.title }}</div>
                <div class="trip-region">
                  <v-icon icon="mdi-map-marker" size="16" class="mr-1" />{{ trip.region }}
                </div>
              </div>
            </div>
            <p class="trip-text">{{ trip.text }}</p>
            <div class="trip-stats">
              <span><v-icon icon="mdi-map-marker-distance" size="16" class="mr-1" />{{ trip.distance }}</span>
              <span><v-icon icon="mdi-gauge" size="16" class="mr-1" />{{ trip.difficulty }}</span>
              <span><v-icon icon="mdi-image-filter-hdr" size="16" class="mr-1" />{{ trip.maxAltitude }}</span>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <div class="text-center mt-6">
        <v-btn to="/trasy-tipy" color="#7b8f3b" variant="outlined" rounded="xl" append-icon="mdi-arrow-right">
          Všechny výpravy
        </v-btn>
      </div>
    </section>

    <!-- MOTTO -->
    <div class="motto block">
      <v-icon icon="mdi-pine-tree" size="32" class="motto-icon" />
      <p class="welcome-subtitle">Vstup do světa, kde se les stává domovem a stezky příběhem.</p>
    </div>

    <!-- Z BLOGU -->
    <section class="block">
      <h4 class="text-center mb-2">Z blogu</h4>
      <p class="lead text-center mb-6">Rady a zkušenosti, které by se nám hodily, když jsme začínali.</p>

      <v-row>
        <v-col v-for="post in posts" :key="post.to" cols="12" sm="6">
          <v-card :to="post.to" class="post-card h-100" rounded="xl" elevation="2">
            <v-icon :icon="post.icon" size="28" class="post-icon" />
            <div>
              <div class="post-title">{{ post.title }}</div>
              <div class="post-text">{{ post.text }}</div>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <div class="text-center mt-6">
        <v-btn to="/blog" color="#7b8f3b" variant="outlined" rounded="xl" append-icon="mdi-arrow-right">
          Všechny články
        </v-btn>
      </div>
    </section>

    <!-- KOMUNITA -->
    <section class="block cta text-center">
      <v-icon icon="mdi-campfire" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">Přisedni si k ohni</h4>
      <p class="lead mb-6">
        Ve FB skupině <b>Deflector a Procházkáři</b> se potkávají lidi, které baví pobyt venku.
        Přidej se a ukaž fotky ze svých vandrů, tipy na trasy nebo vychytávky do lesa.
        Nová videa najdeš na YouTube a fotky z cest na Instagramu.
      </p>
      <div class="cta-buttons">
        <v-btn :href="links.facebook" target="_blank" rel="noopener" color="#7b8f3b" size="large" rounded="xl" prepend-icon="mdi-facebook">
          Přidat se do skupiny
        </v-btn>
        <v-btn :href="links.youtubeSubscribe" target="_blank" rel="noopener" color="#593b15" size="large" rounded="xl" prepend-icon="mdi-youtube">
          Odebírat na YouTube
        </v-btn>
        <v-btn :href="links.instagram" target="_blank" rel="noopener" color="#593b15" size="large" rounded="xl" variant="outlined" prepend-icon="mdi-instagram">
          Instagram
        </v-btn>
      </div>
    </section>
  </v-container>
</template>


<script>
import logo from '@/assets/deflector_logo.png'

export default {
  data() {
    return {
      logo,
      playing: false,

      links: {
        facebook: 'https://www.facebook.com/groups/deflectoraprochazkari',
        youtubeSubscribe: 'https://www.youtube.com/c/DeflectorBushcraft?sub_confirmation=1',
        instagram: 'https://www.instagram.com/deflector_bushcraft'
      },

      // Rozcestník. Texty vycházejí z úvodů jednotlivých stránek.
      tiles: [
        {
          to: '/bushcraft',
          icon: 'mdi-campfire',
          title: 'Bushcraft',
          text: 'Co to vlastně je, hlavní dovednosti a videa o ohni, přístřešku a výrobě v táboře.',
          cta: 'Začni tady'
        },
        {
          to: '/trasy-tipy',
          icon: 'mdi-map-marker-path',
          title: 'Naše trasy',
          text: 'Osvědčené trasy pro vandry a treky s popisem, mapou a hodnocením obtížnosti.',
          cta: 'Vybrat trasu'
        },
        {
          to: '/vybava',
          icon: 'mdi-bag-personal-outline',
          title: 'Výbava',
          text: 'S čím chodíme na výsadky: vaření, výstroj, nocování a oblečení.',
          cta: 'Ukázat výbavu'
        },
        {
          to: '/recenze',
          icon: 'mdi-star-outline',
          title: 'Recenze výbavy',
          text: 'Výbava vyzkoušená v terénu: čelovky, boty, vařiče, kávovar a další.',
          cta: 'Číst recenze'
        },
        {
          to: '/priroda',
          icon: 'mdi-leaf',
          title: 'Příroda',
          text: 'Atlas bylin, stromů a léčivých rostlin, zajímavosti a videa o přírodě.',
          cta: 'Poznávat přírodu'
        },
        {
          to: '/blog',
          icon: 'mdi-notebook-outline',
          title: 'Blog',
          text: 'Tipy, zkušenosti a příběhy z cest, které tě přiblíží k přírodě.',
          cta: 'Číst blog'
        }
      ],

      featured: {
        id: 'AY18GcgunJg',
        title: 'Základy Bushcraftu ➠ První kroky ve světě přežití v divočině',
        description: 'Můj pohled na to, co je to bushcraft. Úvod do celé problematiky pro každého, kdo s pobytem v lese začíná.'
      },

      // Tři nejnovější výpravy ze stránky Naše trasy. Při nové výpravě přidej záznam nahoru a poslední smaž.
      trips: [
        {
          emoji: '❄️',
          title: 'Přes Prosíčka na Štarkov',
          region: 'Vysočina',
          text: 'Dvoudenní zimní výsadek do Žďárských vrchů. Deset centimetrů prašanu, skalní vyhlídky a první pořádně mrazivá noc v hamakách.',
          distance: '20,17 km',
          difficulty: 'Střední',
          maxAltitude: '748 m n. m.'
        },
        {
          emoji: '🍂',
          title: 'Vizovické vrchy a Beskydy',
          region: 'Valašsko',
          text: 'Podzimní výsadek z Lužné. Pískovcové labyrinty, vyhlídky na hřebenech a bivak na tichém místě.',
          distance: '24,99 km',
          difficulty: 'Střední',
          maxAltitude: '781 m n. m.'
        },
        {
          emoji: '⛏️',
          title: 'Štoly, mlha a houbařský ráj',
          region: 'Severní Morava',
          text: 'Zlaté hory na podzim. Historické štoly ze 16. století, Černé jezero, vyhlídky a houbařské žně.',
          distance: '19,95 km',
          difficulty: 'Střední',
          maxAltitude: '978 m n. m.'
        }
      ],

      // Články z blogu, nejnovější nahoře.
      posts: [
        {
          to: '/blog/04-zimnihamaka',
          icon: 'mdi-snowflake',
          title: 'Jak na zimní spaní v hamace',
          text: 'Co je potřeba a na co nezapomenout.'
        },
        {
          to: '/blog/03-pristresek',
          icon: 'mdi-home-roof',
          title: 'Výběr vhodného místa pro bushcraft tábor',
          text: 'Jak najít ideální místo pro stavbu přístřešku.'
        },
        {
          to: '/blog/02-pet-chyb',
          icon: 'mdi-alert-circle-outline',
          title: '5 největších chyb začínajícího bushcraftera',
          text: 'A jak se jim vyhnout.'
        },
        {
          to: '/blog/01-pobyt',
          icon: 'mdi-scale-balance',
          title: 'Pobyt a spaní v přírodě legálně',
          text: 'Základní informace o tom, kde a jak se v přírodě smí spát.'
        }
      ]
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

.lead {
  max-width: 640px;
  margin-inline: auto;
  line-height: 1.6;
  opacity: 0.85;
}

/* --- Hero --- */
.hero {
  display: grid;
  grid-template-columns: 1fr;
  justify-items: center;
  gap: 24px;
  text-align: center;
}

/* Globální styl h3 má velikost s !important, proto ji tady přebíjíme stejně */
.welcome-title {
  font-size: clamp(26px, 4.4vw, 34px) !important;
  line-height: 1.15;
  margin-bottom: 16px;
}

.hero-lead {
  font-family: 'Josefin Sans', sans-serif;
  font-size: clamp(18px, 2.4vw, 22px);
  font-weight: 600;
  line-height: 1.4;
  margin-bottom: 12px;
}

.hero-sub {
  line-height: 1.6;
  margin-bottom: 24px;
}

.hero-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.hero-logo {
  width: min(240px, 60vw);
  height: auto;
  order: -1;
}

@media (min-width: 960px) {
  .hero {
    grid-template-columns: 1.4fr 1fr;
    align-items: center;
    text-align: left;
    gap: 40px;
  }

  .hero-buttons {
    justify-content: flex-start;
  }

  .hero-logo {
    width: 320px;
    order: 0;
  }
}

/* --- Rozcestník --- */
.tile-card {
  display: flex;
  flex-direction: column;
  padding: 18px 18px 14px;
  background: var(--paper);
  color: var(--ink);
  border-top: 4px solid var(--olive);
  transition: transform 0.2s ease;
}

.tile-card:hover {
  transform: translateY(-3px);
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
  font-size: 1.25rem;
  font-weight: 700;
}

.tile-text {
  flex: 1;
  margin-bottom: 12px;
  line-height: 1.5;
  font-size: 0.95rem;
}

.tile-foot {
  display: flex;
  align-items: center;
  margin: 0;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--brown);
}

/* --- Nový tady --- */
.featured {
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

/* --- Poslední výpravy --- */
.trip-card {
  display: flex;
  flex-direction: column;
  padding: 18px;
  background: var(--olive);
  color: #fff;
}

.trip-head {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  margin-bottom: 10px;
}

.trip-emoji {
  font-size: 2rem;
  line-height: 1;
}

.trip-title {
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.25;
}

.trip-region {
  display: flex;
  align-items: center;
  font-size: 0.85rem;
  opacity: 0.9;
}

.trip-text {
  flex: 1;
  margin-bottom: 14px;
  line-height: 1.5;
  font-size: 0.95rem;
}

.trip-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.trip-stats span {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.18);
  font-size: 0.8rem;
  font-weight: 700;
}

/* --- Motto --- */
.motto {
  padding: 32px 20px;
  border-radius: 24px;
  background: var(--brown);
  color: #fff;
  text-align: center;
}

.motto-icon {
  color: #d9e4a8;
  margin-bottom: 8px;
}

.welcome-subtitle {
  max-width: 640px;
  margin: 0 auto;
  font-family: 'Josefin Sans', sans-serif;
  font-size: clamp(20px, 3.5vw, 28px);
  font-weight: 700;
  line-height: 1.3;
}

/* --- Blog --- */
.post-card {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 16px 18px;
  background: var(--paper);
  color: var(--ink);
  border-left: 4px solid var(--olive);
}

.post-card:hover {
  border-left-color: var(--brown);
}

.post-icon {
  color: var(--olive-dark);
  margin-top: 2px;
}

.post-title {
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 4px;
}

.post-text {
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
