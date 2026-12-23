/* projects.js — stacked full-screen project panels: each new one slides over the last, which sinks back. */
window.Sections = window.Sections || {};
window.Sections.projects = function ({ gsap, isMobile }) {
  const panels = [...document.querySelectorAll("[data-proj]")];

  panels.forEach((panel, i) => {
    const inner = panel.querySelector(".proj__inner");
    const next = panels[i + 1];

    // Previous panel sinks back while the next one covers it (desktop sticky stack)
    if (next && !isMobile()) {
      gsap.to(inner, {
        scale: 0.9, opacity: 0.35, ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
      });
    }

    // Reveal text and window on arrival
    const tl = gsap.timeline({ scrollTrigger: { trigger: panel, start: "top 60%" }, defaults: { ease: "expo.out", duration: 1.2 } });
    tl.from(panel.querySelectorAll(".proj__tag, .proj__title, .proj__tagline, .proj__built-label, .proj__built, .proj__stats li, .proj__stack, .proj__actions"), { opacity: 0, y: 28, stagger: 0.06 }, 0)
      .from(panel.querySelector(".browser"), { opacity: 0, y: 60, rotateY: -18, duration: 1.6 }, 0.1);

    // The phone recording plays only while it is on screen (never on its own with reduced motion)
    const video = panel.querySelector("[data-phone-video]");
    if (video && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      new IntersectionObserver(([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause()), { threshold: 0.35 }).observe(video);
    }

    panel.querySelectorAll("[data-draw]").forEach((path) => {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: path.classList.contains("line-f") ? "5 5" : len });
      if (!path.classList.contains("line-f")) tl.fromTo(path, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2, ease: "power2.inOut" }, 0.4);
    });
    const bars = panel.querySelectorAll(".shap__row i, .heat__cell");
    if (bars.length) tl.from(bars, { scale: 0, transformOrigin: "left center", stagger: 0.012, duration: 0.8 }, 0.5);
  });
};
