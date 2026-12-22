<template>
  <v-container class="page">
    <!-- ÚVOD: společný obrázek a krátké představení -->
    <div class="hero">
      <img
          :src="spolecnaImage"
          alt="Kreslený obrázek: Deflector s batohem a Nikča na skále v podzimním lese"
          class="hero-img"
          width="1200"
          height="800"
      >
      <div class="hero-text">
        <h4 class="mb-3">Ahoj, jsme Deflector a&nbsp;Nikča</h4>
        <p class="hero-lead">Baví nás bushcraft, turistika a spaní venku. V létě i v mrazu.</p>
        <p class="hero-sub">
          Tenhle web jsme založili, abychom ti usnadnili cestu do přírody. Najdeš tu trasy, které jsme prošli,
          výbavu, kterou nosíme, a zkušenosti, které jsme si z lesa přinesli.
        </p>
        <div class="buttons">
          <v-btn to="/trasy-tipy" color="#7b8f3b" size="large" rounded="xl" prepend-icon="mdi-map-marker-path">
            Kam chodíme
          </v-btn>
          <v-btn to="/kontakty" color="#593b15" size="large" rounded="xl" variant="outlined" prepend-icon="mdi-email-outline">
            Napiš nám
          </v-btn>
        </div>
      </div>
    </div>

    <!-- KDO JE KDO -->
    <section class="block">
      <h4 class="text-center mb-6">Kdo je kdo</h4>
      <v-row>
        <v-col v-for="person in people" :key="person.name" cols="12" md="6">
          <article class="person">
            <div class="person-head">
              <v-icon :icon="person.icon" size="30" class="person-icon" />
              <h5>{{ person.name }}</h5>
            </div>
            <p v-for="text in person.texts" :key="text" class="person-text">{{ text }}</p>
            <router-link :to="person.to" class="person-link">
              {{ person.cta }}<v-icon icon="mdi-arrow-right" size="18" class="ml-1" />
            </router-link>
          </article>
        </v-col>
      </v-row>
    </section>

    <!-- V ČÍSLECH -->
    <section class="block numbers" aria-labelledby="v-cislech">
      <h4 id="v-cislech" class="mb-2">Výpravy na webu v číslech</h4>
      <p class="intro mb-6">Každou z nich najdeš v Našich trasách.</p>
      <dl class="numbers-grid">
        <div v-for="item in numbers" :key="item.label">
          <dt>{{ item.label }}</dt>
          <dd>{{ item.value }}</dd>
        </div>
      </dl>
    </section>

    <!-- NA ČEM NÁM ZÁLEŽÍ -->
    <section class="block">
      <h4 class="text-center mb-6">Na čem nám záleží</h4>
      <v-row>
        <v-col v-for="value in values" :key="value.title" cols="12" md="4">
          <div class="value">
            <v-icon :icon="value.icon" size="28" class="value-icon" />
            <div>
              <h5 class="value-title">{{ value.title }}</h5>
              <p class="value-text">{{ value.text }}</p>
            </div>
          </div>
        </v-col>
      </v-row>
    </section>

    <!-- KOMUNITA -->
    <section class="block cta text-center">
      <v-icon icon="mdi-campfire" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">Teď jsi na řadě ty</h4>
      <p class="intro mb-6">
        Představ se nám ve FB skupině <b>Deflector a Procházkáři</b>. Odkud jsi, kam chodíš nejradši
        a jestli spíš radši v hamace, ve stanu, nebo pod širákem?
      </p>
      <div class="buttons buttons--center">
        <v-btn :href="links.facebook" target="_blank" rel="noopener" color="#7b8f3b" size="large" rounded="xl" prepend-icon="mdi-facebook">
          Představit se
        </v-btn>
        <v-btn :href="links.youtubeSubscribe" target="_blank" rel="noopener" color="#593b15" size="large" rounded="xl" prepend-icon="mdi-youtube">
          Odebírat na YouTube
        </v-btn>
      </div>
    </section>
  </v-container>
</template>

<script>
import spolecnaImage from '@/assets/spolecna.webp';
import { getTripStats } from '@/data/vypravy.js';

// Česká čísla: mezera po tisících, desetinná čárka a pořádné minus
const format = value => value.toLocaleString('cs-CZ', { maximumFractionDigits: 1 }).replace('-', '−');
const withPlace = (label, place) => place ? `${label} (${place})` : label;

function tripWord(count) {
  if (count === 1) return 'výprava';
  return count >= 2 && count <= 4 ? 'výpravy' : 'výprav';
}

