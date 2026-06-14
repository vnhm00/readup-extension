# Readup

Readup is a browser extension context for helping language learners read online articles in a language they are learning.

## Language

**Readup**:
The browser extension that helps language learners adjust the difficulty of online articles and look up words while reading.
_Avoid_: LevelRead

**Learner**:
A person using Readup to read articles in a language they are actively learning.
_Avoid_: User, language learner

**Article**:
A readable long-form web page with one primary text body and a detectable language. It excludes pages where the full main reading content cannot be accessed or isolated.
_Avoid_: Page, URL, content

**Article Text**:
The main headline and primary readable paragraphs of an Article, excluding captions, pull quotes, bylines, timestamps, navigation, ads, footers, sidebars, and embedded content.
_Avoid_: Body text, extracted text, article body

**Original Level**:
The difficulty position that represents the Article Text as published.
_Avoid_: Difficulty anchor, native level

**Original Article Text**:
The Article Text exactly as it was published before Readup adjusts it.
_Avoid_: Original, source text

**Difficulty Level**:
A position on Readup's reading scale at or below the Original Level. The MVP supports up to three easier levels, and the Original Level is the ceiling.
_Avoid_: CEFR level, harder level

**Adjusted Article Text**:
Article Text rewritten by Readup from the Original Article Text at a selected Difficulty Level while preserving the article's meaning.
_Avoid_: Rewritten text, adjusted article, simplified article

**Meaning Preservation**:
The requirement that Adjusted Article Text keeps the same facts, tone, attribution, chronology, uncertainty level, and exact values as the Article Text. In the MVP, direct quotes and named entities remain unchanged.
_Avoid_: Faithfulness, semantic equivalence

**Reading Structure**:
The paragraph order and broad paragraph boundaries of Article Text. Adjusted Article Text keeps the same Reading Structure instead of reorganizing the article into sections, summaries, or a new order.
_Avoid_: Layout, formatting, structure

**Short Article**:
An Article whose Article Text is too limited to support a useful difficulty adjustment.
_Avoid_: Too-short page, insufficient content

**Article Language**:
The primary language of the Article Text that the Learner is trying to read.
_Avoid_: Detected language, page language, source language

**Word Help**:
Inline support in the Article Language for understanding a Selected Term in Article Text, centred on a simple definition and a generated example aligned to the current Difficulty Level.
_Avoid_: Translation, dictionary lookup, word tooltip

**Selected Term**:
A word or short phrase within a single sentence of Article Text that the Learner selects for Readup to explain.
_Avoid_: Word, token, vocabulary item

**Saved Term**:
A Selected Term the Learner keeps during the current Reading Session, along with the Word Help shown for it. Saved Terms are not tied to a specific Difficulty Level, and duplicate Selected Terms in the same Article Language are kept once per Reading Session.
_Avoid_: Saved word, vocabulary item, flashcard

**Reading Session**:
The temporary interaction between one Learner and one Article in one browser tab. In the MVP, a Reading Session ends when the tab closes or navigates away.
_Avoid_: Session, study session, article session

**Extension Panel**:
The Readup interface that opens from the browser extension icon and contains the controls for analyzing and adjusting an Article.
_Avoid_: Reader panel, control center, floating overlay

**Inline Help Popup**:
The small on-article popup that appears beside selected text and shows Word Help.
_Avoid_: Word tooltip, inline word tooltip, dictionary popup

**Analysis Prompt**:
The small on-article prompt shown when a Learner selects text before the Article has been analyzed. It invites the Learner to analyze the Article before Word Help is available.
_Avoid_: Analyze button, pre-analysis tooltip

## MVP Architecture Decisions

Readup starts as a Chrome-only browser extension.

The MVP supports Articles whose Article Language is English, Norwegian, or Vietnamese.

The extension is built with Plasmo, React, and TypeScript. The Extension Panel is a custom injected panel on the Article page, not Chrome's native side panel.

AI analysis, rewriting, and Word Help requests go through a backend rather than directly from the extension. The backend uses OpenAI and keeps API keys out of the browser extension.

Article rewriting sends the full Article Text for context and asks the backend to return paragraph-mapped Adjusted Article Text so Readup can replace the article in place while preserving Reading Structure.

The MVP skips paywalled pages, login-only pages, and pages where the full Article Text cannot be accessed or isolated.

The MVP does not use a database, user accounts, or analytics. Reading Session state, generated difficulty versions, and Saved Terms are temporary and cleared when the tab closes or navigates away. Generated difficulty versions may be reused during the same Reading Session.

Manual extension distribution is acceptable for the MVP. A hosted backend may use Vercel.

Postgres is the preferred database direction for a later full product if persistent accounts, vocabulary history, analytics, billing, or saved reading history are added.
