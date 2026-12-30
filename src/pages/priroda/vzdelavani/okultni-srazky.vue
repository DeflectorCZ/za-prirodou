<template>
  <v-container class="page">
    <v-btn to="/priroda/vzdelavani" variant="text" color="#593b15" rounded="xl" class="text-none back" prepend-icon="mdi-arrow-left">
      Vzdělávání o přírodě
    </v-btn>

    <!-- ÚVOD a video -->
    <div class="text-center">
      <h4 class="mb-4">Déšť, co nepadá z mraků</h4>
      <h5 class="mb-4">Jak les vyčesá vodu z mlhy</h5>
      <p class="intro mb-6">
        Jdeš ráno mlhavým lesem, neprší, a stejně ti za krk spadne studená kapka. Vznikla přímo na stromě
        a podobných jsou kolem tebe miliony.
      </p>
    </div>
    <div class="video">
      <VideoPlayer video-id="immqKCTQs4s" title="Déšť, co nepadá z mraků" />
    </div>

    <!-- CO SE DĚJE -->
    <section class="block">
      <h4 class="text-center mb-2">Co se ti děje nad hlavou</h4>
      <ol class="grid steps">
        <li v-for="(step, index) in steps" :key="step.title" class="box">
          <span class="step-number" aria-hidden="true">{{ index + 1 }}</span>
          <div class="box-title">{{ step.title }}</div>
          <p>{{ step.text }}</p>
        </li>
      </ol>

      <div class="duo">
        <img :src="photo" alt="Dubový list na zemi pokrytý kapkami vody" width="1200" height="676" loading="lazy">
        <div>
          <p>
            Odborně se tomu říká <b>okultní srážky</b>. Zní to jako z kouzelnické knížky, ale jde jen o vodu,
            kterou les zachytí z mlhy nebo z hodně vlhkého vzduchu.
          </p>
          <p>
            Do půdy se tak dostane voda, která nikdy nespadla jako déšť. A les k tomu nepotřebuje čerpadla
            ani elektřinu.
          </p>
        </div>
      </div>
    </section>

    <!-- KOLIK VODY TO DÁ -->
    <section class="block calc">
      <h4 class="text-center mb-2">Kolik vody to dá?</h4>
      <p class="intro text-center mb-6">
        V horách s častou mlhou jde zhruba o 50 až 300 milimetrů za rok navíc. Posuň si to a uvidíš,
        co to znamená na jednom hektaru lesa.
      </p>

      <label for="mlha" class="calc-label">Voda z mlhy: <b>{{ fog }} mm za rok</b></label>
      <input id="mlha" v-model.number="fog" type="range" min="50" max="300" step="10" class="calc-range" :aria-valuetext="`${fog} milimetrů za rok`">
      <div class="calc-scale" aria-hidden="true"><span>50 mm</span><span>300 mm</span></div>

      <dl class="grid results" aria-live="polite">
        <div v-for="result in results" :key="result.label">
          <dd>{{ result.value }}</dd>
          <dt>{{ result.label }}</dt>
        </div>
      </dl>
      <p class="note">
        V Jizerských horách naměřili 88 až 106 mm za rok. Na jeden strom počítáme s 400 až 1 000 stromy na hektar
        a je to průměr za celý rok. V suchém létě nezachytí skoro nic, při podzimních mlhách několikanásobně víc.
      </p>
    </section>

    <!-- JEHLIČNANY A LISTNÁČE -->
    <section class="block">
      <h4 class="text-center mb-2">Kdo chytá nejlíp?</h4>
      <p class="intro text-center">Nejde jen o to, kolik vody les zachytí, ale taky kolik si jí udrží.</p>
      <div class="grid">
        <div v-for="forest in forests" :key="forest.title" class="box">
          <v-icon :icon="forest.icon" size="34" class="box-icon" />
          <div class="box-title">{{ forest.title }}</div>
          <div class="box-lead">{{ forest.lead }}</div>
          <p v-for="paragraph in forest.text" :key="paragraph">{{ paragraph }}</p>
        </div>
      </div>
      <div class="tip">
        <b>A co smrk?</b> Vysazený tam, kam nepatří, špatně snáší sucho, kůrovce i vítr. V chytání mlhy ale patří
        ke špičce, a proto jsou horské smrčiny pro vodu v krajině tak důležité.
      </div>
    </section>

    <!-- LES, POLE, MĚSTO -->
    <section class="block">
      <h4 class="text-center mb-2">Stejný hektar, jiný příběh</h4>
      <p class="intro text-center">Co se stane s vodou v lese, na poli a ve městě.</p>
      <div class="grid">
        <div v-for="place in places" :key="place.title" class="box">
          <v-icon :icon="place.icon" size="34" class="box-icon" />
          <div class="box-title">{{ place.title }}</div>
          <p>{{ place.text }}</p>
        </div>
      </div>
      <p class="intro text-center closing">
        Pole samozřejmě potřebujeme, bez zemědělců bychom se nenajedli. Jen každý kus krajiny umí něco jiného.
      </p>
    </section>

    <!-- KOMUNITA -->
    <section class="block cta text-center">
      <v-icon icon="mdi-weather-fog" size="48" class="cta-icon" />
      <h4 class="mt-2 mb-3">Jaký les máš nejradši ty?</h4>
      <p class="intro mb-6">
        Až ti příště v mlze kápne za krk, už víš, odkud to je. Vyfoť to a hoď do FB skupiny
        <b>Deflector a Procházkáři</b>. V dalším díle se podíváme, jak si les vyrábí vlastní déšť.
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

    <details class="sources">
      <summary>Odkud jsou čísla</summary>
      <ul>
        <li v-for="source in sources" :key="source.href">
          <a :href="source.href" target="_blank" rel="noopener">{{ source.title }}</a>: {{ source.text }}
        </li>
      </ul>
    </details>
  </v-container>
