# MVP Technical Architecture

Readup's MVP is a Chrome-only browser extension built with Plasmo, React, and TypeScript. It uses Convex server functions/actions for backend work and Vercel AI Gateway for AI model access, so AI credentials never ship in the extension. Convex is also the database direction for saved learner data when persistence is needed.

## Tech Stack Overview

| Area | MVP choice | Why |
|---|---|---|
| Browser target | Chrome extension | Chrome is the MVP target; Firefox, Edge, and mobile browsers are out of scope for now. |
| Extension framework | Plasmo | Reduces Chrome-extension setup work and gives a faster first-extension development path. |
| UI | React + TypeScript | Maps cleanly to the existing wireframes and style guide: panel, difficulty scale, word list, loading states, and inline popups become explicit components. |
| Extension panel | Custom injected panel | Gives Readup tight control over the article reading experience, on-page replacement, dimming, and Inline Help Popup coordination. |
| Backend | Convex server functions/actions | Keeps AI calls behind a backend, keeps secrets out of the extension, and stays TypeScript-native with the React/Plasmo app. |
| AI access layer | Vercel AI Gateway | Provides one gateway for model access, provider routing, usage controls, and future model flexibility. |
| Initial AI model provider | OpenAI via Vercel AI Gateway | Used for article analysis, difficulty rewriting, and Word Help generation while keeping provider access abstracted behind the gateway. |
| Database | Convex | Preferred database for persistent Saved Terms, saved articles, learner history, usage controls, and future account-backed features. |

The MVP supports English, Norwegian, and Vietnamese Articles.

Article rewriting sends the full Article Text for context and returns paragraph-mapped Adjusted Article Text. This gives the AI model enough context to preserve meaning while allowing Readup to replace the original article paragraph by paragraph.

The MVP skips paywalled pages, login-only pages, and pages where the full Article Text cannot be accessed or isolated.

The MVP may still choose to keep accounts, analytics, and cross-session learner data out of scope. If persistence is deferred, generated difficulty versions and Saved Terms are held only for the current Reading Session and may be reused during that Reading Session. If persistence is included, Convex is the persistence boundary for saved learner data.

The extension calls Convex for backend operations. Convex calls Vercel AI Gateway for AI requests. Vercel AI Gateway and model provider credentials must stay on the backend and must not be shipped in the extension.

Manual installation/distribution is acceptable for the MVP.

## Consequences

This architecture keeps the extension lightweight and avoids exposing AI gateway or model provider credentials to the browser.

The custom injected panel gives Readup better control over the reading experience than Chrome's native side panel, but it requires careful style isolation so website CSS does not interfere with the extension UI.

Using Convex gives Readup a TypeScript-native backend and database path for cross-session vocabulary history, user profiles, saved articles, usage controls, billing support, and analytics if those become product requirements.

Using Convex and Vercel AI Gateway introduces managed-service dependencies, but gives Readup a better privacy and product-growth boundary than calling model providers directly from the extension.

Vercel AI Gateway is an AI access layer, not the underlying model provider. Readup should keep model choice explicit so OpenAI can be replaced or supplemented later without changing the extension/backend contract.
