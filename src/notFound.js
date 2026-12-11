import "./assets/main.css";
import "./assets/not-found.css";
import en from "./data/locales/en.js";
import small from "./assets/images/illustrations/not-found-960.webp";
import large from "./assets/images/illustrations/not-found-1600.webp";

const image = document.querySelector(".lost-frame img");
image.src = small;
image.srcset = `${small} 960w, ${large} 1600w`;
image.sizes = "(min-width: 880px) 880px, 100vw";

if (/^\/en(\/|$)/.test(window.location.pathname)) {
  const texts = en.notFound;
  document.documentElement.lang = "en";
  document.title = texts.title;
  document.querySelectorAll("[data-t]").forEach((element) => {
    element.textContent = texts[element.dataset.t];
  });
  document.querySelector('a[data-t="back"]').setAttribute("href", "/en");
}
