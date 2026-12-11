import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createMemoryHistory, createRouter } from "vue-router";
import IllustratedHero from "@/components/IllustratedHero.vue";
import { routes } from "@/router.js";
import fr from "@/data/locales/fr.js";
import en from "@/data/locales/en.js";

async function mountAt(path) {
  const router = createRouter({ history: createMemoryHistory(), routes });
  router.push(path);
  await router.isReady();
  return mount(IllustratedHero, { global: { plugins: [router] } });
}

function stubMedia(reduced) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query) => ({
      matches: reduced && query === "(prefers-reduced-motion: reduce)",
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
  window.matchMedia = globalThis.matchMedia;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("IllustratedHero texts", () => {
  it("renders the French copy, CTA and decorative image on /", async () => {
    stubMedia(true);
    const wrapper = await mountAt("/");
    const title = wrapper.find("#hero-title");

    expect(title.text()).toContain(fr.hero.titleStart);
    expect(title.text()).toContain(fr.hero.titleEmphasis);
    expect(wrapper.find(".eyebrow").text()).toBe(fr.hero.eyebrow);
    expect(wrapper.find(".subtitle").text()).toBe(fr.hero.subtitle);

    const cta = wrapper.find("a.cta");
    expect(cta.text()).toBe(fr.hero.cta);
    expect(cta.attributes("href")).toMatch(/\/#projects$/);

    expect(wrapper.find("img").attributes("alt")).toBe("");
    wrapper.unmount();
  });

  it("renders the English copy and a /en link on /en", async () => {
    stubMedia(true);
    const wrapper = await mountAt("/en");
    const title = wrapper.find("#hero-title");

    expect(title.text()).toContain(en.hero.titleStart);
    expect(title.text()).toContain(en.hero.titleEmphasis);
    expect(wrapper.find(".eyebrow").text()).toBe(en.hero.eyebrow);
    expect(wrapper.find(".subtitle").text()).toBe(en.hero.subtitle);

    const cta = wrapper.find("a.cta");
    expect(cta.text()).toBe(en.hero.cta);
    expect(cta.attributes("href")).toMatch(/^\/en/);
    expect(cta.attributes("href")).toMatch(/#projects$/);
    wrapper.unmount();
  });
});

describe("IllustratedHero motion", () => {
  it("adds is-static and attaches no observer with reduced motion", async () => {
    stubMedia(true);
    const observer = vi.fn();
    vi.stubGlobal("IntersectionObserver", observer);
    const wrapper = await mountAt("/");

    expect(wrapper.find("section").classes()).toContain("is-static");
    expect(observer).not.toHaveBeenCalled();
    wrapper.unmount();
  });

  it("stays animated and observes the root without reduced motion", async () => {
    stubMedia(false);
    const observe = vi.fn();
    const disconnect = vi.fn();
    const observer = vi.fn(function () {
      this.observe = observe;
      this.disconnect = disconnect;
    });
    vi.stubGlobal("IntersectionObserver", observer);
    const wrapper = await mountAt("/");

    expect(wrapper.find("section").classes()).not.toContain("is-static");
    expect(observer).toHaveBeenCalledTimes(1);
    expect(observe).toHaveBeenCalledWith(wrapper.find("section").element);
    wrapper.unmount();
    expect(disconnect).toHaveBeenCalled();
  });
});
