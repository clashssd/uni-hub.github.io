/* ═══ Uni-Hub site — i18n (EN default, RU alternate) ═══
   Every translatable node in index.html carries data-i18n (text)
   or data-i18n-html (rich text). Keys below are the source of truth.
   Language persists in localStorage('unihub.lang'); default = 'en'. */

const I18N = {
  en: {
    "nav.plus": "Why",
    "nav.features": "Features",
    "nav.playground": "Playground",
    "nav.themes": "Themes",
    "nav.marketplace": "Marketplace",
    "nav.build": "Build",
    "nav.langBtn": "RU",
    "nav.get": "Get the app",

    "hero.eyebrow": "Tauri · Rust · no front-end frameworks",
    "hero.title": 'A desktop <em>plugin hub</em><br />that feels like<br /><span class="hero-accent">hardware.</span>',
    "hero.sub": "Uni-Hub is a self-contained Windows desktop plugin hub with a live marketplace, 20 premium themes, 8 icon packs and fully-customizable Mac-style window chrome. One executable. Zero dependencies.",
    "hero.download": "Download",
    "hero.try": "Try it live",
    "hero.liveTag": "Live build",
    "hero.liveSub": "Real interface — 20 themes · Mac chrome · live marketplace",

    "plus.eyebrow": "Why Uni-Hub",
    "plus.title": "Every detail<br />is a <span class=\"hero-accent\">plus.</span>",
    "plus.sub": "Not a browser in a box. Uni-Hub is machined for people who treat their desktop as an instrument: one self-contained build, a living marketplace, and total control over the look and feel.",
    "plus.1": "One self-contained .exe",
    "plus.2": "Live marketplace",
    "plus.3": "20 premium themes",
    "plus.4": "8 icon packs",
    "plus.5": "Mac-style window chrome",
    "plus.6": "Your fonts & icons",
    "plus.lead.k": "One file",
    "plus.lead.t": "Self-contained executable",
    "plus.lead.d": "One optimized Windows binary. No installer, no runtime, no front-end build, no telemetry. Download it, double-click, run.",
    "plus.lead.f1": "14 MB total",
    "plus.lead.f2": "Zero dependencies",
    "plus.lead.f3": "No installer",
    "plus.mkt.k": "Marketplace",
    "plus.mkt.t": "Live, OS-aware registry",
    "plus.mkt.d": "A public catalog that groups plugins by your OS and category — install in one click, and each lands in the section you defined.",
    "plus.themes.k": "Themes",
    "plus.themes.t": "20 premium palettes",
    "plus.themes.d": "Each is a full 12-color scheme that recolors the entire hub on switch, with a per-card reset.",
    "plus.icons.k": "Icons",
    "plus.icons.t": "8 packs + your own",
    "plus.icons.d": "Kubai, Lottie, Phosphor, Lucide, Tabler, Heroicons, Material — or import your own set.",
    "plus.chrome.k": "Chrome",
    "plus.chrome.t": "Mac-style window",
    "plus.chrome.d": "Traffic lights on the right, drag-to-move, 4-corner resize and a right-click menu that drives the real OS window.",
    "plus.import.k": "Import",
    "plus.import.t": "Your fonts, icons & backgrounds",
    "plus.import.d": "Drop in your own fonts, icon sets and image/video/gradient backgrounds — they light up the whole hub instantly, with a working opacity slider.",

    "feat.eyebrow": "Capabilities",
    "feat.title": "Machined, not<br />templated.",
    "feat.win.k": "Window",
    "feat.win.t": "Custom Mac-style chrome",
    "feat.win.d": "Traffic lights on the right, drag-to-move, 4-corner resize and a right-click menu that drives the real OS window — opacity, chrome style and corner radius.",
    "feat.themes.k": "Themes",
    "feat.themes.t": "20 premium presets",
    "feat.themes.d": "Each is a full 12-color palette that recolors the entire UI on switch, with a per-card reset.",
    "feat.icons.k": "Icons",
    "feat.icons.t": "8 packs, Kubai default",
    "feat.icons.d": "Kubai (animated), Lottie, Phosphor, Lucide, Tabler, Heroicons, Material — plus your own.",
    "feat.bg.k": "Backgrounds",
    "feat.bg.t": "Image · video · gradient",
    "feat.bg.d": "A working opacity slider with zero blur artifacts on media.",
    "feat.import.k": "Import",
    "feat.import.t": "Your fonts & icons",
    "feat.import.d": "Drop in custom font and icon sets and they light up the whole hub instantly.",
    "feat.mkt.k": "Marketplace",
    "feat.mkt.t": "A live, OS-aware registry",
    "feat.mkt.d": "Plugins auto-group by your OS and category — Utilities, Widgets, System, OS Tools — so every install lands in the section you defined.",

    "play.eyebrow": "Try it live",
    "play.title": "Don't take our word<br />for it — poke it.",
    "play.sub": "A faithful, self-contained simulation of the real app. Switch themes, swap icon packs, dial the background opacity, and install a plugin — then watch its panel actually appear, update live, and show up in the sidebar list, just like the real thing.",
    "play.search": "Search plugins…",
    "play.empty2": "No plugins installed yet",
    "play.theme": "Theme",
    "play.icon": "Icon pack",
    "play.bg": "Background",
    "play.plugins": "Install a plugin",
    "play.pWeather": "Live temperature + humidity",
    "play.pSys": "CPU · RAM · uptime",
    "play.empty": "No plugins running yet",
    "play.emptySub": "Pick one on the right — its panel appears live here",
    "play.hWeather": "temp · humidity",
    "play.hSys": "cpu · ram · uptime",
    "play.installed": "Installed ✓",
    "play.panel": "Panel",
    "play.closePanel": "Remove",
    "play.wTemp": "Temperature",
    "play.wHum": "Humidity",
    "play.wCity": "Weather · Demo",
    "play.sCpu": "CPU",
    "play.sRam": "Memory",
    "play.sUp": "Uptime",
    "play.sSys": "System · Demo",

    "road.eyebrow": "Roadmap",
    "road.title": "Where this<br />is heading.",
    "road.sub": "Three phases, no vapor. v0.1.2 is shipped; the rest is the plan.",
    "road.v1": "v0.1.2",
    "road.v2": "v0.2",
    "road.v3": "v1.0",
    "road.t1": "Shipping core",
    "road.t2": "Live marketplace + ecosystem",
    "road.t3": "Ecosystem",
    "road.a1a": "Windows release + signed exe",
    "road.a1b": "Mac-style window chrome",
    "road.a1c": "20 themes · 8 icon packs",
    "road.a1d": "Custom backgrounds + opacity",
    "road.a1e": "Plugin install/enable UI",
    "road.a2a": "Real catalog with community plugins",
    "road.a2b": "Real catalog with community plugins",
    "road.a2c": "Plugin SDK + manifest schema v2",
    "road.a2d": "Auto-update channel",
    "road.a3a": "Cloud sync of themes + plugins",
    "road.a3b": "Public plugin marketplace + reviews",
    "road.a3c": "i18n in-app (RU/EN/JA)",
    "road.a3d": "Plugin dev tooling + CLI",

    "cat.tag": "Uni-Hub — one hub, every plugin",

    "themes.eyebrow": "Palette",
    "themes.title": "Twenty themes,<br />one switch away.",
    "themes.more": "+12 more",

    "mkt.eyebrow": "Marketplace",
    "mkt.title": "Every plugin,<br />in its section.",
    "mkt.cols": "Utilities · Widgets · System · OS Tools",
    "mkt.all": "All systems",
    "mkt.allSub": "Windows plugins",
    "mkt.note": 'Catalog lives in a public repo — <a href="https://github.com/clashssd/uni-hub-catalog">uni-hub-catalog</a>. Add a plugin, open a PR, it ships.',

    "mkt.fp.badge": "Featured plugin",
    "mkt.fp.tag": "AI-powered job search, resume vault, cookie vault and career automation — running locally in your hub.",
    "mkt.fp.desc": "Search Work is the first plugin in the marketplace. It ships as <b>clean Python source</b> — no compiled binaries, no obfuscation. Open the code, read every line, audit it yourself. Dependencies (FastAPI, Playwright, Chromium) auto-install on first run.",
    "mkt.fp.windows": "Windows x64",
    "mkt.fp.binary": "Python source · auto-deps",
    "mkt.fp.vt": "Open code · auditable",
    "mkt.fp.install": "Install via Marketplace",
    "mkt.fp.installSub": "One click — Python deps auto-install on first run",
    "mkt.fp.f1.t": "AI job-search chat",
    "mkt.fp.f1.d": "Chat with your own OpenAI-compatible model to scan, rate and apply for vacancies.",
    "mkt.fp.f2.t": "Resume vault",
    "mkt.fp.f2.d": "Upload, store and auto-adapt resumes per job description.",
    "mkt.fp.f3.t": "Site cookie vault",
    "mkt.fp.f3.d": "Log in once in a real browser; cookies are kept locally to re-enter sites later.",
    "mkt.fp.f4.t": "Headless automation",
    "mkt.fp.f4.d": "Drives a local Chromium via Playwright — fills, clicks, screenshots, extracts.",
    "mkt.fp.f5.t": "Career analytics",
    "mkt.fp.f5.d": "Dashboard: sites, accounts, collected vacancies, ratings, applications, rejections, interviews.",
    "mkt.fp.f6.t": "Telegram bot",
    "mkt.fp.f6.d": "Push job-scanning reports to a Telegram chat (/scan, /rate, /chats, /autoscan…).",
    "mkt.fp.trust": '<b>Trust:</b> the code is fully open — <a href="https://github.com/clashssd/search-work-plugin">read every line on GitHub</a>. Dependencies are pinned and auto-installed.',

    "build.eyebrow": "Under the hood",
    "build.title": "No build step.<br />Just run.",
    "build.n1": "<b>Tauri 2 + Rust</b> — native window, no Electron bloat.",
    "build.n2": "<b>Vanilla web UI</b> — HTML/CSS/JS, no front-end build pipeline.",
    "build.n3": "<b>Plugins</b> — drop a folder with a <code>manifest.json</code>, install from the hub.",
    "build.n4": "<b>Windows-first</b> — Tauri + Rust, one optimized x86_64 executable.",

    "cta.eyebrow": "Get Uni-Hub",
    "cta.title": "Grab the build.",
    "cta.sub": "One optimized executable. No installer, no telemetry, no front-end build.",
    "cta.download": "Download v0.1.2",
    "cta.source": "Source",

    "footer.github": "GitHub",
    "footer.catalog": "Catalog",
    "footer.release": "Release",
    "footer.discord": "Discord",
    "footer.note": "© 2026 · Tauri 2 · Rust · vanilla JS"
  },

  ru: {
    "nav.plus": "Зачем",
    "nav.features": "Возможности",
    "nav.playground": "Песочница",
    "nav.themes": "Темы",
    "nav.marketplace": "Маркетплейс",
    "nav.build": "Сборка",
    "nav.langBtn": "EN",
    "nav.get": "Скачать",

    "hero.eyebrow": "Tauri · Rust · без front-end фреймворков",
    "hero.title": 'Десктопный <em>хаб плагинов</em><br />который ощущается<br /><span class="hero-accent">как железо.</span>',
    "hero.sub": "Uni-Hub — самодостаточный десктопный хаб плагинов для Windows с живым маркетплейсом, 20 премиальными темами, 8 пакетами иконок и полностью настраиваемым Mac-стилем оконного хрома. Один исполняемый файл. Ноль зависимостей.",
    "hero.download": "Скачать",
    "hero.try": "Попробовать вживую",
    "hero.liveTag": "Live сборка",
    "hero.liveSub": "Настоящий интерфейс — 20 тем · Mac-хром · живой маркетплейс",

    "plus.eyebrow": "Зачем Uni-Hub",
    "plus.title": "Каждая деталь<br />— это <span class=\"hero-accent\">плюс.</span>",
    "plus.sub": "Не браузер в коробке. Uni-Hub собран для тех, кто относится к своему рабочему столу как к инструменту: одна самодостаточная сборка, живой маркетплейс и полный контроль над внешним видом.",
    "plus.1": "Один самодостаточный .exe",
    "plus.2": "Живой маркетплейс",
    "plus.3": "20 премиальных тем",
    "plus.4": "8 паков иконок",
    "plus.5": "Mac-хром окна",
    "plus.6": "Ваши шрифты и иконки",
    "plus.lead.k": "Один файл",
    "plus.lead.t": "Самодостаточный исполняемый файл",
    "plus.lead.d": "Оптимизированный Windows-бинарник. Без инсталлятора, без рантайма, без front-end сборки и без телеметрии. Скачал, запустил, работает.",
    "plus.lead.f1": "Всего 14 МБ",
    "plus.lead.f2": "Ноль зависимостей",
    "plus.lead.f3": "Без инсталлятора",
    "plus.mkt.k": "Маркетплейс",
    "plus.mkt.t": "Живой реестр с учётом ОС",
    "plus.mkt.d": "Публичный каталог, который группирует плагины по вашей ОС и категории — установка в один клик, каждый попадает в свой раздел.",
    "plus.themes.k": "Темы",
    "plus.themes.t": "20 премиальных палитр",
    "plus.themes.d": "Каждая — полная схема из 12 цветов, перекрашивающая весь хаб при переключении, со сбросом по карточке.",
    "plus.icons.k": "Иконки",
    "plus.icons.t": "8 паков + свои",
    "plus.icons.d": "Kubai, Lottie, Phosphor, Lucide, Tabler, Heroicons, Material — или импортируйте свой набор.",
    "plus.chrome.k": "Хром",
    "plus.chrome.t": "Mac-стиль окна",
    "plus.chrome.d": "Светофоры справа, перетаскивание, resize за 4 уголка и меню по ПКМ, управляющее реальным окном ОС.",
    "plus.import.k": "Импорт",
    "plus.import.t": "Ваши шрифты, иконки и фоны",
    "plus.import.d": "Заведите свои шрифты, наборы иконок и фоны (изображение/видео/градиент) — они мгновенно оживят весь хаб, с рабочим слайдером прозрачности.",

    "feat.eyebrow": "Возможности",
    "feat.title": "Прокачано,<br />а не по шаблону.",
    "feat.win.k": "Окно",
    "feat.win.t": "Свой Mac-хром",
    "feat.win.d": "Светофоры справа, перетаскивание, resize за 4 уголка и меню по ПКМ, управляющее реальным окном ОС — прозрачность, стиль и радиус.",
    "feat.themes.k": "Темы",
    "feat.themes.t": "20 премиальных пресетов",
    "feat.themes.d": "Каждая — полная палитра из 12 цветов, перекрашивающая весь интерфейс при переключении, с сбросом по карточке.",
    "feat.icons.k": "Иконки",
    "feat.icons.t": "8 паков, Kubai по умолчанию",
    "feat.icons.d": "Kubai (анимированный), Lottie, Phosphor, Lucide, Tabler, Heroicons, Material — и свои.",
    "feat.bg.k": "Фон",
    "feat.bg.t": "Изображение · видео · градиент",
    "feat.bg.d": "Рабочий слайдер прозрачности без артефактов размытия на медиа.",
    "feat.import.k": "Импорт",
    "feat.import.t": "Ваши шрифты и иконки",
    "feat.import.d": "Заведите свой набор шрифтов и иконок — и они мгновенно оживят весь хаб.",
    "feat.mkt.k": "Маркетплейс",
    "feat.mkt.t": "Живой реестр с учётом ОС",
    "feat.mkt.d": "Плагины автоматически группируются по ОС и категории — Утилиты, Виджеты, Система, OS Tools — и каждый инсталл попадает в свой раздел.",

    "play.eyebrow": "Попробовать вживую",
    "play.title": "Не верите на слово?<br />Потрогайте сами.",
    "play.sub": "Точная самодостаточная симуляция настоящего приложения. Переключайте темы, меняйте пакет иконок, крутите прозрачность фона и устанавливайте плагин — и смотрите, как его панель реально появляется, обновляется вживую и появляется в списке слева, как в настоящем приложении.",
    "play.search": "Поиск плагинов…",
    "play.empty2": "Пока нет установленных плагинов",
    "play.theme": "Тема",
    "play.icon": "Пакет иконок",
    "play.bg": "Фон",
    "play.plugins": "Установить плагин",
    "play.pWeather": "Температура + в��ажность вживую",
    "play.pSys": "CPU · RAM · аптайм",
    "play.empty": "Пока нет запущенных плагинов",
    "play.emptySub": "Выбери справа — его панель появится здесь вживую",
    "play.hWeather": "температура · влажность",
    "play.hSys": "cpu · ram · аптайм",
    "play.installed": "Установлено ✓",
    "play.panel": "Панель",
    "play.closePanel": "Удалить",
    "play.wTemp": "Температура",
    "play.wHum": "Влажность",
    "play.wCity": "Погода · Демо",
    "play.sCpu": "CPU",
    "play.sRam": "Память",
    "play.sUp": "Аптайм",
    "play.sSys": "Система · Демо",

    "road.eyebrow": "Дорожная карта",
    "road.title": "Куда это<br />движется.",
    "road.sub": "Три фазы, без пустых обещаний. v0.1.2 уже вышел; остальное — план.",
    "road.v1": "v0.1.2",
    "road.v2": "v0.2",
    "road.v3": "v1.0",
    "road.t1": "Ядро в продакшене",
    "road.t2": "Кроссплатформа + ��ивой маркетплейс",
    "road.t3": "Экосистема",
    "road.a1a": "Windows-релиз + подписанный exe",
    "road.a1b": "Mac-хром окна",
    "road.a1c": "20 тем · 8 паков иконок",
    "road.a1d": "Свои фоны + прозрачность",
    "road.a1e": "UI установки/включения плагинов",
    "road.a2a": "Живой каталог с плагинами сообщества",
    "road.a2b": "Настоящий каталог с плагинами сообщества",
    "road.a2c": "Плагин-SDK + схема manifest v2",
    "road.a2d": "Канал автообновлений",
    "road.a3a": "Облачная синхронизация тем и плагинов",
    "road.a3b": "Публичный маркетплейс + отзывы",
    "road.a3c": "i18n в приложении (RU/EN/JA)",
    "road.a3d": "Тулинг для разработки плагинов + CLI",

    "cat.tag": "Uni-Hub — один хаб, все плагины",

    "themes.eyebrow": "Палитра",
    "themes.title": "Двадцать тем,<br />один переключатель.",
    "themes.more": "+12 других",

    "mkt.eyebrow": "Маркетплейс",
    "mkt.title": "Каждый плагин —<br />в своём разделе.",
    "mkt.cols": "Утилиты · Виджеты · Система · OS Tools",
    "mkt.all": "Все системы",
    "mkt.allSub": "Плагины для Windows",
    "mkt.note": 'Каталог живёт в публичном репо — <a href="https://github.com/clashssd/uni-hub-catalog">uni-hub-catalog</a>. Добавьте плагин, откройте PR, он выйдет.',

    "mkt.fp.badge": "Плагин недели",
    "mkt.fp.tag": "AI-поиск работы, хранилище резюме, cookie-хранилище и карьерная автоматизация — прямо в вашем хабе.",
    "mkt.fp.desc": "Search Work — первый плагин в маркетплейсе. Поставляется как <b>чистый Python-код</b> — без скомпилированных бинарников, без обфускации. Откройте код, прочитайте каждую строку, проверьте сами. Зависимости (FastAPI, Playwright, Chromium) устанавливаются автоматически при первом запуске.",
    "mkt.fp.windows": "Windows x64",
    "mkt.fp.binary": "Python-код · авто-зависимости",
    "mkt.fp.vt": "Открытый код · можно проверить",
    "mkt.fp.install": "Установить через Маркетплейс",
    "mkt.fp.installSub": "Один клик — зависимости установятся автоматически",
    "mkt.fp.f1.t": "AI-чат по поиску работы",
    "mkt.fp.f1.d": "Общайтесь со своей OpenAI-совместимой моделью: сканирует, оценивает и откликается на вакансии.",
    "mkt.fp.f2.t": "Хранилище резюме",
    "mkt.fp.f2.d": "Загружайте и храните резюме, автоматически адаптируйте под каждое описание работы.",
    "mkt.fp.f3.t": "Cookie-хранилище сайтов",
    "mkt.fp.f3.d": "Залогиньтесь один раз в настоящем браузере; куки хранятся локально для повторного входа.",
    "mkt.fp.f4.t": "Безголовая автоматизация",
    "mkt.fp.f4.d": "Управляет локальным Chromium через Playwright: заполняет поля, кликает, делает скриншоты, извлекает данные.",
    "mkt.fp.f5.t": "Карьерная аналитика",
    "mkt.fp.f5.d": "Дашборд: сайты, аккаунты, собранные вакансии, рейтинги, отклики, отказы, интервью.",
    "mkt.fp.f6.t": "Telegram-бот",
    "mkt.fp.f6.d": "Присылайте отчёты по сканированию вакансий в Telegram-чат (/scan, /rate, /chats, /autoscan…).",
    "mkt.fp.trust": '<b>Доверие:</b> код полностью открытый — <a href="https://github.com/clashssd/search-work-plugin">прочитайте каждую строку на GitHub</a>. Зависимости закреплены и устанавливаются автоматически.',

    "build.eyebrow": "Под капотом",
    "build.title": "Без сборки.<br />Просто запуск.",
    "build.n1": "<b>Tauri 2 + Rust</b> — нативное окно, без Electron-балласта.",
    "build.n2": "<b>Ванильная web UI</b> — HTML/CSS/JS, без front-end пайплайна.",
    "build.n3": "<b>Плагины</b> — положите папку с <code>manifest.json</code>, установите из хаба.",
    "build.n4": "<b>Сначала Windows</b> — Tauri + Rust, один оптимизированный x86_64-исполняемый файл.",

    "cta.eyebrow": "Скачать Uni-Hub",
    "cta.title": "Возьми сборку.",
    "cta.sub": "Один оптимизированный exe. Без инсталлятора, без телеметрии, без front-end сборки.",
    "cta.download": "Скачать v0.1.2",
    "cta.source": "Исходники",

    "footer.github": "GitHub",
    "footer.catalog": "Каталог",
    "footer.release": "Релиз",
    "footer.discord": "Discord",
    "footer.note": "© 2026 · Tauri 2 · Rust · vanilla JS"
  }
};

