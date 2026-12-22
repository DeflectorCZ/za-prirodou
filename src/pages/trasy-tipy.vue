<template>
  <v-container class="container">
    <v-row justify="center" style="margin-bottom: 50px">
      <v-col cols="12">
        <h4 class="text-center">
          Kde všude jsme byli..
        </h4>
      </v-col>
    </v-row>

    <v-row justify="center" style="margin-bottom: 50px">
      <v-col cols="10" class="text-center">
        Objevte osvědčené trasy pro vandry a treky s podrobným popisem, mapou a hodnocením obtížnosti.<br>
        U každé najdete praktické rady, které vám pomohou naplánovat bezpečný a pohodlný pobyt v dané lokalitě.
      </v-col>
    </v-row>
    <v-row justify="center" style="margin-bottom: 50px">
      <v-col cols="10" class="text-center">
        <h5>Cílem je inspirovat k objevování přírody a sdílet praktické rady pro bezpečný a příjemný pobyt mimo civilizaci.</h5>
      </v-col>
    </v-row>

    <v-row justify="center">
      <v-col
          v-for="item in sortedItems"
          :key="item.id"
          cols="12"
          md="6"
          lg="6"
          xl="4"
          class="d-flex justify-center"
      >
        <TrekCard v-bind="item" />
      </v-col>
    </v-row>
    <v-row align="center" justify="end">
      <v-btn
          icon
          size="large"
          color="green-darken-2"
          class="help-fab"
          @click="helpDialog = true"
      >
        <v-icon size="32">mdi-help-circle</v-icon>
      </v-btn>
    </v-row>

    <v-dialog v-model="helpDialog" max-width="920">
      <HelpDialog v-model="helpDialog" />
    </v-dialog>

  </v-container>
</template>

<script>
import TrekCard from '@/components/TrekCard.vue'
// Výpravy se přidávají v src/data/vypravy.js
import trips from '@/data/vypravy.js'
import HelpDialog from "@/components/HelpDialog.vue";

export default {
  components: {
    HelpDialog,
    TrekCard,
  },
  data () {
    return {
      helpDialog: false,
    }
  },
  computed: {
    // Nejvyšší id (nejnovější výsadek) nahoře, nejnižší dole.
    sortedItems () {
      return trips
          // stats a shortText slouží jiným stránkám, do karty nepatří
          .map(({ stats, shortText, ...trip }) => trip)
          .sort((a, b) => b.id - a.id)
    }
  }
}

</script>

<style scoped>
.container {
  width: 100%;
  margin-bottom: 40px;
}

.help-fab {
  position: fixed;
  right: 24px;
  bottom: 80px;
  z-index: 1000;
}
</style>
