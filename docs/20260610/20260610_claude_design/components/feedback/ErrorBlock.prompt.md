**ErrorBlock** — a calm, contained error inside the panel. Never a full-screen takeover.

```jsx
<ErrorBlock message="Something went wrong. Please try again." actionLabel="Retry" onAction={retry} />
<ErrorBlock message="This article is too short to adjust." actionLabel="Dismiss" onAction={dismiss} />
```

- Use `actionLabel="Retry"` for recoverable failures (rewrite failed, no connection); `"Dismiss"` otherwise.
- Sits in the panel body using error.subtle background + error border.
