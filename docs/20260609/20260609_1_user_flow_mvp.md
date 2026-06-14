# Readup — Detailed User Flow
## Browser Extension MVP

---

## Overview

Readup is a browser extension that lets language learners adjust the difficulty of any online article manually, read it with inline word support, and save vocabulary from their session.

---

## States & Entry Points

### Extension States
| State | Icon | Trigger |
|---|---|---|
| Inactive | Gray icon | Non-article pages (search results, dashboards, social feeds) |
| Active | Colored icon | Readable article page detected |
| Processing | Animated icon | Article being analyzed or rewritten |
| Error | Red icon | Extraction or rewrite failed |

### What counts as a readable article page
- Single long-form text body detected
- Language of page is detectable
- Full main reading content is accessible
- Not a login wall, paywall preview, or empty page
- One primary Article Language can be identified

---

## Full User Flow

### 1. User Opens Article in Browser

```
User navigates to any article URL
          ↓
Extension runs passive eligibility detection
(no user action required)
No AI analysis or rewrite runs until the user
clicks "Analyze Article"
          ↓
     ┌─────────────────────────┐
     │ Is this a readable      │
     │ article page?           │
     └─────────────────────────┘
          ↓ Yes                    ↓ No
  Extension icon              Extension icon
  turns active (colored)      stays gray
  in toolbar                  No panel, no action,
                              normal browser text
                              selection remains
```

---

### 2. Learner Selects Text Before Analysis

```
User selects text on a detected Article
before clicking "Analyze Article"
          ↓
     ┌──────────────────────────────┐
     │ Is selection a word or short │
     │ phrase within one sentence?  │
     └──────────────────────────────┘
          ↓ Yes                 ↓ No
Small Analysis Prompt appears beside the selection
                         No Readup action
          ↓
Prompt shows:
  - "Analyze article to explain this"
  - "Analyze Article" button
          ↓
User clicks "Analyze Article"
          ↓
Extension Panel opens
          ↓
Article Analysis begins
```

---

### 3. User Opens Extension Panel

```
User clicks extension icon (active state)
          ↓
Floating side panel opens
(does not replace page content yet)
          ↓
Panel shows:
  - Estimated language: e.g. "Looks like a French article"
  - Article title or first line preview
  - "Analyze Article" CTA button
  - Small note: "We'll rewrite this article at your chosen level"
```

---

### 4. Article Analysis

```
User clicks "Analyze Article"
          ↓
Loading state begins
  - Extension icon animates
  - Panel shows: "Reading article..."
          ↓
Content extraction runs in background:
  - Strips navigation, ads, footers, sidebars
  - Isolates Article Text
          ↓
     ┌───────────────────────────┐
     │ Extraction successful?    │
     └───────────────────────────┘
          ↓ Yes                      ↓ No
  AI analyzes difficulty         Error state shown:
  of Article Text                "We couldn't read this
          ↓                       article."
  Original Level set:
  e.g. "This article is
  quite advanced"
          ↓
  Article Language confirmed
          ↓
  Available Difficulty Levels
  determined based on whether
  each level can preserve meaning
  and Reading Structure
          ↓
  Difficulty control appears
  in panel
```

---

### 5. Difficulty Control

```
Panel shows difficulty scale:

  Easier 3  Easier 2  Easier 1  [Original]
     ●         ●         ●           ●
   (dim)    (dim)    (dim)     (selected)

  Available steps shown as active dots
  Unavailable steps shown as grayed dots

  Below scale:
  Short description of current level
  e.g. "Original — written for native speakers"
  e.g. "Easier 1 — simpler vocabulary, shorter sentences where helpful"
  e.g. "Easier 2 — simpler vocabulary, shorter sentences, clearer sentence order, fewer idioms"
  e.g. "Easier 3 — shortest and clearest version that still preserves meaning"
```

---

### 6. User Adjusts Difficulty

```
     ┌────────────────────────────────┐
     │ Does user want to adjust?      │
     └────────────────────────────────┘
          ↓ No                   ↓ Yes
  User reads original      User clicks
  article unchanged        an easier level
  (panel stays open        (one step at a time)
  as reference)
                                 ↓
                      Loading state:
                      "Rewriting article..."
                      (spinner in panel,
                      article text dims on page)
                                 ↓
                      AI rewrites article body
                      at new difficulty level
                      from Original Article Text
                                 ↓
                      Rewritten text replaces
                      original article text
                      on the page
                      (original stored in memory,
                      not lost; existing page
                      typography and spacing
                      are preserved)
                                 ↓
                      Difficulty scale updates:
                      new step highlighted
                                 ↓
                      Label updates:
                      e.g. "Easier — simplified
                      vocabulary and sentence
                      structure"
```

