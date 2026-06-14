# Readup — Claude Design Prompt

---

## What You Are Designing

**Readup** is a browser extension that helps language learners read online articles in a language they are learning. It lets learners make any article easier to read by adjusting its difficulty, and look up words inline as they read.

This is an MVP with no login, no account, and no persistent data.

You are designing:
1. **First:** A complete design system — color tokens, typography scale, spacing, and reusable component primitives — for both light and dark mode.
2. **Then:** Every screen, state, and interaction of the extension, applied consistently to that design system.

---

## Product Personality

This is a **reading tool**, not a language learning app. It should feel like a refined e-reader or a quiet notebook — not a productivity dashboard, not a gamified app.

**The mood:** Calm, focused, literary, trustworthy. A learner is trying to concentrate on reading something difficult. The extension should support that concentration, not compete with it.

**Reference products for mood (not for copying their UI):** Readwise Reader, Matter, Instapaper, iA Writer. All share: generous whitespace, restrained color, excellent typography, and zero decoration.

**Avoid:** Gamification, streaks, badges, bright colors, gradients, heavy shadows, illustrations, decorative icons, anything that feels playful or energetic.

---

## Part 1 — Design System

Establish the following before designing any screens. Every screen must be a consistent application of this system.

### 1.1 Color Tokens — Light Mode and Dark Mode

Define a minimal token set with semantic names. Derive all colors from a coherent palette rooted in the product's personality (calm, focused, literary). Propose the palette — do not copy the reference app colors.

Required semantic tokens:

| Token | Purpose |
|---|---|
| `surface.default` | Main background — panel, popups |
| `surface.subtle` | Slightly elevated — cards, input backgrounds |
| `surface.inverse` | Used sparingly for high-contrast elements |
| `text.primary` | Main readable text |
| `text.secondary` | Labels, metadata, secondary copy |
| `text.disabled` | Inactive/unavailable controls |
| `text.inverse` | Text on dark/accent surfaces |
| `border.default` | Standard dividers and outlines |
| `border.subtle` | Lighter dividers |
| `accent.default` | Primary interactive color — buttons, active state of difficulty scale, links |
| `accent.hover` | Hover state of accent elements |
| `accent.subtle` | Low-emphasis accent backgrounds (e.g. selected badge) |
| `status.error` | Error messages and icons |
| `status.error.subtle` | Error background in contained error states |
| `overlay.article` | Semi-transparent overlay for article dimming during rewrite (40% opacity) |

Show the full palette swatch for both light and dark mode.

### 1.2 Typography Scale

Use a single typeface — Inter or a system-ui stack. Define a named scale:

| Name | Size | Weight | Line-height | Usage |
|---|---|---|---|---|
| `heading.lg` | 15–16px | Semibold | 1.3 | Panel section headings |
| `heading.md` | 14px | Medium | 1.3 | Sub-headings, group labels |
| `body.md` | 13–14px | Regular | 1.5 | Panel body text, descriptions |
| `body.sm` | 12px | Regular | 1.4 | Secondary labels, tooltips metadata |
| `label.md` | 13px | Medium | 1.2 | Button labels, badges |
| `label.sm` | 11px | Medium | 1.2 | Micro-labels, session notes |
| `popup.body` | 15px | Regular | 1.5 | Inline Help Popup content — slightly larger for readability while reading |
| `popup.term` | 16–17px | Semibold | 1.2 | The selected term at the top of the Inline Help Popup |

### 1.3 Spacing Scale

Define a base-4 or base-8 spacing scale. Name each step. Apply these consistently to padding, gap, and margin throughout all components.

### 1.4 Border Radius

Define three named radii:
- `radius.sm` — buttons, tags
- `radius.md` — panel containers, cards
- `radius.lg` — tooltips and popups

Values should feel rounded but not bubbly. Reference: a well-designed note-taking app, not a chat bubble.

### 1.5 Elevation / Shadow

Keep shadows minimal. Define at most two levels:
- `shadow.sm` — for the Inline Help Popup (floats over article text)
- `shadow.md` — for the panel (sits over the article page)

