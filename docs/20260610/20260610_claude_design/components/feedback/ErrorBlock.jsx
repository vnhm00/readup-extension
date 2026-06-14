import React from "react";

/**
 * ErrorBlock — contained error state inside the panel (never full-screen).
 * Small icon + message + a single action (Retry or Dismiss).
 */
export function ErrorBlock({
  message,
  actionLabel = "Dismiss",
  onAction,
  style,
  ...rest
}) {
  return (
    <div
      role="alert"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "var(--space-3)",
        padding: "var(--space-4)",
        background: "var(--status-error-subtle)",
        border: "1px solid var(--status-error)",
        borderRadius: "var(--radius-md)",
        fontFamily: "var(--font-sans)",
        ...style,
      }}
      {...rest}
    >
      <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "flex-start" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ color: "var(--status-error)", flex: "0 0 auto", marginTop: "1px" }}>
          <circle cx="12" cy="12" r="9" />
          <line x1="12" y1="8" x2="12" y2="13" />
          <line x1="12" y1="16.5" x2="12" y2="16.5" />
        </svg>
        <p style={{
          margin: 0,
          fontSize: "var(--text-body-md)",
          lineHeight: "var(--leading-relaxed)",
          color: "var(--text-primary)",
        }}>
          {message}
        </p>
      </div>
      {onAction && (
        <button
          type="button"
          onClick={onAction}
          style={{
            alignSelf: "stretch",
            appearance: "none",
            padding: "var(--space-2) var(--space-3)",
            background: "var(--surface-default)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-sm)",
            fontFamily: "var(--font-sans)",
            fontSize: "var(--text-label-md)",
            fontWeight: "var(--weight-medium)",
            color: "var(--text-primary)",
            cursor: "pointer",
          }}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
