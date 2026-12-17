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

    "hero.eyebrow": "Windows · Tauri · Rust · one .exe",
    "hero.title": 'One window.<br />Every <em>task plugin</em><br />you&#39;ll ever need.',
    "hero.sub": "Uni-Hub is a native desktop hub where focused plugins do the actual work — automate a job search, keep a live system monitor, or script your OS. Install from a live marketplace; each plugin runs in its own sandboxed panel. No browser, no Electron, no build step.",
    "hero.download": "Download",
    "hero.try": "See it live",
    "hero.liveTag": "Live build",
    "hero.liveSub": "Real interface — plugins run in isolated panels, themed your way",

    "plus.eyebrow": "What a hub actually does",
    "plus.title": "The point isn&#39;t<br />the window.<br />It&#39;s the <span class=\"hero-accent\">work.</span>",
    "plus.sub": "Uni-Hub exists so you can bolt on focused tools that do a specific job — and keep them all in one native, self-contained app. Customization is a bonus, not the product.",
    "plus.1": "Run task plugins side-by-side",
    "plus.2": "Live OS-aware marketplace",
    "plus.3": "Each plugin = its own panel",
    "plus.4": "Native, no browser shell",
    "plus.5": "One click to install",
    "plus.6": "Themes &amp; icons when you want them",
    "plus.lead.k": "The core idea",
    "plus.lead.t": "A hub for work, not just looks",
    "plus.lead.d": "You don&#39;t download ten standalone tools. You install focused plugins — a job-search automator, a system monitor, an OS utility — and they all run together in one native window, each in its own panel.",
    "plus.lead.f1": "Isolated plugin panels",
    "plus.lead.f2": "Native Rust core",
    "plus.lead.f3": "One .exe, no installers",
    "plus.mkt.k": "Marketplace",
    "plus.mkt.t": "Install real tools, in one click",
    "plus.mkt.d": "A public catalog groups plugins by OS and category. One click installs them into a section you defined — no zip extraction, no runtime setup, no dependency juggling.",
    "plus.themes.k": "Themes",
    "plus.themes.t": "Make it yours, optionally",
    "plus.themes.d": "Twenty 12-color palettes recolor the whole hub on switch. It&#39;s a finishing touch, not a requirement — the hub works out of the box.",
    "plus.icons.k": "Icons",
    "plus.icons.t": "Eight packs + your own",
    "plus.icons.d": "Kubai (animated), Lottie, Phosphor, Lucide, Tabler, Heroicons, Material — or drop in your own set.",
    "plus.chrome.k": "Chrome",
    "plus.chrome.t": "A native window you can feel",
    "plus.chrome.d": "Mac-style controls, drag-to-move, 4-corner resize and a right-click menu that drives the real OS window. Because it&#39;s native, it stays fast.",
    "plus.import.k": "Customize",
    "plus.import.t": "Your fonts, icons & backgrounds",
    "plus.import.d": "Import your own fonts, icon sets and image/video/gradient backgrounds. Purely optional — the point is what the plugins do, not how the window looks.",

    "feat.eyebrow": "What plugins do",
    "feat.title": "Real tools,<br />not just a shell.",
    "feat.win.k": "Native core",
    "feat.win.t": "A window that stays fast",
    "feat.win.d": "Mac-style controls, drag, 4-corner resize, right-click menu driving the real OS window. Because it&#39;s native Rust, it never drags — however many plugins you bolt on.",
    "feat.themes.k": "Themes",
    "feat.themes.t": "Twenty palettes, one switch",
    "feat.themes.d": "Each is a full 12-color scheme that recolors the entire hub on switch, with a per-card reset. Optional finishing touch.",
    "feat.icons.k": "Icons",
    "feat.icons.t": "Eight packs, Kubai default",
    "feat.icons.d": "Kubai (animated), Lottie, Phosphor, Lucide, Tabler, Heroicons, Material — plus your own.",
    "feat.bg.k": "Backgrounds",
    "feat.bg.t": "Image · video · gradient",
    "feat.bg.d": "A working opacity slider with zero blur artifacts on media. Purely cosmetic.",
    "feat.import.k": "Import",
    "feat.import.t": "Your fonts & icons",
    "feat.import.d": "Drop in custom font and icon sets and they light up the whole hub instantly. Optional.",
    "feat.mkt.k": "Marketplace",
    "feat.mkt.t": "Where the real value lives",
    "feat.mkt.d": "The point of a hub is what you install into it. Plugins auto-group by your OS and category — Utilities, Widgets, System, OS Tools — so every tool lands in the section you defined.",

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

    "hero.eyebrow": "Windows · Tauri · Rust · один .exe",
    "hero.title": 'Одно окно.<br />Все <em>плагин-инструменты</em><br />которые тебе нужны.',
    "hero.sub": "Uni-Hub — нативный десктопный хаб, где сфокусированные плагины делают реальную работу: автоматизируют поиск работы, держат живой системный мониторинг, скриптят твою ОС. Устанавливаются из живого маркетплейса; каждый работает в своей панели. Без браузера, без Electron, без сборки.",
    "hero.download": "Скачать",
    "hero.try": "Смотреть вживую",
    "hero.liveTag": "Live сборка",
    "hero.liveSub": "Настоящий интерфейс — плагины в изолированных панелях, тема по желанию",

    "plus.eyebrow": "Что делает сам хаб",
    "plus.title": "Смысл не в окне.<br />Смысл — в <span class=\"hero-accent\">работе.</span>",
    "plus.sub": "Uni-Hub нужен для того, чтобы подключать сфокусированные инструменты, каждый из которых делает одну конкретную задачу, — и держать их все в одном нативном, самодостаточном приложении. Кастомизация — приятный бонус, а не продукт.",
    "plus.1": "Плагин-инструменты работают рядом",
    "plus.2": "Живой маркетплейс с учётом ОС",
    "plus.3": "Каждый плагин — своя панель",
    "plus.4": "Нативно, без браузерной оболочки",
    "plus.5": "Установка в один клик",
    "plus.6": "Темы и иконки — по желанию",
    "plus.lead.k": "Идея ядра",
    "plus.lead.t": "Хаб для работы, а не для вида",
    "plus.lead.d": "Не нужно скачивать десять отдельных утилит. Устанавливаешь сфокусированные плагины — автоматизатор поиска работы, системный монитор, OS-утилиту — и они все работают вместе в одном нативном окне, каждый в своей панели.",
    "plus.lead.f1": "Изолированные панели плагинов",
    "plus.lead.f2": "Нативное Rust-ядро",
    "plus.lead.f3": "Один .exe, без инсталляторов",
    "plus.mkt.k": "Маркетплейс",
    "plus.mkt.t": "Устанавливай реальные инструменты в один клик",
    "plus.mkt.d": "Публичный каталог группирует плагины по ОС и категории. Один клик — и они ставятся в раздел, который ты определил. Без распаковки архивов, без настройки рантайма, без возни с зависимостями.",
    "plus.themes.k": "Темы",
    "plus.themes.t": "Сделай под себя — если хочешь",
    "plus.themes.d": "Двадцать палитр по 12 цветов перекрашивают весь хаб при переключении. Это финишная штриховка, а не обязательное условие — хаб работает из коробки.",
    "plus.icons.k": "Иконки",
    "plus.icons.t": "Восемь паков + свои",
    "plus.icons.d": "Kubai (анимированный), Lottie, Phosphor, Lucide, Tabler, Heroicons, Material — или заведи свой набор.",
    "plus.chrome.k": "Окно",
    "plus.chrome.t": "Нативное окно, которое чувствуется",
    "plus.chrome.d": "Управление в стиле Mac, перетаскивание, resize за 4 уголка и меню по ПКМ, управляющее реальным окном ОС. Поскольку нативно — остаётся быстрым.",
    "plus.import.k": "Кастомизация",
    "plus.import.t": "Ваши шрифты, иконки и фоны",
    "plus.import.d": "Импортируйте свои шрифты, наборы иконок и фоны (изображение/видео/градиент). Чисто опционально — суть в том, что делают плагины, а не в том, как выглядит окно.",

    "feat.eyebrow": "Что делают плагины",
    "feat.title": "Реальные инструменты,<br />а не просто оболочка.",
    "feat.win.k": "Нативное ядро",
    "feat.win.t": "Окно, которое остаётся быстрым",
    "feat.win.d": "Управление в стиле Mac, перетаскивание, resize за 4 уголка, меню по ПКМ, управляющее реальным окном ОС. Поскольку нативное Rust — никогда не тормозит, сколько бы плагинов ты не подключил.",
    "feat.themes.k": "Темы",
    "feat.themes.t": "Двадцать палитр, один переключатель",
    "feat.themes.d": "Каждая — полная схема из 12 цветов, перекрашивающая весь хаб при переключении, со сбросом по карточке. Опциональный штрих.",
    "feat.icons.k": "Иконки",
    "feat.icons.t": "Восемь паков, Kubai по умолчанию",
    "feat.icons.d": "Kubai (анимированный), Lottie, Phosphor, Lucide, Tabler, Heroicons, Material — и свои.",
    "feat.bg.k": "Фон",
    "feat.bg.t": "Изображение · видео · градиент",
    "feat.bg.d": "Рабочий слайдер прозрачности без артефактов размытия на медиа. Чисто косметическое.",
    "feat.import.k": "Импорт",
    "feat.import.t": "Ваши шрифты и иконки",
    "feat.import.d": "Заведите свой набор шрифтов и иконок — и они мгновенно оживят весь хаб. Опционально.",
    "feat.mkt.k": "Маркетплейс",
    "feat.mkt.t": "Где живёт настоящая ценность",
    "feat.mkt.d": "Смысл хаба — в том, что в него ставят. Плагины автоматически группируются по ОС и категории — Утилиты, Виджеты, Система, OS Tools — и каждый инструмент попадает в свой раздел.",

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
