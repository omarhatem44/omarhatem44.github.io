/* contact.js — title reveal, copy e-mail to clipboard, live local clock in the footer. */
window.Sections = window.Sections || {};
window.Sections.contact = function ({ gsap }) {
  const root = document.querySelector('[data-section="contact"]');
  const S = window.SITE;

  gsap.from(root.querySelectorAll(".contact__title .line > span"), {
    yPercent: 110, duration: 1.4, stagger: 0.12, ease: "expo.out",
    scrollTrigger: { trigger: root, start: "top 55%" },
  });
  gsap.from(root.querySelectorAll(".contact__inner > .label, .contact__email, .contact__links li"), {
    opacity: 0, y: 20, duration: 1, stagger: 0.08, ease: "expo.out",
    scrollTrigger: { trigger: root, start: "top 45%" },
  });

  // Copy e-mail
  const btn = root.querySelector("[data-copy]");
  const hint = root.querySelector("[data-copy-hint]");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      hint.textContent = S.contact.copied;
    } catch (_) {
      window.location.href = `mailto:${btn.dataset.copy}`;
    }
    setTimeout(() => { hint.textContent = S.contact.copyHint; }, 1800);
  });

  // Local time
  const clock = root.querySelector("[data-clock]");
  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: S.profile.timeZone });
  const tick = () => { clock.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 30000);
};
