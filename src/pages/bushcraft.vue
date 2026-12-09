<template>
  <v-container class="page">
    <!-- Úvod -->
    <h4 class="text-center mb-8">Bushcraft</h4>
    <h5 class="text-center mb-4">Co to vlastně ten bushcraft je?</h5>

    <p class="intro text-center mb-6">
      Bushcraft je pojem, který označuje soubor dovedností a znalostí potřebných k přežití a pohodlnému
      <b>dlouhodobějšímu</b> životu v přírodě s využitím <b>přírodních zdrojů</b>.
    </p>

    <v-divider class="my-6" />

    <!-- Oddíly s body -->
    <section v-for="(item, index) in items" :key="item.title" class="section">
      <h5 class="mb-4">{{ index + 1 }}. {{ item.title }}</h5>

      <ul>
        <li v-for="(point, idx) in item.points" :key="idx" v-html="point" />
      </ul>

      <v-divider class="my-6" />
    </section>

    <!-- Videa -->
    <h4 class="text-center mt-12 mb-8">Videa o bushcraftu</h4>

    <v-row justify="center">
      <v-col
          v-for="video in videos"
          :key="video.href"
          cols="12"
          sm="6"
          lg="4"
          class="d-flex justify-center"
      >
        <VideoCard v-bind="video" />
      </v-col>
    </v-row>
  </v-container>
</template>


<script>
import VideoCard from '@/components/VideoCard.vue'

