<template>
  <section
    ref="root"
    class="illustrated-hero print:hidden"
    :class="{ 'is-static': reduced }"
    aria-labelledby="hero-title"
  >
    <div class="stage">
      <picture class="art absolute">
        <source
          media="(max-aspect-ratio: 4/5)"
          :srcset="`${tall720} 720w, ${tall1080} 1080w`"
          sizes="100vw"
          width="720"
          height="1290"
        />
        <img
          :srcset="`${wide1400} 1400w, ${wide2400} 2400w`"
          sizes="100vw"
          :src="wide1400"
          width="1400"
          height="781"
          alt=""
          loading="eager"
          fetchpriority="high"
          decoding="async"
        />
      </picture>
      <div class="copy" :class="{ 'is-hidden': progress > 0.45 }">
        <h1 class="eyebrow">{{ t.hero.eyebrow }}</h1>
        <h2 id="hero-title" class="title">
          {{ t.hero.titleStart }}
          <em class="block sm:inline-block sm:w-full">{{ t.hero.titleEmphasis }}</em>
        </h2>
        <p class="subtitle">{{ t.hero.subtitle }}</p>
        <RouterLink :to="localeRoute('home', { hash: '#projects' })" class="cta">
          {{ t.hero.cta }}
        </RouterLink>
      </div>
      <div class="veil" aria-hidden="true"></div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import { useLocale } from "../composables/useLocale.js";
import { useScrollProgress } from "../composables/useScrollProgress.js";
import wide1400 from "../assets/images/hero/rings-wide-1400.webp";
import wide2400 from "../assets/images/hero/rings-wide-2400.webp";
import tall720 from "../assets/images/hero/rings-tall-720.webp";
import tall1080 from "../assets/images/hero/rings-tall-1080.webp";

const { t, localeRoute } = useLocale();
const root = ref(null);
const { progress, reduced } = useScrollProgress(root, { mode: "pin", staticValue: 0 });
</script>

<style scoped>
.illustrated-hero {
  position: relative;
  height: 200vh;
  height: 200svh;
  width: 100%;
}
.stage {
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh;
  overflow: hidden;
  background: rgb(185 80 40);
}
/* The picture keeps its own aspect ratio and is placed so that its horizon
   lands at --horizon; the flat sky color of .stage continues above it. */
.art {
  --w: max(100vw, 113svh);
  --horizon: 54svh;
  /* horizon at 27% of the wide image height, image height = width * 0.558 */
  top: calc(var(--horizon) - var(--w) * 0.1507);
  left: 50%;
  width: var(--w);
  margin-left: calc(var(--w) / -2);
  transform-origin: 50% 48%;
  transform: scale(calc(1 + var(--p, 0) * 2.2));
  will-change: transform;
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 7%);
  mask-image: linear-gradient(to bottom, transparent, #000 7%);
}
.art img {
  display: block;
  width: 100%;
  height: auto;
}
@media (max-aspect-ratio: 4/5) {
  .art {
    --w: max(100vw, 40svh);
    --horizon: 58svh;
    /* tall image: horizon at 36.5% of its height, height = width * 1.778 */
    top: calc(var(--horizon) - var(--w) * 0.649);
    transform-origin: 50% 60%;
  }
}
.copy {
  position: absolute;
  inset: 0 0 auto 0;
  margin: 0 auto;
  max-width: 900px;
  padding: max(11svh, 6rem) 1.25rem 0;
  text-align: center;
  color: rgb(247 242 233);
  transform: translateY(calc(var(--p, 0) * -18svh));
  opacity: calc(1 - var(--p, 0) * 2.2);
}
@media (max-width: 1023px) {
  .copy {
    padding-top: max(13svh, 6.5rem);
  }
}
.copy.is-hidden {
  visibility: hidden;
}
.eyebrow {
  font-weight: 400;
  font-family: "Geist Mono", ui-monospace, monospace;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  opacity: 0.8;
}
.title {
  margin-top: 1rem;
  font-weight: 300;
  font-size: clamp(2.4rem, 5.6vw, 5.25rem);
  line-height: 0.95;
  text-wrap: balance;
  letter-spacing: -0.045em;
}
.title em {
  font-family: ui-serif, Georgia, "Times New Roman", serif;
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.02em;
}
.subtitle {
  margin: 1.25rem auto 0;
  max-width: 34rem;
  font-size: 17px;
  line-height: 1.5;
  opacity: 0.85;
  text-wrap: balance;
}
.cta {
  display: inline-block;
  margin-top: 1.75rem;
  padding: 0.8rem 1.4rem;
  border-radius: 0.375rem;
  background: rgb(247 242 233);
  color: rgb(var(--ink));
  font-size: 15px;
  font-weight: 500;
  transition: background-color 0.2s;
}
.cta:hover {
  background: #fff;
}
.cta:focus-visible {
  outline: 2px solid rgb(247 242 233);
  outline-offset: 2px;
}
.veil {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: rgb(var(--page));
  opacity: clamp(0, calc((var(--p, 0) - 0.4) / 0.35), 1);
}

.is-static {
  height: auto;
}
.is-static .stage {
  position: relative;
  height: 92svh;
  min-height: 560px;
}
.is-static .art,
.is-static .copy {
  transform: none;
  opacity: 1;
  will-change: auto;
}
.is-static .veil {
  display: none;
}
</style>
