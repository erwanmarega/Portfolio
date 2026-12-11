<template>
  <section ref="section" aria-labelledby="contact-title" class="contact">
    <picture class="art">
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
        loading="lazy"
        decoding="async"
      />
    </picture>

    <div class="copy">
      <h2 id="contact-title" class="eyebrow">{{ t.contact.title }}</h2>
      <p class="title">
        {{ t.contact.headline.start }}
        <em class="block sm:inline-block sm:w-full">{{ t.contact.headline.emphasis }}</em>
      </p>
      <p class="text">{{ t.contact.text }}</p>
      <a href="mailto:maregaerwan@gmail.com" class="cta">maregaerwan@gmail.com</a>
      <ul class="links">
        <li>
          <a :href="`/cv-erwan-marega-${locale}.pdf`" class="link">{{ t.sidebar.cv }}</a>
        </li>
        <li>
          <a
            href="https://github.com/erwanmarega"
            target="_blank"
            rel="noopener noreferrer"
            class="link"
          >
            GitHub<span class="sr-only"> {{ t.sidebar.newTab }}</span>
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/erwan-marega/"
            target="_blank"
            rel="noopener noreferrer"
            class="link"
          >
            LinkedIn<span class="sr-only"> {{ t.sidebar.newTab }}</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import { useLocale } from "../composables/useLocale.js";
import { useScrollProgress } from "../composables/useScrollProgress.js";
import wide1400 from "../assets/images/illustrations/contact-wide-1400.webp";
import wide2400 from "../assets/images/illustrations/contact-wide-2400.webp";
import tall720 from "../assets/images/illustrations/contact-tall-720.webp";
import tall1080 from "../assets/images/illustrations/contact-tall-1080.webp";

const { t, locale } = useLocale();
const section = ref(null);

useScrollProgress(section, { mode: "through", staticValue: 0.5 });
</script>

<style scoped>
.contact {
  --p: 0.5;
  --reveal: clamp(0, calc((var(--p) - 0.12) / 0.25), 1);
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  min-height: 100svh;
  background: rgb(var(--sky));
  color: rgb(var(--page));
}
/* Same anchoring as the hero: the horizon lands at --horizon, the flat sky
   color continues above. Wide image height = w * 0.558, horizon at 26.5%. */
.art {
  --w: max(100vw, 113svh);
  --horizon: 56svh;
  position: absolute;
  top: calc(var(--horizon) - var(--w) * 0.558 * 0.265);
  left: 50%;
  width: var(--w);
  margin-left: calc(var(--w) / -2);
  transform-origin: 50% 45%;
  transform: scale(calc(1 + 0.25 * (1 - min(1, var(--p) * 2))));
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
    --horizon: 60svh;
    /* Tall image height = w * 1.792, horizon at 41.4% */
    top: calc(var(--horizon) - var(--w) * 1.792 * 0.414);
    transform-origin: 50% 62%;
  }
}
.copy {
  position: relative;
  margin: 0 auto;
  max-width: 900px;
  padding: max(14svh, 6rem) 1.25rem 0;
  text-align: center;
  opacity: var(--reveal);
  transform: translateY(calc((1 - var(--reveal)) * 2.5rem));
}
.eyebrow {
  font-family: "Geist Mono", ui-monospace, monospace;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  opacity: 0.8;
}
.title {
  margin-top: 1rem;
  font-weight: 300;
  font-size: clamp(2.25rem, 5.2vw, 4.25rem);
  line-height: 1;
  letter-spacing: -0.045em;
  text-wrap: balance;
}
.title em {
  font-family: ui-serif, Georgia, "Times New Roman", serif;
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.02em;
}
.text {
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
  padding: 0.75rem 1.25rem;
  border-radius: 0.375rem;
  background: rgb(var(--page));
  color: rgb(var(--ink));
  font-weight: 500;
  transition: background-color 0.2s;
}
.cta:hover {
  background: #fff;
}
.links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem 1.5rem;
  margin-top: 1.5rem;
  font-size: 14px;
}
.link:hover,
.link:focus-visible {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.cta:focus-visible,
.link:focus-visible {
  outline: 2px solid rgb(var(--page));
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .art,
  .copy {
    transform: none;
    will-change: auto;
  }
  .cta {
    transition: none;
  }
}
</style>