export default {
  components: {
    VideoCard
  },
  data() {
    return {
      items: [
        {
          title: 'Definice bushcraftu',
          points: [
            '<b>Bushcraft</b> pochází z anglického slova „bush“ (divočina) a „craft“ (řemeslo, umění).',
            'Jde o praktické dovednosti, které umožňují člověku fungovat v přírodě bez moderních technologií.',
            'Cílem není jen přežití, ale hlavně komfortní pobyt v přírodě s respektem k prostředí.'
          ]
        },
        {
          title: 'Historie a původ',
          points: [
            'Kořeny sahají k původním obyvatelům (Indiáni, Aboridžinci), kteří žili v souladu s přírodou.',
            'Moderní bushcraft se rozvinul díky cestovatelům, lovcům a průzkumníkům.',
            'V současnosti je populární jako koníček, součást outdoorového životního stylu a survivalu.'
          ]
        },
        {
          title: 'Hlavní oblasti bushcraftu',
          points: [
            '<b>Oheň:</b> rozdělávání ohně bez zápalek (tření, křesadlo).',
            '<b>Přístřeší:</b> stavba z přírodních materiálů.',
            '<b>Voda:</b> získávání a čištění vody (filtrace, převaření).',
            '<b>Potrava:</b> lov, rybolov, sběr jedlých rostlin.',
            '<b>Nástroje:</b> výroba a používání nožů, seker, improvizovaných nástrojů.',
            '<b>Orientace:</b> navigace bez GPS (slunce, hvězdy, přírodní znamení).'
          ]
        },
        {
          title: 'Bushcraft vs. survival',
          points: [
            '<b>Bushcraft</b> = dlouhodobý pobyt v přírodě, pohodlí, znalosti přírody.',
            '<b>Survival</b> = krizová situace, rychlé přežití, minimalizace rizik.'
          ]
        },
        {
          title: 'Etika a filozofie bushcraftu',
          points: [
            '<b>Respekt k přírodě:</b> „Leave no trace“ (nezanechávej stopy).',
            '<b>Udržitelnost:</b> využívání přírodních zdrojů bez poškození ekosystému.',
            '<b>Psychologický aspekt:</b> návrat k jednoduchosti, odpočinek od civilizace.'
          ]
        },
        {
          title: 'Moderní význam',
          points: [
            'Bushcraft je dnes populární díky YouTube kanálům, knihám a kurzům.',
            'Slouží jako relaxace, trénink dovedností a příprava na krizové situace.'
          ]
        }
      ],
      videos: [
        {
          href: 'https://www.youtube.com/watch?v=AY18GcgunJg',
          title: 'Základy Bushcraftu ➠ První kroky ve světě přežití v divočině',
          description: 'V tomto videu ti řeknu svůj pohled na to, co je to bushcraft. Video je úvodem do této problematiky a slouží k osvětlení toho, co to vlastně ten bushcraft je :-)',
        },
        {
          href: 'https://www.youtube.com/watch?v=P-hpZB0WN48',
          title: 'BUSHCRAFT: 5 vychytávek do lesa',
          description: '5 druhů malých vychytávek, které vám pomohou zvýšit pohodu při lesních aktivitách, nebo vám můžou pomoci v obtížných situacích :-)',
        },
        {
          href: 'https://www.youtube.com/watch?v=XSjKYrwxtWM',
          title: 'Bushcraft: Rozdělání ohně křesadlem ➠ I. Březová kůra',
          description: 'Toto video je spíše pro začínající bushcrafťáky. Nicméně si myslím, že si v něm může každý najít něco, a když ne, tak aspoň uvidí, jak s březovkou bojuju já :-D',
        },
        {
          href: 'https://www.youtube.com/watch?v=x9kxMWrhWgs',
          title: 'Bushcraft: Rozdělání ohně křesadlem ➠ II. Jutový provázek',
          // Původně tu byl stejný popis jako u dílu s březovou kůrou – zkontroluj, jestli sedí.
          description: 'Druhý díl o rozdělávání ohně křesadlem, tentokrát s jutovým provázkem. Video je spíše pro začínající bushcrafťáky, ale něco si v něm najde každý :-)',
        },
        {
          href: 'https://www.youtube.com/watch?v=uLj4RiDVu5k',
          title: 'Výroba bushcraft kořenky ➠ Výroba, rady a vychytávky',
          description: 'V tomto videu jsem se pokusil vyrobit kořenky a myslím, že se mi to i povedlo :-) Tak snad se vám bude návod líbit ;-)',
        },
        {
          href: 'https://www.youtube.com/watch?v=DpsoC1MfsJY',
          title: 'Bushcraft pouzdro na sekeru',
          description: 'To si tak jednou jdete lesem a ztratíte pouzdro na sekeru… Co budete dělat? Toto videjko vám snad poskytne radu, či alespoň inspiraci :-)',
        },
        {
          href: 'https://www.youtube.com/watch?v=XVKbS7lEqN4',
          title: 'Bushcraft křeslo bez hřebíků ➠ Just Relax :-)',
          description: 'Křeslo bez jediného hřebíku :-) Stačí sekera, pila, nůž a kus provázku a máte velké křeslo s pořádnou nosností. Výroba zabere zhruba hodinu :-)',
        },
        {
          href: 'https://www.youtube.com/watch?v=QdjKDEeYK2E',
          title: 'Stavba přístřešku ➠ 1. díl: základní konstrukce',
          description: 'Společně začínáme nový projekt – stavbu trvalého přístřešku. Používám jen základní nářadí: skládací pilu, sekeru a nůž :-) A k tomu silnější jutový provázek :-)',
        },
        {
          href: 'https://www.youtube.com/watch?v=jJtCzgYgaLY',
          title: 'Bushcraft stolička ➠ Snadněji už to nejde',
          description: 'Tak jsem si řekl, že bych mohl vyrobit stoličku k ohni, a to co nejjednodušeji, s tím, že to musí být stále stolička, a ne jen kláda hozená na zem. Druhou podmínkou bylo použití co nejméně nástrojů :-) No a výsledek vidíte ve videu :-)',
        },
        {
          href: 'https://www.youtube.com/watch?v=g8aEkhB3-3E',
          title: 'Jak vyrobit závěs na KOTLÍK ➠ 3 druhy',
          description: 'V tomto videu uvidíte výrobu tří druhů závěsů na kotlík, od jednoduchého po složitější. Pokud používáte jiné, budu moc rád, když nám je ukážete ve FB skupině „Deflector a Procházkáři“ :-)',
        }
      ],
    }
  }
}
</script>

<style scoped>
/* Jeden kontejner pro celou stránku: na mobilu přes celou šířku,
   na velké obrazovce omezený na pohodlnou délku řádku */
.page {
  max-width: 820px;
  padding-inline: 0;
}

.intro {
  max-width: 640px;
  margin-inline: auto;
  line-height: 1.6;
}

.section ul {
  list-style-position: outside;
  padding-inline-start: 1.25rem;
  margin: 0;
}

.section li {
  line-height: 1.6;
  margin-bottom: 0.5rem;
}

/* VideoCard má napevno šířku 380 px – na úzkém mobilu ji nenecháme přetéct */
.page :deep(.v-card) {
  max-width: 100%;
}
</style>
