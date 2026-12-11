<template>
  <section aria-labelledby="journey-title">
    <div class="container-page py-24 sm:py-36">
      <h2 id="journey-title" v-reveal class="section-label">{{ t.journey.title }}</h2>
      <p v-reveal="80" class="display mt-10">
        {{ t.journey.headline.start }} <em>{{ t.journey.headline.emphasis }}</em>
      </p>

      <div class="mt-16 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div class="hidden lg:block">
          <div class="sticky top-24">
            <div
              class="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line/10 bg-surface-strong"
            >
              <img
                v-for="item in localized"
                :key="item.id"
                :src="item.illustration.w640"
                :srcset="`${item.illustration.w640} 640w, ${item.illustration.w960} 960w`"
                sizes="40vw"
                alt=""
                loading="lazy"
                class="journey-art absolute inset-0 h-full w-full object-cover"
                :class="{ 'is-active': item.id === activeId }"
              />
            </div>
            <p class="mt-3 font-mono text-[12px] text-ink-muted">
              {{ activeItem.years }} · {{ activeItem.institution }}
            </p>
          </div>
        </div>

        <ol>
          <li
            v-for="item in localized"
            :key="item.id"
            ref="blocks"
            :data-id="item.id"
            class="journey-row flex flex-col justify-center border-t border-line/10 py-10 first:border-t-0 lg:min-h-[60svh] lg:first:border-t"
            :class="{ 'is-active': item.id === activeId }"
          >
            <img
              :src="item.illustration.w640"
              :srcset="`${item.illustration.w640} 640w, ${item.illustration.w960} 960w`"
              sizes="(min-width: 640px) 90vw, 100vw"
              alt=""
              loading="lazy"
              class="mb-6 aspect-[3/2] w-full rounded-xl object-cover object-top lg:hidden"
            />
            <div class="flex items-center gap-4">
              <p class="font-mono text-[13px] text-ink-muted">{{ item.years }}</p>
              <img
                v-if="item.logo"
                :src="item.logo"
                alt=""
                class="journey-logo h-6 w-auto max-w-[6.5rem] object-contain object-left"
              />
            </div>

            <h3 class="mt-4 text-2xl font-light tracking-tight text-ink sm:text-3xl">
              {{ item.title }}
              <span
                v-if="item.ongoing"
                class="ml-2 inline-flex items-center gap-1.5 align-middle text-xs font-normal text-brand-text"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                {{ t.journey.ongoing }}
              </span>
            </h3>
            <p class="mt-1 text-[15px] text-ink-soft">{{ item.institution }}</p>
            <p class="mt-3 text-[15px] leading-relaxed text-ink-muted">
              {{ item.description }}
            </p>

            <ul v-if="item.tasks" class="mt-4 space-y-1.5">
              <li
                v-for="task in item.tasks"
                :key="task"
                class="flex gap-3 text-[15px] leading-relaxed text-ink-soft"
              >
                <span class="text-brand-text" aria-hidden="true">–</span>
                {{ task }}
              </li>
            </ul>
            <p v-if="item.tools" class="mt-4 font-mono text-xs text-ink-muted">
              {{ item.tools }}
            </p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useLocale } from "../composables/useLocale.js";
import { journey } from "../data/journey.js";

const homeItems = journey.filter((item) => item.home);

const { t } = useLocale();

const localized = computed(() =>
  homeItems.map((item) => ({ ...item, ...t.value.journey.items[item.id] })),
);

const blocks = ref([]);
const activeId = ref(homeItems[0].id);
const activeItem = computed(
  () => localized.value.find((item) => item.id === activeId.value) ?? localized.value[0],
);

let observer = null;

onMounted(() => {
  if (typeof IntersectionObserver === "undefined") return;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) activeId.value = entry.target.dataset.id;
      }
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  blocks.value.forEach((el) => observer.observe(el));
});

onUnmounted(() => observer?.disconnect());
</script>

<style scoped>
.journey-art {
  opacity: 0;
  transform: scale(1.04);
  transition:
    opacity 0.8s ease,
    transform 0.8s ease;
}
.journey-art.is-active {
  opacity: 1;
  transform: scale(1);
}
.journey-logo {
  filter: grayscale(1) contrast(1.1);
  opacity: 0.7;
}
@media (min-width: 1024px) {
  .journey-row {
    opacity: 0.35;
    transition: opacity 0.5s ease;
  }
  .journey-row.is-active {
    opacity: 1;
  }
  .journey-logo {
    transition:
      filter 0.5s ease,
      opacity 0.5s ease;
  }
  .journey-row.is-active .journey-logo {
    filter: none;
    opacity: 1;
  }
}
@media (max-width: 1023px) {
  .journey-row:hover .journey-logo {
    filter: none;
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .journey-art,
  .journey-row,
  .journey-logo {
    transition: none;
  }
}
</style>
