<template>
  <v-container class="page">
    <!-- ÚVOD: obrázek, krátké pozvání a e-mail -->
    <div class="hero">
      <img
          :src="kontaktyImage"
          alt="Kreslený obrázek: Nikča mává a Deflector fotí selfie na horské cestě"
          class="hero-img"
          width="1200"
          height="800"
      >
      <div class="hero-text">
        <h4 class="mb-3">Ozvi se nám</h4>
        <p class="hero-lead">Máš dotaz, tip na trasu nebo nápad na spolupráci?</p>
        <p class="hero-sub">Napiš nám na e-mail, nebo se zeptej rovnou ve skupině.</p>

        <!-- Adresa je vidět celá a jde zkopírovat, protože tlačítko nefunguje lidem bez poštovního programu -->
        <div class="email">
          <span class="email-address">{{ email }}</span>
          <v-btn
              :icon="copied ? 'mdi-check' : 'mdi-content-copy'"
              aria-label="Zkopírovat e-mail"
              color="#593b15"
              variant="text"
              size="small"
              @click="copyEmail"
          />
        </div>
        <p class="email-status" role="status">{{ copyStatus }}</p>

        <div class="buttons">
          <v-btn :href="mailto()" color="#7b8f3b" size="large" rounded="xl" prepend-icon="mdi-email-outline">
            Napsat e-mail
          </v-btn>
        </div>
      </div>
    </div>

    <!-- KAM S ČÍM -->
    <section class="block">
      <h4 class="text-center mb-2">Kam s čím</h4>
      <p class="intro text-center mb-6">Vyber si, co tě zajímá, a dostaneš se na správné místo.</p>
      <v-row>
        <v-col v-for="topic in topics" :key="topic.title" cols="12" sm="6">
          <v-card
              :href="topic.href"
              :target="topic.external ? '_blank' : undefined"
              :rel="topic.external ? 'noopener' : undefined"
              class="topic h-100"
              rounded="xl"
              elevation="3"
          >
            <div class="topic-head">
              <v-icon :icon="topic.icon" size="30" class="topic-icon" />
              <span class="topic-title">{{ topic.title }}</span>
            </div>
            <p class="topic-text">{{ topic.text }}</p>
            <p class="topic-foot">
              {{ topic.cta }}<v-icon icon="mdi-arrow-right" size="18" class="ml-1" />
            </p>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- NEJDŘÍV SE PODÍVEJ: odpovědi, které už na webu jsou -->
    <section class="block">
      <h4 class="text-center mb-6">Možná už to na webu máme</h4>
      <v-row>
        <v-col v-for="answer in answers" :key="answer.to" cols="12" md="4">
          <v-card :to="answer.to" class="answer h-100" rounded="xl" elevation="2">
            <v-icon :icon="answer.icon" size="26" class="topic-icon" />
            <span>{{ answer.question }}</span>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- KOMUNITA -->
    <section class="block cta text-center">
      <v-icon icon="mdi-campfire" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">Kde nás najdeš</h4>
      <p class="intro mb-6">
        Přidej se k nám do FB skupiny <b>Deflector a Procházkáři</b>. Videa najdeš na YouTube
        a sledovat nás můžeš i na Instagramu.
      </p>
      <div class="buttons buttons--center">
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
import kontaktyImage from '@/assets/kontakty.webp';

const EMAIL = 'DeflectorCZ@gmail.com';

const links = {
  facebook: 'https://www.facebook.com/groups/deflectoraprochazkari',
  youtube: 'https://www.youtube.com/c/DeflectorBushcraft',
  youtubeSubscribe: 'https://www.youtube.com/c/DeflectorBushcraft?sub_confirmation=1',
  instagram: 'https://www.instagram.com/deflector_bushcraft'
};