---

### 7. Restore Original

```
User clicks "Restore original"
          ↓
Original Article Text replaces the adjusted text
on the page
          ↓
Reading Session continues:
  - Difficulty controls remain available
  - Word Help remains available
  - Saved Terms remain in the word list
```

---

### 8. Boundary States

```
User tries to go easier but floor is reached:
  → "Easier" arrow grays out
  → Tooltip on hover: "Can't simplify further
     without losing meaning"

User is at the original level:
  → Original is shown as the ceiling
  → Tooltip on hover: "This is already the
     original article"

Available steps: up to 3 steps easier than original
(original is the ceiling)
```

---

### 9. Reading Experience

```
User reads the article on page at the selected difficulty level
          ↓
Article text renders normally on the page
          ↓
     ┌──────────────────────────────┐
     │ User selects text           │
     └──────────────────────────────┘
          ↓
     ┌──────────────────────────────┐
     │ Is selection a word or short │
     │ phrase within one sentence?  │
     └──────────────────────────────┘
          ↓ Yes                 ↓ No
Inline Help Popup appears    Small message:
anchored to the selection    "Select a word or
                             short phrase"
  Shows:
  ┌────────────────────────────┐
  │ [selected term]            │
  │ Definition: simple meaning │
  │ Example: one sentence      │
  │                [Save term] │
  └────────────────────────────┘
          ↓
     ┌──────────────────────────────┐
     │ User saves the term?         │
     └──────────────────────────────┘
          ↓ No               ↓ Yes
  Clicks elsewhere      Saved Term added to
  popup dismisses       session word list
                             ↓
                   Small toast notification:
                   "Saved — [selected term]"
                   (fades after 2 seconds)
```

---

### 10. Re-adjustment Loop

```
User wants to try a different difficulty level
          ↓
Clicks another available level on the scale
          ↓
     ┌──────────────────────────────┐
     │ Is further step available?   │
     └──────────────────────────────┘
          ↓ Yes                ↓ No
  Existing version        Arrow is grayed
  is reused if already    boundary message shown
  generated in this
  Reading Session;
  otherwise rewrite
  triggers
  (back to Step 6)
```

---

### 11. Word List

```
User clicks "Word List" tab in panel
(available any time during session)
          ↓
Panel switches to word list view
  Shows all words saved this session:
  ┌──────────────────────────────────┐
  │ Term          Definition         │
  │ ─────────────────────────────── │
  │ ubiquitous    present everywhere │
  │ ambiguous     having two meanings│
  │ ...                              │
  │                                  │
  │ [Copy all]    [Clear list]        │
  └──────────────────────────────────┘
          ↓
User can copy list as plain text
to paste into Anki, Notion, Notes etc.
Copied rows include:
  selected term<TAB>definition<TAB>example
          ↓
Note shown at bottom:
"Word list is session only —
copy before closing the tab"
```

---

### 12. Session End

```
User closes tab or navigates away
          ↓
Reading Session ends:
  - Saved Terms are cleared from memory
  - Analysis results are cleared from memory
  - Generated difficulty versions are cleared from memory
Extension returns to inactive or
active state on new page
          ↓
No history is stored — no account required
```

---

## Error States

| Scenario | Message shown | User action available |
|---|---|---|
| Page language undetected | "We couldn't detect the language" | Dismiss |
| Content extraction fails | "We couldn't read this article" | Dismiss |
| AI rewrite fails | "Something went wrong — try again" | Retry button |
| No internet connection | "Check your connection and retry" | Retry button |
| Article too short to analyze | "This article is too short to adjust" | Dismiss |

---

## Out of Scope for MVP

- User accounts or login
- Saved word list persistence across sessions
- Automatic i+1 level detection based on user profile
- Onboarding or placement test
- Spaced repetition or flashcard review
- Support for PDFs or non-HTML content
- Mobile browser support
- Multiple language UI (extension UI is English only)
