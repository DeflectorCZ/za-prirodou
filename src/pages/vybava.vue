<template>
  <v-container>
    <v-row justify="center" style="margin-bottom: 20px">
      <v-col cols="12">
        <h4 class="text-center">
          Jaká je moje výbava a co mám na sobě při výsadcích
        </h4>
      </v-col>
    </v-row>
    <v-row justify="center" style="margin-bottom: 50px">
      <v-col cols="7">
        <div class="text-center">
          protože správné vybavení je klíčem k pohodlnému a bezpečnému pobytu v přírodě. Najdete zde doporučení na osvědčené nástroje, oblečení a doplňky pro bushcraft, vandry i treky.
        </div>
      </v-col>
    </v-row>

    <v-row justify="center">
      <v-col
          v-for="item in sortedGroupItems"
          :key="item.id"
          cols="12"
          md="6"
          class="d-flex justify-center"
          style="margin-bottom: 40px"
      >
        <VybavaCard v-bind="item" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import VybavaCard from "@/components/VybavaCard.vue";

import vareniImage from "@/assets/3-vareni.jpg";
import vystrojImage from "@/assets/4-vystroj.jpg";
import nocovaniImage from "@/assets/5-nocovani.jpg";
import obleceniImage from "@/assets/6-oblecení.jpg";


export default {
  components: {
    VybavaCard,
  },
  data() {
    return {
      // Novou věc přidej do skupiny s dalším číslem id (např. ve Vaření id: 13)
      // a obrázek pojmenuj tak, aby byl podle abecedy na stejném pořadí (13. v řadě).
      // Na webu se díky sortedGroupItems zobrazí nahoře.
      groupItems: [
        {
          id: 1,
          image: vareniImage,
          title: "Vaření",
          description: "Výbava na které si vaříme v lese.",
          items: [
            {
              id: 1,
              title: 'Zapalovač plynový Claw Gear Mk.II Storm - coyote',
              description: 'Kvalitní kapesní zapalovač Storm MK.II od rakousko-švýcarské značky Claw Gear.',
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
              title: 'GSI Outdoors Infinity Backpacker Mug',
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
            },
            {
              id: 12,
              title: 'Warg Fold Kettle 1l',
              description: '',
              href: 'https://www.jdoqocy.com/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fkonvice-warg-fold-kettle-1l%2F%23tmave-zelena',
            },
          ]
        },
        {
          id: 2,
          image: vystrojImage,
          title: "Výstroj",
          description: "Co si většinou bereme s sebou",
          items: [
            {
              id: 1,
              title: 'Zavěšovací popruh JUBÖ',
              description: '',
              href: 'https://bit.ly/4nueUMP',
            },
            {
              id: 2,
              title: 'Sedátko skládací JUBÖ Bushcraft Seat Pad - Olive',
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
              title: 'Batoh Regatta Blackfell IV 20l',
              description: '',
              href: 'https://www.jdoqocy.com/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fbatoh-regatta-blackfell-iv-20l%2F%23cerna',
            },
            {
              id: 9,
              title: 'Osprey DAYLITE PLUS 20l',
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
              title: 'Outdoor nůž Morakniv 2000',
              description: '',
              href: 'https://go.dognet.com/?chid=ZbbXaOiD&url=https%3A%2F%2Fwww.bushcraftshop.cz%2Fnuz-morakniv-2000%2F',
            },
            {
              id: 12,
              title: 'Batoh Wisport Reindeer 75 l',
              description: '',
              href: 'https://mltry.eu/hVrTC',
            },
          ]
        },
        {
          id: 3,
          image: nocovaniImage,
          title: "Nocování",
          description: "Nocování v lese a co si s sebou nosíme",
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
              title: 'Zateplení peří/duté vlákno Aliexpress',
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
              title: 'Zateplení pod hamaku Aliexpress',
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
          image: obleceniImage,
          title: "Oblečení",
          description: "Aneb - co na sebe :)",
          items: [
            {
              id: 1,
              title: 'Helikon Hybrid Outback',
              description: '',
              href: 'https://www.bushcraftshop.cz/kalhoty-helikon-hybrid-outback-pants-duracanvas-taiga-green-black/?utm_source=dognet&utm_medium=affiliate&utm_campaign=637b39988119e&visitorId=pUSb3E3Swlmhg7skzUeqQiyvORrfY9d2',
            },
            {
              id: 2,
              title: 'Warg Downjess W',
              description: 'péřová sukně',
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
              description: 'Kalhoty odolné prodyšné Decathlon',
              href: 'https://bit.ly/3KcZOxp',
            },
            {
              id: 5,
              title: 'Prabos Striker Summer MID',
              description: '',
              href: 'https://bit.ly/46NXKVq',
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
              description: 'Pánské prodyšné tričko',
              href: 'https://bit.ly/47OR8Xx',
            },
            {
              id: 8,
              title: 'Renfort 520 Solognac',
              description: 'Lovecké kalhoty',
              href: 'https://bit.ly/41VQDXT',
            },
            {
              id: 9,
              title: 'Crosshunt 500',
              description: 'Lovecké nepromokavé boty',
              href: 'https://bit.ly/4fP9g5u',
            },
            {
              id: 10,
              title: 'Anorak HELIKON Woodsman - BLACK / TAIGA GREEN',
              description: '',
              href: 'https://go.dognet.com/?chid=ZbbXaOiD&url=https%3A%2F%2Fwww.bushcraftshop.cz%2Fanorak-helikon-woodsman-black-taiga-green%2F',
            },
            {
              id: 11,
              title: 'Alpine Pro Kraťasy 3/4',
              description: '',
              href: 'https://www.dpbolvw.net/click-101524204-13592781?url=https%3A%2F%2Fwww.sportisimo.cz%2Falpine-pro%2Fhedac-3-4%2F1512219%2F',
            },
            {
              id: 12,
              title: 'Warg Endurance Merino',
              description: '',
              href: 'https://www.kqzyfj.com/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fponozky-warg-endurance-merino%2F',
            },
            {
              id: 13,
              title: 'Zulu Merino Allseason',
              description: '',
              href: 'https://www.tkqlhce.com/click-101524204-12684494?url=https%3A%2F%2Fwww.4camping.cz%2Fp%2Fponozky-zulu-merino-allseason%2F%2339-42-zelena',
            },
            {
              id: 14,
              title: 'Helikon-Tex Alpha Tactical Fleece',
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
    sortedGroupItems () {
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
  }
}

</script>

<style scoped>

</style>
