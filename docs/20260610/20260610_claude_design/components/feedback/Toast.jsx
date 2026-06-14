import React from "react";

/**
 * Toast — small auto-dismissing confirmation, e.g. "Saved — ubiquitous".
 * Presentational: parent controls mount/unmount and timing.
 */
export function Toast({ children, term = null, style, ...rest }) {
  return (
    <div
      role="status"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-2)",
        padding: "var(--space-2) var(--space-3)",
        background: "var(--surface-inverse)",
        color: "var(--text-inverse)",
        borderRadius: "var(--radius-sm)",
        boxShadow: "var(--shadow-md)",
        fontFamily: "var(--font-sans)",
        fontSize: "var(--text-label-md)",
        fontWeight: "var(--weight-medium)",
        lineHeight: "var(--leading-tight)",
        maxWidth: "100%",
        ...style,
      }}
      {...rest}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ color: "var(--accent-default)", flex: "0 0 auto" }}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {children}
        {term && <span style={{ color: "var(--text-inverse)", opacity: 0.7 }}> — </span>}
        {term && <span style={{ fontWeight: "var(--weight-semibold)" }}>{term}</span>}
      </span>
    </div>
  );
}
