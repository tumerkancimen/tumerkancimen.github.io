---
version: alpha
name: "Tümerkan Çimen — Obsidian Walnut & Burnished Amber"
description: "Editorial and scholarly Arabic/Turkish design system uniting dark Obsidian Walnut surfaces, Burnished Wadi Rum Amber accents, warm Sandstone Parchment light mode, and multi-script EB Garamond + Hanken Grotesk + Amiri typography."
colors:
  primary: "#E3A15B"
  primary-bright: "#F2C083"
  on-primary: "#1A1008"
  background: "#0C0906"
  background-deep: "#090604"
  surface: "#17100B"
  on-surface: "#F8F2E8"
  on-surface-muted: "#CEC5BA"
  border-subtle: "#2A231E"
  border-gold: "#6C4D2D"
  success: "#7FCB95"
  error: "#F08A7E"
  light:
    primary: "#8F5216"
    primary-bright: "#74400E"
    on-primary: "#FFF9EF"
    background: "#F7F1E6"
    surface: "#FFFBF3"
    on-surface: "#2B1D12"
    bar-bg: "#24180E"
    success: "#1F6B3C"
    error: "#A3301F"
typography:
  display-hero:
    fontFamily: "EB Garamond"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 0.9
    letterSpacing: -0.035em
  heading-tool:
    fontFamily: "EB Garamond"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.015em
  arabic-spotlight:
    fontFamily: "Amiri"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: 0em
  body-ui:
    fontFamily: "Hanken Grotesk"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0em
  label-ui:
    fontFamily: "Hanken Grotesk"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.01em
  eyebrow:
    fontFamily: "Hanken Grotesk"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.28em
rounded:
  btn: 7px
  sm: 8px
  control: 10px
  md: 12px
  lg: 14px
  spotlight: 16px
  card-feature: 18px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter-editorial: 28px
motion:
  fast:
    duration: 150ms
    timingFunction: ease
  interactive:
    duration: 250ms
    timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
  sheet:
    duration: 280ms
    timingFunction: "cubic-bezier(0.32, 0.72, 0, 1)"
  nav:
    duration: 350ms
    timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.btn}"
    padding: 13px
    height: 44px
  button-primary-hover:
    backgroundColor: "{colors.primary-bright}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.btn}"
  button-primary-light:
    backgroundColor: "{colors.light.primary}"
    textColor: "{colors.light.on-primary}"
    rounded: "{rounded.btn}"
  button-primary-light-hover:
    backgroundColor: "{colors.light.primary-bright}"
    textColor: "{colors.light.on-primary}"
    rounded: "{rounded.btn}"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.btn}"
    padding: 13px
    height: 44px
  brandbar-dark:
    backgroundColor: "{colors.background-deep}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-ui}"
    padding: 10px
  brandbar-light-anchor:
    backgroundColor: "{colors.light.bar-bg}"
    textColor: "{colors.light.on-primary}"
    padding: 10px
  card-tool:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-ui}"
    rounded: "{rounded.spotlight}"
    padding: 24px
  card-tool-light:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.spotlight}"
    padding: 24px
  canvas-dark:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-surface-muted}"
  canvas-light:
    backgroundColor: "{colors.light.background}"
    textColor: "{colors.light.on-surface}"
  badge-success-dark:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.success}"
    rounded: "{rounded.sm}"
    padding: 6px
  badge-error-dark:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.error}"
    rounded: "{rounded.sm}"
    padding: 6px
  badge-success-light:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.success}"
    rounded: "{rounded.sm}"
    padding: 6px
  badge-error-light:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.error}"
    rounded: "{rounded.sm}"
    padding: 6px
  input-search:
    backgroundColor: "{colors.border-subtle}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-ui}"
    rounded: "{rounded.control}"
    padding: 12px
    height: 44px
  spotlight-arabic:
    backgroundColor: "{colors.border-gold}"
    textColor: "{colors.on-surface}"
    typography: "{typography.arabic-spotlight}"
    rounded: "{rounded.spotlight}"
    padding: 24px
---

# Design System: Tümerkan Çimen & Aibic Araçları

*Extracted directly from the production source (`tumerkancimen/tumerkancimen.github.io`: `assets/tc-walnut.css`, `assets/style.css`, `assets/aibic-tool.css`, `assets/amiri.css`).*

## Overview

The Tümerkan Çimen visual identity bridges classical Arabic philology with contemporary editorial software craft. Its mood is warm, scholarly, and nocturnal—like reading an illuminated manuscript or walnut-bound lexicon by amber lamplight, never a cold clinical SaaS template. Across the personal portfolio (`tumerkancimen.com`) and the Aibic Arabic/academic tool suite (Belâgat, Lehçe, Harita, YDS Arapça, İ'râb Motoru, Ta'rîfât, Aruz, Binbir Kelime), the canonical **Walnut (`tc-walnut.css`)** system keeps every page unified.

