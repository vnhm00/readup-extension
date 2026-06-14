import React from "react";

/**
 * Badge — small pill showing detected article language, e.g. "🇫🇷 French article".
 * Subtle bordered chip on a light surface.
 */
export function Badge({ flag = null, children, style, ...rest }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-2)",
        padding: "var(--space-1) var(--space-3)",
        background: "var(--surface-subtle)",
        border: "1px solid var(--border-default)",
        borderRadius: "var(--radius-pill)",
        fontFamily: "var(--font-sans)",
        fontSize: "var(--text-label-md)",
        fontWeight: "var(--weight-medium)",
        lineHeight: "var(--leading-tight)",
        color: "var(--text-secondary)",
        whiteSpace: "nowrap",
        ...style,
      }}
      {...rest}
    >
      {flag && <span style={{ fontSize: "13px", lineHeight: 1 }} aria-hidden="true">{flag}</span>}
      {children}
    </span>
  );
}
