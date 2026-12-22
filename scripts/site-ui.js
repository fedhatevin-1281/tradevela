(() => {
  const page = document.querySelector("body > #page");
  if (!page) return;

  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener("click", (event) => event.preventDefault());
  });

  const targets = page.querySelectorAll(".elementor-widget");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

  document.documentElement.dataset.scrollEffects = "true";

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  targets.forEach((target, index) => {
    target.classList.add("scroll-reveal");
    target.style.setProperty(
      "--scroll-reveal-delay",
      `${(index % 5) * 70}ms`
    );
    observer.observe(target);
  });
})();
