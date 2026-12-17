/* ═══ Uni-Hub site — motion choreography ═══
   IntersectionObserver scroll reveals, fluid-island nav,
   magnetic button hover, gentle parallax on the hero shot. */

// ── Scroll reveal (IntersectionObserver, GPU-safe transform+opacity) ──
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const ro = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        // small stagger for elements that enter together
        setTimeout(() => e.target.classList.add("in"), (i % 4) * 90);
        ro.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  revealEls.forEach((el) => ro.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

// ── Nav: scroll state + mobile burger morph ──
const nav = document.querySelector(".nav");
const burger = document.getElementById("navBurger");
const overlay = document.getElementById("navOverlay");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 24);
}, { passive: true });

function closeMenu() {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  burger.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}
if (burger) {
  burger.addEventListener("click", () => {
    const open = overlay.classList.toggle("open");
    overlay.setAttribute("aria-hidden", String(!open));
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });
  overlay.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
}

// ── Magnetic hover (translate toward cursor, springy reset) ──
document.querySelectorAll("[data-magnetic]").forEach((el) => {
  const core = el.querySelector(".card-core") || el;
  let raf = 0;
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      core.style.transform =
        `translate(${x * 0.04}px, ${y * 0.04 - 6}px) rotateX(${-y * 0.02}deg) rotateY(${x * 0.02}deg)`;
      core.style.transition = "transform 120ms var(--ease)";
    });
  });
  el.addEventListener("mouseleave", () => {
    cancelAnimationFrame(raf);
    core.style.transition = "transform 640ms var(--spring)";
    core.style.transform = "translate(0,0)";
  });
});

// ── Gentle parallax on the hero screenshot (transform only, rAF-throttled) ──
const shot = document.querySelector(".hero-shot .shot-shell");
if (shot) {
  let pRaf = 0;
  window.addEventListener("scroll", () => {
    cancelAnimationFrame(pRaf);
    pRaf = requestAnimationFrame(() => {
      const y = window.scrollY;
      shot.style.transform = `translateY(${Math.min(y * 0.06, 60)}px)`;
    });
  }, { passive: true });
}


/* ═══════════════════════════════════════════════════════════
   LIVE DEMO — a real, running mini-Search Work docked in a
   native panel. It ticks on its own to PROVE the infra model:
   own loopback port+token, own encrypted cookie vault, own
   isolated process, own headless-Chromium automation.
   ═══════════════════════════════════════════════════════════ */
