import React from "react";

/**
 * Button — primary CTA and secondary/ghost actions.
 * Self-contained: styling reads Readup CSS custom properties.
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  iconRight = null,
  iconLeft = null,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);

  const pad = size === "sm"
    ? "var(--space-2) var(--space-3)"
    : "var(--space-3) var(--space-4)";

  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--space-2)",
    width: fullWidth ? "100%" : "auto",
    fontFamily: "var(--font-sans)",
    fontSize: "var(--text-label-md)",
    fontWeight: "var(--weight-medium)",
    lineHeight: "var(--leading-tight)",
    padding: pad,
    borderRadius: "var(--radius-sm)",
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "background-color .15s ease, border-color .15s ease, color .15s ease, transform .08s ease",
    transform: active && !disabled ? "scale(0.98)" : "scale(1)",
    userSelect: "none",
    border: "1px solid transparent",
    boxSizing: "border-box",
    whiteSpace: "nowrap",
  };

  let skin;
  if (variant === "primary") {
    skin = {
      background: disabled
        ? "var(--surface-subtle)"
        : hover ? "var(--accent-hover)" : "var(--accent-default)",
      color: disabled ? "var(--text-disabled)" : "var(--text-inverse)",
      borderColor: disabled ? "var(--border-default)" : "transparent",
    };
  } else {
    // secondary / ghost
    skin = {
      background: disabled
        ? "transparent"
        : active ? "var(--accent-subtle)" : hover ? "var(--surface-subtle)" : "transparent",
      color: disabled ? "var(--text-disabled)" : "var(--text-primary)",
      borderColor: disabled ? "var(--border-subtle)" : "var(--border-default)",
    };
  }

  return (
    <button
      type="button"
      disabled={disabled}
      style={{ ...base, ...skin, ...style }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
