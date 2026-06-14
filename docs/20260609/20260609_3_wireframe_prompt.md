# Readup — Wireframe Prompt
## Browser Extension MVP

---

## Context

The design system for Readup has already been completed. This prompt asks for **low-fidelity wireframes only** — structure, layout, and hierarchy, not visual polish.

**Do not apply color, imagery, or visual styling.** Use grayscale only: white fills, light gray (#E0E0E0) for surfaces and containers, medium gray (#A0A0A0) for secondary elements, dark gray/near-black (#1A1A1A) for text and interactive elements. Reserve a single mid-blue or teal only to indicate the currently selected state on the difficulty scale — nothing else gets color.

Wireframes serve one purpose: prove that the layout works before visual design is applied.

---

## What Readup Is

A browser extension for language learners reading articles in a foreign language. It has two surfaces:

1. **The Extension Panel** — a 320px fixed-width side panel anchored to the right of the browser. Contains all controls: article analysis, difficulty adjustment, and the saved word list.
2. **On-article elements** — small popups and prompts that float over the article text itself. The article page is never replaced or redesigned; only these overlays appear on it.

The article text is rewritten **on the original page**, not inside the panel. The panel is the control surface; the article page is the reading surface.

---

## Wireframe Style Rules

- **Grayscale only** with the single exception noted above (selected difficulty step)
- Use real copy — not "Lorem ipsum". Use the exact labels, messages, and button text specified for each screen below
- Show placeholder article text as readable but filler content (e.g. a short fake news headline and 2–3 lines of paragraph text in any language)
- Annotate every wireframe with:
  - Screen name and state name (top-left corner label)
  - Key dimensions where relevant (panel width, popup width)
  - Component labels in small callout notes where a reader might be unsure what they're looking at
- Use dashed borders to indicate hover-state tooltips or elements that only appear on interaction
- Use a subtle diagonal cross-hatch fill for disabled / grayed-out controls

---

## Global Layout Constraints

- **Panel:** 320px wide · full viewport height · right edge of browser · 16–20px internal padding on all sides
- **Inline Help Popup:** max 280px wide · floats over article page · anchored below or above selected word
- **Toast:** small, appears at the bottom of the panel, does not obscure the difficulty scale
- The panel sits **alongside** the article — it does not cover it. Show the article occupying the remaining browser width to the left of the panel wherever context frames are used.

---

## Screens to Wireframe

Produce all screens below in order. Group them as listed. For each group, show the screens side-by-side on a shared canvas row if space permits, or stacked if not. Label each group clearly.

---

### Group 1 — Extension Icon

Three toolbar icon states at 32px with a zoomed 64px version beside each:

| State | Visual treatment |
|---|---|
| **Inactive** | Gray icon — on non-article pages |
| **Active** | Dark icon or filled icon — article detected, ready |
| **Processing** | Indicate animation (e.g. dashed border + "animates" label) — analysis or rewrite running |

Annotate: "16×16 in actual toolbar / shown here at 2×"

---

### Group 2 — Article Detection & Analysis Flow

**Screen 2A — Panel: Initial State**

The first thing the learner sees when they open the panel on a detected article. No analysis has run yet.

Layout from top to bottom:
- Header row: small icon logo + "Readup" wordmark + close/collapse affordance (right-aligned)
- Language badge: "🇫🇷 Looks like a French article"
- Article preview: article headline or first line, truncated to 2 lines (use filler text)
- Primary CTA button: "Analyze Article" — full width
- Subtext below button: "We'll read the article and let you adjust its difficulty"

Annotate the header and CTA as distinct zones. Mark the CTA button as "Primary button — full width".

---

**Screen 2B — Panel: Analysis Loading State**

Shown while the article is extracted and analyzed. No cancel action.

Layout:
- Header row: same as 2A
- Loading zone (takes the space where the difficulty scale will appear):
  - A horizontal progress bar or pulsing line — label it "animated"
  - Status text cycling through: "Reading article…" / "Analyzing difficulty…" / "Almost ready…"
  - Annotate: "text updates sequentially, ~1.5s apart"

---

### Group 3 — Difficulty Control Flow

This is the core panel. The difficulty scale is the most important element — it must occupy a visually dominant portion of the panel. Lay it out so the scale area gets at least 40% of the panel height above the fold.

**Screen 3A — Difficulty Control: Original Selected**

Default state immediately after analysis completes.

Layout from top to bottom:
- Header row: icon + "Readup" + word list icon (right-aligned, tappable)
- Detected language badge (small, below header): "French article"
- Section label: "Reading level"
- **Difficulty scale** — the dominant element:
  - 4 dot positions on a horizontal track, left to right: `Easier 3 · Easier 2 · Easier 1 · Original`
  - Original (rightmost) is selected — filled dot, active
  - Left arrow "← Easier" is visible and active
  - No right arrow
  - Annotate scale width as filling panel minus padding
- Level description below scale: "Original — written for native speakers"
- Thin divider
- "Restore original" text link — small, left-aligned
- Thin divider
- Word list row: icon + "Saved terms (0)" — tappable, right-arrow affordance

Annotate: "Scale = primary interactive zone", "Original = ceiling, no further right"

---

**Screen 3B — Difficulty Control: Easier 1 Selected**

Same layout as 3A. Changes:
- Second-from-right dot is now selected
- Left arrow remains active
- Level description: "Easier 1 — simpler vocabulary, shorter sentences where helpful"
- "Restore original" link remains visible

---

**Screen 3C — Difficulty Control: Easier 2 Selected**

Same layout. Changes:
- Second-from-left dot selected
- Level description: "Easier 2 — simpler vocabulary, shorter sentences, clearer sentence order, fewer idioms"

---

**Screen 3D — Difficulty Control: Easier 3 Selected (Floor Reached)**

Same layout. Changes:
- Leftmost dot selected
- Left arrow is grayed out (cross-hatch fill) and non-interactive
- Dashed callout tooltip beside the grayed arrow: "Can't simplify further without losing meaning"
- Level description: "Easier 3 — shortest and clearest version that still preserves meaning"
- Annotate: "← arrow disabled at floor"

---

**Screen 3E — Rewriting State**

Shown while the AI rewrites the article at a new difficulty level. The scale remains visible so the learner knows what level is being applied.

Layout:
- Header row same as 3A
- Difficulty scale visible and showing the target level (e.g. Easier 1 selected)
- Left arrow grayed out (disabled during rewrite — cross-hatch)
- Below scale: thin animated progress bar — label "animated"
- Status text: "Rewriting article…"
- "Restore original" link grayed out during rewrite

Separate context note below the wireframe (not inside the panel):
> On the article page: article text dims to ~40% opacity while rewriting. Show this in the context frame (Group 6).

---

### Group 4 — On-Article Elements

These render on the article page itself, not inside the panel. Show each floating over a placeholder article paragraph.

**Screen 4A — Analysis Prompt (Pre-Analysis)**

Shown when the learner selects a word or short phrase on the article **before** clicking "Analyze Article".

Popup layout (anchored below the selection with a small pointer arrow):
- Text: "Analyze article to explain this term"
- Button: "Analyze Article"
- Max width: 280px
- Annotate: "appears on article page, not in panel", "pointer anchored to selected word"

---

**Screen 4B — Inline Help Popup (Post-Analysis)**

Shown when the learner selects a word while reading the article after analysis.

Popup layout:
```
ubiquitous
─────────────────────────────
Definition: present everywhere

Example: "Smartphones are now
ubiquitous in modern life."

                  [Save term ↗]
```

- Selected term: large, semibold, top of popup
- Thin horizontal rule
- "Definition:" label + value
- Blank line
- "Example:" label + one sentence
- "Save term ↗" — small button, right-aligned, bottom of popup
- Max width: 280px
- Annotate: "pointer anchored to selected word", "dismisses on click outside"

Show the popup floating above a 2–3 line article paragraph where the word "ubiquitous" is visually highlighted (underline or box).

---

**Screen 4C — Selection Edge Case**

Shown when the selection is too long, spans sentences, or crosses paragraph boundaries.

A minimal inline message near the selection — no popup, no button:
- Text: "Select a word or short phrase"
- Small, low-emphasis, no container box needed — just a label anchored near the selection

---

**Screen 4D — Toast Notification**

"Saved — ubiquitous"

Show it positioned at the bottom of the panel (or bottom-left of the browser viewport if preferred). Annotate: "auto-dismisses after 2 seconds".

---

### Group 5 — Word List

**Screen 5A — Word List: Populated**

Accessed via the word list icon in the panel header.

Layout from top to bottom:
- Header row: back arrow (← ) + "Saved this session" heading
- Thin divider
- Two-column list of saved terms (most recent at top):

  | Term | Definition |
  |---|---|
  | ubiquitous | present everywhere |
  | ambiguous | having two meanings |
  | impasse | a deadlock situation |
  | dearth | a lack or shortage |
  | fraught | filled with anxiety |

- Thin divider
- Bottom action row: "Copy all" button (left) + "Clear list" text link (right)
- Session note at very bottom: "Word list clears when you close this tab"

Annotate: "panel scrolls internally if list is long", "Copy all copies: term [tab] definition [tab] example"

---

**Screen 5B — Word List: Empty State**

Same layout as 5A. Changes:
- The list area is replaced by a centered empty state block:
  - Icon: a simple empty-list or bookmark outline (labeled "icon")
  - Text: "No terms saved yet. Select a word or short phrase while reading to save it."
- Bottom action row: "Copy all" and "Clear list" are both grayed out (disabled, cross-hatch)

---

### Group 6 — Context Frame (Panel + Article Page)

Show one full browser window wireframe: the article page on the left, the Readup panel docked on the right.

Use this to show the **reading experience in context** during the core reading flow.

State to show: Difficulty Control — Easier 1 selected, Inline Help Popup open over a selected word in the article.

Annotate:
- Panel width: 320px
- Article area: remaining viewport width
- "Article text renders at full page typography — panel does not reflow it"
- Popup anchored to selected word in article body

A second context frame showing the **rewrite state**: same layout but with article text visually dimmed (show as a light gray wash over the article text area) and the panel in the Rewriting State.

---

### Group 7 — Error States

All 5 error variants. Show as panel states — no full-screen takeover.

Each error block sits inside the panel (replacing the main content area), containing:
- Small error icon (labeled "icon")
- Message text (as specified)
- Action button

| # | Message | Button |
|---|---|---|
| E1 | "We couldn't detect the article language" | Dismiss |
| E2 | "We couldn't read this article. It may be behind a paywall or use an unsupported format." | Dismiss |
| E3 | "Something went wrong. Please try again." | Retry |
| E4 | "Check your internet connection and retry." | Retry |
| E5 | "This article is too short to adjust." | Dismiss |

Show all 5 as a row of panel frames, each at reduced scale (e.g. 240px wide render) for comparison. The panel header (logo + "Readup") remains in place above each error.

---

## Do Not Include

- Login, signup, or onboarding screens
- Settings or preferences
- Payment or upgrade screens
- Mobile layout
- Any visual color beyond the grayscale + single accent rule
- Illustrations or decorative elements
- Any screen not listed above
