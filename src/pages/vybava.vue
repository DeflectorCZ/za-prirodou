<template>
  <v-container class="page">
    <!-- ÚVOD: nadpis, krátký text, rychlé odkazy na kategorie a poznámka k affiliate odkazům -->
    <div class="hero text-center">
      <h4 class="mb-4">Jaká je moje výbava a co mám na sobě při výsadcích</h4>

      <p class="intro mb-6">
        Správné vybavení je klíčem k pohodlnému a bezpečnému pobytu v přírodě. Najdeš tu věci, které nosíme
        na bushcraft, vandry i treky: od vaření přes nocování v hamace až po oblečení.
      </p>

      <nav class="jump" aria-label="Kategorie výbavy">
        <v-chip
            v-for="group in sortedGroupItems"
            :key="group.id"
            :prepend-icon="group.icon"
            color="#593b15"
            variant="outlined"
            @click="scrollTo(group.anchor)"
        >
          {{ group.title }}<span class="chip-count">{{ group.items.length }}</span>
        </v-chip>
      </nav>

      <p class="affiliate-note mt-6">
        <v-icon icon="mdi-information-outline" size="16" class="mr-1" />
        Některé odkazy jsou affiliate. Když přes ně nakoupíš, dostaneme malou provizi a tebe to nestojí nic navíc.
        Díky, že tím podporuješ web i kanál.
      </p>
    </div>

    <!-- KATEGORIE: banner s fotkou a pod ním rovnou věci, bez proklikávání do okna -->
    <section
        v-for="group in sortedGroupItems"
        :id="group.anchor"
        :key="group.id"
        class="block"
    >
      <div class="group-banner">
        <img :src="group.image" alt="" loading="lazy">
        <div class="group-banner-text">
          <v-icon :icon="group.icon" size="30" />
          <h4 class="group-title">{{ group.title }}</h4>
          <p class="group-desc">{{ group.description }}</p>
        </div>
        <span class="group-count">{{ countLabel(group.items.length) }}</span>
      </div>

      <p v-if="group.related" class="related mt-3">
        <v-icon icon="mdi-book-open-variant" size="18" class="mr-1" />
        <router-link :to="group.related.to">{{ group.related.label }}</router-link>
      </p>

      <v-row class="mt-2">
        <v-col
            v-for="(item, idx) in visibleItems(group)"
            :key="item.id"
            cols="12"
            sm="6"
            md="4"
        >
          <v-card class="gear-card h-100" rounded="xl" elevation="3">
            <div class="gear-img">
              <v-img v-if="item.image" :src="item.image" :alt="item.title" :aspect-ratio="4 / 3" cover />
              <div v-else class="gear-img-empty">
                <v-icon :icon="group.icon" size="40" />
              </div>
              <span v-if="idx === 0" class="badge-new">Nově přidáno</span>
            </div>

            <div class="gear-body">
              <div class="gear-title">{{ item.title }}</div>
              <p v-if="item.description" class="gear-desc">{{ item.description }}</p>

              <div class="gear-actions">
                <v-btn
                    :href="item.href"
                    target="_blank"
                    rel="sponsored noopener"
                    color="#7b8f3b"
                    size="small"
                    rounded="xl"
                    class="text-none"
                    prepend-icon="mdi-cart-outline"
                >
                  {{ shopName(item.href) || 'Kde koupit' }}
                </v-btn>
                <v-btn
                    v-if="item.review"
                    to="/recenze"
                    color="#593b15"
                    variant="text"
                    size="small"
                    rounded="xl"
                    class="text-none"
                    prepend-icon="mdi-star-outline"
                >
                  Recenze
                </v-btn>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <div v-if="group.items.length > previewCount" class="text-center mt-4">
        <v-btn
            color="#593b15"
            variant="outlined"
            rounded="xl"
            :append-icon="expanded[group.id] ? 'mdi-chevron-up' : 'mdi-chevron-down'"
            @click="toggle(group)"
        >
          {{ expanded[group.id] ? 'Zobrazit méně' : `Zobrazit všech ${group.items.length}` }}
        </v-btn>
      </div>
    </section>

    <!-- KOMUNITA -->
    <section class="block cta text-center">
      <v-icon icon="mdi-campfire" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">Nevíš si rady s výbavou?</h4>
      <p class="intro mb-6">
        Zeptej se ve FB skupině <b>Deflector a Procházkáři</b>, ať ti poradí i ostatní ze svých zkušeností.
        Podrobné testy z terénu najdeš v recenzích výbavy.
      </p>
      <div class="cta-buttons">
        <v-btn :href="links.facebook" target="_blank" rel="noopener" color="#7b8f3b" size="large" rounded="xl" prepend-icon="mdi-facebook">
          Zeptat se ve skupině
        </v-btn>
        <v-btn to="/recenze" color="#593b15" size="large" rounded="xl" prepend-icon="mdi-star-outline">
          Recenze výbavy
        </v-btn>
      </div>
    </section>
  </v-container>
