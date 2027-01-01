<template>
  <ArticleLayout slug="05-voda">
    <p>Voda patří k nejtěžším věcem v batohu a zároveň je to jediná věc, bez které to nejde. Když jí vezmeš moc, odneseš si to na zádech. Když málo, nemyslíš na nic jiného než na nejbližší obchod. To druhé už jsme si taky vyzkoušeli.</p>
    <p>Tady najdeš, kolik vody nosíme, podle čeho poznáme studánku, ze které se napijeme, a jak si zařídíme, aby v zimě nebyl v láhvi led. Je to naše zkušenost, ne laboratorní rozbor. Zle nám po vodě z přírody nikdy nebylo, možná i proto, že se držíme pár jednoduchých pravidel.</p>

    <h5>1) Kolik vody neseme 🎒</h5>
    <ul>
      <li><strong>V létě 2 litry vody na osobu.</strong> K tomu většinou něco v plechovce, cider nebo pivo. Když má být velké horko, přidám filtr.</li>
      <li><strong>V zimě litr vody a litr čaje v termosce.</strong> Voda v petce ti v mrazu zmrzne, nebo je tak studená, že se ti do ní ani nechce. Teplý sladký čaj vypiješ rád a ještě ti dodá energii.</li>
    </ul>
    <p>Já mám dvě litrové nerezové láhve, každou v jedné boční kapse batohu. Víc než dva litry nenosíme. Dva litry jsou dvě kila a radši vodu doplníme po cestě.</p>
    <div class="tip">
      <h6>Na co se zapomíná</h6>
      <ul>
        <li>V zimě nemáš takovou žízeň, ale pít potřebuješ pořád. Hlavně když se brodíš sněhem do kopce.</li>
        <li>Dehydrované jídlo skoro nic neváží, jenže potřebuje vodu. Připočítej ji k té na pití.</li>
      </ul>
    </div>

    <h5>2) Vodu plánuju už doma na mapě 🗺️</h5>
    <p>V jednom Pokeci od ohně jsme odpovídali na dotaz, jak to máme s vodou, když chystáme trasu. Je to jednoduché. Trasu si naklikám na Mapy.com a rovnou se dívám, jestli jsou v okolí studánky nebo potoky. Když je jich po cestě dost, stačí to, co neseme. Když ne, jde do batohu malý filtr.</p>
    <p>Mapa ti ale neřekne, jestli tam zrovna něco teče. V Malých Karpatech jednou netekla nikde ani kapka. Voda nám došla a od té chvíle jsme měli jediný cíl: první obchod, kde se dá koupit něco k pití.</p>
    <div class="tip">
      <h6>Ponaučení</h6>
      <p>Studánka na mapě je plán, ne jistota. Hlavně v létě si předem najdi i druhý zdroj, nebo aspoň vesnici s obchodem.</p>
    </div>

    <h5>3) Jak poznám studánku, ze které se napiju 💧</h5>
    <p>Ze studánek většinou pijeme rovnou. Nejdřív se ale rozhlédneme:</p>
    <div class="duo">
      <ul>
        <li><strong>Co se o ní píše.</strong> Hledáme zmínku, že je voda pitná.</li>
        <li><strong>Jestli z ní pijou lidi.</strong> Hrnečky u studánky jsou dobré znamení. Ber je ale jako nápovědu, ne jako rozbor.</li>
        <li><strong>Co je nad ní.</strong> Voda ke studánce odněkud teče, takže se dívám po svahu nahoru.</li>
      </ul>
      <img :src="studankaImage" alt="Def u zasněžené Studánky v Hoře, za kterou je lesní svah" width="1000" height="666" loading="lazy" />
    </div>

    <div class="slopes">
      <div class="slope slope--good">
        <h6>🌲 Nad ní je jen les</h6>
        <p>Nejlepší varianta. Pravděpodobnost, že je voda v pořádku, roste.</p>
      </div>
      <div class="slope slope--care">
        <h6>🐄 Nad ní je louka</h6>
        <p>Pozor. Můžou se na ní pást zvířata a výkaly se dostanou do vody.</p>
      </div>
      <div class="slope slope--bad">
        <h6>🚜 Nad ní je pole</h6>
        <p>Největší ostražitost. Do vody můžou prosakovat hnojiva a další látky z pole.</p>
      </div>
    </div>

    <p>Všímej si taky země kolem. Když je rozrytá od divočáků, může být znečištěná i voda.</p>
    <div class="tip">
      <h6>Co k tomu říká Státní zdravotní ústav</h6>
      <p>V návodu pro letní tábory radí u studánek taky sledovat okolí, od zemědělských prací až po terén rozrytý zvěří. A přidává tři věci, které zkontroluješ za chvilku:</p>
      <ul>
        <li>Voda má pořád odtékat. Stojaté vodě bez odtoku se věřit nedá.</li>
        <li>Když se voda po dešti zakalí, není to spolehlivý zdroj.</li>
        <li>Nabírej z trubky nebo korýtka. Láhev ani hrnek nenamáčej přímo do studánky, ať ji neznečistíš ostatním.</li>
      </ul>
    </div>

    <h6>Studánky, které jsme potkali</h6>
    <ul>
      <li><router-link to="/trasy-tipy?otevrit=16">Studánka Nad Mírem</router-link> (725 m), Zlatohorsko. Parádní, za nás 10 bodů z 10.</li>
      <li><router-link to="/trasy-tipy?otevrit=18">Studánka v Hoře</router-link> (558 m), Žďárské vrchy. Stojí přímo na žluté značce.</li>
      <li><router-link to="/trasy-tipy?otevrit=4">Studánka u Pytláka</router-link>, Jeseníky. Příjemné místo na doplnění vody a krátký odpočinek.</li>
      <li><router-link to="/trasy-tipy?otevrit=11">Sirčena</router-link> (374 m), Vizovická vrchovina. Minerální pramen se silně sirnou vodou, zážitek jen pro silné povahy.</li>
    </ul>
    <p>Jsou to tipy na zastávku, ne potvrzení, že je voda zrovna dneska v pořádku. To ti řekne jen čerstvý rozbor.</p>

    <h5>4) A co horský potok? 🏔️</h5>
    <p>Z horských potoků už jsem taky pil. Platí pro ně to samé, jen se musíš dívat dál proti proudu: jestli nad tebou není louka nebo pole a jestli vodu nemohla znečistit třeba divoká prasata.</p>
    <p>Průzračná voda ještě neznamená čistá. Americký zdravotnický úřad CDC pití rovnou z potoka nedoporučuje ani v horách. Takže když máš filtr v batohu, použij ho. Od toho ho neseš.</p>

    <h5>5) Filtr, převaření, nebo tablety? 🔧</h5>
    <ul>
      <li><strong>Filtr.</strong> Nosím malý Sawyer, občas filtrační láhev Water-to-Go. Je lehký a piješ hned. Sawyer ale podle výrobce nezachytí viry ani rozpuštěné chemikálie.</li>
      <li><strong>Převaření.</strong> Zničí bakterie, viry i prvoky, stojí tě to ale palivo a čas. Státní zdravotní ústav radí přivést čirou vodu do bublavého varu a pak ji nechat aspoň 10 minut stát.</li>
      <li><strong>Tablety na čištění vody.</strong> Mám je v lékárničce jako zálohu, skoro nic neváží. Podle CDC si ale nemusí poradit se všemi parazity.</li>
    </ul>
    <div class="tip">
      <h6>Hnojivo nepřevaříš</h6>
      <p>Var si poradí s bakteriemi, ale ne s chemií. Dusičnany z hnojiv ve vodě zůstanou, a jak se část vody odpaří, ještě se zahustí. Když jen párkrát doplníš láhev, jsou podle Státního zdravotního ústavu větší riziko bakterie, viry a prvoci. I tak je u studánky pod polem nejjednodušší jít o kus dál.</p>
    </div>

    <h5>6) Zima: aby ráno nebyl v láhvi led ❄️</h5>
    <p>Večer vodu v láhvi nahřejeme u ohně nebo na vařiči a láhev si vezmeme do spacáku. Funguje jako termofor, hřeje většinou celou noc a ráno je voda ještě vlažná. Máme ji tak hned na čaj i na snídani a nic nerozmrazujeme.</p>
    <div class="tip">
      <h6>Jak na to</h6>
      <ul>
        <li>Nahřívej jen kovovou láhev s jednou stěnou a vždycky bez víčka. Zavřená se může tlakem roztrhnout. Termoska na oheň nepatří vůbec.</li>
        <li>Než ji strčíš do spacáku, otoč ji dnem vzhůru a zkontroluj, že neteče.</li>
        <li>Dej ji do ponožky. Nepálí a krásně hřeje.</li>
      </ul>
    </div>
    <p><strong>Voda ze sněhu.</strong> Když je sněhu dost, dá se voda vyrobit z něj a nemusíš jí tolik nést. Na dno hrnce dej trochu vody, čistý sníh přidávej postupně a vodu nakonec převař. Počítej s tím, že to sežere dost paliva.</p>
    <p><strong>Filtr nesmí zmrznout.</strong> V použitém filtru vždycky zůstane trocha vody. Sawyer upozorňuje, že ho mráz může poškodit a ty to nepoznáš. V zimě ho proto měj přes den u těla a v noci ve spacáku.</p>
    <p>Víc o nocích pod nulou najdeš v článku <router-link to="/blog/04-zimnihamaka">Jak na zimní spaní v hamace</router-link>.</p>

    <h5>Závěrem: nejdřív se rozhlédni, pak se napij</h5>
    <p>Nepotřebuješ k tomu nic složitého. Podívej se na mapu, než vyrazíš, měj v záloze malý filtr, a než nabereš vodu, zkontroluj, co je nad studánkou.</p>
    <p><strong>Kterou studánku máš nejradši ty? Napiš, kde ji najdeme, ať se u ní můžeme zastavit.</strong></p>

    <div class="sources">
      <h6>Zdroje</h6>
      <ul>
        <li><a href="https://szu.gov.cz/wp-content/uploads/2026/05/Metodicke_doporuceni_letni_tabory_a_voda_verze-2026_final.pdf" target="_blank" rel="noopener">SZÚ: Návod k bezpečnému zásobování letních táborů pitnou vodou</a> (2026, kapitoly 3 a 5.2)</li>
        <li><a href="https://szu.gov.cz/wp-content/uploads/2023/02/prevarovani_vody_verejnost.pdf" target="_blank" rel="noopener">SZÚ: Převařování pitné vody</a> (2015)</li>
        <li><a href="https://szu.gov.cz/wp-content/uploads/2023/02/doporuceni_vodni_filtry_2020.pdf" target="_blank" rel="noopener">SZÚ: Vodní filtry</a> (2020)</li>
        <li><a href="https://www.cdc.gov/drinking-water/prevention/water-treatment-hiking-camping-traveling.html" target="_blank" rel="noopener">CDC: úprava vody na cestách</a> (anglicky)</li>
        <li><a href="https://www.sawyer.com/water-filtration/faqs" target="_blank" rel="noopener">Sawyer: časté dotazy k filtrům</a> (anglicky)</li>
      </ul>
    </div>
  </ArticleLayout>
</template>

<script>
import ArticleLayout from '@/components/ArticleLayout.vue'
import studankaImage from '@/assets/blog/05-studanka.jpg'

export default {
  components: { ArticleLayout },
  data() {
    return { studankaImage }
  }
}
</script>

<style scoped>
/* Tři karty „co je nad studánkou“ */
.slopes {
  display: grid;
  gap: 12px;
  margin: 20px 0;
}

.slope {
  padding: 16px 18px 4px;
  border-left: 4px solid #7b8f3b;
  border-radius: 16px;
  background: #fffdf0;
  color: #0f1a0f;
}

.slope h6 {
  margin-top: 0;
}

.slope--care {
  border-left-color: #c98a1b;
}

.slope--bad {
  border-left-color: #a63d2a;
}

.sources {
  margin-top: 36px;
  font-size: 0.9rem;
  line-height: 1.5;
}

@media (min-width: 700px) {
  .slopes {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
