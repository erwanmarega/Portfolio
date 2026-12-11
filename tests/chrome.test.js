import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { createMemoryHistory, createRouter } from "vue-router";
import { routes } from "@/router.js";
import { reveal } from "@/directives/reveal.js";
import fr from "@/data/locales/fr.js";
import en from "@/data/locales/en.js";
import SiteHeader from "@/components/SiteHeader.vue";
import SiteFooter from "@/components/SiteFooter.vue";
import Home from "@/views/Home.vue";
import { SECTION_LINKS } from "@/composables/useSectionNav.js";

async function mountAt(component, path) {
  const router = createRouter({ history: createMemoryHistory(), routes });
  router.push(path);
  await router.isReady();
  return mount(component, { global: { plugins: [router], directives: { reveal } } });
}

describe("SiteHeader", () => {
  it.each([
    ["/", ""],
    ["/en", "/en"],
  ])("renders every section link with a locale-aware href at %s", async (path, prefix) => {
    const wrapper = await mountAt(SiteHeader, path);
    const hrefs = wrapper.findAll("a").map((a) => a.attributes("href"));
    for (const { id } of SECTION_LINKS) {
      const expected = id === "home" ? prefix || "/" : `${prefix}/#${id}`.replace("/en/#", "/en#");
      expect(hrefs).toContain(expected);
    }
    expect(hrefs).toContain(`${prefix}/now`);
    wrapper.unmount();
  });

  it("toggles aria-expanded on the Menu button", async () => {
    const wrapper = await mountAt(SiteHeader, "/");
    const button = wrapper.find("button[aria-controls='mobile-menu']");
    expect(button.text()).toBe(fr.header.menu);
    expect(button.attributes("aria-expanded")).toBe("false");
    await button.trigger("click");
    expect(button.attributes("aria-expanded")).toBe("true");
    await button.trigger("click");
    expect(button.attributes("aria-expanded")).toBe("false");
    wrapper.unmount();
  });
});

describe("SiteFooter", () => {
  it("has CV, GitHub, LinkedIn and Email with safe external links", async () => {
    const wrapper = await mountAt(SiteFooter, "/en");
    const links = wrapper.findAll("a");
    expect(links).toHaveLength(4);
    const byHref = Object.fromEntries(links.map((a) => [a.attributes("href"), a]));
    expect(Object.keys(byHref)).toEqual([
      "/cv-erwan-marega-en.pdf",
      "https://github.com/erwanmarega",
      "https://www.linkedin.com/in/erwan-marega/",
      "mailto:maregaerwan@gmail.com",
    ]);
    const [cv, github, linkedin, email] = links;
    for (const a of [cv, github, linkedin]) {
      expect(a.attributes("target")).toBe("_blank");
      expect(a.attributes("rel")).toContain("noopener");
    }
    expect(email.attributes("target")).toBeUndefined();
    wrapper.unmount();
  });
});

describe("About statement", () => {
  const plain = (text) => text.replaceAll("**", "").replace(/\s+/g, " ").trim();

  it.each([
    ["/", fr],
    ["/en", en],
  ])("reads the full home.p1 sentence at %s", async (path, messages) => {
    const wrapper = await mountAt(Home, path);
    const text = wrapper.find(".statement").element.textContent;
    expect(text.replace(/\s+/g, " ").trim()).toBe(plain(messages.home.p1));
    expect(text).not.toContain("**");
    wrapper.unmount();
  });
});
