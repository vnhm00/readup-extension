# Readup — Design System

A calm, literary design system for **Readup**, a browser extension that helps language learners read online articles in a language they're learning. Learners adjust an article's difficulty and look up words inline as they read.

This is an MVP: **no login, no account, no persistent data**. Everything is session-scoped.

> **Sources.** This system was built from a written product brief (no existing codebase or Figma was attached). There is therefore no external source of truth to reconcile against — the brief *is* the spec. If a codebase or Figma file exists, link it here so future contributors can cross-reference.

---

## Product personality

Readup is a **reading tool**, not a language-learning app. It should feel like a refined e-reader or a quiet notebook — never a productivity dashboard, never gamified.

**Mood:** calm, focused, literary, trustworthy. A learner is concentrating on something difficult; the UI supports that concentration instead of competing with it.

**Mood references (not for copying):** Readwise Reader, Matter, Instapaper, iA Writer — generous whitespace, restrained color, excellent typography, zero decoration.

**Hard avoids:** gamification, streaks, badges, bright colors, gradients, heavy shadows, illustrations, decorative icons — anything playful or energetic.

---

## Content fundamentals — how copy is written

- **Voice: warm, plain, second person.** We speak as a quiet helper. "We'll read the article and let you adjust its difficulty." "We" = the tool; "you" = the learner.
- **Sentence case everywhere.** Headings, buttons, labels — all sentence case except button labels that read as titles ("Analyze Article"). No ALL-CAPS shouting; the only uppercase is the tiny `label.sm` micro-label, used sparingly for metadata.
- **Short and concrete.** One idea per line. Descriptions are a single line: "Original — written for native speakers." Errors state what happened and what to do, never blame the user: "We couldn't read this article. It may be behind a paywall or use an unsupported format."
- **Reassuring about limits.** Session-only data is framed gently: "Word list clears when you close this tab." Boundary states explain *why*: "Can't simplify further without losing meaning."
- **No jargon, no CEFR levels.** Difficulty is "Original / Easier 1 / Easier 2 / Easier 3" — never "B2", never "intermediate".
- **Punctuation:** em-dash for level descriptions and the toast ("Saved — ubiquitous"); ellipsis (…) for in-progress states ("Reading article…").
- **Emoji:** essentially none. The **one** exception is a country flag inside the language `Badge` ("🇫🇷 French article"). No other emoji anywhere.

---

## Visual foundations

**Palette.** Warm-paper neutrals (a touch of brown in every gray) with a single **sage-green accent** and a **brick-red** reserved for errors. The green reads literary and library-like and stays clearly distinct from the error red. No second accent, no gradients, no color used decoratively.

**Light vs dark.** Light mode is warm paper (`#FBFAF7`) under warm near-black ink (`#24211C`). Dark mode is a **warm dim reading room** — base `#1C1B19`, never OLED black, never high-contrast — with a lighter sage so the accent still reads.

**Typography.** A single typeface, **Inter** (loaded from Google Fonts). The scale is deliberately small and dense for the 320px panel (`heading.lg` 16px down to `label.sm` 11px), with two larger sizes reserved for the inline reading popup (`popup.body` 15px, `popup.term` 16px) because that content is read *while* reading. Weights: 400 / 500 / 600 only.

**Spacing.** Base-4 scale (4 → 48). Panel internal padding is 16–20px on all sides. Generous vertical breathing room around the difficulty scale — it should own ≥50% of the panel.

**Radius.** Three steps: `sm` 6px (buttons, tags), `md` 10px (panels, cards, inputs), `lg` 14px (popups, tooltips). Rounded but not bubbly — a note app, not a chat bubble.

**Elevation.** Exactly two shadows. `shadow.sm` lifts the inline popup off the article; `shadow.md` separates the panel from the page. Nothing inside the panel casts a shadow — internal hierarchy is built with borders and surface tints only.

**Borders.** Hairline 1px dividers in warm paper grays (`border.default` / `border.subtle`). Borders, not shadows, do most of the structural work.

**Backgrounds.** Flat. No images, no textures, no gradients, no blur. The article page sits on near-white paper; the panel on `surface.default`; cards/inputs step up to `surface.subtle`.

**Cards.** Surface-subtle fill, 1px subtle border, `radius.md`, no shadow. Quiet containers.

