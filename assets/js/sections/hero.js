/* hero.js — slow 3D ring of project cards behind the portrait, intro reveal, scroll exit. */
window.Sections = window.Sections || {};
window.Sections.hero = function ({ gsap, reduced }) {
  const root = document.querySelector('[data-section="hero"]');
  const ring = root.querySelector("[data-hero-ring]");
  const portrait = root.querySelector("[data-hero-portrait]");
  const copy = root.querySelector("[data-hero-copy]");
  const note = root.querySelector("[data-hero-note]");

  // Ring: constant slow spin + a little mouse parallax
  let spin = 0, tilt = 0, tiltTarget = 0;
  if (!reduced) {
    gsap.ticker.add((_, dt) => {
      spin += dt * 0.0045; // degrees per ms
      tilt += (tiltTarget - tilt) * 0.06;
      ring.style.setProperty("--ry", `${spin + tilt}deg`);
    });
    root.addEventListener("pointermove", (e) => {
      tiltTarget = (e.clientX / window.innerWidth - 0.5) * 16;
      gsap.to(portrait, { x: (e.clientX / window.innerWidth - 0.5) * -14, duration: 1.2, ease: "power3.out" });
    });
  } else {
    ring.style.setProperty("--ry", "20deg");
  }

  // Intro
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.from(ring.children, { opacity: 0, duration: 1.6, stagger: 0.08 }, 0)
    .from(portrait, { opacity: 0, scale: 1.05, duration: 1.8 }, 0.1)
    .from(copy.querySelectorAll(".line > span"), { yPercent: 110, duration: 1.3, stagger: 0.1 }, 0.35)
    .from([copy.querySelector(".hero__label"), copy.querySelector(".pill"), note], { opacity: 0, y: 16, duration: 1.1, stagger: 0.1 }, 0.6);

  // Scroll exit: portrait drifts up and grows, copy fades
  gsap.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } })
    .to(portrait, { yPercent: -8, scale: 1.08, ease: "none" }, 0)
    .to([copy, note], { opacity: 0, y: -40, ease: "none" }, 0)
    .to(ring, { opacity: 0.3, ease: "none" }, 0);
};
