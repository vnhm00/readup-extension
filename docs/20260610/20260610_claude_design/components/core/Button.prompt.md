**Button** — the primary CTA (sage, filled) and the secondary/ghost action (outlined). Use primary once per view for the main action; secondary for retries, copy, and dismiss.

```jsx
<Button variant="primary" fullWidth onClick={analyze}>Analyze Article</Button>
<Button variant="secondary" size="sm">Retry</Button>
```

- `variant`: `"primary"` (filled sage, white text) · `"secondary"` (outlined, ink text).
- `size`: `"md"` (default) · `"sm"` (compact, for inline rows).
- `disabled`: greys to surface.subtle / disabled text.
- `iconRight` / `iconLeft`: pass an inline SVG or glyph node.
- Hover, active (scale 0.98), and disabled states are built in.