export default {
  name: 'About',
  data() {
    return {
      spolecnaImage,

      links: {
        facebook: 'https://www.facebook.com/groups/deflectoraprochazkari',
        youtubeSubscribe: 'https://www.youtube.com/c/DeflectorBushcraft?sub_confirmation=1'
      },

      // Všechno vychází z popisů výprav, recenzí a článků na webu.
      people: [
        {
          name: 'Deflector',
          icon: 'mdi-video-outline',
          texts: [
            'Stojí za YouTube kanálem Deflector Bushcraft a napsal většinu článků na blogu.',
            'Voděodolné ponožky otestoval rovnou v korytě Svratky a na zimní výsadek si na záda naložil 19,5 kila.'
          ],
          to: '/blog',
          cta: 'Číst blog'
        },
        {
          name: 'Nikča',
          icon: 'mdi-pot-steam-outline',
          texts: [
            'Pod převisem uvaří curry a k snídani v lese klidně štrúdl z tortilly. Na houby má vlastní radar.',
            'Testuje s námi výbavu a na blog sepsala, kde a jak se dá v přírodě legálně spát.'
          ],
          to: '/blog/01-pobyt',
          cta: 'Číst Nikčin článek'
        }
      ],

      values: [
        {
          icon: 'mdi-hiking',
          title: 'Praxe',
          text: 'Píšeme o místech, kde jsme byli, a o výbavě, kterou jsme zkoušeli venku.'
        },
        {
          icon: 'mdi-campfire',
          title: 'Pohoda a bezpečí',
          text: 'Pobyt v přírodě nemusí být boj o přežití. Může být bezpečný, pohodlný a zábavný.'
        },
        {
          icon: 'mdi-leaf',
          title: 'Respekt k přírodě',
          text: 'V lese jsme na návštěvě. Věříme v jednoduchost a v to, že po nás má zůstat takový, jaký byl.'
        }
      ]
    };
  },
  computed: {
    // Počítá se samo z výprav v src/data/vypravy.js, tady se nic neupravuje
    numbers() {
      const { count, distance, highest, coldest } = getTripStats();
      return [
        { value: format(count), label: tripWord(count) },
        { value: `${format(Math.round(distance))} km`, label: 'pěšky' },
        highest && { value: `${format(highest.value)} m`, label: withPlace('nejvyšší bod', highest.place) },
        coldest && { value: `${format(coldest.value)} °C`, label: withPlace('nejstudenější noc', coldest.place) }
      ].filter(Boolean);
    }
  }
};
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

/* --- Úvod --- */
.hero {
  display: grid;
  gap: 24px;
  text-align: center;
}

.hero-img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}

.hero-lead {
  margin-bottom: 12px;
  font-family: 'Josefin Sans', sans-serif;
  font-size: clamp(18px, 2.4vw, 21px);
  font-weight: 600;
  line-height: 1.4;
}

.hero-sub {
  margin-bottom: 24px;
  line-height: 1.6;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

@media (min-width: 960px) {
  .hero {
    grid-template-columns: 1.25fr 1fr;
    align-items: center;
    gap: 36px;
    text-align: left;
  }

  /* Vedle textu je obrázek vyšší, ořez z boků nechá oba lidi uprostřed */
  .hero-img {
    aspect-ratio: 1 / 1;
    object-fit: cover;
    object-position: 44% 50%;
  }

  .buttons:not(.buttons--center) {
    justify-content: flex-start;
  }
}

/* --- Kdo je kdo --- */
.person {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 20px;
  border-top: 4px solid var(--olive);
  border-radius: 24px;
  background: var(--paper);
  color: var(--ink);
  box-shadow: 0 2px 8px rgba(15, 26, 15, 0.18);
}

.person-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.person-icon,
.value-icon {
  color: var(--olive-dark);
}

.person-text {
  margin-bottom: 10px;
  line-height: 1.55;
}

.person-link {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  margin-top: auto;
  padding-block: 6px;
  color: var(--brown);
  font-weight: 700;
  text-decoration: none;
}

.person-link:hover {
  text-decoration: underline;
}

.person-link:focus-visible {
  outline: 3px solid var(--olive);
  outline-offset: 2px;
  border-radius: 6px;
}

/* --- V číslech --- */
.numbers {
  padding: 32px 20px;
  border-radius: 24px;
  background: var(--brown);
  color: #fff;
  text-align: center;
}

.numbers-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px 12px;
}

/* V kódu je popisek před číslem, na stránce pod ním */
.numbers-grid div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
}

.numbers-grid dt {
  font-size: 0.92rem;
  line-height: 1.4;
}

.numbers-grid dd {
  margin: 0;
  color: #d9e4a8;
  font-family: 'Josefin Sans', sans-serif;
  font-size: clamp(26px, 4vw, 34px);
  font-weight: 700;
  line-height: 1.3;
  white-space: nowrap;
}

/* --- Na čem nám záleží --- */
.value {
  display: flex;
  gap: 14px;
}

.value-title {
  margin-bottom: 4px;
}

.value-text {
  margin: 0;
  line-height: 1.55;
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

@media (max-width: 599px) {
  .numbers-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
