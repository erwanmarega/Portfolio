<template>
  <div v-if="reduced" class="relative">
    <div
      v-for="(project, i) in items"
      :key="project.id"
      class="relative flex min-h-svh items-center justify-center overflow-hidden px-4 py-24"
      :style="{ background: 'rgb(var(--sky))' }"
    >
      <img
        :src="project.scene.w1400"
        :srcset="`${project.scene.w1400} 1400w, ${project.scene.w2400} 2400w`"
        sizes="100vw"
        width="2400"
        height="1340"
        alt=""
        loading="lazy"
        class="absolute inset-0 h-full w-full object-cover"
      />
      <div class="glass relative w-[min(92vw,1000px)] overflow-hidden rounded-2xl">
        <ProjectSceneItem :project="project" :index="i" :total="items.length" />
      </div>
    </div>
  </div>

  <div v-else ref="root" class="relative" :style="{ '--n': items.length, height: pinHeight }">
    <div class="sticky top-0 h-svh overflow-hidden" :style="{ background: 'rgb(var(--sky))' }">
      <div
        v-for="(project, i) in items"
        :key="project.id"
        :ref="(el) => (layers[i] = el)"
        class="scene-layer absolute inset-0"
        :class="{ 'scene-first': i === 0 }"
      >
        <img
          :src="project.scene.w1400"
          :srcset="`${project.scene.w1400} 1400w, ${project.scene.w2400} 2400w`"
          sizes="100vw"
          width="2400"
          height="1340"
          alt=""
          loading="lazy"
          class="scene-img h-full w-full object-cover"
        />
      </div>

      <div
        class="pointer-events-none absolute inset-x-0 bottom-4 top-16 flex items-center justify-center"
      >
        <div
          class="glass pointer-events-auto grid w-[min(92vw,920px)] overflow-y-auto rounded-2xl"
          style="max-height: calc(100svh - 6.5rem)"
        >
          <div
            v-for="(project, i) in items"
            :key="project.id"
            class="scene-card"
            :class="{ 'is-active': i === active }"
            :inert="i !== active"
          >
            <ProjectSceneItem :project="project" :index="i" :total="items.length" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useScrollProgress } from "../composables/useScrollProgress.js";
import ProjectSceneItem from "./ProjectSceneItem.vue";

const props = defineProps({
  items: { type: Array, required: true },
});

const root = ref(null);
const layers = [];
const active = ref(0);
const pinHeight = computed(() => `calc(${props.items.length} * 100svh + 60svh)`);

const clamp = (v) => Math.min(1, Math.max(0, v));

function onUpdate(p) {
  const n = props.items.length;
  let current = 0;
  layers.forEach((layer, i) => {
    if (!layer) return;
    const r = i === 0 ? 1 : clamp((p * n - i + 0.15) / 0.3);
    layer.style.setProperty("--r", r.toFixed(4));
    if (r >= 0.5) current = i;
  });
  active.value = current;
}

const { reduced } = useScrollProgress(root, { mode: "pin", staticValue: 0, onUpdate });
</script>

<style scoped>
/* --r is written by onUpdate; never bind it in the template (Vue would reset it
   on every re-render of the style binding). */
.scene-layer {
  --r: 0;
  clip-path: inset(calc((1 - var(--r)) * 100%) 0 0 0);
}
.scene-img {
  transform: scale(calc(1.12 - 0.12 * var(--r)));
}
.scene-first {
  --r: 1;
}
.scene-first .scene-img {
  transform: scale(calc(1.06 - 0.06 * min(1, var(--p, 0) * 3)));
}

.scene-card {
  grid-area: 1 / 1;
  opacity: 0;
  visibility: hidden;
  transform: translateY(16px);
  transition:
    opacity 0.5s ease,
    transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1),
    visibility 0s linear 0.6s;
}
.scene-card.is-active {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
  transition-delay: 0s;
}
</style>
