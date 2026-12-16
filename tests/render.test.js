import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import Skills from "@/views/Skills.vue";
import { createMemoryHistory, createRouter } from "vue-router";
import { routes } from "@/router.js";
import { reveal } from "@/directives/reveal.js";

describe("Skills section", () => {
  it("renders the title and the technology groups", async () => {
    const router = createRouter({ history: createMemoryHistory(), routes });
    router.push("/");
    await router.isReady();
    const wrapper = mount(Skills, { global: { plugins: [router], directives: { reveal } } });

    expect(wrapper.find("#skills-title").text()).toBe("Stack");
    expect(wrapper.findAll("dt").length).toBeGreaterThan(0);
    expect(wrapper.findAll("li.tech").length).toBeGreaterThan(0);
    expect(wrapper.text()).toContain("Vue.js");
    wrapper.unmount();
  });
});

describe("Projects section", () => {
  it("shows featured projects in the scenes and the others in the grid", async () => {
    const { default: Projects } = await import("@/views/Projects.vue");
    const { projects } = await import("@/data/projects.js");
    const { default: fr } = await import("@/data/locales/fr.js");
    // Reduced motion renders every scene statically (no sticky pin).
    const original = window.matchMedia;
    window.matchMedia = (query) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      addEventListener() {},
      removeEventListener() {},
    });
    const router = createRouter({ history: createMemoryHistory(), routes });
    router.push("/");
    await router.isReady();
    const wrapper = mount(Projects, { global: { plugins: [router], directives: { reveal } } });

    const featured = projects.filter((p) => p.featured);
    const others = projects.filter((p) => !p.featured);
    expect(featured.length).toBeGreaterThan(0);
    expect(others.length).toBeGreaterThan(0);

    const articles = wrapper.findAll("article");
    expect(articles).toHaveLength(featured.length + others.length);
    const scenes = articles.slice(0, featured.length);
    featured.forEach((project, i) => {
      const texts = fr.projects.items[project.id];
      const scene = scenes[i];
      expect(scene.text()).toContain(texts.study.problem);
      expect(scene.text()).toContain(texts.study.result);
      expect(scene.find("h3").text()).toBe(project.title);
      expect([...new Set(scene.findAll("dt").map((dt) => dt.text()))]).toEqual([
        fr.projects.study.problem,
        fr.projects.study.role,
        fr.projects.study.result,
      ]);
      const hrefs = scene.findAll("a").map((a) => a.attributes("href"));
      expect(hrefs).toContain(project.link);
      if (project.repo) expect(hrefs).toContain(project.repo);
    });

    expect(wrapper.findAll("h3").map((h) => h.text())).toContain(fr.projects.others);

    const grid = wrapper.find("ul.project-grid");
    const cards = grid.findAll("li > article");
    expect(cards).toHaveLength(others.length);
    others.forEach((project, i) => {
      const texts = fr.projects.items[project.id];
      expect(cards[i].find("h4 a").attributes("href")).toBe(project.link);
      expect(cards[i].find("h4").text()).toContain(project.title);
      expect(cards[i].text()).toContain(fr.projects.groups[project.group]);
      expect(cards[i].text()).toContain(texts.description);
    });
    for (const project of featured) {
      expect(grid.text()).not.toContain(project.title);
    }
    wrapper.unmount();
    window.matchMedia = original;
  });
});
