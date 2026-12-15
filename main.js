/* в•ђв•ђв•ђ Uni-Hub site вЂ” motion choreography в•ђв•ђв•ђ
   IntersectionObserver scroll reveals, fluid-island nav,
   magnetic button hover, gentle parallax on the hero shot. */

// в”Ђв”Ђ Scroll reveal (IntersectionObserver, GPU-safe transform+opacity) в”Ђв”Ђ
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

// в”Ђв”Ђ Nav: scroll state + mobile burger morph в”Ђв”Ђ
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

// в”Ђв”Ђ Magnetic hover (translate toward cursor, springy reset) в”Ђв”Ђ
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

// в”Ђв”Ђ Gentle parallax on the hero screenshot (transform only, rAF-throttled) в”Ђв”Ђ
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


/* в•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђ
   PLAYGROUND вЂ” live interactive demo
   Left: theme / icon / background / plugin-install controls.
   Right: a mini app preview whose theme, rail icons, bg and
   installed-plugin panels update in real time. Installing a
   plugin makes its panel actually appear + animate (weather
   ticks live temp/humidity, sysinfo shows animated bars).
   в•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђв•ђ */
(function initPlayground() {
  const box = document.getElementById("playgroundBox");
  if (!box) return;

  const THEMES = {
    oled:   { a: "#0a0a0b", b: "#e94560" },
    indigo: { a: "#0d1117", b: "#5865f2" },
    cyan:   { a: "#0b0f1a", b: "#22d3ee" },
    violet: { a: "#141018", b: "#8b5cf6" },
    ember:  { a: "#0a0a0b", b: "#f97316" }
  };

  // Icon packs: each defines SVG path sets for rail + plugin glyphs.
  const ICON_PACKS = {
    kubai: {
      home:  '<path d="M4 11l8-6 8 6M6 9v9h12V9"/>',
      grid:  '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
      gear:  '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.5 4.5l2 2M17.5 17.5l2 2M2 12h3M19 12h3M4.5 19.5l2-2M17.5 6.5l2-2"/>',
      sun:   '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>',
      cpu:   '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M4 10v4M4 12h3M17 10v4M17 12h3M10 4h4M10 4v3M14 4v3M10 20h4M10 20v-3M14 20v-3"/>'
    },
    lucide: {
      home:  '<path d="M3 10.5L12 3l9 7.5M5 9v11h14V9"/>',
      grid:  '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18M12 3v18"/>',
      gear:  '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
      sun:   '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
      cpu:   '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>'
    },
    phosphor: {
      home:  '<path d="M4 11l8-7 8 7M6 9v10h12V9M9 15h6v4H9z"/>',
      grid:  '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
      gear:  '<circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M6 6l1.5 1.5M16.5 16.5L18 18M6 18l1.5-1.5M16.5 7.5L18 6"/>',
      sun:   '<circle cx="12" cy="12" r="4"/><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6L6.7 6.7M17.3 17.3l1.1 1.1M18.4 5.6L17.3 6.7M6.7 17.3l-1.1 1.1"/>',
      cpu:   '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M8 2v3M12 2v3M16 2v3M8 19v3M12 19v3M16 19v3M2 8h3M2 12h3M2 16h3M19 8h3M19 12h3M19 16h3"/>'
    },
    tabler: {
      home:  '<path d="M5 11l7-6 7 6M7 9v10h10V9"/><path d="M10 13h4v6h-4z"/>',
      grid:  '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
      gear:  '<circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
      sun:   '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
      cpu:   '<rect x="5" y="5" width="14" height="14"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>'
    }
  };

  let state = { theme: "oled", icon: "kubai", bg: "none", opacity: 45, panel: null };
  let timers = [];

  const preview = document.getElementById("pgPreview");
  const rail = document.getElementById("pgRail");
  const canvas = document.getElementById("pgCanvas");
  const empty = document.getElementById("pgEmpty");
  const panel = document.getElementById("pgPanel");

  function svgPack(name, pack) {
    const paths = ICON_PACKS[pack][name] || ICON_PACKS.kubai[name];
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" width="22" height="22">${paths}</svg>`;
  }

  // Inject all icon SVGs into their slots for the current pack.
  function refreshIcons() {
    document.querySelectorAll("[data-railic]").forEach((el) => {
      el.innerHTML = svgPack(el.getAttribute("data-railic"), state.icon);
    });
    document.querySelectorAll("[data-ic].pg-ic-svg").forEach((el) => {
      const key = el.getAttribute("data-ic");
      el.innerHTML = svgPack(key === "sun" ? "sun" : key === "cpu" ? "cpu" : "gear", state.icon);
    });
  }

  function applyTheme() {
    const th = THEMES[state.theme];
    preview.dataset.theme = state.theme;
    preview.style.setProperty("--pg-a", th.a);
    preview.style.setProperty("--pg-b", th.b);
  }

  function applyBg() {
    preview.dataset.bg = state.bg;
    document.getElementById("pgOpacity").value = state.opacity;
    document.getElementById("pgOpVal").textContent = state.opacity + "%";
    const layer = preview.querySelector(".pg-bg-layer");
    if (layer) layer.style.opacity = state.bg === "none" ? 0 : state.opacity / 100;
  }

  function clearTimers() {
    timers.forEach(clearInterval);
    timers = [];
  }

  // Build the actual plugin panel content. This is what "really appears".
  function buildPanel() {
    clearTimers();
    panel.hidden = false;
    empty.hidden = true;

    if (state.panel === "weather") {
      let temp = 21, hum = 48;
      panel.innerHTML = `
        <div class="pg-card">
          <div class="pg-card-head">
            <span class="pg-ic-svg" data-panelic="sun"></span>
            <b>${t("play.panelWeather")}</b>
            <span class="pg-card-pill">LIVE</span>
          </div>
          <div class="pg-wgrid">
            <div class="pg-wstat">
              <span class="pg-wlabel" data-i18n="play.wTemp">${t("play.wTemp")}</span>
              <span class="pg-wval" id="pgTemp">${temp}В°</span>
            </div>
            <div class="pg-wstat">
              <span class="pg-wlabel" data-i18n="play.wHum">${t("play.wHum")}</span>
              <span class="pg-wval" id="pgHum">${hum}%</span>
            </div>
          </div>
        </div>`;
      timers.push(setInterval(() => {
        temp = Math.round((18 + Math.random() * 8) * 10) / 10;
        hum = Math.round(40 + Math.random() * 25);
        const el1 = document.getElementById("pgTemp");
        const el2 = document.getElementById("pgHum");
        if (el1) el1.textContent = temp + "В°";
        if (el2) el2.textContent = hum + "%";
      }, 1600));
    } else if (state.panel === "sysinfo") {
      panel.innerHTML = `
        <div class="pg-card">
          <div class="pg-card-head">
            <span class="pg-ic-svg" data-panelic="cpu"></span>
            <b>${t("play.panelSys")}</b>
            <span class="pg-card-pill">LIVE</span>
          </div>
          <div class="pg-srows">
            <div class="pg-srow">
              <span data-i18n="play.sCpu">${t("play.sCpu")}</span>
              <div class="pg-bar"><i id="pgCpuBar" style="width:22%"></i></div>
              <em id="pgCpuVal">22%</em>
            </div>
            <div class="pg-srow">
              <span data-i18n="play.sRam">${t("play.sRam")}</span>
              <div class="pg-bar"><i id="pgRamBar" style="width:48%"></i></div>
              <em id="pgRamVal">48%</em>
            </div>
            <div class="pg-srow">
              <span data-i18n="play.sUp">${t("play.sUp")}</span>
              <em id="pgUp" class="pg-up">2d 04h 11m</em>
            </div>
          </div>
        </div>`;
      let up = 2 * 86400 + 4 * 3600 + 11 * 60;
      timers.push(setInterval(() => {
        const cpu = Math.round(15 + Math.random() * 40);
        const ram = Math.round(38 + Math.random() * 22);
        const cb = document.getElementById("pgCpuBar"), cv = document.getElementById("pgCpuVal");
        const rb = document.getElementById("pgRamBar"), rv = document.getElementById("pgRamVal");
        if (cb) cb.style.width = cpu + "%"; if (cv) cv.textContent = cpu + "%";
        if (rb) rb.style.width = ram + "%"; if (rv) rv.textContent = ram + "%";
        up += 2;
        const d = Math.floor(up / 86400), h = Math.floor((up % 86400) / 3600), m = Math.floor((up % 3600) / 60);
        const upEl = document.getElementById("pgUp");
        if (upEl) upEl.textContent = `${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
      }, 1400));
    }

    refreshIcons();
    // Animate the panel in.
    panel.classList.remove("pg-panel-in");
    void panel.offsetWidth;
    panel.classList.add("pg-panel-in");
  }

  // Exposed so i18n re-render can repaint localized panel labels.
  window.__redrawPlayground = function () {
    document.querySelectorAll("#pgCanvas [data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("#playground [data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("#playground [data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    if (panel && !panel.hidden) buildPanel();
  };

  // в”Ђв”Ђ Wire controls в”Ђв”Ђ
  document.querySelectorAll(".pg-swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      document.querySelectorAll(".pg-swatch").forEach((s) => s.classList.remove("is-active"));
      sw.classList.add("is-active");
      state.theme = sw.dataset.theme;
      applyTheme();
    });
  });

  document.querySelectorAll(".pg-icon").forEach((ic) => {
    ic.addEventListener("click", () => {
      document.querySelectorAll(".pg-icon").forEach((i) => i.classList.remove("is-active"));
      ic.classList.add("is-active");
      state.icon = ic.dataset.icon;
      refreshIcons();
    });
  });

  document.querySelectorAll(".pg-bg").forEach((bg) => {
    bg.addEventListener("click", () => {
      document.querySelectorAll(".pg-bg").forEach((b) => b.classList.remove("is-active"));
      bg.classList.add("is-active");
      state.bg = bg.dataset.bg;
      applyBg();
    });
  });

  const op = document.getElementById("pgOpacity");
  if (op) op.addEventListener("input", () => {
    state.opacity = parseInt(op.value, 10);
    document.getElementById("pgOpVal").textContent = state.opacity + "%";
    const layer = preview.querySelector(".pg-bg-layer");
    if (layer) layer.style.opacity = state.bg === "none" ? 0 : state.opacity / 100;
  });

  document.querySelectorAll(".pg-plugin").forEach((pl) => {
    pl.addEventListener("click", () => {
      const id = pl.dataset.plugin;
      if (state.panel === id) {
        // clicking again removes the panel (toggle)
        clearTimers();
        state.panel = null;
        panel.hidden = true; panel.classList.remove("pg-panel-in");
        empty.hidden = false;
        document.querySelectorAll(".pg-plugin").forEach((p) => p.classList.remove("is-installed"));
      } else {
        state.panel = id;
        document.querySelectorAll(".pg-plugin").forEach((p) => {
          p.classList.toggle("is-installed", p.dataset.plugin === id);
          const txt = p.querySelector("b");
          if (txt) txt.textContent = p.dataset.plugin === id ? "вњ“ " + p.querySelector("b").textContent.replace("вњ“ ", "") : txt.textContent.replace("вњ“ ", "");
        });
        // switch preview to the plugins pane
        document.querySelectorAll(".pg-rail-item").forEach((r) => r.classList.toggle("is-active", r.dataset.pane === "plugins"));
        document.querySelector(".pg-wtitle").textContent = t("play.plugins");
        buildPanel();
      }
    });
  });

  // Rail pane switching
  document.querySelectorAll(".pg-rail-item").forEach((ri) => {
    ri.addEventListener("click", () => {
      document.querySelectorAll(".pg-rail-item").forEach((r) => r.classList.remove("is-active"));
      ri.classList.add("is-active");
      const title = document.querySelector(".pg-wtitle");
      const pane = ri.dataset.pane;
      if (pane === "home") {
        title.textContent = "Home";
        if (state.panel) { empty.hidden = true; } else { empty.hidden = false; panel.hidden = true; clearTimers(); }
      } else if (pane === "plugins") {
        title.textContent = t("play.plugins");
        if (state.panel) { empty.hidden = true; } else { empty.hidden = false; }
      } else {
        title.textContent = "Settings";
        empty.hidden = true; panel.hidden = true; clearTimers();
      }
    });
  });

  // Initial paint
  applyTheme();
  applyBg();
  refreshIcons();
})();
