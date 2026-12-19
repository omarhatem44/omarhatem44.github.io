/* nav.js — colour follows the section under it, active link, hide on scroll down. */
window.Sections = window.Sections || {};
window.Sections.nav = function ({ ScrollTrigger, scrollTo }) {
  const nav = document.querySelector("[data-nav]");
  const links = [...nav.querySelectorAll(".nav__links a")];

  // Light text on dark sections, dark text on light sections
  document.querySelectorAll("[data-section]").forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: "top 40px",
      end: "bottom 40px",
      onToggle: (self) => {
        if (!self.isActive) return;
        nav.classList.toggle("is-light", sec.dataset.theme !== "night");
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${sec.id}`));
      },
    });
  });

  // Hide when scrolling down, show when scrolling up
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => nav.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 200),
  });

  // Smooth anchor jumps for every in-page link
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    if (id.length < 2 || !document.querySelector(id)) return;
    e.preventDefault();
    scrollTo(id === "#top" ? 0 : id);
  });
};