No decorative shadows on internal panel elements.

### 1.6 Logo Mark

Design a **small icon only** — no wordmark, no lettermark. The icon sits next to the "Readup" text in the panel header and doubles as the browser toolbar extension icon.

Requirements:
- Works at 16px and 32px without losing legibility
- Monochrome first — should read clearly in a single color on both light and dark surfaces
- Reflects the product personality: reading, comprehension, clarity — not translation, not language flags, not a dictionary
- Clean geometric or minimalist style — no illustration, no detail that breaks at small sizes

Show the icon at 16px, 32px, and 48px. Show it in the accent color, in white (for dark toolbar backgrounds), and in dark gray (for light surfaces).

---

### 1.7 Core Components

Define the following reusable components, in both light and dark mode, in all relevant states:

**Button — Primary**
States: Default, Hover, Active, Disabled
Usage: "Analyze Article" CTA

**Button — Secondary / Ghost**
States: Default, Hover, Active, Disabled
Usage: "Retry", "Copy all"

**Text link**
States: Default, Hover
Usage: "Restore original", "Clear list"

**Difficulty Scale Track**
A horizontal track with 4 dot positions. **Direction: Original is on the RIGHT, Easier 3 is on the LEFT.** The learner starts at Original and moves left to simplify. The left arrow is labeled "Easier"; there is no right arrow (Original is the ceiling).

Variants:
- All positions available, Original selected (rightmost dot active)
- 1 step easier selected (second from right)
- 2 steps easier selected (second from left)
- At floor — Easier 3 selected, left arrow grayed out, tooltip on hover: "Can't simplify further without losing meaning"
- Loading / rewriting state (track visible, arrows disabled, progress shown)

**Badge**
A small pill showing the detected article language, e.g. "🇫🇷 French article". Light surface with subtle border.

**Inline Help Popup**
Two variants:
- Pre-analysis (invites user to analyze the article)
- Post-analysis (shows term, definition, example, save button)
Full design with shadow, anchored arrow indicator, rounded corners.

**Toast Notification**
Small, auto-dismissing: "Saved — [term]"

**Error State Block**
Icon + message + action button, contained within the panel. Not full-screen.

**Empty State**
For the word list when no terms have been saved.

---

## Part 2 — All Screens and States

Apply the design system to every screen below. Do not add screens that are not listed here.

---

### Screen 1 — Extension Icon: Toolbar States

The extension icon in 3 states:
- **Inactive** — gray, on non-article pages
- **Active** — colored, article detected, ready
- **Processing** — animated or visually distinct, analysis or rewrite running

Show all three at actual toolbar icon size (~16–32px) plus a zoomed version.

---

### Screen 2 — Panel: Initial State (Article Detected)

First impression when the learner opens the panel.

Content:
- App name "Readup" + small icon logo mark (see logo guidance in Part 1.7 below)
- Language badge: e.g. "🇫🇷 Looks like a French article"
- Article title or first line truncated to 2 lines (placeholder text is fine)
- Primary CTA: "Analyze Article"
- Subtext: "We'll read the article and let you adjust its difficulty"

Panel: 320px wide, viewport height, right side of browser.

---

### Screen 3 — Panel: Loading / Analysis State

Shown while the article is being read and analyzed.

Content:
- Refined loading treatment — not a spinner; something calm: pulsing bar, animated text, or a subtle progress indicator
- Status messages that update in sequence:
  1. "Reading article…"
  2. "Analyzing difficulty…"
  3. "Almost ready…"
- No cancel action

---

### Screen 4 — Panel: Difficulty Control (Main State)

The core UI. The difficulty scale is the most important element — it should occupy at least 50% of the visible panel.

Content:
- **Difficulty scale** — 4 positions left to right: `Easier 3 · Easier 2 · Easier 1 · Original`
  - Original is on the far RIGHT (the ceiling); Easier 3 is on the far LEFT (the floor)
  - Moving left = simpler. There is no right arrow — the learner can only move toward easier.
  - Left arrow labeled "Easier"
  - Current position highlighted; available steps active/clickable
  - Do not label positions as CEFR levels