Two deliberate modes serve different reading postures: **Obsidian Walnut** (dark-first default) delivers cinematic depth on editorial pages and calm focus inside dense linguistic tools, while **Warm Sandstone Parchment** (`html[data-theme="light"]`) shifts the canvas to soft paper ivory for daylight study without abandoning the walnut-amber family. Crucially, photographic hero scenes (`.film`, `.hero`, `.scene-soz`, `.on-ph`) and the top navigation brandbar remain anchored in dark walnut even in light mode so foreground ink over photography never loses legibility.

## Colors

The palette avoids generic cool slates and neon glows in favor of roasted organic browns, warm limestone creams, and burnished amber accents.

### Dark Foundation (Default — Obsidian Walnut)
- **Obsidian Walnut (`#0C0906`):** Primary page canvas (`--bg`), warmed on tool pages by a subtle top-left radial amber glow (`rgba(227, 161, 91, 0.10)`).
- **Deep Espresso (`#090604`):** Top brandbar (`--bar-bg`) and deep photographic backdrops (`--bg-deep`).
- **Roasted Walnut (`#17100B`):** Elevated cards, tool panels, and bottom sheets (`--paper`, `--surface`).
- **Sandstone Parchment (`#F8F2E8`):** Primary ink (`--ink`), paired with translucent soft (`92%`) and muted (`80%`, `#CEC5BA` equivalent) tiers for secondary metadata.
- **Burnished Wadi Rum Amber (`#E3A15B`):** Sole primary accent (`--accent`, `--gold`) for active tabs, primary CTAs, focus rings, and links; pairs with **Dark Walnut Ink (`#1A1008`)** for WCAG AAA button legibility.
- **Warm Gold Highlight (`#F2C083`):** Hover states, Arabic spotlight verses (`.tool-spotlight-ar`), and active pressed pills (`--gold-bright`).
- **Hairline Borders:** Translucent cream strokes (`rgba(243, 233, 219, 0.13)` default, `0.24` strong) and gold-tinted frame highlights (`rgba(227, 161, 91, 0.45)`).

### Light Foundation (`html[data-theme="light"]` — Warm Parchment)
- **Warm Limestone Parchment (`#F7F1E6`):** Light page canvas (`--bg`), with `#EFE6D6` (`--bg-deep`) for recessed areas.
- **Ivory Paper (`#FFFBF3`):** Cards and interactive surfaces (`--paper`), shifting to `#F3EADB` on hover.
- **Dark Roast Ink (`#2B1D12`):** High-contrast body and heading text (`90%` soft, `74%` muted).
- **Toasted Umber (`#8F5216`) & Deep Amber (`#74400E`):** Accessible light-mode primary accents paired with **Cream White (`#FFF9EF`)** button ink (`> 6:1` contrast).
- **Dark Walnut Bar (`#24180E`):** Top brandbar anchor preserved in light mode for consistent cross-tool orientation.

### Functional & Categorical States
- **Success / Correct:** Sage Emerald (`#7FCB95` dark / `#1F6B3C` light) with `11%–14%` tinted soft backgrounds.
- **Error / Wrong:** Muted Terracotta (`#F08A7E` dark / `#A3301F` light) with `10%–14%` tinted soft backgrounds.
- **Data & Map Series (`--p0`–`--p5` & Harita):** Six calibrated categorical hues (`#8fb8f5`, `#ebb178`, `#72d9a8`, `#e6c86e`, `#f29883`, `#b5a7f2` in dark mode; deeper academic inks `#1a3d6b`, `#9a521f`, `#0f5c43`, `#7d5e10`, `#9e3529`, `#4a3b8c` in light mode) plus map land/sea (`#1e150e`/`#0a0705` dark; `#FBF5E9`/`#E4DCCB` light) and poet (`--poet`) vs. scholar (`--scholar`) markers.

## Typography

All primary typefaces are **self-hosted WOFF2** with `font-display: swap` and explicit Latin/Latin-Extended/Arabic `unicode-range` subsetting (SIL OFL).