</template>

<script>
import vareniImage from "@/assets/3-vareni.jpg";
import vystrojImage from "@/assets/4-vystroj.jpg";
import nocovaniImage from "@/assets/5-nocovani.jpg";
import obleceniImage from "@/assets/6-oblecení.jpg";

// Názvy obchodů pro tlačítko "Koupit". Doména se bere i z affiliate odkazů (parametr url=).
const SHOPS = {
  '4camping.cz': '4camping',
  'aliexpress.com': 'AliExpress',
  'bushcraftshop.cz': 'Bushcraftshop',
  'decathlon.cz': 'Decathlon',
  'sportisimo.cz': 'Sportisimo',
  'armik.cz': 'Armik',
  'bushman.cz': 'Bushman'
};

export default {
  data() {
    return {
      // Kolik věcí z kategorie je vidět, než návštěvník klikne na "Zobrazit všech".
      previewCount: 6,
      expanded: {},

      links: {
        facebook: 'https://www.facebook.com/groups/deflectoraprochazkari'
      },

      // Novou věc přidej do skupiny s dalším číslem id (např. ve Vaření id: 13)
      // a obrázek pojmenuj tak, aby byl podle abecedy na stejném pořadí (13. v řadě).
      // Na webu se díky sortedGroupItems zobrazí nahoře se štítkem "Nově přidáno".
      // review: true přidá u věci odkaz na stránku Recenze výbavy.
      groupItems: [
        {
          id: 1,
          anchor: 'vareni',
          icon: 'mdi-pot-steam-outline',
          image: vareniImage,
          title: "Vaření",
          description: "Výbava, na které si vaříme v lese.",
          items: [
            {
              id: 1,
              title: 'Zapalovač plynový Claw Gear Mk.II Storm – coyote',
              description: 'Kvalitní kapesní zapalovač Storm Mk.II od rakousko-švýcarské značky Claw Gear.',
              href: 'https://armik.cz/zapalovac-plynovy-claw-gear-mk-ii-storm-coyote/?tracking=6076c2ae9e307',
            },
            {
              id: 2,
              title: 'Vyvýšené ohniště',
              description: 'Vyvýšené ohniště pro každou příležitost.',
              href: 'https://s.click.aliexpress.com/e/_c4MWFcs7',
            },
            {
              id: 3,
              title: 'Dřevěný talíř',
              description: '',
              href: 'https://s.click.aliexpress.com/e/_c3X4LRzd',
            },
            {
              id: 4,
              title: 'Překapávač Warg Kofein',
              description: '',
              href: 'https://www.dpbolvw.net/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fprekapavac-kavy-warg-kofein%2F%23cerna',
            },
            {
              id: 5,
              title: 'Benzínový vařič',
              description: '',
              href: 'https://s.click.aliexpress.com/e/_c4spvf5H',
            },
            {
              id: 6,
              title: 'Nerezová sklenička',
              description: '',
              href: 'https://www.tkqlhce.com/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fsklenicka-gsi-outdoors-glacier-stainless-nesting-wine%2F%23stribrna',
            },
            {
              id: 7,
              title: 'Pánvička Primus',
              description: '',
              href: 'https://www.kqzyfj.com/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fpanev-primus-litech-frying-pan-large%2F%23cerna',
            },
            {
              id: 8,
              title: 'Titanové nádobí',
              description: '',
              href: 'https://s.click.aliexpress.com/e/_DkIjgIr',
            },
            {
              id: 9,
              title: 'Termohrnek GSI Outdoors Infinity Backpacker Mug',
              description: '',
              href: 'https://www.jdoqocy.com/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Ftermohrnek-gsi-infinity-backpacker-mug%2F%23zelena',
            },
            {
              id: 10,
              title: 'Mlýnek na kávu',
              description: '',
              href: 'https://s.click.aliexpress.com/e/_c404mEK5',
            },
            {
              id: 11,
              title: 'Vařič Warg Flametower',
              description: '',
              href: 'https://www.kqzyfj.com/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fvaric-warg-flametower%2F%23modra',
              review: true,
            },
            {
              id: 12,
              title: 'Konvice Warg Fold Kettle 1 l',
              description: '',
              href: 'https://www.jdoqocy.com/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fkonvice-warg-fold-kettle-1l%2F%23tmave-zelena',
            },
          ]
        },
        {
          id: 2,
          anchor: 'vystroj',
          icon: 'mdi-bag-personal-outline',
          image: vystrojImage,
          title: "Výstroj",
          description: "Co si většinou bereme s sebou.",
          items: [
            {
              id: 1,
              title: 'Zavěšovací popruh JUBÖ',
              description: '',
              href: 'https://bit.ly/4nueUMP',
            },
            {
              id: 2,
              title: 'Sedátko skládací JUBÖ Bushcraft Seat Pad – Olive',
              description: '',
              href: 'https://bit.ly/42XqiJD',
            },
            {
              id: 3,
              title: 'Nůž Ruike P122',
              description: '',
              href: 'https://go.dognet.com/?chid=ZbbXaOiD&url=https%3A%2F%2Fwww.bushcraftshop.cz%2Fnuz-ruike-p122-cerny%2F',
            },
            {
              id: 4,
              title: 'Batoh Osprey Kestrel 68',
              description: '',
              href: 'https://www.dpbolvw.net/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fbatoh-osprey-kestrel-68%2F%23s-m-seda',
            },
            {
              id: 5,
              title: 'Batoh Osprey Kyte 58',
              description: '',
              href: 'https://www.dpbolvw.net/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fdamsky-turisticky-batoh-osprey-kyte-58%2F%23m-l-cerna',
            },
            {
              id: 6,
              title: 'Teploměr',
              description: '',
              href: 'https://s.click.aliexpress.com/e/_c4UsiS33',
            },
            {
              id: 7,
              title: 'Lucerna',
              description: '',
              href: 'https://s.click.aliexpress.com/e/_c3XH3lJr',
            },
            {
              id: 8,
              title: 'Batoh Regatta Blackfell IV 20 l',
              description: '',
              href: 'https://www.jdoqocy.com/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fbatoh-regatta-blackfell-iv-20l%2F%23cerna',
            },
            {
              id: 9,
              title: 'Batoh Osprey Daylite Plus 20 l',
              description: '',
              href: 'https://www.anrdoezrs.net/click-101524204-13592781?url=https%3A%2F%2Fwww.sportisimo.cz%2Fosprey%2Fdaylite-plus%2F449009%2F',
            },
            {
              id: 10,
              title: 'Sluneční brýle Decathlon',
              description: '',
              href: 'https://www.dpbolvw.net/click-101524204-15698594?url=https%3A%2F%2Fwww.decathlon.cz%2Fp%2Fslunecni-bryle-na-horske-kolo-st-100-sedo-modre-kategorie-3%2F_%2FR-p-11798',
            },
            {
              id: 11,
              title: 'Outdoorový nůž Morakniv 2000',
              description: '',
              href: 'https://go.dognet.com/?chid=ZbbXaOiD&url=https%3A%2F%2Fwww.bushcraftshop.cz%2Fnuz-morakniv-2000%2F',
            },
            {
              id: 12,
              title: 'Batoh Wisport Reindeer 75 l',
              description: '',
              href: 'https://mltry.eu/hVrTC',
            },
            {
              id: 13,
              title: 'Brašna Helikon Bushcraft Satchel – coyote',
              description: 'Brašna přes rameno.',
              href: 'https://go.dognet.com/?chid=ZbbXaOiD&url=https%3A%2F%2Fwww.bushcraftshop.cz%2Fbrasna-pres-rameno-helikon-bushcraft-satchel-coyote%2F',
            },
          ]
        },
        {
          id: 3,
          anchor: 'nocovani',
          icon: 'mdi-weather-night',
          image: nocovaniImage,
          title: "Nocování",
          description: "Nocování v lese a co si s sebou nosíme.",
          related: { to: '/blog/04-zimnihamaka', label: 'Článek: Jak na zimní spaní v hamace' },
          items: [
            {
              id: 1,
              title: 'Hamaka Comfort Decathlon',
              description: '',
              href: 'https://www.jdoqocy.com/click-101524204-15698594?url=https%3A%2F%2Fwww.decathlon.cz%2Fp%2Fhamaka-comfort-350-175-cm-pro-2-osoby%2F_%2FR-p-327691',
            },
            {
              id: 2,
              title: 'Turistický nafukovací polštář MT 500 (Def)',
              description: '',
              href: 'https://www.jdoqocy.com/click-101524204-15698594?url=https%3A%2F%2Fwww.decathlon.cz%2Fp%2Fturisticky-nafukovaci-polstar-mt-500%2F_%2FR-p-343604',
            },
            {
              id: 3,
              title: 'Zateplení peří / duté vlákno AliExpress',
              description: '',
              href: 'https://s.click.aliexpress.com/e/_c2IuBHzl',
            },
            {
              id: 4,
              title: 'Spacák Nikča',
              description: '',
              href: 'https://s.click.aliexpress.com/e/_c3yLyiW9',
            },
            {
              id: 5,
              title: 'Spacák DD Jura 2',
              description: '',
              href: 'https://bit.ly/3L7yJri',
            },
            {
              id: 6,
              title: 'Kokon Flyhamak',
              description: '',
              href: 'https://bit.ly/41Esx4S',
            },
            {
              id: 7,
              title: 'Popruhy k hamace',
              description: '',
              href: 'https://s.click.aliexpress.com/e/_c3gCn0J5',
            },
            {
              id: 8,
              title: 'Zateplení pod hamaku AliExpress',
              description: '',
              href: 'https://s.click.aliexpress.com/e/_c4XLklnZ',
            },
            {
              id: 9,
              title: 'Spacák Aegismax',
              description: '',
              href: 'https://bit.ly/4m4GnFr',
            },
          ]
        },
        {
          id: 4,
          anchor: 'obleceni',
          icon: 'mdi-tshirt-crew-outline',
          image: obleceniImage,
          title: "Oblečení",
          description: "Aneb co na sebe :)",
          items: [
            {
              id: 1,
              title: 'Kalhoty Helikon Hybrid Outback',
              description: '',
              href: 'https://www.bushcraftshop.cz/kalhoty-helikon-hybrid-outback-pants-duracanvas-taiga-green-black/?utm_source=dognet&utm_medium=affiliate&utm_campaign=637b39988119e&visitorId=pUSb3E3Swlmhg7skzUeqQiyvORrfY9d2',
            },
            {
              id: 2,
              title: 'Warg Downjess W',
              description: 'Péřová sukně.',
              href: 'https://www.anrdoezrs.net/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fperova-sukne-warg-downjess-w%2F%23l-cerna',
            },
            {
              id: 3,
              title: 'Čepice EVAS II Bushman',
              description: '',
              href: 'https://www.dpbolvw.net/click-101524204-14029536?url=https%3A%2F%2Fbushman.cz%2Fcepice-evas-ii-khaki%2F',
            },
            {
              id: 4,
              title: 'Solognac 520',
              description: 'Odolné prodyšné kalhoty z Decathlonu.',
              href: 'https://bit.ly/3KcZOxp',
            },
            {
              id: 5,
              title: 'Boty Prabos Striker Summer Mid',
              description: '',
              href: 'https://bit.ly/46NXKVq',
              review: true,
            },
            {
              id: 6,
              title: 'Salomon Shelter',
              description: '',
              href: 'https://bit.ly/4nAjLw5',
            },
            {
              id: 7,
              title: 'Solognac 100',
              description: 'Pánské prodyšné tričko.',
              href: 'https://bit.ly/47OR8Xx',
            },
            {
              id: 8,
              title: 'Solognac Renfort 520',
              description: 'Lovecké kalhoty.',
              href: 'https://bit.ly/41VQDXT',
            },
            {
              id: 9,
              title: 'Crosshunt 500',
              description: 'Lovecké nepromokavé boty.',
              href: 'https://bit.ly/4fP9g5u',
            },
            {
              id: 10,
              title: 'Anorak Helikon Woodsman – black / taiga green',
              description: '',
              href: 'https://go.dognet.com/?chid=ZbbXaOiD&url=https%3A%2F%2Fwww.bushcraftshop.cz%2Fanorak-helikon-woodsman-black-taiga-green%2F',
            },
            {
              id: 11,
              title: 'Kraťasy 3/4 Alpine Pro',
              description: '',
              href: 'https://www.dpbolvw.net/click-101524204-13592781?url=https%3A%2F%2Fwww.sportisimo.cz%2Falpine-pro%2Fhedac-3-4%2F1512219%2F',
            },
            {
              id: 12,
              title: 'Ponožky Warg Endurance Merino',
              description: '',
              href: 'https://www.kqzyfj.com/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fponozky-warg-endurance-merino%2F',
            },
            {
              id: 13,
              title: 'Ponožky Zulu Merino Allseason',
              description: '',
              href: 'https://www.tkqlhce.com/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fponozky-zulu-merino-allseason%2F%2339-42-zelena',
            },
            {
              id: 14,
              title: 'Mikina Helikon-Tex Alpha Tactical Fleece',
              description: '',
              href: 'https://go.dognet.com/?chid=ZbbXaOiD&url=https%3A%2F%2Fwww.bushcraftshop.cz%2Fbunda-helikon-tex-alpha-tactical-fleece-olive-green%2F',
            },
          ]
        }
      ]
    }
  },

  computed: {
    // Skupiny (Vaření, Výstroj, Nocování, Oblečení) zůstávají v původním pořadí.
    // Věci uvnitř každé skupiny: nejvyšší id (nejnovější) nahoře.
    sortedGroupItems() {
      return this.groupItems.map((g) => ({
        ...g,
        items: [...(g.items ?? [])].sort((a, b) => b.id - a.id),
      }));
    }
  },

  created() {
    const modulesByGroupId = {
      1: import.meta.glob("/src/assets/vareni/*.{jpg,jpeg,png,webp,avif}", { eager: true, import: "default" }),
      2: import.meta.glob("/src/assets/vystroj/*.{jpg,jpeg,png,webp,avif}", { eager: true, import: "default" }),
      3: import.meta.glob("/src/assets/nocovani/*.{jpg,jpeg,png,webp,avif}", { eager: true, import: "default" }),
      4: import.meta.glob("/src/assets/obleceni/*.{jpg,jpeg,png,webp,avif}", { eager: true, import: "default" }),
    };

    const toSortedArray = (m) =>
        Object.entries(m)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([, v]) => v);

    // Obrázky se přiřazují podle id (id 1 = první obrázek ve složce podle abecedy),
    // takže řazení na webu je neovlivní.
    this.groupItems = this.groupItems.map((g) => {
      const m = modulesByGroupId[g.id];
      if (!m) return g;

      const imgs = toSortedArray(m);

      return {
        ...g,
        items: (g.items ?? []).map((it) => ({
          ...it,
          image: imgs[it.id - 1] ?? "",
        })),
      };
    });
  },

  methods: {
    visibleItems(group) {
      return this.expanded[group.id] ? group.items : group.items.slice(0, this.previewCount);
    },

    toggle(group) {
      const wasExpanded = this.expanded[group.id];
      this.expanded = { ...this.expanded, [group.id]: !wasExpanded };
      // Po sbalení vrátit návštěvníka na začátek kategorie, ať se neztratí
      if (wasExpanded) this.scrollTo(group.anchor);
    },

    countLabel(n) {
      if (n === 1) return '1 věc';
      if (n >= 2 && n <= 4) return `${n} věci`;
      return `${n} věcí`;
    },

    shopName(href) {
      try {
        const url = new URL(href);
        const inner = url.searchParams.get('url');
        const host = (inner ? new URL(inner).hostname : url.hostname).replace(/^www\./, '');
        const domain = Object.keys(SHOPS).find((d) => host === d || host.endsWith(`.${d}`));
        return domain ? SHOPS[domain] : null;
      } catch {
        return null;
      }
    },

    scrollTo(id) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
  margin-top: 56px;
  scroll-margin-top: 24px;
}

