(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var t = function (k, v) { return window.i18nT ? window.i18nT(k, v) : k; };
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- toast ---------- */
  var toastTimer = 0;
  function showToast(msg) {
    var el = $('#toast');
    if (!el || !msg) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2200);
  }

  /* ---------- scroll reveals ---------- */
  (function initReveal() {
    var els = $$('.reveal');
    els.forEach(function (el) {
      var d = el.getAttribute('data-delay');
      if (d) el.style.setProperty('--d', d);
    });
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- metric count-up ---------- */
  (function initCounters() {
    var els = $$('[data-count]');
    if (!els.length || reduceMotion || !('IntersectionObserver' in window)) return;
    function animate(el) {
      var target = parseFloat(el.getAttribute('data-count')) || 0;
      var dur = 900;
      var start = 0;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * e));
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = String(target);
      }
      el.textContent = '0';
      requestAnimationFrame(step);
    }
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          animate(e.target);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- navigation ---------- */
  (function initNav() {
    var nav = $('.nav');
    var burger = $('#navBurger');
    var overlay = $('#navOverlay');

    function onScroll() {
      if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function setMenu(open) {
      if (!burger || !overlay) return;
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      overlay.classList.toggle('is-open', open);
      overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.classList.toggle('no-scroll', open);
    }
    if (burger && overlay) {
      burger.addEventListener('click', function () {
        setMenu(burger.getAttribute('aria-expanded') !== 'true');
      });
      $$('a', overlay).forEach(function (a) {
        a.addEventListener('click', function () { setMenu(false); });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
          setMenu(false);
          burger.focus();
        }
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 960) setMenu(false);
      });
    }

    var links = $$('.nav-links a[data-nav]');
    var sections = $$('#platform, #demo, #themes, #marketplace, #build');
    if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;
    var visible = {};
    function setActive() {
      var current = null;
      sections.forEach(function (s) { if (!current && visible[s.id]) current = s.id; });
      links.forEach(function (a) {
        var on = a.getAttribute('data-nav') === current;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      setActive();
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  })();


  /* ---------- pointer spotlight ---------- */
  (function initSpotlight() {
    if (reduceMotion) return;
    $$('.spot').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', Math.round(e.clientX - r.left) + 'px');
        el.style.setProperty('--my', Math.round(e.clientY - r.top) + 'px');
      });
      el.addEventListener('pointerleave', function () {
        el.style.removeProperty('--mx');
        el.style.removeProperty('--my');
      });
    });
  })();

  /* ---------- magnetic tilt ---------- */
  (function initMagnetic() {
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine || reduceMotion) return;
    $$('[data-magnetic]').forEach(function (el) {
      var target = el.classList.contains('card') ? $('.card-core', el) : el;
      if (!target) return;
      var raf = 0;
      var rx = 0, ry = 0, ty = 0;
      function apply() {
        raf = 0;
        target.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + ty + 'px)';
      }
      el.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        rx = -py * 3;
        ry = px * 3;
        ty = -2;
        if (!raf) raf = requestAnimationFrame(apply);
      });
      el.addEventListener('pointerleave', function () {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        target.style.transform = '';
      });
    });
  })();

  /* ---------- platform stage tabs ---------- */
  (function initStage() {
    var root = $('[data-tabs]');
    if (!root) return;
    var tabs = $$('.stage-tab', root);
    var panels = $$('.stage-panel', root);
    var fill = $('#stageProgress');
    if (!tabs.length || !panels.length) return;
    var DUR = 7000;
    var idx = 0;
    var timer = 0;
    var inView = false;
    var paused = false;

    function clearTimer() {
      if (timer) { clearTimeout(timer); timer = 0; }
    }
    function resetFill() {
      if (!fill) return;
      fill.style.transition = 'none';
      fill.style.transform = 'scaleX(0)';
    }
    function stillFill() {
      if (!fill) return;
      fill.style.transition = 'none';
      fill.style.transform = 'scaleX(' + ((idx + 1) / tabs.length).toFixed(3) + ')';
    }
    function runFill() {
      if (!fill || reduceMotion) return;
      resetFill();
      void fill.offsetWidth;
      fill.style.transition = 'transform ' + DUR + 'ms linear';
      fill.style.transform = 'scaleX(1)';
    }
    function schedule() {
      clearTimer();
      if (reduceMotion || !inView || paused) return;
      timer = setTimeout(function () { activate(idx + 1); }, DUR);
    }
    function applyTabs(i) {
      idx = ((i % tabs.length) + tabs.length) % tabs.length;
      tabs.forEach(function (tab, n) {
        var on = n === idx;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (p, n) {
        var on = n === idx;
        p.classList.toggle('is-active', on);
        p.hidden = !on;
      });
    }
    function activate(i) {
      applyTabs(i);
      clearTimer();
      if (reduceMotion) { stillFill(); return; }
      if (!paused && inView) {
        runFill();
        schedule();
      } else if (!inView) {
        stillFill();
      } else {
        stillFill();
      }
    }
    function pause() {
      if (paused || reduceMotion) return;
      paused = true;
      clearTimer();
      if (!fill) return;
      var cs = window.getComputedStyle(fill).transform;
      fill.style.transition = 'none';
      fill.style.transform = cs && cs !== 'none' ? cs : 'scaleX(' + ((idx + 1) / tabs.length).toFixed(3) + ')';
    }
    function resume() {
      if (!paused) return;
      paused = false;
      if (reduceMotion || !inView) return;
      runFill();
      schedule();
    }

    tabs.forEach(function (tab, n) {
      tab.addEventListener('click', function () { activate(n); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (n + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (n - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next === null) return;
        e.preventDefault();
        activate(next);
        tabs[next].focus();
      });
    });

    root.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') pause();
    });
    root.addEventListener('pointerleave', function () { resume(); });

    activate(0);
    if (!('IntersectionObserver' in window)) {
      inView = true;
      activate(0);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { inView = e.isIntersecting; });
      if (inView) {
        if (!paused) activate(idx);
      } else {
        clearTimer();
        stillFill();
      }
    }, { threshold: 0.25 });
    io.observe(root);
  })();


  /* ---------- theme engine ---------- */
  var THEMES = {
    midnight:  { a: '#e94560', rgb: '233 69 96',   a2: '#22d3ee', rgb2: '34 211 238',  key: 'themes.t.midnight' },
    aurora:    { a: '#a78bfa', rgb: '167 139 250',  a2: '#818cf8', rgb2: '129 140 248', key: 'themes.t.aurora' },
    ocean:     { a: '#38bdf8', rgb: '56 189 248',   a2: '#22d3ee', rgb2: '34 211 238',  key: 'themes.t.ocean' },
    terminal:  { a: '#22c55e', rgb: '34 197 94',    a2: '#a3e635', rgb2: '163 230 53',  key: 'themes.t.terminal' },
    paper:     { a: '#b45309', rgb: '180 83 9',     a2: '#78716c', rgb2: '120 113 108', key: 'themes.t.paper' },
    cyberpunk: { a: '#00ff88', rgb: '0 255 136',    a2: '#ff71ce', rgb2: '255 113 206', key: 'themes.t.cyberpunk' },
    vaporwave: { a: '#ff71ce', rgb: '255 113 206',  a2: '#00ff88', rgb2: '0 255 136',   key: 'themes.t.vaporwave' },
    noir:      { a: '#ffffff', rgb: '255 255 255',  a2: '#71717a', rgb2: '113 113 122', key: 'themes.t.noir' },
    ice:       { a: '#7dd3fc', rgb: '125 211 252',  a2: '#e0f2fe', rgb2: '224 242 254', key: 'themes.t.ice' },
    blood:     { a: '#dc2626', rgb: '220 38 38',    a2: '#f59e0b', rgb2: '245 158 11',  key: 'themes.t.blood' }
  };
  var currentTheme = 'midnight';

  function setTheme(name, opts) {
    opts = opts || {};
    if (!THEMES[name]) name = 'midnight';
    var th = THEMES[name];
    var changed = currentTheme !== name;
    currentTheme = name;
    var root = document.documentElement;
    root.style.setProperty('--accent', th.a);
    root.style.setProperty('--accent-rgb', th.rgb);
    root.style.setProperty('--accent-2', th.a2);
    root.style.setProperty('--accent-2-rgb', th.rgb2);
    var label = t(th.key);
    $$('button[data-theme]').forEach(function (btn) {
      var on = btn.getAttribute('data-theme') === name;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('title', label);
      btn.setAttribute('aria-label', label);
    });
    var now = $('#themeNow');
    if (now) now.textContent = label;
    var heroNow = $('#heroThemeNow');
    if (heroNow) heroNow.textContent = label;
    if (opts.persist !== false) {
      try { localStorage.setItem('unihub.theme', name); } catch (e) {}
    }
    if (opts.notify) showToast(t('toast.theme', { name: label }));
    if (changed && typeof window.CustomEvent === 'function') {
      document.dispatchEvent(new window.CustomEvent('themechange', { detail: { name: name } }));
    }
  }

  (function initThemes() {
    var saved = null;
    try { saved = localStorage.getItem('unihub.theme'); } catch (e) {}
    setTheme(saved && THEMES[saved] ? saved : 'midnight', { persist: false });
    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('button[data-theme]') : null;
      if (!btn) return;
      setTheme(btn.getAttribute('data-theme'), { notify: btn.classList.contains('theme-card') });
    });
    var reset = $('#themeReset');
    if (reset) reset.addEventListener('click', function () {
      setTheme('midnight', { notify: true });
    });
  })();

  /* ---------- interactive ambient background ---------- */
  (function initAmbientBackground() {
    var fx = $('#bgFx');
    var canvas = $('#bgCanvas');
    if (!fx || !canvas) return;
    var ctx = null;
    try { ctx = canvas.getContext('2d'); } catch (e) {}
    if (!ctx) return;

    var spot = $('#bgSpot');
    var aurora = $('.bg-aurora', fx);
    var grid = $('.bg-grid', fx);
    var TAU = Math.PI * 2;
    var INK = { r: 228, g: 231, b: 240 };
    var W = 0, H = 0, DPR = 1, linkDist = 132;
    var particles = [];
    var ripples = [];
    var sparks = [];
    var accent = { r: 233, g: 69, b: 96 };
    var accent2 = { r: 34, g: 211, b: 238 };
    var pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false };
    var parallax = { x: 0, y: 0 };
    var scroll = { lastY: window.pageYOffset || 0, vel: 0 };
    var running = false;
    var paused = false;
    var raf = 0;
    var lastT = 0;
    var resizeTimer = 0;
    var lastSpotT = '';
    var lastGridT = '';
    var lastAuroraT = '';

    function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
    function rand(min, max) { return min + Math.random() * (max - min); }

    function parseRgb(str, fallback) {
      if (!str) return fallback;
      var parts = String(str).trim().split(/\s+/);
      if (parts.length < 3) return fallback;
      var r = parseFloat(parts[0]), g = parseFloat(parts[1]), b = parseFloat(parts[2]);
      if (isNaN(r) || isNaN(g) || isNaN(b)) return fallback;
      return { r: clamp(r, 0, 255), g: clamp(g, 0, 255), b: clamp(b, 0, 255) };
    }

    function readPalette() {
      var cs = window.getComputedStyle(document.documentElement);
      accent = parseRgb(cs.getPropertyValue('--accent-rgb'), { r: 233, g: 69, b: 96 });
      accent2 = parseRgb(cs.getPropertyValue('--accent-2-rgb'), { r: 34, g: 211, b: 238 });
    }

    function rgba(c, a) {
      if (a < 0) a = 0; else if (a > 1) a = 1;
      return 'rgba(' + Math.round(c.r) + ',' + Math.round(c.g) + ',' + Math.round(c.b) + ',' + (Math.round(a * 1000) / 1000) + ')';
    }

    function seedParticle() {
      var depth = rand(0.45, 1.35);
      var kindRoll = Math.random();
      var kind = kindRoll < 0.18 ? 1 : (kindRoll < 0.31 ? 2 : 0);
      return {
        x: rand(-24, W + 24),
        y: rand(-24, H + 24),
        vx: rand(-8, 8) * depth,
        vy: rand(-8, 8) * depth,
        r: rand(0.75, 2.05) * (0.65 + depth * 0.4),
        depth: depth,
        kind: kind,
        phase: rand(0, TAU),
        speed: rand(0.5, 1.6),
        kx: 0, ky: 0, px: 0, py: 0
      };
    }

    function targetCount() {
      return Math.round(clamp((W * H) / 16500, 26, 92));
    }

    function updateTransforms(dt) {
      var tx = pointer.active ? (pointer.x / W - 0.5) * 2 : 0;
      var ty = pointer.active ? (pointer.y / H - 0.5) * 2 : 0;
      var ease = 1 - Math.exp(-4.5 * dt);
      parallax.x += (tx - parallax.x) * ease;
      parallax.y += (ty - parallax.y) * ease;

      if (spot) {
        var spotT = 'translate3d(' + pointer.x.toFixed(1) + 'px,' + pointer.y.toFixed(1) + 'px,0)';
        if (spotT !== lastSpotT) { spot.style.transform = spotT; lastSpotT = spotT; }
      }
      if (grid) {
        var gridX = -parallax.x * 18;
        var gridY = -parallax.y * 14 - ((scroll.lastY * 0.06) % 72);
        var gridKey = gridX.toFixed(2) + '|' + gridY.toFixed(2);
        if (gridKey !== lastGridT) {
          grid.style.setProperty('--gx', gridX.toFixed(2) + 'px');
          grid.style.setProperty('--gy', gridY.toFixed(2) + 'px');
          lastGridT = gridKey;
        }
      }
      if (aurora) {
        var auroraT = 'translate3d(' + (-parallax.x * 24).toFixed(2) + 'px,' + (-parallax.y * 18 - scroll.lastY * 0.015).toFixed(2) + 'px,0)';
        if (auroraT !== lastAuroraT) { aurora.style.transform = auroraT; lastAuroraT = auroraT; }
      }
    }

    function update(dt) {
      var i, p, s;
      if (pointer.active) {
        var follow = 1 - Math.exp(-14 * dt);
        pointer.x += (pointer.tx - pointer.x) * follow;
        pointer.y += (pointer.ty - pointer.y) * follow;
      }
      updateTransforms(dt);
      scroll.vel *= Math.exp(-4.2 * dt);
      var half = 26;
      var kickDecay = Math.exp(-2.2 * dt);
      for (i = 0; i < particles.length; i++) {
        p = particles[i];
        p.kx *= kickDecay;
        p.ky *= kickDecay;
        p.x += (p.vx + p.kx) * dt;
        p.y += (p.vy + p.ky + scroll.vel * p.depth * 0.3) * dt;
        if (p.x < -half) p.x += W + half * 2; else if (p.x > W + half) p.x -= W + half * 2;
        if (p.y < -half) p.y += H + half * 2; else if (p.y > H + half) p.y -= H + half * 2;
      }
      for (i = ripples.length - 1; i >= 0; i--) {
        ripples[i].age += dt;
        if (ripples[i].age >= ripples[i].dur) ripples.splice(i, 1);
      }
      for (i = sparks.length - 1; i >= 0; i--) {
        s = sparks[i];
        s.age += dt;
        if (s.age >= s.life) { sparks.splice(i, 1); continue; }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        var drag = Math.exp(-3.1 * dt);
        s.vx *= drag;
        s.vy *= drag;
      }
    }

    function render(time) {
      ctx.clearRect(0, 0, W, H);
      var i, j, p, q, dx, dy, d, d2, t;
      var nowSec = time * 0.001;

      for (i = 0; i < particles.length; i++) {
        p = particles[i];
        p.px = p.x;
        p.py = p.y;
        if (pointer.active) {
          dx = p.x - pointer.x;
          dy = p.y - pointer.y;
          d2 = dx * dx + dy * dy;
          if (d2 < 170 * 170 && d2 > 0.01) {
            d = Math.sqrt(d2);
            t = 1 - d / 170;
            t = t * t * 22;
            p.px += (dx / d) * t;
            p.py += (dy / d) * t;
          }
        }
      }

      ctx.lineWidth = 1;
      var link2 = linkDist * linkDist;
      for (i = 0; i < particles.length; i++) {
        p = particles[i];
        for (j = i + 1; j < particles.length; j++) {
          q = particles[j];
          dx = p.px - q.px;
          dy = p.py - q.py;
          d2 = dx * dx + dy * dy;
          if (d2 > link2) continue;
          d = Math.sqrt(d2);
          t = 1 - d / linkDist;
          ctx.strokeStyle = rgba(accent, t * t * 0.17);
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(q.px, q.py);
          ctx.stroke();
        }
      }

      if (pointer.active) {
        var pointerR = 190;
        var pointerR2 = pointerR * pointerR;
        for (i = 0; i < particles.length; i++) {
          p = particles[i];
          dx = p.px - pointer.x;
          dy = p.py - pointer.y;
          d2 = dx * dx + dy * dy;
          if (d2 > pointerR2) continue;
          d = Math.sqrt(d2);
          t = 1 - d / pointerR;
          ctx.strokeStyle = rgba(accent2, t * t * 0.32);
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(p.px, p.py);
          ctx.stroke();
        }
      }

      for (i = 0; i < particles.length; i++) {
        p = particles[i];
        var twinkle = 0.68 + 0.32 * Math.sin(nowSec * p.speed + p.phase);
        var col = p.kind === 1 ? accent : (p.kind === 2 ? accent2 : null);
        var base = (p.kind === 0 ? 0.5 : 0.68) * twinkle * (0.55 + p.depth * 0.32);
        if (p.kind !== 0 || p.r > 1.65) {
          ctx.fillStyle = col ? rgba(col, base * 0.18) : rgba(INK, base * 0.12);
          ctx.beginPath();
          ctx.arc(p.px, p.py, p.r * 3.1, 0, TAU);
          ctx.fill();
        }
        ctx.fillStyle = col ? rgba(col, base + 0.24) : rgba(INK, base + 0.16);
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.r, 0, TAU);
        ctx.fill();
      }

      for (i = 0; i < ripples.length; i++) {
        var rp = ripples[i];
        var rt = clamp(rp.age / rp.dur, 0, 1);
        var eased = 1 - Math.pow(1 - rt, 3);
        var rad = rp.max * eased;
        var ra = (1 - rt) * (1 - rt);
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = rgba(accent, ra * 0.58);
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rad, 0, TAU);
        ctx.stroke();
        ctx.lineWidth = 1;
        ctx.strokeStyle = rgba(INK, ra * 0.24);
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rad * 0.62, 0, TAU);
        ctx.stroke();
        ctx.strokeStyle = rgba(accent2, ra * 0.22);
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rad + 10, 0, TAU);
        ctx.stroke();
      }

      for (i = 0; i < sparks.length; i++) {
        var sp = sparks[i];
        var sk = 1 - sp.age / sp.life;
        var sc = sp.kind === 1 ? accent2 : (sp.kind === 2 ? accent : null);
        ctx.fillStyle = sc ? rgba(sc, sk * 0.8) : rgba(INK, sk * 0.65);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * (0.45 + sk * 0.75), 0, TAU);
        ctx.fill();
      }
    }

    function pulse(x, y) {
      if (W <= 0 || H <= 0) return;
      if (ripples.length >= 6) ripples.shift();
      ripples.push({ x: x, y: y, age: 0, dur: rand(0.78, 1.02), max: rand(118, 168) });
      var count = 8 + Math.floor(Math.random() * 4);
      var i;
      for (i = 0; i < count; i++) {
        if (sparks.length >= 72) sparks.shift();
        var ang = rand(0, TAU);
        var spd = rand(55, 210);
        sparks.push({
          x: x, y: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          age: 0,
          life: rand(0.45, 0.95),
          r: rand(1.1, 2.3),
          kind: i % 4 === 0 ? 1 : (i % 5 === 0 ? 2 : 0)
        });
      }
      for (i = 0; i < particles.length; i++) {
        var p = particles[i];
        var dx = p.x - x;
        var dy = p.y - y;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d > 0.5 && d < 220) {
          var force = 1 - d / 220;
          force = force * force * 185;
          p.kx = clamp(p.kx + (dx / d) * force, -280, 280);
          p.ky = clamp(p.ky + (dy / d) * force, -280, 280);
        }
      }
    }

    function resize() {
      W = Math.max(1, fx.clientWidth || window.innerWidth);
      H = Math.max(1, fx.clientHeight || window.innerHeight);
      DPR = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      linkDist = clamp(Math.min(W, H) * 0.16, 112, 150);
      var target = targetCount();
      while (particles.length < target) particles.push(seedParticle());
      if (particles.length > target) particles.length = target;
      for (var i = 0; i < particles.length; i++) {
        particles[i].x = clamp(particles[i].x, -24, W + 24);
        particles[i].y = clamp(particles[i].y, -24, H + 24);
      }
      ctx.clearRect(0, 0, W, H);
      if (reduceMotion) render(0);
    }

    function onPointerMove(e) {
      if (e.pointerType === 'touch') return;
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
        if (spot) {
          spot.style.transform = 'translate3d(' + pointer.x.toFixed(1) + 'px,' + pointer.y.toFixed(1) + 'px,0)';
          lastSpotT = spot.style.transform;
          spot.classList.add('is-on');
        }
      }
    }

    function clearPointer() {
      if (!pointer.active) return;
      pointer.active = false;
      if (spot) spot.classList.remove('is-on');
    }

    function onPointerDown(e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      pulse(e.clientX, e.clientY);
    }

    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var dy = y - scroll.lastY;
      scroll.lastY = y;
      scroll.vel = clamp(scroll.vel + dy * 2.2, -260, 260);
    }

    function frame(now) {
      if (!running) return;
      if (!lastT) lastT = now;
      var dt = (now - lastT) / 1000;
      lastT = now;
      if (dt > 0.05) dt = 0.05;
      if (dt < 0) dt = 0;
      update(dt);
      render(now);
      raf = window.requestAnimationFrame(frame);
    }

    function start() {
      if (reduceMotion || running || paused) return;
      running = true;
      lastT = 0;
      raf = window.requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }

    function scheduleResize() {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resizeTimer = 0;
        resize();
      }, 120);
    }

    readPalette();
    resize();
    if (reduceMotion) {
      document.addEventListener('themechange', function () {
        readPalette();
        render(0);
      });
      window.addEventListener('resize', scheduleResize);
      return;
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('blur', clearPointer);
    document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) clearPointer(); });
    document.addEventListener('themechange', readPalette);
    document.addEventListener('visibilitychange', function () {
      paused = document.hidden;
      if (paused) stop(); else start();
    });
    window.addEventListener('resize', scheduleResize);
    window.addEventListener('pagehide', stop);
    paused = document.hidden;
    if (!paused) start();
  })();

  /* ---------- copy buttons ---------- */
  function copyFallback(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) resolve(); else reject(new Error('copy failed'));
      } catch (err) { reject(err); }
    });
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return copyFallback(text); });
    }
    return copyFallback(text);
  }

  (function initCopy() {
    $$('.copy-btn[data-copy-target]').forEach(function (btn) {
      var timer = 0;
      var label = $('span', btn);
      var original = function () { return t(btn.getAttribute('data-copy-label')); };
      function reset() {
        clearTimeout(timer);
        timer = 0;
        btn.classList.remove('is-copied');
        if (label) label.textContent = original();
      }
      btn._resetCopy = reset;
      btn.addEventListener('click', function () {
        var target = document.getElementById(btn.getAttribute('data-copy-target'));
        if (!target) return;
        copyText(target.textContent || '').then(function () {
          btn.classList.add('is-copied');
          if (label) label.textContent = t(btn.getAttribute('data-copied-label'));
          showToast(t('toast.copied'));
          clearTimeout(timer);
          timer = setTimeout(reset, 1900);
        }).catch(function () {
          showToast(t('toast.copyFail'));
        });
      });
    });
  })();

  /* ---------- background opacity slider ---------- */
  (function initBgOpacity() {
    var input = $('#bgOpacity');
    var preview = $('#bgPreview');
    var val = $('#bgOpacityVal');
    if (!input || !preview) return;
    function sync() {
      var v = parseInt(input.value, 10);
      if (isNaN(v)) v = 72;
      preview.style.opacity = String(v / 100);
      if (val) val.textContent = v + '%';
    }
    input.addEventListener('input', sync);
    sync();
  })();


  /* ---------- live workbench demo ---------- */
  var JOBS = [
    { key: 'demo.job.1', co: 'Stripe',   m: 94 },
    { key: 'demo.job.2', co: 'Linear',   m: 91 },
    { key: 'demo.job.3', co: 'Vercel',   m: 89 },
    { key: 'demo.job.4', co: 'Revolut',  m: 87 },
    { key: 'demo.job.5', co: 'Notion',   m: 84 },
    { key: 'demo.job.6', co: 'GitLab',   m: 82 },
    { key: 'demo.job.7', co: 'Figma',    m: 79 },
    { key: 'demo.job.8', co: 'Yandex',   m: 76 }
  ];
  var VAULT = [
    { site: 'indeed.com',   n: 2 },
    { site: 'hh.ru',        n: 5 },
    { site: 'linkedin.com', n: 3 },
    { site: 'aehub.io',     n: 1 }
  ];
  var demo = {
    view: 'plugin',
    paused: false,
    stopped: false,
    score: 92,
    count: 14,
    jobs: [JOBS[0], JOBS[1], JOBS[2], JOBS[3]],
    nextJob: 4,
    step: 0,
    vaultShift: 0,
    tick: 0,
    mem: 86,
    logKeys: ['demo.log.l1', 'demo.log.l2', 'demo.log.l3', 'demo.log.l4']
  };

  function renderJobs() {
    var list = $('#ldJobList');
    if (!list) return;
    list.innerHTML = demo.jobs.map(function (job) {
      return '<li class="job-row"><span class="job-ic">' + job.co.charAt(0) + '</span>' +
        '<span class="job-meta"><b>' + t(job.key) + '</b><small>' + job.co + '</small></span>' +
        '<span class="job-pct">' + job.m + '%</span></li>';
    }).join('');
    var c = $('#ldJobCount');
    if (c) c.textContent = String(demo.count);
  }

  function renderVault() {
    var box = $('#ldVaultRows');
    if (!box) return;
    var html = '';
    for (var i = 0; i < 3; i++) {
      var v = VAULT[(demo.vaultShift + i) % VAULT.length];
      html += '<div class="vault-row"><b>' + v.site + '</b><span>' + v.n + ' ' + t('demo.vault.sealed') + '</span></div>';
    }
    box.innerHTML = html;
  }

  function renderDemoLog() {
    var log = $('#runtimeLog');
    if (!log) return;
    log.textContent = demo.logKeys.slice(-7).map(function (k) { return t(k); }).join('\n');
  }

  function setPipeline(step) {
    $$('#ldPipeline .pipe-step').forEach(function (el, i) {
      el.classList.toggle('is-done', i < step);
      el.classList.toggle('is-active', i === step);
    });
  }
  function clearPipeline() {
    $$('#ldPipeline .pipe-step').forEach(function (el) { el.classList.remove('is-done', 'is-active'); });
  }
  function pushLog(key) {
    demo.logKeys.push(key);
    if (demo.logKeys.length > 24) demo.logKeys.splice(0, demo.logKeys.length - 24);
  }
  function updateScore() {
    var sv = $('#ldScoreVal');
    if (sv) sv.textContent = demo.score + '%';
    var sf = $('#ldScoreFill');
    if (sf) sf.style.setProperty('--v', (demo.score / 100).toFixed(2));
  }

  function applyRunningState() {
    var pauseBtn = $('#demoPause');
    if (pauseBtn) {
      pauseBtn.classList.toggle('is-paused', demo.paused && !demo.stopped);
      var pl = $('span', pauseBtn);
      if (pl) pl.textContent = t(demo.paused ? 'demo.resume' : 'demo.pause');
      pauseBtn.setAttribute('aria-label', t(demo.paused ? 'demo.resumeAria' : 'demo.pauseAria'));
    }
    var live = $('#demoLive');
    if (live) live.classList.toggle('is-off', demo.paused || demo.stopped);

    var auto = $('#ldAutoState');
    if (auto) {
      auto.classList.toggle('is-paused', demo.paused && !demo.stopped);
      auto.classList.toggle('is-stopped', demo.stopped);
      var as = $('span', auto);
      if (as) as.textContent = t(demo.stopped ? 'demo.auto.stopped' : (demo.paused ? 'demo.auto.paused' : 'demo.auto.running'));
    }
    var ls = $('#logStream');
    if (ls) ls.textContent = t(demo.stopped ? 'demo.log.stopped' : (demo.paused ? 'demo.log.paused' : 'demo.log.stream'));

    if (demo.stopped) clearPipeline(); else setPipeline(demo.step);
    var off = $('#demoOffline');
    if (off) off.hidden = !demo.stopped;

    var ps = $('#procStatus');
    if (ps) {
      ps.classList.toggle('is-stopped', demo.stopped);
      var pss = $('span', ps);
      if (pss) pss.textContent = t(demo.stopped ? 'demo.sys.stopped' : 'demo.sys.running');
    }
    var pt = $('#procToggle');
    if (pt) {
      pt.textContent = t(demo.stopped ? 'demo.sys.start' : 'demo.sys.stop');
      pt.classList.toggle('is-start', demo.stopped);
    }
    var hs = $('#homePluginStatus');
    if (hs) {
      hs.classList.toggle('is-off', demo.stopped);
      var hss = $('span', hs);
      if (hss) hss.textContent = t(demo.stopped ? 'demo.sys.stopped' : 'demo.home.enabled');
    }
    var pm = $('#procMem');
    if (pm) pm.textContent = demo.stopped ? 'вЂ”' : demo.mem + ' MB';
  }

  function setView(view) {
    if (['home', 'plugin', 'system'].indexOf(view) === -1) view = 'plugin';
    demo.view = view;
    $$('.rail-btn[data-view]').forEach(function (b) {
      var on = b.getAttribute('data-view') === view;
      b.classList.toggle('is-active', on);
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    $$('.demo-view[data-view-panel]').forEach(function (p) {
      var on = p.getAttribute('data-view-panel') === view;
      p.classList.toggle('is-active', on);
      p.hidden = !on;
    });
  }

  function demoTick() {
    if (demo.paused || demo.stopped) return;
    demo.tick++;
    demo.step = (demo.step + 1) % 4;
    if (demo.tick % 2 === 0) {
      var job = JOBS[demo.nextJob % JOBS.length];
      demo.nextJob++;
      demo.jobs.unshift(job);
      if (demo.jobs.length > 4) demo.jobs.length = 4;
      demo.count++;
      demo.score = 90 + Math.floor(Math.random() * 8);
      renderJobs();
      updateScore();
      var n = (demo.tick / 2 - 1) % 4;
      pushLog('demo.log.l' + (5 + n));
    }
    if (demo.tick % 3 === 0) {
      demo.vaultShift = (demo.vaultShift + 1) % VAULT.length;
      renderVault();
    }
    demo.mem = 82 + Math.floor(Math.random() * 13);
    var pm = $('#procMem');
    if (pm && !demo.stopped) pm.textContent = demo.mem + ' MB';
    setPipeline(demo.step);
    renderDemoLog();
  }

  (function initDemo() {
    if (!$('#ldJobList')) return;
    renderJobs();
    renderVault();
    renderDemoLog();
    updateScore();
    setView('plugin');
    applyRunningState();

    $$('.rail-btn[data-view]').forEach(function (b) {
      b.addEventListener('click', function () { setView(b.getAttribute('data-view')); });
    });
    $$('[data-goto-view]').forEach(function (b) {
      b.addEventListener('click', function () { setView(b.getAttribute('data-goto-view')); });
    });

    var pauseBtn = $('#demoPause');
    if (pauseBtn) pauseBtn.addEventListener('click', function () {
      if (demo.stopped) return;
      demo.paused = !demo.paused;
      if (demo.paused) pushLog('demo.log.pause');
      applyRunningState();
      renderDemoLog();
    });

    function startDemo() {
      demo.stopped = false;
      demo.paused = false;
      demo.tick = 0;
      demo.step = 0;
      pushLog('demo.log.start');
      applyRunningState();
      renderDemoLog();
    }

    var procToggle = $('#procToggle');
    if (procToggle) procToggle.addEventListener('click', function () {
      if (demo.stopped) { startDemo(); return; }
      demo.stopped = true;
      demo.paused = false;
      pushLog('demo.log.stop');
      applyRunningState();
      renderDemoLog();
    });

    var startBtn = $('#demoStartBtn');
    if (startBtn) startBtn.addEventListener('click', startDemo);

    if (!reduceMotion) setInterval(demoTick, 1200);
  })();


  /* ---------- hero interactive preview ---------- */
  var hero = { matched: 14, score: 92, nextJob: 4, jobs: [JOBS[0], JOBS[1], JOBS[2]], pipe: 0 };

  function feedRow(job) {
    return '<li class="feed-row"><span class="feed-co">' + job.co.charAt(0) + '</span>' +
      '<span class="feed-meta"><span class="feed-role">' + t(job.key) + '</span>' +
      '<span class="feed-co-name">' + job.co + '</span></span>' +
      '<span class="feed-match">' + job.m + '%</span></li>';
  }
  function renderHeroFeed() {
    var box = $('#heroFeed');
    if (!box) return;
    box.innerHTML = hero.jobs.map(feedRow).join('');
    var m = $('#hMatched');
    if (m) m.textContent = String(hero.matched);
    var sc = $('#hScore');
    if (sc) sc.textContent = String(hero.score);
  }
  function setHeroPipe(onIdx) {
    $$('.hero-pipeline span').forEach(function (el, i) {
      el.classList.toggle('is-on', i === onIdx);
      el.classList.toggle('is-done', i < onIdx);
    });
  }
  (function initHero() {
    if (!$('#heroFeed')) return;
    renderHeroFeed();
    setHeroPipe(0);
    if (reduceMotion) return;
    setInterval(function () {
      var job = JOBS[hero.nextJob % JOBS.length];
      hero.nextJob++;
      hero.jobs.unshift(job);
      if (hero.jobs.length > 3) hero.jobs.length = 3;
      if (hero.matched < 28) hero.matched++;
      hero.score = 92 + ((hero.nextJob - 4) % 4);
      hero.pipe = (hero.pipe + 1) % 4;
      renderHeroFeed();
      setHeroPipe(hero.pipe);
    }, 2600);
  })();

  /* ---------- marketplace catalog ---------- */
  var CATALOG = [{
    id: 'search-work',
    name: 'Search Work',
    version: '0.1.0',
    category: 'utils',
    platform: ['windows'],
    repoUrl: 'https://github.com/clashssd/search-work-plugin',
    icon: 'assets/logo.png',
    i18n: 'mkt',
    features: [
      { ic: 'i-search', t: 'mkt.f1.t', d: 'mkt.f1.d' },
      { ic: 'i-file',   t: 'mkt.f2.t', d: 'mkt.f2.d' },
      { ic: 'i-lock',   t: 'mkt.f3.t', d: 'mkt.f3.d' },
      { ic: 'i-play',   t: 'mkt.f4.t', d: 'mkt.f4.d' },
      { ic: 'i-chart',  t: 'mkt.f5.t', d: 'mkt.f5.d' },
      { ic: 'i-send',   t: 'mkt.f6.t', d: 'mkt.f6.d' }
    ]
  }, {
    id: 'win-customizer',
    name: 'WinCustomizer',
    version: '0.1.1',
    category: 'utils',
    platform: ['windows'],
    repoUrl: 'https://github.com/clashssd/win-customizer-plugin',
    getUrl: 'https://github.com/clashssd/win-customizer-plugin/releases/tag/v0.1.1',
    icon: 'assets/win-customizer.png',
    i18n: 'wc',
    features: [
      { ic: 'i-cpu',      t: 'wc.f1.t', d: 'wc.f1.d' },
      { ic: 'i-play',     t: 'wc.f2.t', d: 'wc.f2.d' },
      { ic: 'i-plug',     t: 'wc.f3.t', d: 'wc.f3.d' },
      { ic: 'i-settings', t: 'wc.f4.t', d: 'wc.f4.d' },
      { ic: 'i-layers',   t: 'wc.f5.t', d: 'wc.f5.d' },
      { ic: 'i-shield',   t: 'wc.f6.t', d: 'wc.f6.d' }
    ]
  }];
  var catState = { os: 'all', cat: 'all', query: '' };

  // Each plugin carries its own i18n key prefix so card copy can be
  // translated per plugin while sharing the same explorer layout.
  function pkey(p, suffix) {
    return (p.i18n || 'mkt') + '.' + suffix;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function icon(id, cls) {
    return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#' + id + '"></use></svg>';
  }
  function pluginCard(p) {
    var feats = p.features.map(function (f) {
      return '<li><span class="pf-ic">' + icon(f.ic) + '</span><span class="pf-tx"><b>' + t(f.t) + '</b><small>' + t(f.d) + '</small></span></li>';
    }).join('');
    return '<article class="plugin-card">' +
      '<div class="plugin-main">' +
        '<div class="plugin-head">' +
          '<span class="plugin-icon"><img src="' + p.icon + '" alt="" width="34" height="34" /></span>' +
          '<div class="plugin-title"><h3>' + esc(p.name) + '<span class="plugin-ver">v' + esc(p.version) + '</span></h3>' +
          '<small class="plugin-tagline">' + t(pkey(p, 'card.tagline')) + '</small></div>' +
          '<span class="plugin-available"><i></i>' + t(pkey(p, 'card.available')) + '</span>' +
        '</div>' +
        '<p class="plugin-desc">' + t(pkey(p, 'card.desc')) + '</p>' +
        '<div class="plugin-meta">' +
          '<span>' + icon('i-cpu', 'ic-xs') + t(pkey(p, 'card.platform')) + '</span>' +
          '<span>' + icon('i-terminal', 'ic-xs') + t(pkey(p, 'card.lang')) + '</span>' +
          '<span>' + icon('i-file', 'ic-xs') + t(pkey(p, 'card.open')) + '</span>' +
          '<span>' + icon('i-refresh', 'ic-xs') + t(pkey(p, 'card.deps')) + '</span>' +
        '</div>' +
        '<div class="plugin-actions">' +
          '<a class="btn btn-primary btn-sm" href="' + (p.getUrl || '#get') + '"' + (p.getUrl ? ' target="_blank" rel="noopener"' : '') + '><span>' + t(pkey(p, 'card.get')) + '</span><span class="btn-ring">' + icon('i-download') + '</span></a>' +
          '<a class="btn btn-ghost btn-sm" href="' + p.repoUrl + '" target="_blank" rel="noopener"><span>' + t(pkey(p, 'card.viewSource')) + '</span><span class="btn-ring">' + icon('i-arrow-up-right') + '</span></a>' +
        '</div>' +
        '<p class="plugin-install-note">' + icon('i-check') + '<span>' + t(pkey(p, 'card.installNote')) + '</span></p>' +
      '</div>' +
      '<aside class="plugin-features">' +
        '<span class="plugin-features-t">' + t(pkey(p, 'card.features')) + '</span>' +
        '<ul>' + feats + '</ul>' +
      '</aside>' +
    '</article>';
  }
  function pluralCount(n) {
    var lang = window.i18nGetLang ? window.i18nGetLang() : 'en';
    if (n === 0) return t('mkt.count.zero');
    var form;
    if (lang === 'ru') {
      var m10 = n % 10, m100 = n % 100;
      if (m10 === 1 && m100 !== 11) form = 'one';
      else if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) form = 'few';
      else form = 'many';
    } else {
      form = n === 1 ? 'one' : 'many';
    }
    return t('mkt.count.' + form, { n: n });
  }
  function filteredCatalog() {
    var q = catState.query.trim().toLowerCase();
    return CATALOG.filter(function (p) {
      if (catState.os !== 'all' && p.platform.indexOf(catState.os) === -1) return false;
      if (catState.cat !== 'all' && p.category !== catState.cat) return false;
      if (!q) return true;
      var hay = [p.name, p.id, t(pkey(p, 'card.short')), t(pkey(p, 'card.tagline')), t(pkey(p, 'card.desc'))];
      p.features.forEach(function (f) { hay.push(t(f.t), t(f.d)); });
      return hay.join(' ').toLowerCase().indexOf(q) !== -1;
    });
  }
  function renderCatalog() {
    var grid = $('#catalogGrid');
    if (!grid) return;
    var items = filteredCatalog();
    grid.innerHTML = items.map(pluginCard).join('');
    var empty = $('#catalogEmpty');
    if (empty) empty.hidden = items.length > 0;
    var count = $('#catalogCount');
    if (count) count.textContent = pluralCount(items.length);
  }
  function syncCatalogControls() {
    $$('.chip[data-os]').forEach(function (c) {
      var on = c.getAttribute('data-os') === catState.os;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('.cat-tab[data-cat]').forEach(function (c) {
      var on = c.getAttribute('data-cat') === catState.cat;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  (function initCatalog() {
    if (!$('#catalogGrid')) return;
    var search = $('#catalogSearch');
    $$('.chip[data-os]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        catState.os = chip.getAttribute('data-os');
        syncCatalogControls();
        renderCatalog();
      });
    });
    $$('.cat-tab[data-cat]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        catState.cat = tab.getAttribute('data-cat');
        syncCatalogControls();
        renderCatalog();
      });
    });
    if (search) search.addEventListener('input', function () {
      catState.query = search.value || '';
      renderCatalog();
    });
    var reset = $('#catalogReset');
    if (reset) reset.addEventListener('click', function () {
      catState.os = 'all';
      catState.cat = 'all';
      catState.query = '';
      if (search) search.value = '';
      syncCatalogControls();
      renderCatalog();
    });
    renderCatalog();
  })();

  /* ---------- language change refresh ---------- */
  document.addEventListener('langchange', function () {
    setTheme(currentTheme, { persist: false, notify: false });
    $$('.copy-btn[data-copy-target]').forEach(function (btn) {
      if (btn._resetCopy) btn._resetCopy();
    });
    renderJobs();
    renderVault();
    renderDemoLog();
    applyRunningState();
    renderHeroFeed();
    renderCatalog();
  });

  window.uniHub = {
    setTheme: function (name) { setTheme(name, { notify: false }); },
    setView: setView
  };
})();
