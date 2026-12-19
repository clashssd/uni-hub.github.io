# Uni-Hub — Official Site

GitHub Pages site for [Uni-Hub](https://github.com/clashssd/uni-hub), a Windows desktop plugin hub built with Tauri 2 + Rust.

- Live site: https://clashssd.github.io/uni-hub.github.io/
- Deployed automatically from the `main` branch root via GitHub Pages.

## What this is

A single-page site that mirrors the app's visual language (OLED dark theme, `#e94560` accent, glass panels, Plus Jakarta Sans + JetBrains Mono) and covers:

- **Features** — themes, icon packs, custom fonts/icons, backgrounds, window chrome
- **Themes** — curated palette swatches
- **Platform** — isolated plugin panels, each in its own process with its own port
- **Marketplace explorer** — live catalog of published Uni-Hub plugins with OS / category filters and search
- **Docs** — how to build from source and how plugin manifests work
- **Get** — Uni-Hub download CTA and public catalog links

## Plugin catalog

The marketplace explorer is driven by the `CATALOG` array in `main.js` and supports per-plugin translations (`i18n` key prefix). It currently lists:

| Plugin | Version | Category | Public repo | Description |
| --- | --- | --- | --- | --- |
| Search Work | 0.1.0 | Utilities | [search-work-plugin](https://github.com/clashssd/search-work-plugin) | AI job search, resume vault and local career automation (Python source). |
| WinCustomizer | 0.1.1 | Utilities | [win-customizer-plugin](https://github.com/clashssd/win-customizer-plugin) | Native Windows customization manager with its own extension marketplace and bundled Music Widget (hash-pinned binaries, private source). |

WinCustomizer ships with the **Music Widget** extension — a frameless desktop music widget with 4 skins, 5 audio visualizers, custom covers, local track search, accent color, transparency, free resizing and a compact mini bar. Extensions are installed from WinCustomizer's own catalog: https://github.com/clashssd/wincustomizer-catalog

The Uni-Hub hub catalog lives in [uni-hub-catalog](https://github.com/clashssd/uni-hub-catalog).

## Layout

```
.
├── index.html      # page markup, SVG sprite, EN/RU static copy hooks
├── main.js         # interactions, theme preview, demo, CATALOG + marketplace explorer
├── i18n.js         # English and Russian dictionaries (window.i18nT / i18nSetLang)
├── styles.css      # all site styles
├── assets/         # logo, screenshots, plugin icons
└── badges/         # generated shields
```

## Local preview

Open `index.html` directly, or serve the folder:

```powershell
python -m http.server 8080
```

Then open http://127.0.0.1:8080/.

## Author

- GitHub: [clashssd](https://github.com/clashssd)
- Discord: `clushssd`