- **Level description** — one line below the scale:
  - "Original — written for native speakers"
  - (adjust label for whichever step is selected)
- **Secondary controls:**
  - "Restore original" text link
  - Word list icon/tab

Show this screen in 4 sub-states:
- a) Original selected (default after analysis)
- b) Easier 1 selected
- c) Easier 2 selected
- d) Easier 3 selected

---

### Screen 5 — Panel: Rewriting State

Shown while the AI rewrites the article.

Content:
- Difficulty scale remains visible
- Loading indicator over or below the scale
- Message: "Rewriting article…"
- Arrows temporarily disabled

Note: the article text on the page dims to ~40% opacity while this runs — show this in context if possible.

---

### Screen 6 — Panel: Boundary States

Two boundary states:
- **At floor:** Easier arrow grays out. On hover: tooltip "Can't simplify further without losing meaning"
- **At ceiling (Original):** No upward arrow. On hover: tooltip "This is already the original article"

---

### Screen 7 — Inline Help Popup (On the Article Page)

Renders on the article page itself, anchored to the selected word.

**Pre-analysis variant** (user selected text before analyzing):
- Message: "Analyze article to explain this term"
- Button: "Analyze Article"

**Post-analysis variant** (user selected a word while reading):
```
ubiquitous
──────────────────────────────
Definition: present everywhere

Example: "Smartphones are now
ubiquitous in modern life."

                    [Save term ↗]
```

Show in context: floating over a paragraph of placeholder article text in English, French, or German (your choice). Show anchor pointing to the selected word.

Max width: 280px. Dismisses on click outside.

---

### Screen 8 — Analysis Prompt (Edge Case)

If the user selects text that is too long, crosses a sentence boundary, or spans paragraphs:

Small inline message: "Select a word or short phrase"

No popup, no button — just a minimal dismissible hint near the selection.

---

### Screen 9 — Panel: Word List State

Shown when user taps the word list icon/tab.

Content:
- Back arrow or tab to return to difficulty control
- Section heading: "Saved this session"
- List of saved terms: term | definition (two columns)
- Most recent at top
- Bottom actions: "Copy all" button + "Clear list" text link
- Session warning: "Word list clears when you close this tab"

Show in two sub-states:
- **Populated:** 4–6 example terms
- **Empty:** "No terms saved yet. Select a word or short phrase while reading to save it."

---

### Screen 10 — Toast Notification

"Saved — ubiquitous"

Small, bottom of panel or anchored to the article page. Auto-dismissing.

---

### Screen 11 — Error States

Each error is contained within the panel — no full-screen takeover. Show: small icon + message + action button.

Design all 5 variants:

| Error | Message | Action |
|---|---|---|
| Language undetected | "We couldn't detect the article language" | Dismiss |
| Extraction failed | "We couldn't read this article. It may be behind a paywall or use an unsupported format." | Dismiss |
| Rewrite failed | "Something went wrong. Please try again." | Retry |
| No connection | "Check your internet connection and retry." | Retry |
| Article too short | "This article is too short to adjust." | Dismiss |

---

## Part 3 — Dark Mode

Produce a dark mode version of these screens using the dark tokens from Part 1:
- Panel: Initial State
- Panel: Difficulty Control (Easier 1 selected)
- Inline Help Popup (post-analysis)
- Panel: Word List (populated)

Dark mode should feel like a dimly lit reading environment — not high-contrast black, not OLED pitch-black. Think: a warm dark reading app at night.

---

## Layout Rules (Hard Constraints)

- Panel: **320px fixed width**, full viewport height, anchored to the right side of the browser, below the browser toolbar
- Inline Help Popup: **max 280px wide**, floats over article page, anchored to selection
- Panel internal padding: **16–20px on all sides**
- The panel does not replace or modify the article page layout — it sits alongside it
- Toast: positioned without obscuring the difficulty scale

---

## Do Not Design

- Login, signup, or account screens
- Settings or preferences
- Onboarding flow
- Payment or upgrade screens
- Mobile layout
- Any screen not listed above