- **Display & Editorial Serif — `EB Garamond` (`400–800`, normal & italic):** Carries hero headlines (`clamp(54px, 8vw, 112px)`, `line-height: 0.88`, `letter-spacing: -0.035em`), tool page `<h1>` titles (`clamp(1.8rem, 4.2vw, 2.9rem)`, weight `600`, `text-wrap: balance`), and long-form essays. Headings remain strictly upright and single-colored (`h1 em`, `.hero-title em`, `.section-heading em` strip italic/color overrides).
- **UI & Interface Sans — `Hanken Grotesk` (`100–900` variable):** Governs body copy (`16px`, weight `450`, `line-height: 1.65`), navigation, buttons (`14px`, weight `500–600`), filters, and metadata. Tool descriptions are capped at `64ch` with `text-wrap: pretty`.
- **Classical Arabic (RTL) — `Amiri` (`400`, `700`) + `Noto Naskh Arabic` (`400–600`):** Applied to `.ar` and `.tool-spotlight-ar` with `direction: rtl`, `font-feature-settings: "liga", "calt", "mark", "mkmk"`, and `text-rendering: optimizeLegibility`. Arabic never inherits negative Latin tracking (`letter-spacing: 0`) and always gets generous vertical room for vocalization (*hareke*): `1.55` on `html[lang="ar"]` headings, `1.6` on display Arabic, `1.75` on spotlight verses, and `1.9` on Arabic body prose.
- **Persian Fallback (`lang="fa"`):** Automatically switches `--ui` and `--serif` to `Vazirmatn` before `Noto Naskh Arabic` / `Amiri`.

## Layout

The layout pairs generous editorial framing with compact, immediately usable tool headers (explicitly rejecting marketing hero banners inside study tools: `.hs`, `.hero-stats`, `.orn` are disabled).

- **Container Widths:** `1240px` editorial shell (`28px` horizontal gutters), `1180px` Aibic tool container (`16px` gutters), `920px` article layout, and `700px` single-column prose.
- **Responsive Breakpoints:**
  - `<= 1200px`: Reveals mobile theme toggle inside the floating editorial nav.
  - `<= 960px` / `<= 980px`: Seven cross-tool `.eco-links` collapse into a single `Menü` button opening a bottom sheet; split editorial columns stack.
  - `<= 768px` / `<= 760px`: Desktop sticky `.tabs-bar` hides in favor of a fixed mobile bottom navigation bar (`.aibic-bnav`, `48px` tab height + `env(safe-area-inset-bottom)`), filter controls move into a swipeable bottom sheet, and `.inp` inputs expand to `100%` width.
  - `<= 480px` / `<= 350px`: Tightens nav spacing and hides the brand mark/label text on ultra-narrow viewports so logo, theme, language, and menu stay on one line.
- **Touch & Mobile Safety (`@media (pointer: coarse)`):** Enforces `min-height: 44px` on primary controls (`.theme-btn`, `.aibic-menu-btn`, `.pill-btn`, `.inp`, `.aibic-sheet-x`), `40px` minimum on compact icon buttons, and `font-size: 16px` on all text inputs so iOS Safari never auto-zooms on focus.

## Elevation & Depth

Depth is restrained and atmospheric rather than drop-shadow heavy:
- **Editorial Layer:** Fixed floating glass navigation (`.nav-shell`) uses `backdrop-filter: blur(20px) saturate(130%)` over semi-transparent walnut (`rgba(14, 10, 7, 0.56)` resting, `0.82` scrolled) with a delicate `1px` top inner highlight (`inset 0 1px 0 rgba(255, 240, 220, 0.10)`). A global fixed SVG fractal noise overlay (`opacity: 0.032`, `pointer-events: none`) adds subtle analog print grain.
- **Tool Layer:** Study cards (`.g-card`, `.cat-row`, `.word`, `details.bel-group`) stay flat (`box-shadow: none`) and rely on `1px` hairline borders (`--border`) and subtle background tints to avoid visual clutter during long reading sessions.
- **Modals & Sheets:** Bottom sheets (`.aibic-sheet-panel`) sit over a `48%` dark scrim with `overscroll-behavior: contain` and a centered `42px x 4px` drag grip.

## Shapes

Corners follow a disciplined, tactile geometric ladder rather than oversized bubbly pills:
- **Interactive Actions & Nav Shell (`7px`):** `.btn-primary`, `.btn-ghost`, `.nav-cta`, `.pill-tag`, `.work-badge`, `.nav-shell`, `.theme-btn`.
- **Tool Controls (`10px`):** `.tool-tab`, `.pill-btn`, `.inp`, `.aibic-primary-btn` (overridden uniformly in `tc-walnut.css`).
- **Cards & Containers (`12px`–`18px`):** Standard cards `12px–14px`, Arabic spotlight showcase (`.tool-spotlight`) `16px`, bottom sheet top corners `16px 16px 0 0`, hero feature card (`.aibic-card`) `18px`.
- **Circular (`50%` / `9999px`):** Reserved strictly for the `.nav-mark` emblem (`32px`), inline separator dots (`4px`), and keyboard `.skip-link`.

