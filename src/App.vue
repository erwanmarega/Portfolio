<template>
  <IntroSplash />
  <PageWipe />
  <SiteHeader />
  <IllustratedHero v-if="route.name === 'home'" />
  <main :class="{ 'hero-overlap': route.name === 'home' }">
    <RouterView v-slot="{ Component }">
      <Transition name="page">
        <component :is="Component" v-if="route.name === 'home'" />
        <div
          v-else
          :key="route.name"
          class="container-page pt-28 sm:pt-32 print:max-w-none print:px-0 print:pt-0"
        >
          <PageBreadcrumb v-if="route.name" />
          <component :is="Component" />
        </div>
      </Transition>
    </RouterView>
  </main>
  <SiteFooter />
</template>

<script setup>
import { useRoute } from "vue-router";
import IntroSplash from "./components/IntroSplash.vue";
import PageWipe from "./components/PageWipe.vue";
import PageBreadcrumb from "./components/PageBreadcrumb.vue";
import IllustratedHero from "./components/IllustratedHero.vue";
import SiteHeader from "./components/SiteHeader.vue";
import SiteFooter from "./components/SiteFooter.vue";

const route = useRoute();
</script>

<style>
html {
  background: rgb(var(--page));
}
body {
  margin: 0;
  color: rgb(var(--ink));
}
.section {
  scroll-margin-top: 4rem;
}
/* The page rises over the last part of the pinned hero, once its veil has
   turned the screen cream (see IllustratedHero.vue). */
.hero-overlap {
  position: relative;
  z-index: 10;
  margin-top: -40vh;
  margin-top: -40svh;
}
.illustrated-hero.is-static + .hero-overlap {
  margin-top: 0;
}
@media print {
  .hero-overlap {
    margin-top: 0;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .page-enter-active {
    transition: opacity 0.3s ease;
  }
  .page-enter-from {
    opacity: 0;
  }
}
</style>
