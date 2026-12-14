<template>
  <div class="container-page py-20 sm:py-28" :style="{ '--n': items.length }">
    <h3 v-reveal class="section-label">{{ t.projects.others }}</h3>

    <ul
      ref="list"
      class="fan relative mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] lg:grid lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-6 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
    >
      <li
        v-for="(project, i) in items"
        :key="project.id"
        class="fan-item w-[78vw] max-w-[320px] shrink-0 snap-start lg:w-auto lg:max-w-none"
        :style="{
          '--k': k(i),
          '--ak': Math.abs(k(i)),
          zIndex: 20 - Math.round(Math.abs(k(i)) * 2),
        }"
      >
        <a
          :href="project.link"
          target="_blank"
          rel="noopener noreferrer"
          class="fan-card group block h-full overflow-hidden rounded-2xl border border-line/10 bg-surface outline-none hover:shadow-lg focus-visible:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <img
            :src="project.image"
            :alt="t.projects.alt.replace('{title}', project.title)"
            loading="lazy"
            class="aspect-[4/3] w-full object-cover object-top [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:grayscale-0 [@media(hover:hover)]:group-focus-visible:grayscale-0"
          />
          <div class="p-5">
            <p class="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              {{ t.projects.groups[project.group] }}
            </p>
            <h4 class="mt-2 text-xl font-medium tracking-tight text-ink">
              {{ project.title }}
              <span class="sr-only">{{ t.projects.newTab }}</span>
            </h4>
            <p class="mt-2 text-[15px] leading-relaxed text-ink-soft">{{ project.description }}</p>
            <p class="mt-3 font-mono text-xs text-ink-muted">{{ project.tags.join(" · ") }}</p>
          </div>
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useLocale } from "../composables/useLocale.js";
import { useScrollProgress } from "../composables/useScrollProgress.js";

const props = defineProps({
  items: { type: Array, required: true },
});

const { t } = useLocale();
const list = ref(null);

const k = (i) => i - (props.items.length - 1) / 2;
const clamp = (v) => Math.min(1, Math.max(0, v));

useScrollProgress(list, {
  mode: "through",
  staticValue: 1,
  onUpdate: (p) => list.value?.style.setProperty("--s", clamp((p - 0.08) / 0.32).toFixed(4)),
});
</script>

<style scoped>
.fan {
  --s: 1;
}
.fan-card {
  transition: box-shadow 0.3s ease;
}
@media (min-width: 1024px) {
  .fan-item {
    transform-origin: 50% 100%;
    transform: translateX(calc((1 - var(--s)) * var(--k) * -100%))
      translateY(calc((1 - var(--s)) * var(--ak) * 1.5rem))
      rotate(calc((1 - var(--s)) * var(--k) * 7deg));
  }
}
@media (prefers-reduced-motion: reduce) {
  .fan-card {
    transition: none;
  }
}
</style>