// Předmět zprávy se vyplní sám, takže je hned vidět, čeho se e-mail týká
function mailto(subject) {
  return `mailto:${EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
}

export default {
  name: 'Kontakty',
  data() {
    return {
      kontaktyImage,
      email: EMAIL,
      links,
      copied: false,
      copyStatus: '',

      topics: [
        {
          icon: 'mdi-help-circle-outline',
          title: 'Dotaz na výbavu nebo spaní venku',
          text: 'Zeptej se ve skupině. Odpovědět ti může víc lidí a odpověď pomůže i ostatním.',
          cta: 'Zeptat se ve skupině',
          href: links.facebook,
          external: true
        },
        {
          icon: 'mdi-map-marker-plus-outline',
          title: 'Tip na trasu',
          text: 'Znáš místo, které stojí za výsadek? Napiš, kde to je a co je tam zajímavého. Nejlíp i s odkazem na mapu.',
          cta: 'Poslat tip',
          href: mailto('Tip na trasu')
        },
        {
          icon: 'mdi-handshake-outline',
          title: 'Spolupráce',
          text: 'Napiš, o co jde, a přidej odkaz na web nebo výrobek. Výbavu zkoušíme venku, ne na stole.',
          cta: 'Napsat o spolupráci',
          href: mailto('Spolupráce')
        },
        {
          icon: 'mdi-comment-text-outline',
          title: 'Dotaz k videu',
          text: 'Napiš komentář přímo pod video. Bude jasné, čeho se týká, a uvidí ho i ostatní.',
          cta: 'Otevřít YouTube',
          href: links.youtube,
          external: true
        }
      ],

      answers: [
        { icon: 'mdi-bag-personal-outline', question: 'Co nosíme na výsadky?', to: '/vybava' },
        { icon: 'mdi-map-marker-path', question: 'Kudy jsme šli a kde je mapa?', to: '/trasy-tipy' },
        { icon: 'mdi-scale-balance', question: 'Kde se dá legálně spát?', to: '/blog/01-pobyt' }
      ]
    };
  },
  beforeUnmount() {
    clearTimeout(this.copyTimer);
  },
  methods: {
    mailto,
    async copyEmail() {
      clearTimeout(this.copyTimer);
      try {
        await navigator.clipboard.writeText(this.email);
        this.copied = true;
        this.copyStatus = 'Zkopírováno';
      } catch {
        this.copied = false;
        this.copyStatus = 'Kopírování nevyšlo, označ adresu ručně.';
      }
      this.copyTimer = setTimeout(() => {
        this.copied = false;
        this.copyStatus = '';
      }, 3000);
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
  margin-bottom: 16px;
  line-height: 1.6;
}

.email {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px 4px 16px;
  border-radius: 999px;
  background: var(--paper);
  box-shadow: 0 1px 4px rgba(15, 26, 15, 0.2);
}

.email-address {
  font-weight: 700;
  overflow-wrap: anywhere;
}

/* Výška je pevná, aby stránka po zkopírování neposkočila */
.email-status {
  min-height: 24px;
  margin: 4px 0;
  font-size: 0.88rem;
  line-height: 24px;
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

  /* Vedle textu je obrázek vyšší, ořez z boků nechá oba lidi i mávající ruku */
  .hero-img {
    aspect-ratio: 1 / 1;
    object-fit: cover;
    object-position: 72% 50%;
  }

  .buttons:not(.buttons--center) {
    justify-content: flex-start;
  }
}

/* --- Kam s čím --- */
.topic {
  display: flex;
  flex-direction: column;
  padding: 18px 18px 14px;
  border-top: 4px solid var(--olive);
  background: var(--paper);
  color: var(--ink);
  transition: transform 0.2s ease;
}

.topic:hover {
  transform: translateY(-3px);
  border-top-color: var(--brown);
}

.topic-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.topic-icon {
  flex: none;
  color: var(--olive-dark);
}

.topic-title {
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.25;
}

.topic-text {
  flex: 1;
  margin-bottom: 12px;
  line-height: 1.5;
}

.topic-foot {
  display: flex;
  align-items: center;
  margin: 0;
  color: var(--brown);
  font-size: 0.95rem;
  font-weight: 700;
}

/* --- Možná už to na webu máme --- */
.answer {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 18px;
  border-left: 4px solid var(--olive);
  background: var(--paper);
  color: var(--ink);
  font-weight: 700;
  line-height: 1.4;
}

.answer:hover {
  border-left-color: var(--brown);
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

@media (prefers-reduced-motion: reduce) {
  .topic {
    transition: none;
  }
}
</style>
