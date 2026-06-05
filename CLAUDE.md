# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Personal portfolio of Michael Fleitas — a single-page static site in **vanilla HTML/CSS/JS, no framework and no build step**. Bilingual (ES/EN), dark mode by default, responsive, accessibility-conscious. Four files do everything: `index.html`, `styles.css`, `script.js`, plus `assets/profile.jpg`.

## Running locally

No build, no install. Open `index.html` directly, or serve the folder for cleaner URLs:

```powershell
python -m http.server 8080   # then open http://localhost:8080
```

There are no tests, linters, or package manager.

## Architecture & conventions

Three cross-cutting mechanisms in `script.js` drive the whole page. Edit HTML with them in mind:

- **Bilingual text (`data-es` / `data-en`)** — Any user-visible string lives in *both* attributes on its element; `applyLang()` swaps `textContent` from the active attribute and persists the choice in `localStorage` (`mf-lang`, default `es`). When adding or editing any copy, you MUST update both `data-es` and `data-en` or the text will vanish on language toggle. The visible fallback text inside the tag should match `data-es`.

- **Theming (`data-theme` on `<html>`)** — All colors are CSS custom properties defined under `:root`/`[data-theme="dark"]` (default) and `[data-theme="light"]` in `styles.css`. Never hardcode a color; add or reuse a variable. Theme persists in `localStorage` (`mf-theme`, default `dark`). The accent is cobalt: `--accent` (lighter, for text on dark bg) and `--accent-strong: #0047AB` (solid buttons).

- **Scroll-reveal (`.reveal` → `.is-visible`)** — Sections fade in via `IntersectionObserver`. Add the `reveal` class to new sections to match the pattern; it auto-degrades to visible when `prefers-reduced-motion` is set or `IntersectionObserver` is unavailable.

Layout: mobile-first single column; a sticky two-column sidebar+content grid kicks in at `min-width: 1080px`. Sections are numbered `01.`–`06.` via `.section__num` spans.

Accessibility is intentional throughout — skip link, `aria-label`s, focus management on anchor clicks (`script.js` moves focus to scroll targets), `prefers-reduced-motion` handling. Preserve these when editing.

## Known placeholders to wire up

- **CV button** (`index.html`, Contacto section): currently `href="#"` with class `is-disabled`. To activate, point `href` at the CV file and remove `is-disabled`.
- **LinkedIn slug** is assumed to be `michael-fleitas` (sidebar + contact). Verify before relying on it.
- **`og:image`** points at `assets/profile.jpg`; a dedicated 1200×630 image would render better when shared.