.intro {
  max-width: 640px;
  margin-inline: auto;
  line-height: 1.6;
}

/* --- Úvod --- */
.jump {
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

.affiliate-note {
  max-width: 640px;
  margin-inline: auto;
  font-size: 0.85rem;
  line-height: 1.5;
  opacity: 0.75;
}

/* --- Banner kategorie --- */
.group-banner {
  position: relative;
  aspect-ratio: 21 / 8;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  background: var(--olive);
}

.group-banner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.group-banner::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(15, 26, 15, 0.85) 0%, rgba(15, 26, 15, 0.15) 60%, transparent 100%);
}

.group-banner-text {
  position: absolute;
  left: 20px;
  right: 20px;
  bottom: 16px;
  z-index: 1;
  color: #fff;
}

.group-title {
  display: inline;
  margin-left: 8px;
  color: #fff;
  vertical-align: middle;
}

.group-desc {
  margin: 4px 0 0;
  opacity: 0.9;
}

.group-count {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 1;
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--olive);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 700;
}

@media (max-width: 599px) {
  .group-banner {
    aspect-ratio: 16 / 10;
  }
}

.related {
  display: flex;
  align-items: center;
  font-size: 0.95rem;
}

.related a {
  color: var(--brown);
  font-weight: 700;
}

/* --- Karta věci --- */
.gear-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--paper);
  color: var(--ink);
}

