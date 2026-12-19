/* why.js — pinned: the blue screen shrinks into an arched door, counters and lines appear. */
window.Sections = window.Sections || {};
window.Sections.why = function ({ gsap, isMobile }) {
  const root = document.querySelector('[data-section="why"]');
  const pin = root.querySelector("[data-why-pin]");
  const door = root.querySelector("[data-why-door]");
  const content = root.querySelector("[data-why-content]");
  const counters = [...root.querySelectorAll("[data-why-counter]")];
  const paths = [...root.querySelectorAll("[data-why-lines] path")];
  const late = [content.querySelector(".why__body"), content.querySelector(".why__sign")];

  // Scale that makes the door cover the whole screen (arch corners included)
  const coverScale = () => Math.max(window.innerWidth / door.offsetWidth, window.innerHeight / door.offsetHeight) * 1.35;

  paths.forEach((p) => {
    const len = p.getTotalLength();
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
  });

  const numbers = counters.map((c) => {
    const el = c.querySelector("[data-count]");
    return { el, to: parseFloat(el.dataset.count), dec: parseInt(el.dataset.decimals, 10) || 0, v: { n: 0 } };
  });
  const paint = (n) => { n.el.textContent = n.v.n.toFixed(n.dec); };

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: pin, start: "top top", end: () => (isMobile() ? "+=120%" : "+=170%"), pin: true, scrub: 0.8, invalidateOnRefresh: true },
  });
  tl.fromTo(door, { scale: coverScale }, { scale: 1, ease: "power2.inOut", duration: 1 }, 0)
    .fromTo(content, { scale: 1.12 }, { scale: 1, ease: "power2.inOut", duration: 1 }, 0)
    .from(late, { opacity: 0, y: 20, stagger: 0.1, duration: 0.35 }, 0.75)
    .to(paths, { strokeDashoffset: 0, stagger: 0.06, duration: 0.4 }, 0.8)
    .from(counters, { opacity: 0, y: 24, stagger: 0.06, duration: 0.4 }, 0.85);
  numbers.forEach((n, i) => tl.to(n.v, { n: n.to, duration: 0.5, ease: "power1.out", onUpdate: () => paint(n) }, 0.9 + i * 0.05));
  tl.to({}, { duration: 0.35 }); // hold the final frame a little
};
