import React from "react";

/**
 * TextLink — low-emphasis inline action ("Restore original", "Clear list").
 * Underlines and shifts to accent on hover.
 */
export function TextLink({ tone = "accent", children, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const color = tone === "danger" ? "var(--status-error)" : "var(--accent-default)";
  return (
    <button
      type="button"
      style={{
        appearance: "none",
        background: "none",
        border: 0,
        padding: 0,
        font: "inherit",
        fontFamily: "var(--font-sans)",
        fontSize: "var(--text-label-md)",
        fontWeight: "var(--weight-medium)",
        color: hover ? (tone === "danger" ? "var(--status-error)" : "var(--accent-hover)") : color,
        textDecoration: hover ? "underline" : "none",
        textUnderlineOffset: "2px",
        cursor: "pointer",
        transition: "color .15s ease",
        ...style,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
    >
      {children}
    </button>
  );
}
