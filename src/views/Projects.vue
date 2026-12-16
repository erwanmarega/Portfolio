<template>
  <section aria-labelledby="projects-title">
    <div class="container-page pb-14 pt-24 sm:pt-36">
      <h2 id="projects-title" v-reveal class="section-label">{{ t.projects.title }}</h2>
      <p v-reveal="80" class="display mt-10">
        {{ t.projects.headline.start }} <em>{{ t.projects.headline.emphasis }}</em>
      </p>
    </div>

    <ProjectScenes :items="featured" />
    <ProjectGrid :items="others" />

    <div class="container-page pb-24 sm:pb-36">
      <ContributionGraph />
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useLocale } from "../composables/useLocale.js";
import ContributionGraph from "../components/ContributionGraph.vue";
import ProjectGrid from "../components/ProjectGrid.vue";
import ProjectScenes from "../components/ProjectScenes.vue";
import { projects } from "../data/projects.js";

const { t } = useLocale();

const withTexts = (project) => ({ ...project, ...t.value.projects.items[project.id] });
const featured = computed(() => projects.filter((project) => project.featured).map(withTexts));
const others = computed(() => projects.filter((project) => !project.featured).map(withTexts));
</script>
