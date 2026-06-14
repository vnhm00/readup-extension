import React from "react";

/**
 * EmptyState — quiet placeholder, used for the word list with no saved terms.
 */
export function EmptyState({ icon = null, children, style, ...rest }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: "var(--space-3)",
        padding: "var(--space-8) var(--space-5)",
        fontFamily: "var(--font-sans)",
        ...style,
      }}
      {...rest}
    >
      <span style={{ color: "var(--text-disabled)", display: "inline-flex" }} aria-hidden="true">
        {icon || (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 5.5C6 5 9.5 5 12 6.5 14.5 5 18 5 20 5.5V18C18 17.5 14.5 17.5 12 19 9.5 17.5 6 17.5 4 18Z" />
            <line x1="12" y1="6.5" x2="12" y2="19" />
          </svg>
        )}
      </span>
      <p style={{
        margin: 0,
        maxWidth: "240px",
        fontSize: "var(--text-body-md)",
        lineHeight: "var(--leading-relaxed)",
        color: "var(--text-secondary)",
        textWrap: "pretty",
      }}>
        {children}
      </p>
    </div>
  );
}
