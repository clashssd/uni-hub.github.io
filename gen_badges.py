#!/usr/bin/env python3
"""Generate self-hosted SVG badge files for the GitHub profile.

Each badge is a 2-rect pill (dark label + colored value) with white bold text.
These SVGs are served from the live GitHub Pages site and referenced via
<img src="https://clashssd.github.io/uni-hub.github.io/badges/NAME.svg">.
GitHub renders <img src> pointing to external SVG files correctly — only
inline <svg> in the markdown is stripped.
"""

import os

OUT = os.path.join(os.path.dirname(__file__), "badges")
os.makedirs(OUT, exist_ok=True)

# Color palette (OLED dark theme)
C = {
    "bg":      "0a0a0b",
    "label":   "1a1a1f",
    "accent":  "e94560",
    "cyan":    "22d3ee",
    "violet":  "8b5cf6",
    "red":     "e94560",
    "green":   "28c840",
    "orange":  "f97316",
    "teal":    "06b6d4",
    "blue":    "5865f2",
    "lime":    "34d399",
    "dark":    "101013",
}


def badge(label: str, value: str, color_hex: str, name: str) -> None:
    """Write a single 2-rect SVG badge to OUT/name.svg."""
    label_w = 8 + 9 * len(label)
    value_w = 8 + 9 * len(value)
    total_w = label_w + value_w
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{total_w}" height="24">
  <rect width="{total_w}" height="24" rx="12" fill="#{color_hex}"/>
  <rect width="{label_w}" height="24" rx="12" fill="#{C['label']}"/>
  <text x="{label_w // 2}" y="15.5" text-anchor="middle" fill="#f4f4f5"
        font-family="'Plus Jakarta Sans','Segoe UI',system-ui,sans-serif"
        font-size="11" font-weight="700">{label}</text>
  <text x="{label_w + value_w // 2}" y="15.5" text-anchor="middle" fill="#ffffff"
        font-family="'Plus Jakarta Sans','Segoe UI',system-ui,sans-serif"
        font-size="11" font-weight="700">{value}</text>
</svg>'''
    path = os.path.join(OUT, f"{name}.svg")
    with open(path, "w", encoding="utf-8") as f:
        f.write(svg)
    print(f"  {name:24s}  {label:12s} {value}")


print("Generating self-hosted SVG badges ->", OUT)

# ── Hero row 1: tech stack ──
badge("Tauri",   "2.x",   C["violet"], "tauri")
badge("Rust",    "2021",  C["red"],   "rust")
badge("Platform",  "Windows x64", C["green"], "platforms")

# ── Hero row 2: links ──
badge("Site",    "Live",    C["cyan"],   "site")
badge("Release", "v0.1.2",  C["red"],    "release")
badge("YouTube", "@clashssd", C["orange"],"youtube")
badge("Discord", "QP52YnSgR", C["blue"],   "discord")

# ── Featured stat chips ──
badge("Themes",    "20",    C["teal"],   "themes")
badge("Icons",     "8",     C["lime"],   "icons")
badge("Marketplace", "Live", C["orange"], "marketplace")
badge("Chrome",    "Mac",   C["violet"], "chrome")

# ── CTA row ──
badge("View Site",  "Go",    C["cyan"],   "cta_site")
badge("Download",   "v0.1.2", C["red"],  "cta_download")

# ── Repos table ──
badge("uni-hub",        "Hub",      C["dark"], "repo_hub")
badge("uni-hub-catalog","Catalog",  C["dark"], "repo_catalog")
badge("plugins",        "Registry", C["dark"], "repo_plugins")

# ── Footer ──
badge("GitHub",  "clashssd", C["dark"], "footer_github")
badge("Discord", "QP52YnSgR", C["blue"], "footer_discord")

print(f"\n{23} SVG files written.")
