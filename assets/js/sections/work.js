/* work.js — pinned 3D coverflow: scrolling moves the cards sideways, the centre card is "now screening". */
window.Sections = window.Sections || {};
window.Sections.work = function ({ gsap, ScrollTrigger, scrollTo, isMobile }) {
  const root = document.querySelector('[data-section="work"]');
  const pin = root.querySelector("[data-work-pin]");
  const cards = [...root.querySelectorAll("[data-work-card]")];
  const titles = [...root.querySelectorAll("[data-work-title]")];
  const texts = [...root.querySelectorAll("[data-work-text]")];
  const current = root.querySelector("[data-work-current]");
  const n = cards.length;
  let active = -1;

  // Intro card "Things I've built" grows as it comes in
  gsap.fromTo(root.querySelector("[data-work-introcard]"), { scale: 0.62, rotateX: 18, opacity: 0.4 }, {
    scale: 1, rotateX: 0, opacity: 1, ease: "none",
    scrollTrigger: { trigger: root.querySelector(".work__intro"), start: "top bottom", end: "center center", scrub: true },
  });

  const layout = (pos) => {
    const step = cards[0].offsetWidth * (isMobile() ? 0.92 : 0.74);
    cards.forEach((card, i) => {
      const d = i - pos;
      const a = Math.abs(d);
      gsap.set(card, {
        x: d * step,
        z: -a * 380,
        rotateY: gsap.utils.clamp(-38, 38, -d * 30),
        opacity: gsap.utils.clamp(0, 1, 1.9 - a * 0.75),
        zIndex: 100 - Math.round(a * 10),
      });
    });
    const idx = Math.round(pos);
    if (idx !== active) {
      active = idx;
      titles.forEach((t, i) => t.classList.toggle("is-active", i === idx));
      texts.forEach((t, i) => t.classList.toggle("is-active", i === idx));
      cards.forEach((c, i) => c.setAttribute("tabindex", i === idx ? "0" : "-1"));
      current.textContent = String(idx + 1).padStart(2, "0");
    }
  };

  const st = ScrollTrigger.create({
    trigger: pin,
    start: "top top",
    end: () => `+=${(n - 1) * 85}%`,
    pin: true,
    scrub: true,
    snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.6 }, ease: "power2.inOut" },
    invalidateOnRefresh: true,
    onUpdate: (self) => layout(self.progress * (n - 1)),
    onRefresh: (self) => layout(self.progress * (n - 1)),
  });
  layout(0);

  // Clicking a side card brings it to the centre instead of opening it
  cards.forEach((card, i) => card.addEventListener("click", (e) => {
    if (i === active) return;
    e.preventDefault();
    scrollTo(st.start + (st.end - st.start) * (i / (n - 1)));
  }));
};
