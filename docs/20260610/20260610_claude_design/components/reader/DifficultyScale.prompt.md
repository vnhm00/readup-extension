**DifficultyScale** — the heart of Readup. A 4-position track the learner uses to simplify an article. Original sits on the right (the ceiling); each step left is simpler. The learner clicks a stop directly — there is no arrow button.

```jsx
const [v, setV] = React.useState(0); // 0 = Original
<DifficultyScale value={v} onChange={setV} />

// while the AI rewrites:
<DifficultyScale value={v} loading />
```

- `value`: `0` Original · `1` Easier 1 · `2` Easier 2 · `3` Easier 3.
- Click any dot (or its label) to move to that level. Easier 3 is the floor; Original the ceiling.
- At ceiling (`0`) hovering the right end shows "This is already the original article".
- `loading` disables everything and animates a progress bar; the description switches to "Rewriting article…".
- Give it room — this control should own ≥50% of the panel.
