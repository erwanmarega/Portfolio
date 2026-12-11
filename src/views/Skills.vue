<template>
  <section aria-labelledby="skills-title">
    <div class="container-page py-24 sm:py-36">
      <h2 id="skills-title" v-reveal class="section-label">{{ t.skills.title }}</h2>
      <p v-reveal="80" class="display mt-10">
        {{ t.skills.headline.start }} <em>{{ t.skills.headline.emphasis }}</em>
      </p>

      <dl class="mt-16 grid gap-12 lg:grid-cols-3">
        <div v-for="(group, index) in groups" :key="group.id">
          <dt
            class="border-b border-line/10 pb-3 font-mono text-[12px] uppercase tracking-[0.14em] text-ink-muted"
          >
            {{ t.skills.groups[index] }}
          </dt>
          <dd class="mt-5">
            <ul class="space-y-3.5">
              <li
                v-for="(tech, i) in group.technologies"
                :key="tech.name"
                v-reveal="Math.min(i * 35, 400)"
                class="tech flex items-center gap-3 text-base text-ink"
              >
                <img
                  :src="tech.icon"
                  alt=""
                  width="20"
                  height="20"
                  class="tech-icon h-5 w-5 object-contain"
                />
                {{ tech.name }}
              </li>
            </ul>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup>
import { useLocale } from "../composables/useLocale.js";
import vueIcon from "@/assets/icons/frontend/vue.svg";
import reactIcon from "@/assets/icons/frontend/react.svg";
import tsIcon from "@/assets/icons/frontend/typescript.svg";
import tailwindIcon from "@/assets/icons/frontend/tailwind.svg";
import nodeIcon from "@/assets/icons/backend/nodejs.svg";
import symfonyIcon from "@/assets/icons/backend/symfony.png";
import mysqlIcon from "@/assets/icons/backend/mysql.svg";
import supabaseIcon from "@/assets/icons/backend/supabase.svg";
import dockerIcon from "@/assets/icons/backend/docker.svg";
import powerbiIcon from "@/assets/icons/data/powerbi.svg";
import excelIcon from "@/assets/icons/data/excel.svg";
import gitIcon from "@/assets/icons/tools/git.svg";
import githubIcon from "@/assets/icons/tools/github.svg";
import gitlabIcon from "@/assets/icons/tools/gitlab.svg";
import railwayIcon from "@/assets/icons/tools/railway.svg";
import terraformIcon from "@/assets/icons/tools/terraform.svg";
import claudeIcon from "@/assets/icons/ai/claude.svg";
import codexIcon from "@/assets/icons/ai/codex.svg";
import cursorIcon from "@/assets/icons/ai/cursor.svg";

const groups = [
  {
    id: "front",
    technologies: [
      { name: "Vue.js", icon: vueIcon },
      { name: "React", icon: reactIcon },
      { name: "TypeScript", icon: tsIcon },
      { name: "Tailwind", icon: tailwindIcon },
    ],
  },
  {
    id: "back",
    technologies: [
      { name: "Node.js", icon: nodeIcon },
      { name: "Symfony", icon: symfonyIcon },
      { name: "MySQL", icon: mysqlIcon },
      { name: "Supabase", icon: supabaseIcon },
      { name: "Docker", icon: dockerIcon },
      { name: "Power BI", icon: powerbiIcon },
      { name: "Excel", icon: excelIcon },
    ],
  },
  {
    id: "tools",
    technologies: [
      { name: "Git", icon: gitIcon },
      { name: "GitHub", icon: githubIcon },
      { name: "GitLab", icon: gitlabIcon },
      { name: "Railway", icon: railwayIcon },
      { name: "Terraform", icon: terraformIcon },
      { name: "Claude", icon: claudeIcon },
      { name: "Codex", icon: codexIcon },
      { name: "Cursor", icon: cursorIcon },
    ],
  },
];

const { t } = useLocale();
</script>

<style scoped>
.tech-icon {
  filter: grayscale(1) contrast(1.1);
  opacity: 0.75;
  transition:
    filter 0.25s ease,
    opacity 0.25s ease;
}
.tech:hover .tech-icon {
  filter: none;
  opacity: 1;
}
</style>
