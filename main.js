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
    oled:   { a: '#e94560', rgb: '233 69 96',   a2: '#22d3ee', rgb2: '34 211 238',  key: 'themes.t.oled' },
    indigo: { a: '#7d8bff', rgb: '125 139 255', a2: '#38bdf8', rgb2: '56 189 248',  key: 'themes.t.indigo' },
    cyan:   { a: '#22d3ee', rgb: '34 211 238',  a2: '#818cf8', rgb2: '129 140 248', key: 'themes.t.cyan' },
    mint:   { a: '#34d399', rgb: '52 211 153',  a2: '#5eead4', rgb2: '94 234 212',  key: 'themes.t.mint' },
    violet: { a: '#a78bfa', rgb: '167 139 250', a2: '#f0abfc', rgb2: '240 171 252', key: 'themes.t.violet' },
    ember:  { a: '#fb923c', rgb: '251 146 60',  a2: '#facc15', rgb2: '250 204 21',  key: 'themes.t.ember' },
    rose:   { a: '#f472b6', rgb: '244 114 182', a2: '#fb923c', rgb2: '251 146 60',  key: 'themes.t.rose' },
    aqua:   { a: '#2dd4bf', rgb: '45 212 191',  a2: '#60a5fa', rgb2: '96 165 250',  key: 'themes.t.aqua' }
  };
  var currentTheme = 'oled';

  function setTheme(name, opts) {
    opts = opts || {};
    if (!THEMES[name]) name = 'oled';
    var th = THEMES[name];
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
    if (opts.persist !== false) {
      try { localStorage.setItem('unihub.theme', name); } catch (e) {}
    }
    if (opts.notify) showToast(t('toast.theme', { name: label }));
  }

  (function initThemes() {
    var saved = null;
    try { saved = localStorage.getItem('unihub.theme'); } catch (e) {}
    setTheme(saved && THEMES[saved] ? saved : 'oled', { persist: false });
    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('button[data-theme]') : null;
      if (!btn) return;
      setTheme(btn.getAttribute('data-theme'), { notify: btn.classList.contains('theme-card') });
    });
    var reset = $('#themeReset');
    if (reset) reset.addEventListener('click', function () {
      setTheme('oled', { notify: true });
    });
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
    if (pm) pm.textContent = demo.stopped ? '—' : demo.mem + ' MB';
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
    features: [
      { ic: 'i-search', t: 'mkt.f1.t', d: 'mkt.f1.d' },
      { ic: 'i-file',   t: 'mkt.f2.t', d: 'mkt.f2.d' },
      { ic: 'i-lock',   t: 'mkt.f3.t', d: 'mkt.f3.d' },
      { ic: 'i-play',   t: 'mkt.f4.t', d: 'mkt.f4.d' },
      { ic: 'i-chart',  t: 'mkt.f5.t', d: 'mkt.f5.d' },
      { ic: 'i-send',   t: 'mkt.f6.t', d: 'mkt.f6.d' }
    ]
  }];
  var catState = { os: 'all', cat: 'all', query: '' };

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
          '<small class="plugin-tagline">' + t('mkt.card.tagline') + '</small></div>' +
          '<span class="plugin-available"><i></i>' + t('mkt.card.available') + '</span>' +
        '</div>' +
        '<p class="plugin-desc">' + t('mkt.card.desc') + '</p>' +
        '<div class="plugin-meta">' +
          '<span>' + icon('i-cpu', 'ic-xs') + t('mkt.card.platform') + '</span>' +
          '<span>' + icon('i-terminal', 'ic-xs') + t('mkt.card.lang') + '</span>' +
          '<span>' + icon('i-file', 'ic-xs') + t('mkt.card.open') + '</span>' +
          '<span>' + icon('i-refresh', 'ic-xs') + t('mkt.card.deps') + '</span>' +
        '</div>' +
        '<div class="plugin-actions">' +
          '<a class="btn btn-primary btn-sm" href="#get"><span>' + t('mkt.card.get') + '</span><span class="btn-ring">' + icon('i-download') + '</span></a>' +
          '<a class="btn btn-ghost btn-sm" href="' + p.repoUrl + '" target="_blank" rel="noopener"><span>' + t('mkt.card.viewSource') + '</span><span class="btn-ring">' + icon('i-arrow-up-right') + '</span></a>' +
        '</div>' +
        '<p class="plugin-install-note">' + icon('i-check') + '<span>' + t('mkt.card.installNote') + '</span></p>' +
      '</div>' +
      '<aside class="plugin-features">' +
        '<span class="plugin-features-t">' + t('mkt.card.features') + '</span>' +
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
      var hay = [p.name, p.id, t('mkt.card.tagline'), t('mkt.card.desc')];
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