</template>

<script>
import VideoPlayer from '@/components/VideoPlayer.vue'
import photo from '@/assets/vzdelavani/okultni-srazky.jpg'

// 1 mm vody na hektaru je 10 000 litrů, cisternu počítáme na 10 000 litrů
const LITRES_PER_MM = 10000
const TANKER_LITRES = 10000

export default {
  components: { VideoPlayer },
  data() {
    return {
      photo,
      fog: 100,
      links: {
        facebook: 'https://www.facebook.com/groups/deflectoraprochazkari',
        youtubeSubscribe: 'https://www.youtube.com/c/DeflectorBushcraft?sub_confirmation=1'
      },
      steps: [
        { title: 'Mlha letí lesem', text: 'Je to spousta maličkých kapiček, které unáší vítr.' },
        { title: 'Narazí na strom', text: 'Zachytí se na jehličí, listech, větvích i kmenech.' },
        { title: 'Kapky se spojí', text: 'Ztěžknou, stečou nebo skápnou a vsáknou se do půdy.' }
      ],
      forests: [
        {
          icon: 'mdi-pine-tree',
          title: 'Jehličnany',
          lead: 'Chytají celý rok',
          text: [
            'Smrk, jedle ani borovice jehličí na zimu neshodí, takže pracují i v lednu. Výjimkou je modřín, ten na podzim opadá.',
            'Na hektaru smrkového lesa může být 80 až 150 tisíc m² jehličí. To je víc než deset fotbalových hřišť.'
          ]
        },
        {
          icon: 'mdi-leaf',
          title: 'Listnáče',
          lead: 'Umí vodu uložit',
          text: [
            'Buk v létě chytá dobře, ale s opadem listí jeho výkon klesne.',
            'Ze spadaného listí zato vzniká humus. Funguje jako houba, vodu nasaje a pomalu ji pouští.'
          ]
        },
        {
          icon: 'mdi-forest',
          title: 'Smíšený les',
          lead: 'Nejlepší kompromis',
          text: ['Jehličnany vodu zachytí, listnáče ji pomůžou uložit. Dohromady je takový les stabilnější a líp odolává suchu.']
        }
      ],
      places: [
        {
          icon: 'mdi-forest',
          title: 'Les',
          text: 'Mlhu zachytí a velká část vody se vsákne. Povrch má v létě často jen 20 až 30 °C.'
        },
        {
          icon: 'mdi-barley',
          title: 'Pole',
          text: 'Rostliny mají mnohem menší plochu a po sklizni skoro zmizí. Většina mlhy projde dál.'
        },
        {
          icon: 'mdi-city-variant-outline',
          title: 'Město',
          text: 'Z asfaltu a betonu voda často zamíří rovnou do kanálu. Asfalt se v létě rozpálí na 50 až 70 °C.'
        }
      ],
      sources: [
        {
          href: 'https://doi.org/10.14311/CEJ.2015.02.0010',
          title: 'Křeček a Palán, 2015',
          text: 'měření v Jizerských horách, 88 až 106 mm za rok, tedy 7 až 9 % srážek.'
        },
        {
          href: 'https://meetingorganizer.copernicus.org/FOGDEW2010/FOGDEW2010-126-1.pdf',
          title: 'Tesař a kol., 2010',
          text: 'odhad podílu ke srážkám: Šumava 10 %, Jizerské hory 10 až 15 %, Krkonoše i přes 20 až 25 %.'
        }
      ]
    }
  },
  computed: {
    results() {
      const litres = this.fog * LITRES_PER_MM
      const perTree = (trees) => Math.round(litres / trees / 365)
      return [
        { value: `${(litres / 1000000).toLocaleString('cs-CZ')} mil. litrů`, label: 'na hektar za rok' },
        { value: `${litres / TANKER_LITRES} cisteren`, label: 'po 10 tisících litrech' },
        { value: `${perTree(1000)}–${perTree(400)} l denně`, label: 'na jeden strom' }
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

.back {
  margin-bottom: 16px;
}

.intro {
  max-width: 640px;
  margin-inline: auto;
  line-height: 1.6;
}

.video {
  max-width: 760px;
  margin-inline: auto;
}

/* --- Karty s textem --- */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
  gap: 16px;
  margin-top: 24px;
}

.box {
  padding: 18px;
  border-top: 4px solid var(--olive);
  border-radius: 20px;
  background: var(--paper);
  color: var(--ink);
  box-shadow: 0 2px 6px rgba(15, 26, 15, 0.15);
}

.box p {
  margin: 8px 0 0;
  line-height: 1.55;
}

.box-icon {
  margin-bottom: 8px;
  color: var(--olive-dark);
}

.box-title {
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.3;
}

.box-lead {
  font-weight: 700;
  color: var(--brown);
}

.steps {
  padding: 0;
  list-style: none;
}

.step-number {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  margin-bottom: 10px;
  border-radius: 50%;
  background: var(--olive-dark);
  color: #fff;
  font-weight: 700;
}

/* --- Fotka a text vedle sebe --- */
.duo {
  display: grid;
  gap: 20px;
  align-items: center;
  margin-top: 28px;
  line-height: 1.65;
}

.duo img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 20px;
}

.duo p + p {
  margin-top: 12px;
}

@media (min-width: 760px) {
  .duo {
    grid-template-columns: 1fr 1fr;
  }
}

/* --- Kolik vody to dá --- */
.calc {
  padding: 32px 20px;
  border-radius: 24px;
  background: var(--paper);
  color: var(--ink);
  box-shadow: 0 2px 6px rgba(15, 26, 15, 0.15);
}

.calc-label,
.calc-range,
.calc-scale {
  display: block;
  width: 100%;
  max-width: 560px;
  margin-inline: auto;
}

.calc-label {
  font-size: 1.1rem;
  text-align: center;
}

.calc-range {
  height: 40px;
  accent-color: var(--olive-dark);
  cursor: pointer;
}

.calc-range:focus-visible {
  outline: 3px solid var(--brown);
  outline-offset: 2px;
}

.calc-scale {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
}

.results > div {
  display: flex;
  flex-direction: column;
  padding: 14px 12px;
  border-radius: 16px;
  background: rgba(123, 143, 59, 0.18);
  text-align: center;
}

.results dd {
  margin: 0;
  font-family: 'Josefin Sans', sans-serif;
  font-size: 1.4rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--brown);
}

.note {
  max-width: 640px;
  margin: 18px auto 0;
  font-size: 0.88rem;
  line-height: 1.5;
}

.tip {
  margin-top: 20px;
  padding: 16px 20px;
  border-left: 4px solid var(--olive);
  border-radius: 16px;
  background: var(--paper);
  color: var(--ink);
  line-height: 1.6;
}

.closing {
  margin-top: 24px;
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

.sources {
  margin-top: 28px;
  font-size: 0.9rem;
  line-height: 1.5;
}

.sources summary {
  font-weight: 700;
  color: var(--brown);
  cursor: pointer;
}

.sources ul {
  margin-top: 8px;
  padding-left: 20px;
}

.sources a {
  color: var(--brown);
  font-weight: 700;
}
</style>
