/* recognition.js — pinned: big numbers roll up one after another, certifications list on the right. */
window.Sections = window.Sections || {};
window.Sections.recognition = function ({ gsap, ScrollTrigger }) {
  const root = document.querySelector('[data-section="recognition"]');
  const pin = root.querySelector("[data-rec-pin]");
  const nums = [...root.querySelectorAll("[data-rec-num]")];
  const idx = root.querySelector("[data-rec-idx]");
  const n = nums.length;
  let active = 0;

  gsap.set(nums, { yPercent: 105, opacity: 0 });
  gsap.set(nums[0], { yPercent: 0, opacity: 1 });

  const go = (i) => {
    if (i === active) return;
    const dir = i > active ? 1 : -1;
    gsap.to(nums[active], { yPercent: -105 * dir, opacity: 0, duration: 0.8, ease: "expo.inOut", overwrite: true });
    gsap.fromTo(nums[i], { yPercent: 105 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: "expo.inOut", overwrite: true });
    active = i;
    idx.textContent = String(i + 1).padStart(2, "0");
  };

  ScrollTrigger.create({
    trigger: pin,
    start: "top top",
    end: () => `+=${n * 55}%`,
    pin: true,
    onUpdate: (self) => go(Math.min(n - 1, Math.floor(self.progress * n))),
  });

  gsap.from(root.querySelectorAll(".rec__certs li"), {
    opacity: 0, x: 30, stagger: 0.08, duration: 1, ease: "expo.out",
    scrollTrigger: { trigger: pin, start: "top 60%" },
  });
};