**Motion.** Restrained and functional. Color/opacity transitions ~150ms ease; the active-press scale is a subtle 0.98. Loading is calm — a single sliding progress sliver (~1.2–1.3s ease-in-out loop) and sequenced status text, **never** a spinner. The article dims to ~40% (`overlay.article`) over 400ms while rewriting. No bounces, no infinite decorative loops on content.

**Hover / press.**
- Primary button: background darkens to `accent.hover`.
- Secondary/ghost: fills to `surface.subtle` (hover) / `accent.subtle` (active).
- Text links: underline appears on hover, color shifts to `accent.hover`.
- Press: 0.98 scale on buttons.

**Selection.** `::selection` uses `accent.subtle`. The looked-up word in an article is marked with an `accent.subtle` highlight and a thin sage underline.

**Layout rules (hard constraints).**
- Panel: **320px fixed**, full viewport height, docked right, `shadow.md` + left border.
- Inline popup: **max 280px**, floats over the article anchored to the selection, with a small pointer.
- Toast: positioned so it never covers the difficulty scale (docked to the panel's bottom inset).

---

## Iconography

- **Style:** thin, rounded, **stroke** icons — 1.6–2.2px stroke, round caps and joins, drawn on a 24×24 grid, rendered at 14–18px in UI. They use `currentColor` so they inherit text color. This matches the calm, literary tone (think Lucide / Feather weight).
- **No icon font, no sprite, no PNG icons.** Icons are inline SVG, hand-placed where genuinely useful (back, theme, clock, alert, save ↗, the saved-terms bookmark). Decorative icons are avoided per the brand's "zero decoration" rule.
- **Substitution note:** icons here are drawn inline in the Feather/Lucide idiom rather than pulled from a library. If you adopt an icon set, **Lucide** (CDN, 1.5–2px stroke) is the closest match — swap inline SVGs for Lucide and keep the stroke weight.
- **Logo mark:** a capital-R lettermark with an upward arrow knocked out of the stem (`assets/logo.svg`), monochrome, `currentColor`. Legible at 16/32/48px. Used in the panel header and as the toolbar extension icon (gray = inactive, sage = active, sage + pulsing dot = processing).
- **Emoji:** only the language-flag emoji inside `Badge`. Nowhere else.

---

## Index / manifest

**Root**
- `styles.css` — the entry point consumers link. `@import`s only.
- `readme.md` — this file.
- `SKILL.md` — Agent-Skills-compatible entry point.

**`tokens/`** — `fonts.css`, `colors.css` (light + dark), `typography.css`, `spacing.css`, `radius.css`, `shadow.css`.

**`assets/`** — `logo.svg` (R lettermark with knocked-out arrow, currentColor).

**`guidelines/`** — foundation specimen cards: `logo`, `colors-surfaces`, `colors-text`, `colors-accent`, `colors-dark`, `type-scale`, `spacing`, `radius-shadow`.

**`components/`** — reusable primitives (each: `.jsx` + `.d.ts` + `.prompt.md`, one `@dsCard` HTML per folder):
- `core/` — **Button**, **TextLink**, **Badge**
- `feedback/` — **Toast**, **ErrorBlock**, **EmptyState**
- `reader/` — **DifficultyScale** (the core control), **InlineHelpPopup**

**`ui_kits/extension/`** — the full interactive extension (the canonical build, mirrored by the standalone `Readup - Hi-Fi Prototype.html` at the project root): a faux French article + 320px panel docked right. Click **Analyze Article** → calm sliding-progress loading → the **DifficultyScale**. Click a stop to *preview* one paragraph; **Rewrite full article** commits and dims the article ~40%, then shows "Applied ✓" + "Restore original" (top-right of the Reading level row). Select the highlighted word to look it up — before analysis the popup offers to analyze, shows an in-place **progress bar**, then reveals the explanation; **Save term** drops it into the **Saved terms** list shown **inline** beneath the scale (no extra navigation). Toggle light/dark in the header; open **Tweaks** for accent / reading size / column width / difficulty behavior; use the bottom-left **States** strip to reach error and toolbar-icon states.

**Components are reached at runtime via** `window.NewsDecoderDesignSystem_53d83a` after loading `_ds_bundle.js` (auto-generated). _Note: this runtime namespace retains the project's original codename (“NewsDecoder”) as a stable internal identifier — it is not user-facing and intentionally unchanged by the rename to Readup._
