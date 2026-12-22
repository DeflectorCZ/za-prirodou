<template>
  <inject />
  <v-app class="app-container">
    <div class="app-header">
      <HeaderSection />
    </div>

    <v-main class="main-content">
      <div class="scroll-area">
        <v-container class="content-container">
          <router-view v-slot="{ Component, route }">
            <v-slide-x-transition mode="out-in">
              <div :key="route.fullPath">
                <component :is="Component" />
              </div>
            </v-slide-x-transition>
          </router-view>
        </v-container>

      </div>
    </v-main>

    <div class="app-footer">
      <FooterSection />
    </div>
  </v-app>
</template>

<script setup>
//
import { onMounted, onBeforeUnmount } from "vue";
import HeaderSection from "@/components/Header.vue";
import FooterSection from "@/components/Footer.vue";
import { inject } from "@vercel/analytics"

/*
 * Zmenšování hlavičky při posunu stránky.
 * Po posunu o COLLAPSE_AT px se banner a horní lišta odsunou nahoru
 * a zůstane jen řádek s menu. Rozbalí se zase až pod EXPAND_AT px –
 * rozdíl mezi hodnotami brání blikání na hranici.
 * Třída se dává na <html>, protože mobilní menu (v-navigation-drawer)
 * se vykresluje mimo .app-header a potřebuje o stavu vědět taky.
 */
const COLLAPSE_AT = 120;
const EXPAND_AT = 40;

let collapsed = false;

// Levná kontrola: jen přečte pozici a třídu mění, až když se stav opravdu změní
function updateHeader() {
  const y = window.scrollY;
  const next = collapsed ? y > EXPAND_AT : y > COLLAPSE_AT;
  if (next !== collapsed) {
    collapsed = next;
    document.documentElement.classList.toggle("header-collapsed", collapsed);
  }
}

onMounted(() => {
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", updateHeader);
  document.documentElement.classList.remove("header-collapsed");
});
</script>

<style>
@import './assets/styles/global.css';

:root {
  --menu-height: 40px; /* výška řádku s menu, který zůstane vidět */
}

.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #F5F5DC !important;
  color: #0f1a0f !important;
}

.main-content {
  padding-top: 24px;
  padding-bottom: 48px;
}

.content-container {
  max-width: 60%;
  margin: 0 auto;
}
@media(max-width: 1024px) {
  .content-container {
    max-width: 80%;
    margin: 0 auto;
  }
}
/* Na mobilu nechat obsahu celou šířku displeje, jen s malým okrajem */
@media(max-width: 600px) {
  .content-container {
    max-width: 100%;
    padding-inline: 12px;
  }
}

.app-header{
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2000;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

/* Zmenšená hlavička: celý blok se posune nahoru, vidět zůstane jen menu */
html.header-collapsed .app-header{
  transform: translateY(calc(-100% + var(--menu-height)));
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

/* Mobilní menu se vysouvá hned pod zmenšenou hlavičkou
   (v Header.vue má napevno top 200–300 px podle velikosti banneru) */
html.header-collapsed .mobile-drawer{
  top: var(--menu-height) !important;
}

@media (prefers-reduced-motion: reduce) {
  .app-header{
    transition: none;
  }
}

.app-footer{
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  top: auto;
  z-index: 2000;
}

/* Odsazení obsahu pod pevnou hlavičkou. Hodnoty musí odpovídat výšce .banner v Header.vue,
   zbylých 40 px za menu přidává Vuetify samo. Při změně banneru uprav obojí. */
.main-content{
  margin-top: 360px;
}

@media (max-width: 1264px) {
  .main-content{
    margin-top: 320px;
  }
}
@media (max-width: 960px) {
  .main-content{
    margin-top: 260px;
  }
}
@media (max-width: 600px) {
  .main-content{
    margin-top: 200px;
  }
}
@media (max-width: 400px) {
  .main-content{
    margin-top: 160px;
  }
}

.scroll-area{
  height: 100%;
  overflow-y: auto;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.slide-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.slide-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

</style>
