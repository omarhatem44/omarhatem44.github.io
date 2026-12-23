/* skills.js — Matter.js physics: skill balls drop in when the section is reached and can be dragged and thrown. */
window.Sections = window.Sections || {};
window.Sections.skills = function ({ reduced }) {
  const arena = document.querySelector("[data-skills-arena]");
  const els = [...arena.querySelectorAll("[data-ball]")];
  const M = window.Matter;

  if (reduced || !M) {
    arena.classList.add("is-static");
    els.forEach((el) => el.classList.add("is-ready"));
    return;
  }

  const { Engine, Runner, Bodies, Body, Composite, Constraint, Events } = M;
  const engine = Engine.create({ gravity: { y: 1 } });
  const runner = Runner.create();
  let walls = [], balls = [], started = false, running = false;

  const size = () => ({ w: arena.clientWidth, h: arena.clientHeight });

  const radiusFor = (el, w) => {
    const base = gsapClamp(30, 64, w / 24);
    const kind = el.classList.contains("ball--llm") ? 1.12 : el.classList.contains("ball--core") ? 1.06 : el.classList.contains("ball--ml") ? 1 : 0.94;
    const len = Math.min(1.25, 0.85 + el.textContent.length * 0.03);
    return Math.round(base * kind * len);
  };
  function gsapClamp(min, max, v) { return Math.max(min, Math.min(max, v)); }

  function buildWalls() {
    const { w, h } = size(), t = 200;
    Composite.remove(engine.world, walls);
    walls = [
      Bodies.rectangle(w / 2, h + t / 2, w * 3, t, { isStatic: true }),        // floor
      Bodies.rectangle(-t / 2, h / 2 - 1500, t, h + 3000, { isStatic: true }),  // left
      Bodies.rectangle(w + t / 2, h / 2 - 1500, t, h + 3000, { isStatic: true }), // right
    ];
    Composite.add(engine.world, walls);
  }

  function spawn() {
    const { w } = size();
    balls = els.map((el, i) => {
      const r = radiusFor(el, w);
      el.style.width = el.style.height = `${r * 2}px`;
      const body = Bodies.circle(r + Math.random() * (w - r * 2), -120 - i * 70 - Math.random() * 200, r, {
        restitution: 0.55, friction: 0.08, frictionAir: 0.012, density: 0.0016,
        inertia: Infinity, // labels stay upright, like the reference
      });
      el.classList.add("is-ready");
      return { el, body, r };
    });
    Composite.add(engine.world, balls.map((b) => b.body));
  }

  Events.on(engine, "afterUpdate", () => {
    for (const b of balls) {
      const { x, y } = b.body.position;
      b.el.style.transform = `translate3d(${x - b.r}px, ${y - b.r}px, 0)`;
    }
  });

  // Drag & throw with pointer events (page scroll still works everywhere else)
  let drag = null;
  const local = (e) => { const r = arena.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  arena.addEventListener("pointerdown", (e) => {
    const b = balls.find((x) => x.el === e.target.closest("[data-ball]"));
    if (!b) return;
    e.preventDefault();
    b.el.setPointerCapture(e.pointerId);
    const p = local(e);
    drag = Constraint.create({
      pointA: p, bodyB: b.body,
      pointB: { x: p.x - b.body.position.x, y: p.y - b.body.position.y },
      stiffness: 0.18, damping: 0.08, length: 0,
    });
    Composite.add(engine.world, drag);
  });
  arena.addEventListener("pointermove", (e) => { if (drag) drag.pointA = local(e); });
  const release = () => { if (drag) { Composite.remove(engine.world, drag); drag = null; } };
  arena.addEventListener("pointerup", release);
  arena.addEventListener("pointercancel", release);

  // Start on first view, pause when off screen
  const setRunning = (on) => {
    if (on && !running) { Runner.run(runner, engine); running = true; }
    if (!on && running) { Runner.stop(runner); running = false; }
  };
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !started) { started = true; buildWalls(); spawn(); }
    if (started) setRunning(entry.isIntersecting);
  }, { threshold: 0.2 }).observe(arena);

  let rt;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (!started) return;
      buildWalls();
      const { w, h } = size();
      balls.forEach((b) => {
        const { x, y } = b.body.position;
        Body.setPosition(b.body, { x: Math.min(Math.max(x, b.r), w - b.r), y: Math.min(y, h - b.r) });
      });
    }, 150);
  });
};
