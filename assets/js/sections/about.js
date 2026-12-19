/* about.js — the panel grows from a rounded card to full screen, the statement lights up word by word. */
window.Sections = window.Sections || {};
window.Sections.about = function ({ gsap }) {
  const root = document.querySelector('[data-section="about"]');
  const panel = root.querySelector("[data-about-panel]");
  const statement = root.querySelector("[data-split]");

  // Split the statement into words, keeping <em> parts italic
  const words = [];
  [...statement.childNodes].forEach((node) => {
    const isEm = node.nodeName === "EM";
    const text = node.textContent;
    const frag = document.createDocumentFragment();
    text.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
      const span = document.createElement(isEm ? "em" : "span");
      span.className = "word";
      span.textContent = part;
      words.push(span);
      frag.appendChild(span);
    });
    node.replaceWith(frag);
  });

  gsap.fromTo(panel, { scale: 0.86, borderRadius: 44 }, {
    scale: 1, borderRadius: 0, ease: "none",
    scrollTrigger: { trigger: root, start: "top bottom", end: "top top", scrub: true },
  });

  gsap.fromTo(words, { opacity: 0.18 }, {
    opacity: 1, stagger: 0.05, ease: "none",
    scrollTrigger: { trigger: statement, start: "top 80%", end: "bottom 45%", scrub: true },
  });

  gsap.from(root.querySelectorAll(".about__para, .about__facts li"), {
    opacity: 0, y: 24, stagger: 0.08, duration: 1, ease: "expo.out",
    scrollTrigger: { trigger: root.querySelector(".about__facts"), start: "top 92%" },
  });

  gsap.from(root.querySelector(".about__portrait"), {
    yPercent: 8, ease: "none",
    scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
  });
};