(function initLiveDemo() {
  const root = document.getElementById("liveDemo");
  if (!root) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Icon injection (kubai-style light 1.7 stroke) ─────────────
  const ICONS = {
    home:      '<path d="M4 11l8-6 8 6M6 9v9h12V9"/>',
    briefcase: '<rect x="3" y="8" width="18" height="11" rx="2"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
    cpu:       '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M4 10v4M4 12h3M17 10v4M17 12h3M10 4h4M10 4v3M14 4v3M10 20h4M10 20v-3M14 20v-3"/>',
    port:      '<path d="M6 16a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.8 1.4A3.5 3.5 0 0 1 18 16H6z"/>',
    db:        '<ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v14c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    iso:       '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    briefcase2:'<rect x="3" y="8" width="18" height="11" rx="2"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
    lock:      '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'
  };
  function svgIcon(name, cls) {
    return '<svg class="' + (cls||'') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name]||'') + '</svg>';
  }
  // rail icons
  document.querySelectorAll(".ld-rail-item[data-ldic]").forEach((el) => {
    el.innerHTML = svgIcon(el.dataset.ldic);
  });
  // why-card icons
  document.querySelectorAll(".ld-why-ic[data-ldic]").forEach((el) => {
    el.innerHTML = svgIcon(el.dataset.ldic);
  });
  // panel name icon + vault lock icon
  const pnameIc = root.querySelector(".ld-pname [data-ldic], .ld-pname svg");
  if (pnameIc) pnameIc.outerHTML = svgIcon("briefcase2");
  const lockSlot = root.querySelector(".ld-vault-lock");
  if (lockSlot) {
    lockSlot.insertAdjacentHTML("afterbegin", svgIcon("lock"));
  }

  // ── Fake loopback port + token (realistic, not a real service) ──
  const portEl = document.getElementById("ldPort");
  if (portEl) portEl.textContent = "127.0.0.1:48231 · tok 9f4c…";

  // ── Data pools (demo content, not translated) ─────────────────
  const JOBS = [
    ["Senior Frontend Eng", "Nordwind", 94],
    ["Product Engineer", "Halcyon", 91],
    ["Full-stack Dev", "Vantage Labs", 88],
    ["UI Systems Lead", "Kite", 85],
    ["Platform Engineer", "Aurora", 83],
    ["Data-Eng (React)", "Lumen", 80],
    ["Rust Backend", "Ferro", 78],
    ["Design Engineer", "Pixel & Co", 76]
  ];
  const VAULT = [
    ["indeed.com", "2 cookies"],
    ["hh.ru", "5 cookies"],
    ["linkedin.com", "3 cookies"],
    ["aehub.io", "1 cookie"]
  ];
  const STEPS = ["demo.step1", "demo.step2", "demo.step3", "demo.step4"];

  const $ = (id) => document.getElementById(id);
  const jobList = $("ldJobList");
  const jobCount = $("ldJobCount");
  const scoreVal = $("ldScoreVal");
  const scoreFill = $("ldScoreFill");
  const vaultRows = $("ldVaultRows");
  const autoState = $("ldAutoState");
  const pipeline = $("ldPipeline");

  // localise the static labels (also re-runs on lang flip)
  function localise() {
    const t = (window.i18nT || ((k) => k));
    if (autoState) autoState.dataset.base = t("demo.stateRun");
    STEPS.forEach((k, i) => {
      const lab = pipeline && pipeline.children[i] && pipeline.children[i].querySelector(".ld-pip-lab");
      if (lab) lab.textContent = t(k);
    });
  }

  // ── Jobs: prepend a new one every few seconds, cap the list ────
  let jobIdx = 0;
  function addJob() {
    if (!jobList) return;
    const [title, company, match] = JOBS[jobIdx % JOBS.length];
    jobIdx++;
    const li = document.createElement("li");
    li.className = "ld-job";
    li.innerHTML = '<span><b></b> <i></i></span><span class="m"></span>';
    li.querySelector("b").textContent = title;
    li.querySelector("i").textContent = company;
    li.querySelector(".m").textContent = match + "%";
    jobList.prepend(li);
    while (jobList.children.length > 5) jobList.removeChild(jobList.lastChild);
    if (jobCount) jobCount.textContent = String(jobIdx).padStart(2, "0");
  }
  // seed
  for (let i = 0; i < 3; i++) addJob();

  // ── Score: climb toward ~92%, wiggle slightly ──────────────────
  let score = 64;
  function tickScore() {
    if (!scoreFill) return;
    const target = 92 + Math.round(Math.random() * 5 - 2);
    score = Math.min(target, 96);
    scoreFill.style.width = score + "%";
    if (scoreVal) scoreVal.textContent = score + "%";
  }
  tickScore();

  // ── Vault: rotate the encrypted account rows ───────────────────
  let vIdx = 0;
  function renderVault() {
    if (!vaultRows) return;
    vaultRows.innerHTML = "";
    for (let i = 0; i < 3; i++) {
      const [site, n] = VAULT[(vIdx + i) % VAULT.length];
      const row = document.createElement("div");
      row.className = "ld-vrow";
      row.innerHTML = "<b></b><i></i>";
      row.querySelector("b").textContent = site;
      row.querySelector("i").textContent = n + " · sealed";
      vaultRows.appendChild(row);
    }
    vIdx = (vIdx + 1) % VAULT.length;
  }
  renderVault();

  // ── Automation pipeline: advance the active step ──────────────
  let step = 0;
  function tickPipeline() {
    if (!pipeline) return;
    pipeline.querySelectorAll(".ld-pip-step").forEach((s, i) => {
      const on = i === step;
      s.classList.toggle("is-on", on);
      const dot = s.querySelector(".ld-pip-dot");
      if (dot) dot.classList.toggle("is-on", on);
    });
    step = (step + 1) % STEPS.length;
    if (autoState) {
      autoState.textContent = (window.i18nT ? window.i18nT("demo.stateRun") : "Running");
    }
  }
  tickPipeline();

  // ── Timers ─────────────────────────────────────────────────────
  if (!reduced) {
    setInterval(addJob, 2600);
    setInterval(tickScore, 1800);
    setInterval(renderVault, 3200);
    setInterval(tickPipeline, 1500);
  }

  localise();

  // Re-render labels + reset tickers when the language flips.
  window.renderLiveDemo = function () {
    localise();
    if (autoState) autoState.textContent = window.i18nT ? window.i18nT("demo.stateRun") : "Running";
    if (!reduced) { /* keep timers running; labels already localised */ }
  };
})();

