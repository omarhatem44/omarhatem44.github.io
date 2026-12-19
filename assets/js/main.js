/* =====================================================================
   main.js — starts smooth scrolling (Lenis), wires it to GSAP
   ScrollTrigger, then starts every section in page order.
   ===================================================================== */
(function () {
  "use strict";
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => window.matchMedia("(max-width: 900px)").matches;

  // Smooth scroll (skipped for people who ask for reduced motion)
  let lenis = null;
  if (!reduced && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const ctx = {
    gsap,
    ScrollTrigger,
    lenis,
    reduced,
    isMobile,
    scrollTo(target, opts) {
      if (lenis) lenis.scrollTo(target, Object.assign({ duration: 1.4 }, opts));
      else if (typeof target === "number") window.scrollTo({ top: target });
      else document.querySelector(target)?.scrollIntoView();
    },
  };

  const order = ["nav", "hero", "why", "about", "work", "projects", "skills", "journey", "recognition", "contact"];
  order.forEach((name) => {
    const init = window.Sections && window.Sections[name];
    if (!init) return;
    try { init(ctx); } catch (err) { console.error(`[section:${name}]`, err); }
  });

  // Recalculate pin positions once fonts and images have settled
  const refresh = () => ScrollTrigger.refresh();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  window.addEventListener("load", refresh);
})();
