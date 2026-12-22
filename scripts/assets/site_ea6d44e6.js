import { initCore } from "./site-core.js?v=4485755621";
import { initMaps } from "./site-maps.js?v=4485755621";
import { initAnalytics } from "./site-analytics.js?v=4485755621";

initCore();
initMaps();
initAnalytics();

function loadWhenIdle(fn) {
  if ("requestIdleCallback" in window) {
    requestIdleCallback(fn, { timeout: 2000 });
  } else {
    setTimeout(fn, 1);
  }
}

loadWhenIdle(async () => {
  const tasks = [];

  if (
    document.querySelector(
      "[data-testimonials-slider], .about-stats, .svc-proof-metrics, .svc-proof-gallery",
    )
  ) {
    tasks.push(import("./site-enhanced.js?v=4485755621").then((m) => m.initEnhanced()));
  }

  if (
    document.getElementById("hero-form") ||
    document.getElementById("newsletter-form") ||
    document.getElementById("service-hero-form") ||
    document.getElementById("local-hero-form")
  ) {
    tasks.push(import("./site-forms.js?v=4485755621").then((m) => m.initForms()));
  }

  if (document.body.dataset.page === "blog-article") {
    tasks.push(import("./site-blog.js?v=4485755621").then((m) => m.initBlog()));
  }

  if (
    document.body.dataset.page === "local-cro" ||
    document.body.dataset.page === "service-landing"
  ) {
    tasks.push(import("./site-landing.js?v=4485755621").then((m) => m.initLanding()));
  }

  if (document.body.dataset.page === "projects-index") {
    tasks.push(import("./site-projects.js?v=4485755621").then((m) => m.initProjects()));
  }

  await Promise.all(tasks);
});