let LANG = localStorage.getItem("unihub.lang") || "en";

function t(key) {
  return (I18N[LANG] && I18N[LANG][key]) ?? I18N.en[key] ?? key;
}

// Apply every translatable node for the current language.
function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = t(el.getAttribute("data-i18n"));
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const v = t(el.getAttribute("data-i18n-html"));
    if (v != null) el.innerHTML = v;
  });
  document.documentElement.lang = LANG;
}

function setLang(l) {
  LANG = I18N[l] ? l : "en";
  localStorage.setItem("unihub.lang", LANG);
  applyI18n();
  // The language button shows the *other* language you'd switch to.
  document.querySelector("#langToggle [data-i18n='nav.langBtn']")
    ?.setAttribute("data-i18n", LANG === "en" ? "nav.langBtn" : "nav.langBtn");
  document.querySelectorAll("#langToggle [data-i18n='nav.langBtn']")
    .forEach((el) => (el.textContent = LANG === "en" ? "RU" : "EN"));
  // Re-render the live playground panels (they hold localized labels).
  if (window.renderPlaygroundPanels) window.renderPlaygroundPanels();
}

// The i18n script is placed at the end of <body>, so DOMContentLoaded may
// have ALREADY fired by the time this file executes. Guard for both cases:
// if the document is still "loading", wait for DOMContentLoaded; otherwise
// applyI18n() now (the DOM is already fully parsed).
if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", applyI18n);
} else {
  applyI18n();
}

// Language toggle — wire it up regardless of which branch above ran.
(function wireLangToggle() {
  const tg = document.getElementById("langToggle");
  if (!tg) return;
  const flip = () => setLang(LANG === "en" ? "ru" : "en");
  tg.addEventListener("click", flip);
  tg.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flip();
    }
  });
})();