.gear-img {
  position: relative;
  background: #fff;
}

.gear-img-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 4 / 3;
  background: rgba(123, 143, 59, 0.15);
  color: var(--olive-dark);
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

.gear-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 14px 16px 16px;
  border-top: 4px solid var(--olive);
}

.gear-title {
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 6px;
}

.gear-desc {
  margin-bottom: 8px;
  font-size: 0.9rem;
  line-height: 1.5;
  opacity: 0.85;
}

.gear-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 8px;
}

/* Na mobilu karta naležato: fotka vlevo, text vpravo, ať se kategorie nenatahuje přes několik obrazovek */
@media (max-width: 599px) {
  .gear-card {
    flex-direction: row;
  }

  .gear-img {
    flex: 0 0 118px;
  }

  .gear-img :deep(.v-responsive__sizer),
  .gear-img-empty {
    padding-bottom: 0 !important;
    aspect-ratio: auto;
  }

  .gear-img :deep(.v-img),
  .gear-img-empty {
    height: 100%;
    min-height: 118px;
  }

  .gear-body {
    padding: 12px 14px;
    border-top: 0;
    border-left: 4px solid var(--olive);
  }

  .badge-new {
    top: 6px;
    left: 6px;
    padding: 2px 8px;
    font-size: 0.68rem;
  }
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
</style>
