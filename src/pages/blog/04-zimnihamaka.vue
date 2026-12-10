<template>
  <v-container>
    <v-row >
      <v-col cols="12" class="d-flex justify-end">
        <v-btn variant="text" @click="GoBack" class="button-back">
          ← Zpět
        </v-btn>
      </v-col>
    </v-row>
    <br>
    <br>
    <v-row justify="center" class="mb-8">
      <v-col cols="12" lg="10" >
        <p>Hamaka v létě je pohoda. Pověsíš, lehneš, usneš.
          V zimě je to úplně jiná disciplína a člověk na to obvykle přijde ve tři ráno, když ho začnou studit záda.
          Za sebou máme noc při −12,4 °C v Chřibech a nedávno −10,6 °C na Pavlově kopci ve Žďárských vrších.
          Obě jsme zvládli bez problémů, ale ne proto, že bychom byli otužilci.
          Pomohlo pár věcí, které ti tady sepíšu. Žádné poučky, jen to, co nám venku opravdu funguje.
          <br>
          <br>
          <b>Pojďme na to:</b>

        </p>
        <br>
      </v-col>
    </v-row>

    <!-- SEKCE 1 -->
    <v-row justify="center" class="mb-8" style="margin-top: 50px">
      <v-col cols="12" class="d-flex justify-center">
        <h4>1) PROČ JE V HAMACE ZIMA VÍC NEŽ NA ZEMI 🥶</h4>
      </v-col>
    </v-row>

    <v-row justify="center" class="mb-8">
      <v-col cols="12" lg="10" >
        <p>Na zemi tě studí jen to, na čem ležíš.
          V hamace visíš ve vzduchu, který proudí kolem tebe ze všech stran, i zespodu. A když k tomu fouká, odnáší teplo ještě rychleji.
          Druhý problém je, že spacák pod tebou nehřeje. Tvou vahou se zmáčkne a zmáčknutá izolace prakticky nefunguje.
          Nikča to ve videu z výsadku z Vysočiny popsala přesně, když mluvila o své péřové sukni na sedátku: „On se ten matroš zmáčkne a pak to nehřeje.“
          V hamace je to úplně stejné, jen celou noc.
        </p>
        <br>
        <v-row justify="center" class="mb-8" style="margin-top: 20px">
          <v-col cols="12" lg="10" >
            <p>✅ <strong>Jak na to:</strong> 👉 V zimě v hamace nerozhoduje jen teplý spacák, ale hlavně to, co máš pod sebou.</p>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- SEKCE 2 -->
    <v-row justify="center" class="mb-8 section">
      <v-col cols="12" class="d-flex justify-center">
        <h4>2) UNDERQUILT, NEBO KARIMATKA? 🛏️</h4>
      </v-col>
    </v-row>

    <v-row justify="center" class="mb-8">
      <v-col cols="12" lg="10" >
        <p>Izolaci zespodu můžeš řešit dvěma způsoby. Každý má svoje.</p>
        <br>
        <v-row justify="center" class="mb-8">
          <v-col cols="12" md="10" lg="10" order="1" order-md="1">
            <ul class="mb-6 list-offset">
              <li class="mb-2"><strong>Underquilt (zateplení pod hamaku)</strong> – visí zvenku pod hamakou, takže ho svou vahou nezmáčkneš a hřeje celou svou tloušťkou.</li>
              <li class="mb-2"><strong>Karimatka v hamace</strong> – levnější cesta a máš ji i na spaní na zemi.</li>
            </ul>
            <!-- DOPLNIT: Co používáte v zimě vy (underquilt, karimatka, obojí)? Tvoje zkušenost s karimatkou v hamace a co bys doporučil začátečníkovi. -->
            <!-- DOPLNIT: Jakou kombinaci hamaky, spacáku a zateplení jste měli na Pavlově kopci při −10,6 °C? -->
            <br>
            <p>👉 Co nosíme na noc my, najdeš ve <router-link to="/vybava">Výbavě v sekci Nocování</router-link>.</p>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- SEKCE 3 -->
    <v-row justify="center" class="mb-8 section">
      <v-col cols="12" class="d-flex justify-center">
        <h4>3) VÍTR A CELTA 🌬️</h4>
      </v-col>
    </v-row>

    <v-row justify="center" class="mb-8">
      <v-col cols="12" lg="10" >
        <p>V Chřibech nám k mrazu ještě foukalo a věšení hamak v tom bylo, slušně řečeno, nic moc.
          Na Pavlově kopci jsme zase spali na nejvyšším bodě s výhledem do tří stran. Večer krása, ráno se do nás opřel nepříjemný vítr.
        </p>
        <br>
        <v-row justify="center" class="mb-8">
          <v-col cols="12" lg="10" >
            <p>✅ <strong>Jak na to:</strong></p>
          </v-col>
        </v-row>

        <v-row justify="center" class="mb-8">
          <v-col cols="12" md="10" lg="10" order="1" order-md="1">
            <ul class="mb-6 list-offset list-margin">
              <!-- Odkaz vede na výpis blogu. Až bude znát přímá adresa článku, upravit "to". -->
              <li class="mb-2">👉 Místo na spaní v zimě vybírej i podle větru. Víc v článku <router-link to="/blog">Výběr vhodného místa pro bushcraft tábor</router-link>.</li>
              <li class="mb-2">👉 Nezapomeň na celtu. Na podzim ve Zlatých horách jsme ji v té pohodě nad hlavy natáhnout úplně zapomněli. Tehdy to prošlo.</li>
            </ul>
            <!-- DOPLNIT: Jak stavíš celtu v zimě (níž, se zavětrovanou stranou, jiný tvar)? -->
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- SEKCE 4 -->
    <v-row justify="center" class="mb-8 section">
      <v-col cols="12" class="d-flex justify-center">
        <h4>4) MALÉ TRIKY, VELKÝ ROZDÍL 🐑</h4>
      </v-col>
    </v-row>

    <v-row justify="center" class="mb-8">
      <v-col cols="12" lg="10">
        <p>Tohle nám dělá z mrazivé noci teplou:</p>
        <br>
        <v-row justify="center" class="mb-8">
          <v-col cols="12" md="10" lg="10">
            <ul class="mb-6 list-offset">
              <li class="mb-2"><strong>Láhev s vodou nahřátou od ohně</strong> – levné, jednoduché a funguje.</li>
              <li class="mb-2"><strong>Vyhřívané ponožky</strong> – na nejnižší stupeň vydržely hodně dlouho.</li>
              <li class="mb-2"><strong>„Paní ovečka“, tedy kus ovčí kůže</strong> – největší novinka. Nikča spí na boku se skrčenýma nohama, takže se zády a zadkem tiskne k hamace a právě tam ji vždycky studilo. S ovečkou u zad nic.</li>
            </ul>
            <br>
            <p>Ráno to Nikča shrnula tak, že máme spoustu moderních technologií a vychytávek, ale občas stačí prostě kus přírody.
              Ovečka má jedinou nevýhodu, a to velikost. Překvapivě se ale dá zmuchlat a je lehká.
            </p>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- SEKCE 5 -->
    <v-row justify="center" class="mb-8 section">
      <v-col cols="12" class="d-flex justify-center">
        <h4>5) RÁNO A BALENÍ ❄️</h4>
      </v-col>
    </v-row>

    <v-row justify="center" class="mb-8">
      <v-col cols="12" lg="10">
        <p>
          Vytáhnout všechno z batohu je v pohodě. Vrátit to tam ráno v mrazu je jiný příběh.
          Při balení je vždycky největší zima, prsty zkřehnou a ještě k tomu začne foukat.
          Zažili jsme to nejen v −10 °C, ale i na podzim ve Vizovických vrších, kdy ráno bylo jen 1,8 °C.
        </p>
        <!-- DOPLNIT: Máš systém ranního balení? Co balíš první, v jakých rukavicích, jestli se nejdřív najíš a napiješ… -->
      </v-col>
    </v-row>

    <!-- SEKCE 6 -->
    <v-row justify="center" class="mb-8 section">
      <v-col cols="12" class="d-flex justify-center">
        <h4>6) KDE JE HRANICE 🌡️</h4>
      </v-col>
    </v-row>

    <v-row justify="center" class="mb-8">
      <v-col cols="12" lg="10">
        <p>
          Při −10,6 °C to Nikča s naší výbavou hodnotila jako pořád komfortní, ale už na hranici.
          Je dobré znát, kde tahle hranice je u tvé výbavy, ještě než ji poprvé otestuješ v lese.
        </p>
        <!-- DOPLNIT: Kdy bys v zimě do hamaky nešel a zvolil zem, přístřešek nebo zůstal doma? -->
      </v-col>
    </v-row>

    <!-- ZÁVĚR -->
    <v-row justify="center" class="mb-8 section">
      <v-col cols="12" lg="10">
        <h4>Závěrem: Zimní noc v hamace není hrdinství</h4>
        <br>

        <p class="list-offset">
          Stačí vědět, odkud jde zima, a mít pár osvědčených triků.<br>
          Odměnou je zimní ticho, prázdný les a ráno s východem slunce přímo z hamaky.<br><br>

          Jak spíte v zimě vy? Underquilt, karimatka, nebo radši na zemi?
          Napište nám do FB skupiny
          <a href="https://www.facebook.com/groups/deflectoraprochazkari" target="_blank" rel="noopener">Deflector a Procházkáři</a>.<br><br>

          Jak tyhle noci vypadaly, uvidíš ve videích
          <a href="https://www.youtube.com/watch?v=UROjChE3rfg" target="_blank" rel="noopener">z Chřibů</a>
          a
          <a href="https://www.youtube.com/watch?v=aMJjSYGSCoU" target="_blank" rel="noopener">z Prosíček a Štarkova</a>.
        </p>

        <br><br>

        <p class="podpis"><strong>Autor článku: Deflector</strong></p>
      </v-col>
    </v-row>

  </v-container>
</template>

<script>
export default {
  data() {
    return {

    }
  },
  methods: {
    GoBack() {
      this.$router.push('/blog');
    }
  }
}
</script>

<style scoped>
.button-back {
  background-color: #7b8f3b;
  color: #fff;
}

.list-offset {
  padding-left: 60px;
}

.list-margin {
  margin-top: -30px;
}

.section {
  margin-top: -40px;
}

.podpis {
  justify-self: end;
}
</style>
