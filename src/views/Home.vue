<template>
  <section aria-labelledby="about-title" class="bg-page">
    <div class="container-page py-24 sm:py-36">
      <h2 id="about-title" v-reveal class="section-label">{{ t.home.title }}</h2>

      <p ref="statement" class="statement mt-10 max-w-[34ch]" :style="{ '--n': wordCount }">
        <template v-for="(part, i) in statementParts" :key="i">
          <template v-for="(token, j) in part.tokens" :key="j">
            <template v-if="token.space">{{ " " }}</template>
            <component :is="part.strong ? 'em' : 'span'" v-else class="word" :style="token.style">{{
              token.text
            }}</component>
          </template>
        </template>
      </p>

      <div v-reveal class="mt-14 grid items-start gap-6 sm:grid-cols-[auto_minmax(0,1fr)]">
        <img
          :src="avatar"
          alt="Erwan Marega"
          width="64"
          height="64"
          class="h-16 w-16 rounded-full object-cover"
        />
        <div>
          <p class="max-w-[60ch] text-[17px] leading-relaxed text-ink-soft">
            <template v-for="(part, i) in detail" :key="i">
              <strong v-if="part.strong" class="font-medium text-ink">{{ part.text }}</strong>
              <template v-else>{{ part.text }}</template>
            </template>
          </p>
          <p class="mt-4 font-mono text-xs text-ink-muted">
            {{ t.sidebar.role }} · {{ t.sidebar.location }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from "vue";
import avatar from "../assets/images/profile.webp";
import { useLocale } from "../composables/useLocale.js";
import { useScrollProgress } from "../composables/useScrollProgress.js";

const { t } = useLocale();
const statement = ref(null);
useScrollProgress(statement, { mode: "through", staticValue: 1 });

function emphasize(text) {
  return text
    .split(/\*\*(.+?)\*\*/)
    .map((part, i) => ({ text: part, strong: i % 2 === 1 }))
    .filter((part) => part.text);
}

const detail = computed(() => emphasize(t.value.home.p2));

// Words (and the spaces between them) of the statement, with a running word index.
const statementData = computed(() => {
  let index = 0;
  const parts = emphasize(t.value.home.p1).map((part) => ({
    strong: part.strong,
    tokens: part.text
      .split(/(\s+)/)
      .filter(Boolean)
      .map((chunk) =>
        /^\s+$/.test(chunk) ? { space: true } : { text: chunk, style: { "--i": index++ } },
      ),
  }));
  return { parts, count: index };
});
const statementParts = computed(() => statementData.value.parts);
const wordCount = computed(() => statementData.value.count);
</script>

<style scoped>
.statement {
  font-size: clamp(1.75rem, 3.4vw, 2.9rem);
  font-weight: 300;
  line-height: 1.18;
  letter-spacing: -0.03em;
  color: rgb(var(--ink));
}
.statement em {
  font-family: ui-serif, Georgia, "Times New Roman", serif;
  font-style: italic;
  font-weight: 400;
}
.word {
  opacity: clamp(0.16, calc((var(--p, 1) - 0.12) * 2.6 * var(--n) - var(--i)), 1);
  transition: opacity 0.2s linear;
}
@media (prefers-reduced-motion: reduce) {
  .word {
    opacity: 1;
    transition: none;
  }
}
</style>
