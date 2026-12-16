<template>
  <div class="container-page py-20 sm:py-28">
    <h3 v-reveal class="section-label">{{ t.projects.others }}</h3>

    <ul
      class="project-grid mt-12 grid grid-cols-1 gap-x-8 gap-y-16 sm:mt-16 md:grid-cols-2 lg:gap-x-12 lg:gap-y-24 lg:pb-24"
    >
      <li v-for="(project, i) in items" :key="project.id" class="lg:even:translate-y-24">
        <article
          v-reveal="(i % 2) * 100"
          class="project-card group relative rounded-2xl has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-8 has-[:focus-visible]:outline-brand"
        >
          <div class="rounded-2xl bg-surface-strong px-4 pb-4 pt-5 sm:px-6 sm:pb-6 sm:pt-8">
            <img
              :src="project.image"
              :alt="t.projects.alt.replace('{title}', project.title)"
              loading="lazy"
              class="project-shot aspect-[5/3] w-full rounded-lg object-cover object-top shadow-md [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-focus-within:-translate-y-1 [@media(hover:hover)]:group-focus-within:shadow-xl [@media(hover:hover)]:group-focus-within:grayscale-0 [@media(hover:hover)]:group-hover:-translate-y-1 [@media(hover:hover)]:group-hover:shadow-xl [@media(hover:hover)]:group-hover:grayscale-0"
            />
          </div>

          <p class="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            {{ String(i + 1).padStart(2, "0") }} · {{ t.projects.groups[project.group] }}
          </p>

          <h4 class="mt-2 text-2xl font-medium tracking-tight text-ink sm:text-3xl">
            <a
              :href="project.link"
              target="_blank"
              rel="noopener noreferrer"
              class="project-title outline-none after:absolute after:inset-0 after:content-['']"
            >
              {{ project.title }}
              <span class="project-arrow inline-block" aria-hidden="true">↗</span>
              <span class="sr-only">{{ t.projects.newTab }}</span>
            </a>
          </h4>

          <p class="mt-3 max-w-[48ch] text-base leading-relaxed text-ink-soft">
            {{ project.description }}
          </p>

          <div class="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <p class="font-mono text-xs text-ink-muted">{{ project.tags.join(" · ") }}</p>
            <a
              v-if="project.repo"
              :href="project.repo"
              target="_blank"
              rel="noopener noreferrer"
              class="relative z-10 font-mono text-xs text-ink-soft underline-offset-4 hover:text-ink hover:underline focus-visible:underline"
            >
              {{ t.projects.code }}
              <span class="sr-only">{{ t.projects.newTab }}</span>
            </a>
          </div>
        </article>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useLocale } from "../composables/useLocale.js";

defineProps({
  items: { type: Array, required: true },
});

const { t } = useLocale();
</script>

<style scoped>
.project-shot {
  transition:
    transform 0.4s ease,
    box-shadow 0.4s ease,
    filter 0.4s ease;
}
.project-arrow {
  transition: transform 0.4s ease;
}
@media (hover: hover) {
  .project-card:hover .project-arrow,
  .project-card:focus-within .project-arrow {
    transform: translate(3px, -3px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .project-shot,
  .project-arrow {
    transition: none;
  }
  .project-card:hover .project-arrow,
  .project-card:focus-within .project-arrow {
    transform: none;
  }
  .project-shot {
    transform: none !important;
  }
}
</style>
