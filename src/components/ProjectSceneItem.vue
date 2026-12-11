<template>
  <article
    class="grid gap-5 p-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-8 lg:p-5"
  >
    <img
      :src="project.image"
      :alt="t.projects.alt.replace('{title}', project.title)"
      loading="lazy"
      class="aspect-[16/10] w-full rounded-xl border border-line/10 bg-surface-strong object-cover object-top"
    />

    <div class="min-w-0">
      <p class="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
        0{{ index + 1 }} / 0{{ total }} · {{ t.projects.groups[project.group] }}
      </p>
      <h3 class="mt-3 text-3xl font-light tracking-tight text-ink sm:text-4xl">
        {{ project.title }}
      </h3>
      <p class="mt-3 text-base leading-relaxed text-ink-soft">{{ project.description }}</p>

      <details class="mt-4 border-t border-line/10 pt-3">
        <summary
          class="cursor-pointer font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted"
        >
          {{ t.projects.studyToggle }}
        </summary>
        <dl class="mt-3 space-y-3">
          <div v-for="item in STUDY_ITEMS" :key="item.key">
            <dt
              class="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted"
            >
              <FontAwesomeIcon :icon="item.icon" class="h-3 w-3" aria-hidden="true" />
              {{ t.projects.study[item.key] }}
            </dt>
            <dd class="mt-1 text-sm leading-relaxed text-ink-soft">
              {{ project.study[item.key] }}
            </dd>
          </div>
        </dl>
      </details>

      <p class="mt-5 font-mono text-[13px] text-ink-muted">{{ project.tags.join(" · ") }}</p>

      <p class="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
        <a
          :href="project.link"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link rounded-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          {{ t.projects.visit }}
          <span class="sr-only">{{ t.projects.newTab }}</span>
        </a>
        <a
          v-if="project.repo"
          :href="project.repo"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link rounded-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          {{ t.projects.code }} · {{ repoHost(project.repo) }}
          <span class="sr-only">{{ t.projects.newTab }}</span>
        </a>
      </p>
    </div>
  </article>
</template>

<script setup>
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { faCircleCheck, faCircleQuestion, faUser } from "@fortawesome/free-solid-svg-icons";
import { useLocale } from "../composables/useLocale.js";
import { repoHost } from "../data/projects.js";

defineProps({
  project: { type: Object, required: true },
  index: { type: Number, required: true },
  total: { type: Number, required: true },
});

const STUDY_ITEMS = [
  { key: "problem", icon: faCircleQuestion },
  { key: "role", icon: faUser },
  { key: "result", icon: faCircleCheck },
];
const { t } = useLocale();
</script>