## Motion & Micro-interaction

Motion prioritizes crisp physical responsiveness inspired by native tactile UI:
- **Signature Easing:** `--ease: cubic-bezier(0.22, 1, 0.36, 1)` for hovers, theme switches, and nav transitions (`250ms–350ms`); Apple-like deceleration `cubic-bezier(0.32, 0.72, 0, 1)` (`280ms`) for bottom sheets.
- **Instant Press Feedback:** All interactive buttons and links set `touch-action: manipulation`, strip `-webkit-tap-highlight-color`, and respond on `:active` with `scale: 0.98; filter: brightness(1.12)`.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` collapses all animations/transitions to `0.01ms` and disables active scaling and scroll-driven `.scroll-fx` transforms.

## Voice & Content Strategy

- **Language & Tone:** Clear, grounded Turkish (with Arabic and English parallel pages where applicable) and classical Arabic primary texts. Avoid decorative marketing fluff, fake telemetry, or unnecessary `ALL CAPS` micro-labels inside tools (`.tool-spotlight-label` and category tags intentionally use sentence case with `text-transform: none`).
- **Content-First Hierarchy:** In linguistic tools, the **Arabic spotlight verse or word (`.tool-spotlight-ar`)** is always the first visual anchor after the compact 1-line title + 1-sentence subtitle.

## Components

- **Top Brandbar (`.brandbar`):** Always dark (`#090604` dark / `#24180E` light), `1180px` inner container, brand logo + title on start, transparent borderless cross-tool `.eco-links` + `.theme-btn` on end, collapsing into `.aibic-menu-btn` below `960px`.
- **Primary & Ghost Buttons (`.btn-primary`, `.aibic-primary-btn`, `.btn-ghost`):** `7px–10px` radius, solid amber fill with dark walnut text for primary actions; translucent walnut fill with hairline cream border for ghost actions.
- **Tool Tabs (`.tool-tab`) & Filter Pills (`.pill-btn`):** Borderless/transparent when inactive, subtle warm surface hover, solid `--accent` fill when selected (`aria-selected="true"`), or tinted `--accent-soft` + `--accent` border when toggled (`aria-pressed="true"`).
- **Arabic Spotlight Card (`.tool-spotlight`):** Full-border gold frame (`--border-gold`), `16px` radius, diagonal gradient mixing `var(--paper)` with `13%` `var(--gold)`, featuring oversized RTL `Amiri` text in `--gold-bright`.
- **Search & Filter Inputs (`.inp`):** `10px` radius, `38px` desktop / `44px` touch height, `min-width: 300px` inside desktop toolbars, `16px` font on touch devices, amber focus border.
- **Mobile Bottom Navigation (`.aibic-bnav`) & Bottom Sheet (`.aibic-sheet`):** Fixed bottom tab bar below `768px` with `48px` targets and safe-area padding; swipeable sheet with `42px` grip indicator and sticky header.
- **Accessibility Primitives:** Hidden `.skip-link` revealed on `:focus-visible`, `2px` accent `focus-visible` outlines with `2–3px` offset across all interactive elements.

## Do's and Don'ts

### Do's
- **Do** load `assets/tc-walnut.css` as the canonical token layer for every new Aibic tool or page so dark/light themes, typography, and touch targets stay synchronized automatically.
- **Do** keep dark surfaces (`#0C0906` / `#24180E`) behind photographic scenes and the top brandbar even when `data-theme="light"` is active.
- **Do** use full `1px` frames (`--border-gold`) instead of thick decorative left accent bars on callouts and examples.
- **Do** give vocalized Arabic text (`Amiri` / `Noto Naskh Arabic`) `direction: rtl`, `letter-spacing: 0`, and `line-height >= 1.55` so diacritics (*hareke*) never clip.
- **Do** maintain `>= 44px` touch targets and `16px` input font size under `@media (pointer: coarse)`.

### Don'ts
- **Don't** add marketing hero banners, decorative stat strips, or oval image ornaments to tool pages—open straight into the compact title, Arabic spotlight, and live workspace.
- **Don't** style `<em>` inside headings with italic or accent color splits; keep headings upright and uniform in color.
- **Don't** stack heavy drop shadows onto flat study cards (`.g-card`, `.word`, `.cat-row`) or introduce cold blue/purple neon accents that clash with the walnut-amber palette.
- **Don't** drop `prefers-reduced-motion: reduce` handling or keyboard `:focus-visible` outlines.
