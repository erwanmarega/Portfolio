<template>
  <header
    class="header print:hidden fixed inset-x-0 top-0 z-40 h-16 border-b"
    :class="overHero ? 'is-over-hero' : 'is-solid'"
  >
    <div class="container-page flex h-full items-center justify-between gap-6">
      <RouterLink
        :to="localeRoute('home')"
        :aria-label="t.header.home"
        class="focus-ring rounded-sm text-[15px] font-medium tracking-tight text-inherit no-underline"
      >
        Erwan Marega
      </RouterLink>

      <nav :aria-label="t.nav.ariaLabel" class="hidden lg:block">
        <ul class="flex items-center gap-6 text-sm">
          <li v-for="link in links" :key="link.id">
            <RouterLink
              :to="sectionRoute(link.id)"
              :aria-current="isSectionActive(link.id) ? 'true' : undefined"
              class="nav-link focus-ring"
              :class="{ 'is-active': isSectionActive(link.id) }"
              @click="onSectionClick(link.id)"
            >
              {{ t.nav.sections[link.id] }}
            </RouterLink>
          </li>
          <li aria-hidden="true" class="h-4 w-px bg-current opacity-30"></li>
          <li v-for="link in pages" :key="link.name">
            <RouterLink
              :to="localeRoute(link.name)"
              :aria-current="route.name === link.name ? 'page' : undefined"
              class="nav-link focus-ring"
              :class="{ 'is-active': route.name === link.name }"
            >
              {{ t.nav.pages[link.name] }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-4">
        <p class="font-mono text-xs" role="group" :aria-label="t.sidebar.languageLabel">
          <template v-for="(code, index) in LOCALES" :key="code">
            <span v-if="index > 0" aria-hidden="true" class="opacity-50"> / </span>
            <span v-if="code === locale" aria-current="true">{{ code.toUpperCase() }}</span>
            <RouterLink
              v-else
              :to="switchRoute"
              :hreflang="code"
              :lang="code"
              class="focus-ring rounded-sm opacity-70 transition-opacity hover:opacity-100"
              >{{ code.toUpperCase() }}</RouterLink
            >
          </template>
        </p>
        <a
          :href="cvHref"
          target="_blank"
          rel="noopener noreferrer"
          class="focus-ring hidden rounded-full border border-current/30 px-3 py-1 text-[13px] transition-colors hover:border-current/70 sm:inline-block"
        >
          {{ t.sidebar.cv }}
          <span class="sr-only">{{ t.sidebar.newTab }}</span>
        </a>
        <button
          ref="menuButton"
          type="button"
          class="focus-ring rounded-sm text-sm lg:hidden"
          :aria-expanded="menuOpen ? 'true' : 'false'"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          {{ t.header.menu }}
        </button>
      </div>
    </div>

    <div
      v-show="menuOpen"
      id="mobile-menu"
      class="border-b border-line/10 bg-page text-ink lg:hidden"
      @click="onPanelClick"
    >
      <nav :aria-label="t.nav.ariaLabel" class="container-page py-6">
        <ul class="flex flex-col gap-4 text-xl">
          <li v-for="link in links" :key="link.id">
            <RouterLink
              :to="sectionRoute(link.id)"
              :aria-current="isSectionActive(link.id) ? 'true' : undefined"
              class="focus-ring rounded-sm"
              :class="isSectionActive(link.id) ? 'font-medium text-ink' : 'text-ink-soft'"
              @click="onSectionClick(link.id)"
            >
              {{ t.nav.sections[link.id] }}
            </RouterLink>
          </li>
        </ul>
        <ul class="mt-4 flex flex-col gap-4 border-t border-line/10 pt-4 text-xl">
          <li v-for="link in pages" :key="link.name">
            <RouterLink
              :to="localeRoute(link.name)"
              :aria-current="route.name === link.name ? 'page' : undefined"
              class="focus-ring rounded-sm"
              :class="route.name === link.name ? 'font-medium text-ink' : 'text-ink-soft'"
            >
              {{ t.nav.pages[link.name] }}
            </RouterLink>
          </li>
        </ul>
        <ul class="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line/10 pt-4 text-sm">
          <li v-for="item in contacts" :key="item.label">
            <a
              :href="item.href"
              :target="item.external ? '_blank' : undefined"
              :rel="item.external ? 'noopener noreferrer' : undefined"
              class="text-link focus-ring inline-flex items-center gap-1.5 rounded-sm"
            >
              <FontAwesomeIcon
                :icon="item.icon"
                class="h-3.5 w-3.5 text-ink-muted"
                aria-hidden="true"
              />
              {{ item.label }}
              <span v-if="item.external" class="sr-only">{{ t.sidebar.newTab }}</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faFileLines } from "@fortawesome/free-solid-svg-icons";
