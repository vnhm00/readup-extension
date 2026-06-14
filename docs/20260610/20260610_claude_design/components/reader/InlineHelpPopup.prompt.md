**InlineHelpPopup** — the small card that floats over the article anchored to a selected word. Max 280px, dismisses on outside click.

```jsx
// Before the article is analyzed:
<InlineHelpPopup variant="pre" onAnalyze={analyze} />

// While analyzing the article to explain the term (in-place progress):
<InlineHelpPopup variant="analyzing" term="houleux" />

// Word lookup while reading:
<InlineHelpPopup
  variant="post"
  term="ubiquitous"
  definition="present everywhere; found in all places"
  example="Smartphones are now ubiquitous in modern life."
  onSave={save}
/>
```

- `arrow`: `"top"` (popup below the word) or `"bottom"` (popup above); `arrowOffset` aligns the pointer to the word.
- A common flow is `pre → analyzing → post` in place: the popup stays anchored to the word, shows a calm progress bar while the article is analyzed, then reveals the explanation.
- `saved` flips Save → "Saved" and disables it.
- Uses shadow.sm and radius.lg — it floats, the panel does not.
