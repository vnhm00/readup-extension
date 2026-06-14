**TextLink** — quiet inline text actions where a full button would be too loud (restore, clear, dismiss).

```jsx
<TextLink onClick={restore}>Restore original</TextLink>
<TextLink tone="danger" onClick={clearList}>Clear list</TextLink>
```

- `tone`: `"accent"` (sage) · `"danger"` (brick, for destructive actions).
- Underlines on hover; no underline at rest.