import { LOCALES, useLocale } from "../composables/useLocale.js";
import { SECTION_LINKS, PAGE_LINKS, useActiveSection } from "../composables/useSectionNav.js";

const route = useRoute();
const { locale, t, localeRoute, switchRoute } = useLocale();
const links = SECTION_LINKS;
const pages = PAGE_LINKS;
const activeId = useActiveSection();

const menuOpen = ref(false);
const menuButton = ref(null);
const pastHero = ref(false);

const cvHref = computed(() => `/cv-erwan-marega-${locale.value}.pdf`);
const contacts = computed(() => [
  { label: t.value.sidebar.cv, icon: faFileLines, href: cvHref.value, external: true },
  { label: "GitHub", icon: faGithub, href: "https://github.com/erwanmarega", external: true },
  {
    label: "LinkedIn",
    icon: faLinkedinIn,
    href: "https://www.linkedin.com/in/erwan-marega/",
    external: true,
  },
  { label: "Email", icon: faEnvelope, href: "mailto:maregaerwan@gmail.com" },
]);

const overHero = computed(() => route.name === "home" && !pastHero.value && !menuOpen.value);

const isSectionActive = (id) => route.name === "home" && activeId.value === id;
const sectionRoute = (id) => localeRoute("home", id === "home" ? {} : { hash: `#${id}` });

function onSectionClick(id) {
  if (id === "home" && route.name === "home" && !route.hash) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }
}

function onPanelClick(event) {
  if (event.target.closest("a")) menuOpen.value = false;
}

function onKeydown(event) {
  if (event.key === "Escape" && menuOpen.value) {
    menuOpen.value = false;
    menuButton.value?.focus();
  }
}

let frame = 0;
function evaluate() {
  frame = 0;
  pastHero.value = window.scrollY >= window.innerHeight * 0.55;
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(evaluate);
}

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
    nextTick(evaluate);
  },
);

onMounted(() => {
  evaluate();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("keydown", onKeydown);
});

onUnmounted(() => {
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
  window.removeEventListener("keydown", onKeydown);
  if (frame) cancelAnimationFrame(frame);
});
</script>

<style scoped>
.header {
  transition:
    color 0.3s ease,
    background-color 0.3s ease,
    border-color 0.3s ease,
    backdrop-filter 0.3s ease;
}
.is-over-hero {
  color: rgb(var(--page));
  background-color: transparent;
  border-color: transparent;
}
.is-solid {
  color: rgb(var(--ink));
  background-color: rgb(var(--page) / 0.85);
  border-color: rgb(var(--line) / 0.1);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
.focus-ring {
  outline: none;
}
.focus-ring:focus-visible {
  outline: 2px solid rgb(var(--brand));
  outline-offset: 4px;
}
.is-over-hero .focus-ring:focus-visible {
  outline-color: currentColor;
}
.nav-link {
  display: inline-block;
  border-radius: 2px;
  color: inherit;
  text-decoration: none;
  opacity: 0.7;
  transition: opacity 0.2s;
}
.nav-link:hover,
.nav-link.is-active {
  opacity: 1;
}
.nav-link.is-active {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
}
</style>
