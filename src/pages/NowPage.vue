<template>
  <section aria-labelledby="now-title" class="pb-24">
    <p v-reveal class="section-label">{{ t.now.title }}</p>
    <h1 id="now-title" v-reveal="80" class="display mt-10">
      {{ t.now.headline.start }} <em>{{ t.now.headline.emphasis }}</em>
    </h1>
    <p class="mt-6 max-w-[62ch] text-[18px] leading-relaxed text-ink-soft">
      {{ t.now.intro }}
    </p>

    <div
      ref="card"
      class="mt-12 aspect-[3/2] overflow-hidden rounded-2xl border border-line/10 bg-surface-strong"
    >
      <img
        :src="nowSmall"
        :srcset="`${nowSmall} 960w, ${nowLarge} 1600w`"
        sizes="(min-width: 1120px) 1056px, 92vw"
        width="1600"
        height="1073"
        alt=""
        class="h-full w-full object-cover"
        :style="reduced ? null : parallax"
      />
    </div>

    <dl class="mt-14">
      <div
        v-for="item in t.now.rows"
        :key="item.label"
        v-reveal
        class="grid gap-x-6 gap-y-2 border-t border-line/10 py-6 sm:grid-cols-[10rem_minmax(0,1fr)]"
      >
        <dt class="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          {{ item.label }}
        </dt>
        <dd
          class="text-[18px] leading-relaxed"
          :class="item.placeholder ? 'text-ink-muted italic' : 'text-ink'"
        >
          {{ item.text }}
        </dd>
      </div>
    </dl>

    <p class="mt-8 font-mono text-xs text-ink-muted">
      {{ t.now.updatedLabel }} {{ t.now.updated }}
    </p>
  </section>
</template>

<script setup>
import { ref } from "vue";
import { useLocale } from "../composables/useLocale.js";
import { useScrollProgress } from "../composables/useScrollProgress.js";
import nowSmall from "../assets/images/illustrations/now-960.webp";
import nowLarge from "../assets/images/illustrations/now-1600.webp";

const { t } = useLocale();
const card = ref(null);
const { reduced } = useScrollProgress(card, { mode: "through", staticValue: 0.5 });

const parallax = { transform: "translateY(calc((var(--p, 0.5) - 0.5) * -6%)) scale(1.1)" };
</script>
