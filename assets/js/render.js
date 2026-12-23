/* =====================================================================
   render.js — turns window.SITE (content.js) into page markup.
   One function per section. No animation here (see sections/*.js).
   ===================================================================== */
(function () {
  "use strict";
  const S = window.SITE;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad2 = (n) => String(n).padStart(2, "0");
  const ext = (href) => (href.startsWith("http") ? ' target="_blank" rel="noopener"' : "");
  const label = (t) => `<p class="label">${esc(t)}</p>`;
  const arrow = '<svg class="ico-arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';

  /* ---------- nav ---------- */
  function nav() {
    const p = S.profile;
    return `
      <a class="nav__brand" href="#top" aria-label="${esc(p.name)}, back to top">${esc(p.wordmark)}<span class="nav__dot">.</span></a>
      <nav class="nav__links" aria-label="Sections">
        ${S.nav.map((n) => `<a href="${n.href}">${esc(n.label)}</a>`).join("")}
      </nav>
      <a class="nav__cta" href="mailto:${esc(p.email)}">Say hello</a>`;
  }

  /* ---------- hero ---------- */
  function hero() {
    const p = S.profile, h = S.hero;
    const cards = S.work.items.concat(S.work.items).slice(0, 6);
    return `
      <div class="hero__bg" aria-hidden="true"></div>
      <div class="hero__stage" aria-hidden="true">
        <div class="hero__ring" data-hero-ring>
          ${cards.map((c, i) => `<figure class="hero__card" style="--i:${i}"><img src="${esc(c.image)}" alt="" loading="eager" decoding="async"/></figure>`).join("")}
        </div>
      </div>
      <img class="hero__portrait" data-hero-portrait src="${esc(p.portrait)}" alt="Portrait of ${esc(p.name)}" />
      <p class="hero__ghost" aria-hidden="true">${esc(h.ghost)}</p>
      <div class="hero__copy wrap" data-hero-copy>
        <p class="mono hero__label">${esc(h.label)}</p>
        <h1 class="serif hero__title">${p.role.map((l) => `<span class="line"><span>${esc(l)}</span></span>`).join("")}</h1>
        <a class="pill pill--toggle" href="#work"><span class="pill__knob"></span><span>${esc(h.cta)}</span></a>
      </div>
      <div class="hero__note" data-hero-note>
        <p class="serif">${esc(h.note)}</p>
        <p class="sign">${esc(p.firstName)}</p>
      </div>`;
  }

  /* ---------- why (arched door) ---------- */
  function why() {
    const w = S.why;
    const counter = (c) => `
      <div class="why__counter why__counter--${c.pos}" data-why-counter>
        <p class="serif why__num"><span data-count="${c.value}" data-decimals="${c.decimals}">${c.prefix}0</span>${esc(c.suffix)}</p>
        <p class="mono why__cap">${esc(c.caption)}</p>
      </div>`;
    return `
      <div class="why__pin" data-why-pin>
        <svg class="why__lines" data-why-lines viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
          <path d="M250 150 L300 150 L380 230" /><path d="M750 150 L700 150 L620 230" />
          <path d="M250 470 L300 470 L380 390" /><path d="M750 470 L700 470 L620 390" />
        </svg>
        ${w.counters.map(counter).join("")}
        <div class="why__door" data-why-door aria-hidden="true"></div>
        <div class="why__content" data-why-content>
          ${label(w.label)}
          <h2 class="serif why__title">${w.title.map(esc).join("<br/>")}</h2>
          <p class="why__body">${esc(w.body)}</p>
          <p class="sign why__sign">${esc(S.profile.firstName)}</p>
        </div>
      </div>`;
  }

  /* ---------- about ---------- */
  function about() {
    const a = S.about, p = S.profile;
    return `
      <div class="about__panel" data-about-panel>
        <div class="about__grid wrap">
          <div class="about__media">
            <div class="about__arch" aria-hidden="true"></div>
            <img class="about__portrait" src="${esc(p.portrait)}" alt="" loading="lazy" />
          </div>
          <div class="about__text">
            ${label(a.label)}
            <h2 class="serif about__statement" data-split>${a.statement.map((s) => (s.em ? `<em>${esc(s.t)}</em>` : esc(s.t))).join("")}</h2>
            <p class="about__para">${esc(a.paragraph)}</p>
            <ul class="about__facts">
              ${a.facts.map((f) => `<li><p class="serif">${esc(f.value)}</p><p class="mono">${esc(f.caption)}</p></li>`).join("")}
            </ul>
          </div>
        </div>
      </div>`;
  }

  /* ---------- selected work (3D coverflow) ---------- */
  function work() {
    const w = S.work, n = w.items.length;
    return `
      <div class="work__intro wrap">
        <div class="work__introcard" data-work-introcard>
          <h2 class="serif">${esc(w.intro[0])} <em>${esc(w.intro[1])}</em></h2>
        </div>
      </div>
      <div class="work__pin" data-work-pin>
        <div class="work__bar wrap">
          ${label(w.label)}
          <p class="label work__center">${esc(w.center)}</p>
          <p class="serif work__count"><span data-work-current>01</span><span class="work__of"> / ${pad2(n)}</span></p>
        </div>
        <div class="work__stage" data-work-stage>
          ${w.items.map((it, i) => `
            <a class="work__card" data-work-card="${i}" href="${esc(it.href)}"${ext(it.href)} aria-label="${esc(it.title)}">
              <span class="work__chrome"><i></i><i></i><i></i></span>
              <img src="${esc(it.image)}" alt="Screenshot of ${esc(it.title)}" loading="lazy" decoding="async" />
            </a>`).join("")}
          <div class="work__floor" aria-hidden="true"></div>
        </div>
        <div class="work__caption wrap">
          <div class="work__titles" data-work-titles>
            ${w.items.map((it, i) => `<div class="work__title" data-work-title="${i}"><p class="mono">${esc(it.tag)}</p><h3 class="serif">${esc(it.title)}</h3></div>`).join("")}
          </div>
          <div class="work__texts" data-work-texts>
            ${w.items.map((it, i) => `<div class="work__text" data-work-text="${i}"><p>${esc(it.text)}</p><a class="mono work__open" href="${esc(it.href)}"${ext(it.href)}>Open project ${arrow}</a></div>`).join("")}
          </div>
        </div>
      </div>`;
  }

  /* ---------- core projects ---------- */
  const visuals = {
    forecast() {
      const actual = [42, 48, 45, 53, 50, 58, 55, 61, 57, 64, 60, 66];
      const fc = [60, 67, 63, 70, 66, 73];
      const x = (i) => 20 + i * 26, y = (v) => 170 - (v - 30) * 3.2;
      const pa = actual.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join(" ");
      const pf = [actual[11]].concat(fc).map((v, i) => `${i ? "L" : "M"}${x(i + 11)} ${y(v)}`).join(" ");
      const band = [actual[11]].concat(fc).map((v, i) => `${x(i + 11)} ${y(v + 6)}`).join(" L") + " L" + [actual[11]].concat(fc).map((v, i) => `${x(i + 11)} ${y(v - 6)}`).reverse().join(" L");
      return `
        <div class="vis vis--forecast">
          <div class="vis__head"><p class="mono">Store 262 · daily sales</p><p class="vis__badge">XGBoost selected</p></div>
          <svg viewBox="0 0 480 190" class="vis__chart" aria-hidden="true">
            ${[0, 1, 2, 3].map((g) => `<line x1="10" x2="470" y1="${30 + g * 45}" y2="${30 + g * 45}" class="grid"/>`).join("")}
            <path d="M${band} Z" class="band"/>
            <path d="${pa}" class="line-a" data-draw/>
            <path d="${pf}" class="line-f" data-draw/>
            <line x1="${x(11)}" x2="${x(11)}" y1="20" y2="180" class="now"/>
          </svg>
          <table class="vis__table"><tr><th>Model</th><th>RMSPE</th></tr><tr class="is-win"><td>XGBoost</td><td>0.162</td></tr><tr><td>LSTM</td><td>0.234</td></tr></table>
          <p class="vis__note mono">Illustration of the dashboard. Scores from the repo README.</p>
        </div>`;
    },
    heatmap() {
      const rows = ["M-01", "M-02", "M-03", "M-04", "M-05"];
      const levels = [
        [0, 0, 1, 0, 1, 2, 1, 0, 0, 1],
        [0, 1, 1, 2, 3, 3, 2, 1, 1, 0],
        [0, 0, 0, 0, 1, 0, 0, 1, 0, 0],
        [1, 1, 2, 2, 2, 3, 3, 3, 2, 2],
        [0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      ];
      return `
        <div class="vis vis--heatmap">
          <div class="vis__head"><p class="mono">Failure risk · last 10 readings</p><p class="vis__badge">Live</p></div>
          <div class="heat">
            ${rows.map((r, ri) => `<p class="mono heat__row">${r}</p>${levels[ri].map((l) => `<i class="heat__cell l${l}"></i>`).join("")}`).join("")}
          </div>
          <div class="shap">
            <p class="mono">Why M-04 · SHAP</p>
            ${[["Torque", 86], ["Tool wear", 64], ["Rotational speed", 38], ["Process temp.", 16]].map(([k, v]) => `<div class="shap__row"><span>${k}</span><i style="--w:${v}%"></i></div>`).join("")}
          </div>
          <p class="vis__note mono">Illustration of the risk board.</p>
        </div>`;
    },
    spectrum() {
      const bars = Array.from({ length: 32 }, (_, i) => 18 + Math.round(40 * Math.abs(Math.sin(i * 0.55)) + (i > 18 && i < 24 ? 34 : 0)));
      return `
        <div class="vis vis--spectrum">
          <div class="vis__alarm"><span>MOTOR: FAULT</span><span>3.31× threshold</span></div>
          <div class="spec">${bars.map((h, i) => `<i style="--h:${h}%;--d:${(i % 8) * 0.12}s" class="${i > 18 && i < 24 ? "hot" : ""}"></i>`).join("")}</div>
          <div class="vis__kv"><div><p class="mono">Score</p><p class="serif">3.31×</p></div><div><p class="mono">Threshold</p><p class="serif">1.51</p></div><div><p class="mono">Changed most</p><p class="serif">mel band 19</p></div></div>
          <p class="vis__note mono">Based on the Streamlit dashboard in the repo.</p>
        </div>`;
    },
    twin() {
      return `
        <div class="vis vis--twin">
          <div class="twin__gauge">
            <svg viewBox="0 0 120 70" aria-hidden="true"><path d="M10 64 A50 50 0 0 1 110 64" class="track"/><path d="M10 64 A50 50 0 0 1 110 64" class="value" pathLength="100" style="stroke-dasharray:72 100"/></svg>
            <p class="serif">72<span>%</span></p><p class="mono">Cardiovascular risk</p>
          </div>
          <div class="twin__list">
            <p class="mono">Similar patients · FAISS</p>
            ${[["#1043", "0.94"], ["#0871", "0.91"], ["#2210", "0.89"]].map(([id, s]) => `<div class="twin__row"><span>Patient ${id}</span><span>${s}</span></div>`).join("")}
          </div>
          <div class="twin__note"><p class="mono">LLM note</p><p>High blood pressure and cholesterol drive most of this score. Similar patients improved with…</p></div>
          <p class="vis__note mono">Illustration. Sample values, not a real patient.</p>
        </div>`;
    },
  };

  // Real screen recording of a phone, with the steps it shows
  visuals.phone = (it) => `
        <div class="vis vis--phone">
          <video class="phone__video" data-phone-video src="${esc(it.video)}" poster="${esc(it.poster)}" width="864" height="2080" muted loop playsinline controls preload="none" aria-label="${esc(it.videoLabel)}"></video>
          <ol class="phone__steps">${it.steps.map((s, i) => `<li><span class="mono">${pad2(i + 1)}</span><p class="serif">${esc(s)}</p></li>`).join("")}</ol>
        </div>`;

  function projects() {
    const P = S.projects, n = P.items.length;
    return `
      ${P.items.map((it, i) => `
        <article class="proj" data-proj style="--z:${i + 1}" aria-labelledby="proj-${it.id}">
          <div class="proj__inner wrap">
            <div class="proj__top">${label(P.label)}<p class="serif proj__count">${pad2(i + 1)} <span>/ ${pad2(n)}</span></p></div>
            <div class="proj__grid">
              <div class="proj__text">
                <p class="mono proj__tag">${esc(it.tag)}</p>
                <h3 class="serif proj__title${it.long ? " proj__title--long" : ""}" id="proj-${it.id}">${esc(it.title)}${it.long ? "" : `<span class="proj__reflect" aria-hidden="true">${esc(it.title)}</span>`}</h3>
                <p class="serif proj__tagline"><em>${esc(it.tagline)}</em></p>
                <p class="mono proj__built-label">What I built</p>
                <p class="proj__built">${esc(it.built)}</p>
                <ul class="proj__stats${it.long ? " proj__stats--long" : ""}">${it.stats.map((s) => `<li><p class="serif">${esc(s.v)}</p><p class="mono">${esc(s.k)}</p></li>`).join("")}</ul>
                <p class="mono proj__stack">${esc(it.stack)}</p>
                <div class="proj__actions">
                  <a class="pill" href="${esc(it.code)}" target="_blank" rel="noopener">${esc(it.codeLabel || "View code")} ${arrow}</a>
                  ${it.demo ? `<a class="pill pill--ghost" href="${esc(it.demo)}" target="_blank" rel="noopener">Live demo ${arrow}</a>` : ""}
                </div>
              </div>
              <div class="proj__window">
                <div class="browser">
                  <div class="browser__bar"><span class="browser__dots"><i></i><i></i><i></i></span><span class="browser__url mono">${esc(it.url)}</span></div>
                  <div class="browser__body">${visuals[it.visual](it)}</div>
                </div>
              </div>
            </div>
          </div>
        </article>`).join("")}`;
  }

  /* ---------- skills ---------- */
  function skills() {
    const k = S.skills;
    return `
      <div class="skills__head wrap">
        <div>
          ${label(k.label)}
          <h2 class="serif skills__title">${esc(k.title[0])}<em>${esc(k.title[1])}</em></h2>
        </div>
        <div class="skills__legend">
          ${k.groups.map((g) => `<p class="mono"><i class="dot dot--${g.id}"></i>${esc(g.name)}</p>`).join("")}
          <p class="mono skills__hint">${esc(k.hint)}</p>
        </div>
      </div>
      <div class="skills__arena" data-skills-arena>
        ${k.groups.map((g) => g.items.map((s) => `<span class="ball ball--${g.id}" data-ball>${esc(s)}</span>`).join("")).join("")}
      </div>
      <ul class="sr-only">${k.groups.map((g) => `<li>${esc(g.name)}: ${g.items.map(esc).join(", ")}</li>`).join("")}</ul>`;
  }

  /* ---------- journey (dial) ---------- */
  function journey() {
    const J = S.journey, n = J.items.length;
    const ticks = Array.from({ length: 72 }, (_, i) => `<line x1="0" y1="-300" x2="0" y2="${i % 6 === 0 ? -282 : -290}" transform="rotate(${i * 5})"/>`).join("");
    const dots = J.items.map((_, i) => `<circle cx="0" cy="-300" r="5" transform="rotate(${i * 18})" data-journey-dot="${i}"/>`).join("");
    return `
      <div class="journey__pin" data-journey-pin>
        <div class="journey__dial" aria-hidden="true">
          <svg viewBox="-340 -340 680 680" class="journey__svg"><g data-journey-rotor><circle r="300" class="ring"/><circle r="230" class="ring ring--in"/>${ticks}${dots}</g></svg>
          <p class="serif journey__year" data-journey-year>${esc(J.items[0].year)}</p>
        </div>
        <div class="journey__text wrap">
          ${label(J.label)}
          <h2 class="serif journey__title">${esc(J.title[0])}<em>${esc(J.title[1])}</em></h2>
          <ol class="journey__items">
            ${J.items.map((it, i) => `
              <li class="journey__item" data-journey-item="${i}">
                <p class="mono">${esc(it.range)}</p>
                <h3 class="serif">${esc(it.title)}</h3>
                <p class="journey__org">${esc(it.org)}</p>
                <p class="journey__desc">${esc(it.text)}</p>
              </li>`).join("")}
          </ol>
          <div class="journey__progress">${J.items.map((_, i) => `<i data-journey-pip="${i}"></i>`).join("")}<span class="mono">${pad2(n)} stops</span></div>
        </div>
      </div>`;
  }

  /* ---------- recognition ---------- */
  function recognition() {
    const R = S.recognition, n = R.numbers.length;
    return `
      <div class="rec__pin" data-rec-pin>
        <div class="rec__top wrap">
          ${label(R.label)}
          <h2 class="serif rec__title">${esc(R.title[0])}<em>${esc(R.title[1])}</em></h2>
        </div>
        <div class="rec__grid wrap">
          <div class="rec__numbers">
            <p class="mono rec__idx"><span data-rec-idx>01</span> / ${pad2(n)} · ${esc(R.numbersLabel)}</p>
            <div class="rec__stack">
              ${R.numbers.map((x, i) => `
                <div class="rec__num" data-rec-num="${i}">
                  <p class="serif rec__big">${x.pre ? `<span class="rec__pre">${esc(x.pre)}</span>` : ""}${esc(x.value)}<em>${esc(x.post)}</em></p>
                  <p class="rec__cap">${esc(x.caption)}</p>
                </div>`).join("")}
            </div>
          </div>
          <div class="rec__certs">
            <p class="mono rec__certs-label">${esc(R.certsLabel)}</p>
            <ol>${R.certs.map((c, i) => `<li><span class="mono">${pad2(i + 1)}</span><p>${esc(c.name)}</p><p class="mono">${esc(c.by)}</p></li>`).join("")}</ol>
          </div>
        </div>
      </div>`;
  }

  /* ---------- contact ---------- */
  function contact() {
    const C = S.contact, p = S.profile;
    return `
      <div class="contact__inner wrap">
        ${label(C.label)}
        <h2 class="serif contact__title"><span class="line"><span>${esc(C.title[0])}</span></span><span class="line"><span>${esc(C.title[1])}<em>${esc(C.title[2])}</em></span></span></h2>
        <button class="pill pill--toggle contact__email" type="button" data-copy="${esc(p.email)}">
          <span class="pill__knob"></span><span data-copy-text>${esc(p.email)}</span><span class="mono contact__hint" data-copy-hint>${esc(C.copyHint)}</span>
        </button>
        <ul class="contact__links">
          <li><a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn ${arrow}</a></li>
          <li><a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ${arrow}</a></li>
          <li><a href="${esc(p.resume)}" target="_blank" rel="noopener">Résumé ${arrow}</a></li>
        </ul>
      </div>
      <footer class="footer wrap">
        <p class="sign footer__sign">${esc(p.firstName)}</p>
        <p class="mono">${esc(p.location)} · <span data-clock>--:--</span></p>
        <p class="mono">© ${new Date().getFullYear()} ${esc(p.name)}</p>
        <a class="mono footer__top" href="#top">Back to top ↑</a>
      </footer>`;
  }

  /* ---------- mount ---------- */
  const R = { hero, why, about, work, projects, skills, journey, recognition, contact };
  document.querySelector("[data-nav]").innerHTML = nav();
  document.querySelectorAll("[data-section]").forEach((el) => {
    const fn = R[el.dataset.section];
    if (fn) el.innerHTML = fn();
  });
})();
