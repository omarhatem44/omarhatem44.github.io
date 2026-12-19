/* journey.js — pinned dial: scrolling turns the dial, each stop shows one milestone and its year. */
window.Sections = window.Sections || {};
window.Sections.journey = function ({ gsap, ScrollTrigger, isMobile }) {
  const root = document.querySelector('[data-section="journey"]');
  const pin = root.querySelector("[data-journey-pin]");
  const rotor = root.querySelector("[data-journey-rotor]");
  const year = root.querySelector("[data-journey-year]");
  const items = [...root.querySelectorAll("[data-journey-item]")];
  const dots = [...root.querySelectorAll("[data-journey-dot]")];
  const pips = [...root.querySelectorAll("[data-journey-pip]")];
  const years = window.SITE.journey.items.map((x) => x.year);
  const n = items.length, STEP = 18; // degrees between stops (matches render.js)
  let active = -1;

  const show = (i) => {
    if (i === active) return;
    active = i;
    items.forEach((el, k) => el.classList.toggle("is-active", k === i));
    dots.forEach((el, k) => el.classList.toggle("is-active", k === i));
    pips.forEach((el, k) => el.classList.toggle("is-active", k <= i));
    if (year.textContent !== years[i]) {
      gsap.fromTo(year, { opacity: 0, y: 30 }, { opacity: 0.9, y: 0, duration: 0.7, ease: "expo.out" });
      year.textContent = years[i];
    }
  };

  // Dot i sits at i*STEP degrees from the top; rotating by BASE - pos*STEP points it at the text
  // (text is to the right of the dial on desktop, below it on phones)
  const base = () => (isMobile() ? 180 : 90);
  ScrollTrigger.create({
    trigger: pin,
    start: "top top",
    end: () => `+=${n * 70}%`,
    pin: true,
    scrub: true,
    snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.5 } },
    onUpdate: (self) => {
      const pos = self.progress * (n - 1);
      rotor.setAttribute("transform", `rotate(${base() - pos * STEP})`);
      show(Math.round(pos));
    },
  });
  rotor.setAttribute("transform", `rotate(${base()})`);
  show(0);
};
