# Readup — Hi-Fidelity Build Prompt (for Claude Design, in this project)

> Open a **new session inside this same project** and paste everything below the line. It tells Claude to build the high-fidelity prototype directly from the wireframe, design system, and UI kit that already live here — not from a re-description. Everything it needs is in these files; it should read them first.

---

Build a **high-fidelity, interactive prototype of Readup** (the browser extension for language learners) as a single self-contained HTML file. Do **not** invent a new visual language — reproduce the one already defined in this project at full fidelity. Read these files first, then build:

## Read before building
- **`wireframes/Readup Wireframes.html`** — the source of truth for layout, every screen, and every state. The hi-fi must cover the same inventory, group for group (G1 detection/analysis → G7 errors). Treat each wireframe panel as the spec for the matching hi-fi panel.
- **`SKILL.md`** + **`readme.md`** — brand, personality, voice, and the product rules (no login / no persistence / session-scoped, "Original → Easier 1/2/3" wording, no CEFR, no gamification).
- **`styles.css`** and **`tokens/`** (`colors.css`, `typography.css`, `spacing.css`, `radius.css`, `shadow.css`, `fonts.css`) — the actual design tokens. Use these custom properties directly; do not hardcode new colors, sizes, or shadows.
- **`components/`** — the real components, each with a `.d.ts` (API) and `.prompt.md` (intent/usage): `core/` Button, Badge, TextLink · `reader/` **DifficultyScale**, InlineHelpPopup · `feedback/` Toast, EmptyState, ErrorBlock. Reuse these — load the compiled bundle and read them off the runtime namespace.
- **`ui_kits/extension/`** — the already-interactive reference build (`index.html`, `app.jsx`, `panel.jsx`, `panel-parts.jsx`, `article.jsx`): faux article page + 320px panel, the Analyze → loading → difficulty flow, and inline word lookup. This is your closest starting point — extend its fidelity and complete any missing states rather than starting blank.

## How to consume the design system
In the HTML head, load React UMD + ReactDOM UMD, then the project's `_ds_bundle.js`, then the global stylesheets (`styles.css` pulls in the tokens). Read components from the runtime namespace **`window.NewsDecoderDesignSystem_53d83a`** (that's the locked internal identifier — the product is "Readup", the namespace just keeps its original codename). The simplest path: copy `ui_kits/extension/` and build on it.

## What to deliver
A single responsive HTML file that:
- Renders the faux foreign-language article at full reading typography with the **320px panel docked right**, exactly per the wireframe.
- Makes the **core flow clickable**: detect → Analyze Article → calm sliding-progress loading (no spinner) → DifficultyScale with **preview-before-commit** (click a stop previews one paragraph; an explicit "Rewrite full article" commits and dims the article ~40%) → "Easier 1 applied ✓" + "Restore original".
- Makes an **inline word lookup** actually work: select a word → InlineHelpPopup (term · definition · italic example · Save term) → Toast "Saved —" docked at panel bottom (never covering the scale) → the word lands in the session **Saved terms** list.
- Includes **every state from the wireframe**: toolbar icon (inactive/active/processing), analysis loading sequence, all five difficulty steps, pre- and post-analysis lookup popups, the long-selection edge case, word list (populated + empty), all error states (undetected language, extraction failed, rewrite failed/retry, no connection, too short), and the two full-browser context frames (applied + open popup; rewriting + dimmed article).
- Supports **light + dark** via a header toggle, using the dark tokens already in the system (warm dim reading room, never OLED black).

Honor every constraint in the wireframe and tokens. When the wireframe and your instinct disagree, follow the wireframe. When in doubt on a visual choice, pick the quieter option — that is the Readup house style.
