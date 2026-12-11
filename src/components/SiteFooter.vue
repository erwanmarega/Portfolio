<template>
  <footer class="print:hidden border-t border-line/10">
    <div
      class="container-page flex flex-wrap items-center justify-between gap-4 py-10 text-sm text-ink-muted"
    >
      <p>© {{ year }} Erwan Marega</p>
      <ul class="flex flex-wrap items-center gap-x-6 gap-y-2">
        <li v-for="item in links" :key="item.label">
          <a
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
            class="group inline-flex items-center gap-1.5 rounded-sm outline-none transition-colors hover:text-ink focus-visible:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <FontAwesomeIcon
              :icon="item.icon"
              class="h-3.5 w-3.5 transition-[transform,color] duration-200 group-hover:text-brand-text group-focus-visible:text-brand-text motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:-translate-y-0.5"
              aria-hidden="true"
            />
            {{ item.label }}
            <span v-if="item.external" class="sr-only">{{ t.footer.newTab }}</span>
          </a>
        </li>
      </ul>
    </div>
  </footer>
</template>

<script setup>
import { computed } from "vue";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faFileLines } from "@fortawesome/free-solid-svg-icons";
import { useLocale } from "../composables/useLocale.js";

const { locale, t } = useLocale();
const year = computed(() => new Date().getFullYear());

const links = computed(() => [
  {
    label: t.value.sidebar.cv,
    icon: faFileLines,
    href: `/cv-erwan-marega-${locale.value}.pdf`,
    external: true,
  },
  { label: "GitHub", icon: faGithub, href: "https://github.com/erwanmarega", external: true },
  {
    label: "LinkedIn",
    icon: faLinkedinIn,
    href: "https://www.linkedin.com/in/erwan-marega/",
    external: true,
  },
  { label: "Email", icon: faEnvelope, href: "mailto:maregaerwan@gmail.com" },
]);
</script>
