# Readup MVP Build Prompt

Use this prompt with an AI coding agent to build the Readup MVP.

```text
You are building Readup, a Chrome-only browser extension MVP for language learners.

Read the project documentation before coding:
- docs/adr/0001-explicit-article-analysis.md
- docs/adr/0002-mvp-technical-architecture.md
- docs/20260609/20260609_1_user_flow_mvp.md
- docs/20260610/20260610_readme.md
- docs/20260610/20260610_claude_design/readme.md

Build the production implementation. Treat the Claude design export in docs/20260610/20260610_claude_design as visual and behavioral reference only. Do not import the exported prototype as production source, and do not treat it as the backend/API contract.

## Product Goal

Readup lets a learner open an online article, explicitly analyze it, adjust the article to easier reading levels, select words or short phrases for inline help, and collect saved terms for the current reading session.

The extension must preserve learner control and privacy:
- Run passive article eligibility detection on page load.
- Do not run AI analysis, rewriting, or word explanation until the learner explicitly clicks "Analyze Article".
- Never expose AI gateway or model provider credentials to the browser extension.

## Required Stack

- Browser target: Chrome extension only.
- Extension framework: Plasmo.
- UI: React + TypeScript.
- Extension panel: custom injected floating side panel, not Chrome's native side panel.
- Backend: Convex server functions/actions.
- Database/persistence direction: Convex.
- AI access layer: Vercel AI Gateway.
- Initial AI model provider: OpenAI through Vercel AI Gateway.

The Chrome extension calls Convex. Convex calls Vercel AI Gateway. The extension must not call Vercel AI Gateway or OpenAI directly.

## MVP Scope

Support articles in:
- English
- Norwegian
- Vietnamese

Out of scope:
- Firefox, Edge, Safari, and mobile browser support
- PDFs and non-HTML content
- User accounts/login unless already required by the chosen Convex setup
- Placement tests
- Automatic i+1 learner profiling
- Spaced repetition
- Persistent saved word lists unless implementing a minimal Convex-backed persistence boundary is simpler than session-only state
- Analytics and billing
- Multiple UI languages; the extension UI is English only

If persistence is deferred, keep analysis results, generated rewrites, and saved terms session-scoped in memory and clear them when the tab navigates away or closes.

## Core User Flow

1. On page load, detect whether the page appears to be a readable article:
   - Single long-form article body
   - Detectable primary article language
   - Accessible main reading content
   - Not a paywall preview, login wall, search result, dashboard, social feed, or empty page

2. Extension state:
   - Inactive: gray icon on non-article pages
   - Active: colored icon on detected article pages
   - Processing: animated icon during analysis or rewrite
   - Error: red icon when extraction or rewrite fails

3. When the user opens the extension panel on an active page, show:
   - Estimated article language
   - Article title or first-line preview
   - "Analyze Article" button
   - Short note that Readup will rewrite the article at the chosen level

4. Before analysis, if the learner selects a word or short phrase inside the article:
   - Show a small prompt beside the selection
   - Text: "Analyze article to explain this"
   - Include an "Analyze Article" button
   - Do not generate a word explanation yet

5. When the learner clicks "Analyze Article":
   - Open/show the panel
   - Extract article text
   - Strip navigation, ads, sidebars, footers, and unrelated text
   - Send the extracted article text to Convex
   - Convex calls Vercel AI Gateway for analysis
   - Confirm language
   - Estimate original difficulty
   - Determine available easier levels

6. Difficulty control:
   - Show Original plus up to three easier levels: Easier 1, Easier 2, Easier 3
   - Original is the ceiling
   - Easier levels can be disabled if simplification would lose meaning
   - Disabled steps must be visually grayed out and unavailable
   - Each level has concise explanatory text

7. Rewriting:
   - When the learner selects an easier level, send the full original article text and target level to Convex
   - Convex calls Vercel AI Gateway
   - The AI response must return paragraph-mapped adjusted article text
   - Replace only the article body text on the page
   - Preserve page typography, paragraph structure, links where practical, and spacing as much as possible
   - Store the original article text so it can be restored
   - Reuse already generated difficulty versions within the same reading session

8. Restore original:
   - Provide a "Restore original" action
   - Replace adjusted text with the original article text
   - Keep the panel, difficulty control, Word Help, and saved terms active

9. Inline Word Help after analysis:
   - When the learner selects a word or short phrase within one sentence, show an anchored popup
   - Ask Convex for a simple explanation using article context
   - Convex calls Vercel AI Gateway
   - Popup shows:
     - selected term
     - simple definition
     - one example sentence
     - "Save term" action
   - If the selection is too long or crosses sentence boundaries, show a small message: "Select a word or short phrase"

10. Word list:
   - Add saved terms to a Word List tab in the panel
   - Show term, definition, and example
   - Include "Copy all" and "Clear list"
   - Copy rows as plain text with tab-separated fields:
     term<TAB>definition<TAB>example
   - If session-only, show: "Word list is session only - copy before closing the tab"

11. Session end:
   - On tab close or navigation, clear session-only article analysis, generated rewrites, and saved terms
   - Return to active/inactive state on the next page based on eligibility detection

## Error States

Implement clear error handling:
- Page language undetected: "We couldn't detect the language"
- Content extraction fails: "We couldn't read this article"
- AI rewrite fails: "Something went wrong - try again" with Retry
- No internet connection: "Check your connection and retry" with Retry
- Article too short to analyze: "This article is too short to adjust"

## Backend Contract

Implement Convex functions/actions with typed inputs and outputs for:

1. analyzeArticle
   Input:
   - articleText
   - articleTitle
   - url
   - detectedLanguage if available

   Output:
   - confirmedLanguage
   - originalDifficultyLabel
   - availableLevels
   - shortDescriptions for Original/Easier 1/Easier 2/Easier 3
   - stable article/session identifier if needed

2. rewriteArticle
   Input:
   - originalArticleText
   - articleParagraphs
   - targetLevel
   - confirmedLanguage

   Output:
   - targetLevel
   - paragraphMappedText, preserving one output paragraph per input paragraph
   - warnings if any paragraph cannot be safely simplified

3. explainTerm
   Input:
   - selectedTerm
   - sentenceContext
   - articleContext
   - confirmedLanguage
   - currentDifficultyLevel

   Output:
   - term
   - simpleDefinition
   - exampleSentence

Backend requirements:
- Read Vercel AI Gateway credentials from Convex/server environment only.
- Do not leak secrets to client code.
- Keep model choice configurable.
- Validate AI responses before returning them to the extension.
- Prefer structured JSON outputs from the model where supported.
- Handle timeouts and malformed AI responses gracefully.

## Frontend Requirements

- Use React + TypeScript components.
- Use the design system references from docs/20260610/20260610_claude_design for colors, typography, spacing, radius, shadows, button styling, panel styling, difficulty scale, loading states, inline help popup, saved terms, and error states.
- Keep the panel compact and usable on article pages.
- Prevent host page CSS from breaking the extension UI. Use style isolation appropriate for a Plasmo content script.
- Avoid interfering with normal page selection except where Readup intentionally handles article text selections.
- Keep on-page replacement scoped to the extracted article body.
- Preserve accessibility basics: keyboard-reachable controls, visible focus states, readable contrast, and semantic buttons.

## Implementation Expectations

- Create a clear project structure for Plasmo extension code and Convex backend code.
- Add strongly typed shared types where useful.
- Add local environment documentation for required variables, especially Vercel AI Gateway configuration.
- Add practical tests for the highest-risk logic:
  - article eligibility/extraction where possible
  - paragraph mapping
  - selection validation
  - backend response validation
- Do not overbuild. Keep the MVP small, but make the architecture clean enough to add accounts, persistent learner history, analytics, and billing later.

## Acceptance Criteria

The MVP is complete when:
- A readable article page activates the extension.
- A non-article page leaves the extension inactive.
- No AI request is made before "Analyze Article" is clicked.
- The panel can analyze an article through Convex and Vercel AI Gateway.
- The learner can choose available easier levels.
- Rewritten text replaces the article body paragraph by paragraph.
- The learner can restore the original article.
- Selecting a word or short phrase after analysis shows inline help.
- Saved terms appear in the Word List tab.
- "Copy all" copies tab-separated term rows.
- API keys/secrets are present only in backend/server environment.
- Error states are visible and recoverable where appropriate.
- The design follows the provided Readup visual direction without importing prototype code as production source.
```
