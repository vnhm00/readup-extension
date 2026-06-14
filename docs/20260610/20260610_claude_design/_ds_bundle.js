/* @ds-bundle: {"format":3,"namespace":"NewsDecoderDesignSystem_53d83a","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"TextLink","sourcePath":"components/core/TextLink.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"ErrorBlock","sourcePath":"components/feedback/ErrorBlock.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"DifficultyScale","sourcePath":"components/reader/DifficultyScale.jsx"},{"name":"InlineHelpPopup","sourcePath":"components/reader/InlineHelpPopup.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"b8a5d5b4eb9b","components/core/Button.jsx":"faf6cc51287e","components/core/TextLink.jsx":"385b9f95484e","components/feedback/EmptyState.jsx":"542cfbc4ed15","components/feedback/ErrorBlock.jsx":"5a91c4562199","components/feedback/Toast.jsx":"30447eac3749","components/reader/DifficultyScale.jsx":"f77c67b1614e","components/reader/InlineHelpPopup.jsx":"62cfa3c584a6","ui_kits/extension/ru-app.jsx":"067ba7c829f0","ui_kits/extension/ru-bits.jsx":"99bcd6a0ab51","ui_kits/extension/ru-data.jsx":"9b0dbd0f6dfc","ui_kits/extension/ru-screens.jsx":"54cd415ac486","ui_kits/extension/tweaks-panel.jsx":"6591467622ed"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.NewsDecoderDesignSystem_53d83a = window.NewsDecoderDesignSystem_53d83a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — small pill showing detected article language, e.g. "🇫🇷 French article".
 * Subtle bordered chip on a light surface.
 */
function Badge({
  flag = null,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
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
      ...style
    }
  }, rest), flag && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "13px",
      lineHeight: 1
    },
    "aria-hidden": "true"
  }, flag), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — primary CTA and secondary/ghost actions.
 * Self-contained: styling reads Readup CSS custom properties.
 */
function Button({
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
  const pad = size === "sm" ? "var(--space-2) var(--space-3)" : "var(--space-3) var(--space-4)";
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
    whiteSpace: "nowrap"
  };
  let skin;
  if (variant === "primary") {
    skin = {
      background: disabled ? "var(--surface-subtle)" : hover ? "var(--accent-hover)" : "var(--accent-default)",
      color: disabled ? "var(--text-disabled)" : "var(--text-inverse)",
      borderColor: disabled ? "var(--border-default)" : "transparent"
    };
  } else {
    // secondary / ghost
    skin = {
      background: disabled ? "transparent" : active ? "var(--accent-subtle)" : hover ? "var(--surface-subtle)" : "transparent",
      color: disabled ? "var(--text-disabled)" : "var(--text-primary)",
      borderColor: disabled ? "var(--border-subtle)" : "var(--border-default)"
    };
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    style: {
      ...base,
      ...skin,
      ...style
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false)
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/TextLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TextLink — low-emphasis inline action ("Restore original", "Clear list").
 * Underlines and shifts to accent on hover.
 */
function TextLink({
  tone = "accent",
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const color = tone === "danger" ? "var(--status-error)" : "var(--accent-default)";
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    style: {
      appearance: "none",
      background: "none",
      border: 0,
      padding: 0,
      font: "inherit",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-label-md)",
      fontWeight: "var(--weight-medium)",
      color: hover ? tone === "danger" ? "var(--status-error)" : "var(--accent-hover)" : color,
      textDecoration: hover ? "underline" : "none",
      textUnderlineOffset: "2px",
      cursor: "pointer",
      transition: "color .15s ease",
      ...style
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest), children);
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * EmptyState — quiet placeholder, used for the word list with no saved terms.
 */
function EmptyState({
  icon = null,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      gap: "var(--space-3)",
      padding: "var(--space-8) var(--space-5)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-disabled)",
      display: "inline-flex"
    },
    "aria-hidden": "true"
  }, icon || /*#__PURE__*/React.createElement("svg", {
    width: "28",
    height: "28",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 5.5C6 5 9.5 5 12 6.5 14.5 5 18 5 20 5.5V18C18 17.5 14.5 17.5 12 19 9.5 17.5 6 17.5 4 18Z"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "6.5",
    x2: "12",
    y2: "19"
  }))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: "240px",
      fontSize: "var(--text-body-md)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-secondary)",
      textWrap: "pretty"
    }
  }, children));
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ErrorBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ErrorBlock — contained error state inside the panel (never full-screen).
 * Small icon + message + a single action (Retry or Dismiss).
 */
function ErrorBlock({
  message,
  actionLabel = "Dismiss",
  onAction,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "alert",
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "var(--space-3)",
      padding: "var(--space-4)",
      background: "var(--status-error-subtle)",
      border: "1px solid var(--status-error)",
      borderRadius: "var(--radius-md)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-3)",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    style: {
      color: "var(--status-error)",
      flex: "0 0 auto",
      marginTop: "1px"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "8",
    x2: "12",
    y2: "13"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "16.5",
    x2: "12",
    y2: "16.5"
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-body-md)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-primary)"
    }
  }, message)), onAction && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onAction,
    style: {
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
      cursor: "pointer"
    }
  }, actionLabel));
}
Object.assign(__ds_scope, { ErrorBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ErrorBlock.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Toast — small auto-dismissing confirmation, e.g. "Saved — ubiquitous".
 * Presentational: parent controls mount/unmount and timing.
 */
function Toast({
  children,
  term = null,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    style: {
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
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    style: {
      color: "var(--accent-default)",
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, children, term && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-inverse)",
      opacity: 0.7
    }
  }, " \u2014 "), term && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: "var(--weight-semibold)"
    }
  }, term)));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/reader/DifficultyScale.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STEPS = [{
  value: 0,
  label: "Original",
  desc: "Original — written for native speakers"
}, {
  value: 1,
  label: "Easier 1",
  desc: "Easier 1 — simpler words, shorter sentences"
}, {
  value: 2,
  label: "Easier 2",
  desc: "Easier 2 — plain language throughout"
}, {
  value: 3,
  label: "Easier 3",
  desc: "Easier 3 — the simplest version we can make"
}];
const CEILING_TIP = "This is already the original article";

/**
 * DifficultyScale — the core control. Horizontal track, 4 positions.
 * Original is rightmost (the ceiling); Easier 3 is leftmost (the floor).
 * Moving LEFT simplifies. Click a stop directly — there is no arrow button.
 */
function DifficultyScale({
  value = 0,
  onChange,
  loading = false,
  showDescription = true,
  style,
  ...rest
}) {
  const [tip, setTip] = React.useState(null); // "ceiling" | null
  // Display order left→right: Easier 3, Easier 2, Easier 1, Original
  const display = [...STEPS].sort((a, b) => b.value - a.value);
  const atCeiling = value <= 0;
  const interactive = !loading && typeof onChange === "function";
  const pick = v => {
    if (interactive) onChange(v);
  };
  const Tooltip = ({
    text,
    side
  }) => /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      bottom: "calc(100% + 8px)",
      left: side === "left" ? 0 : "auto",
      right: side === "right" ? 0 : "auto",
      width: "180px",
      padding: "var(--space-2) var(--space-3)",
      background: "var(--surface-inverse)",
      color: "var(--text-inverse)",
      fontSize: "var(--text-body-sm)",
      lineHeight: "var(--leading-normal)",
      borderRadius: "var(--radius-sm)",
      boxShadow: "var(--shadow-sm)",
      textAlign: "left",
      zIndex: 5,
      pointerEvents: "none"
    }
  }, text);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      paddingTop: "var(--space-1)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "20px",
      display: "flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: "6px",
      right: "6px",
      height: "2px",
      background: "var(--border-default)",
      borderRadius: "2px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      flex: 1,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, display.map(s => {
    const isActive = s.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: s.value,
      type: "button",
      "aria-label": s.label,
      "aria-pressed": isActive,
      disabled: !interactive,
      onClick: () => pick(s.value),
      style: {
        appearance: "none",
        padding: 0,
        margin: 0,
        background: "none",
        border: 0,
        width: "20px",
        height: "20px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: interactive ? "pointer" : "default"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: isActive ? "16px" : "11px",
        height: isActive ? "16px" : "11px",
        borderRadius: "var(--radius-pill)",
        background: isActive ? "var(--accent-default)" : "var(--surface-default)",
        border: isActive ? "2px solid var(--accent-default)" : "2px solid var(--border-default)",
        boxShadow: isActive ? "0 0 0 4px var(--accent-subtle)" : "none",
        transition: "all .15s ease"
      }
    }));
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between"
    }
  }, display.map(s => {
    const isActive = s.value === value;
    return /*#__PURE__*/React.createElement("span", {
      key: s.value,
      style: {
        flex: 1,
        textAlign: "center",
        fontSize: "var(--text-label-sm)",
        fontWeight: isActive ? "var(--weight-semibold)" : "var(--weight-medium)",
        color: isActive ? "var(--accent-default)" : "var(--text-secondary)"
      }
    }, s.label);
  })), atCeiling && !loading && /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setTip("ceiling"),
    onMouseLeave: () => setTip(null),
    style: {
      position: "absolute",
      top: 0,
      right: "-10px",
      width: "60px",
      height: "20px"
    }
  }), tip === "ceiling" && /*#__PURE__*/React.createElement(Tooltip, {
    text: CEILING_TIP,
    side: "right"
  }), loading && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "3px",
      marginTop: "var(--space-1)",
      background: "var(--accent-subtle)",
      borderRadius: "2px",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      width: "40%",
      background: "var(--accent-default)",
      borderRadius: "2px",
      animation: "nd-scale-rewrite 1.2s ease-in-out infinite"
    }
  })))), showDescription && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "var(--space-4) 0 0",
      fontSize: "var(--text-body-md)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-secondary)",
      textWrap: "pretty"
    }
  }, loading ? "Rewriting article…" : STEPS[value]?.desc), /*#__PURE__*/React.createElement("style", null, `@keyframes nd-scale-rewrite{0%{left:-40%}100%{left:100%}}`));
}
Object.assign(__ds_scope, { DifficultyScale });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/reader/DifficultyScale.jsx", error: String((e && e.message) || e) }); }

// components/reader/InlineHelpPopup.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * InlineHelpPopup — floats over article text, anchored to the selected word.
 * Three variants: "pre" (invite to analyze), "analyzing" (in-place progress while the
 * article is analyzed to explain the term), and "post" (term + definition + example + save).
 */
function InlineHelpPopup({
  variant = "post",
  term = "ubiquitous",
  definition = "present everywhere; found in all places",
  example = "Smartphones are now ubiquitous in modern life.",
  arrow = "top",
  // which edge the pointer sits on
  arrowOffset = 28,
  // px from the left edge to the pointer
  saved = false,
  onSave,
  onAnalyze,
  style,
  ...rest
}) {
  const pointerSize = 9;
  const pointerCommon = {
    position: "absolute",
    left: `${arrowOffset}px`,
    width: `${pointerSize * 2}px`,
    height: `${pointerSize}px`,
    background: "var(--surface-default)",
    borderLeft: "1px solid var(--border-default)",
    borderTop: "1px solid var(--border-default)"
  };
  const pointer = arrow === "top" ? {
    ...pointerCommon,
    top: `-${pointerSize - 1}px`,
    clipPath: "polygon(0 100%, 50% 0, 100% 100%)"
  } : {
    ...pointerCommon,
    bottom: `-${pointerSize - 1}px`,
    borderLeft: "none",
    borderTop: "none",
    borderRight: "1px solid var(--border-default)",
    borderBottom: "1px solid var(--border-default)",
    clipPath: "polygon(0 0, 50% 100%, 100% 0)"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "dialog",
    style: {
      position: "relative",
      maxWidth: "var(--popup-max-width)",
      width: "max-content",
      background: "var(--surface-default)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-sm)",
      padding: "var(--space-4)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: pointer,
    "aria-hidden": "true"
  }), variant === "pre" ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-popup-body)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-primary)"
    }
  }, "Analyze the article to explain this term."), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "sm",
    onClick: onAnalyze
  }, "Analyze Article")) : variant === "analyzing" ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      minWidth: "164px"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-popup-body)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-primary)"
    }
  }, "Analyzing the article to explain ", /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: "var(--weight-semibold)"
    }
  }, "\u201C", term, "\u201D"), "\u2026"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "4px",
      borderRadius: "2px",
      background: "var(--accent-subtle)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: 0,
      width: "0%",
      background: "var(--accent-default)",
      borderRadius: "2px",
      animation: "nd-help-progress 2.5s ease-out forwards"
    }
  })), /*#__PURE__*/React.createElement("style", null, `@keyframes nd-help-progress{0%{width:4%}60%{width:72%}100%{width:100%}}`)) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--text-popup-term)",
      fontWeight: "var(--weight-semibold)",
      lineHeight: "var(--leading-tight)",
      color: "var(--text-primary)"
    }
  }, term), /*#__PURE__*/React.createElement("div", {
    style: {
      height: "1px",
      background: "var(--border-subtle)"
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-popup-body)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-primary)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-secondary)"
    }
  }, "Definition: "), definition), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-popup-body)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-secondary)",
      fontStyle: "italic"
    }
  }, "\u201C", example, "\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-end",
      marginTop: "var(--space-1)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    size: "sm",
    onClick: onSave,
    disabled: saved,
    iconRight: !saved && /*#__PURE__*/React.createElement("svg", {
      width: "13",
      height: "13",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M7 17 17 7M9 7h8v8"
    }))
  }, saved ? "Saved" : "Save term"))));
}
Object.assign(__ds_scope, { InlineHelpPopup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/reader/InlineHelpPopup.jsx", error: String((e && e.message) || e) }); }

// ui_kits/extension/ru-app.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* global React, ReactDOM, RU_ARTICLE, RU_ERRORS, RU_SEED_TERMS,
   RuChrome, RuPanelHeader, RuToolbarIconStates,
   RuInitialScreen, RuLoadingScreen, RuDifficultyScreen, RuErrorScreen */
// ============================================================
// Readup Hi-Fi — application shell, flow state machine, mount
// ============================================================
const {
  InlineHelpPopup,
  Toast
} = window.NewsDecoderDesignSystem_53d83a;
const {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio
} = window;
const READING_BG = {
  light: "#FEFCF8",
  dark: "#161512"
};

// Accent presets — each a muted, literary tone. [default, hover, subtle] per theme.
const RU_ACCENTS = {
  sage: {
    name: "Sage",
    swatch: "#2E7561",
    light: ["#2E7561", "#245E4E", "#E1EDE8"],
    dark: ["#5FB89C", "#74C8AD", "#233A33"]
  },
  slate: {
    name: "Slate",
    swatch: "#3E6098",
    light: ["#3E6098", "#33507F", "#E4E9F2"],
    dark: ["#7FA3D6", "#97B6E0", "#26303F"]
  },
  plum: {
    name: "Plum",
    swatch: "#6E4A86",
    light: ["#6E4A86", "#5B3D6F", "#ECE5F1"],
    dark: ["#AE8FC4", "#BFA3D2", "#322840"]
  }
};
const RU_MEASURE = {
  narrow: 560,
  regular: 640,
  wide: 720
};
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "sage",
  "readingSize": 19,
  "measure": "regular",
  "applyMode": "preview",
  "dark": false
} /*EDITMODE-END*/;

// ---------- Faux article page (full reading typography) ----------
function RuArticleView({
  level,
  onSelectWord,
  theme,
  fontPx,
  maxWidth
}) {
  const lv = RU_ARTICLE.levels[level] || RU_ARTICLE.levels[0];
  const renderPara = parts => parts.map((p, i) => typeof p === "string" ? /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, p) : /*#__PURE__*/React.createElement("span", {
    key: i,
    "data-word": true,
    onClick: e => onSelectWord(e, p),
    style: {
      background: "var(--accent-subtle)",
      borderRadius: "3px",
      padding: "0 2px",
      boxShadow: "0 1.5px 0 var(--accent-default)",
      cursor: "pointer",
      color: "var(--text-primary)"
    }
  }, p.word));
  const pStyle = {
    margin: "0 0 var(--space-6)",
    fontSize: (fontPx || 19) + "px",
    lineHeight: 1.72,
    color: theme === "dark" ? "#D8D2C6" : "#39342C",
    textWrap: "pretty"
  };
  const titlePx = Math.round((fontPx || 19) * 2);
  return /*#__PURE__*/React.createElement("article", {
    style: {
      maxWidth: (maxWidth || 640) + "px",
      margin: "0 auto",
      padding: "var(--space-12) var(--space-10) 96px",
      transition: "max-width .3s ease"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 var(--space-3)",
      fontSize: "12px",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "var(--accent-default)",
      fontWeight: 600
    }
  }, RU_ARTICLE.kicker), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "0 0 var(--space-4)",
      fontSize: titlePx + "px",
      lineHeight: 1.16,
      color: theme === "dark" ? "#ECE7DD" : "#211E18",
      fontWeight: 700,
      letterSpacing: "-0.02em",
      textWrap: "balance"
    }
  }, RU_ARTICLE.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 var(--space-8)",
      fontSize: "13px",
      color: "var(--text-secondary)",
      letterSpacing: "0.01em"
    }
  }, RU_ARTICLE.byline), /*#__PURE__*/React.createElement("p", {
    style: pStyle
  }, renderPara(lv.p1)), /*#__PURE__*/React.createElement("p", {
    style: pStyle
  }, lv.p2), /*#__PURE__*/React.createElement("p", {
    style: {
      ...pStyle,
      marginBottom: 0
    }
  }, lv.p3));
}

// ---------- Scene ----------
function RuScene() {
  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const theme = tw.dark ? "dark" : "light";
  const accent = RU_ACCENTS[tw.accent] || RU_ACCENTS.sage;
  const [aDef, aHover, aSubtle] = accent[theme];
  const accentVars = {
    "--accent-default": aDef,
    "--accent-hover": aHover,
    "--accent-subtle": aSubtle
  };
  const setTheme = next => setTweak("dark", (typeof next === "function" ? next(theme) : next) === "dark");
  const [panelOpen, setPanelOpen] = React.useState(true);
  const [screen, setScreen] = React.useState("initial"); // initial|loading|difficulty|wordlist|error
  const [analyzed, setAnalyzed] = React.useState(false);
  const [level, setLevel] = React.useState(0); // applied level (article renders at)
  const [selected, setSelected] = React.useState(0); // previewing level on the scale
  const [previewLoading, setPreviewLoading] = React.useState(false);
  const [rewriting, setRewriting] = React.useState(false);
  const [popup, setPopup] = React.useState(null); // {rect, variant, word}
  const [toast, setToast] = React.useState(null);
  const [terms, setTerms] = React.useState([]);
  const [errorKind, setErrorKind] = React.useState("rewrite");
  const [selHint, setSelHint] = React.useState(null);
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  const toolbarState = screen === "loading" || rewriting ? "processing" : "active";

  // ---- flow ----
  const analyze = () => {
    setScreen("loading");
    setPopup(null);
    setPanelOpen(true);
    setTimeout(() => {
      setAnalyzed(true);
      setLevel(0);
      setSelected(0);
      setPreviewLoading(false);
      setScreen("difficulty");
    }, 2600);
  };
  // Analyze triggered from the inline popup: keep the popup anchored to the word,
  // show progress inside it, then reveal the term's explanation when done.
  const analyzeForTerm = () => {
    setScreen("loading");
    setPanelOpen(true);
    setPopup(p => p ? {
      ...p,
      variant: "analyzing"
    } : p);
    setTimeout(() => {
      setAnalyzed(true);
      setLevel(0);
      setSelected(0);
      setPreviewLoading(false);
      setScreen("difficulty");
      setPopup(p => p ? {
        ...p,
        variant: "post"
      } : p);
    }, 2600);
  };
  const selectLevel = next => {
    if (rewriting) return;
    setSelected(next);
    if (tw.applyMode === "instant") {
      if (next === level) {
        setPreviewLoading(false);
        return;
      }
      setRewriting(true);
      setTimeout(() => {
        setLevel(next);
        setRewriting(false);
        setPreviewLoading(false);
      }, 1700);
      return;
    }
    if (next !== level) {
      setPreviewLoading(true);
      setTimeout(() => setPreviewLoading(false), 850);
    } else setPreviewLoading(false);
  };
  const commitRewrite = () => {
    if (selected === level) return;
    setRewriting(true);
    setTimeout(() => {
      setLevel(selected);
      setRewriting(false);
      setPreviewLoading(false);
    }, 1700);
  };
  const restore = () => {
    setSelected(0);
    setPreviewLoading(false);
    setRewriting(true);
    setTimeout(() => {
      setLevel(0);
      setRewriting(false);
    }, 1500);
  };

  // ---- word lookup ----
  const selectWord = (e, wordObj) => {
    e.stopPropagation();
    setSelHint(null);
    const r = e.currentTarget.getBoundingClientRect();
    setPopup({
      rect: {
        left: r.left,
        right: r.right,
        top: r.top,
        bottom: r.bottom,
        cx: r.left + r.width / 2
      },
      variant: analyzed ? "post" : "pre",
      word: wordObj
    });
  };
  const saveTerm = () => {
    if (!popup) return;
    const w = popup.word;
    setTerms(prev => prev.find(t => t.term === w.word) ? prev : [{
      term: w.word,
      def: w.def
    }, ...prev]);
    setPopup(null);
    setToast({
      term: w.word
    });
    setTimeout(() => setToast(null), 2200);
  };

  // ---- long-selection edge case ----
  const onArticleMouseUp = () => {
    const sel = window.getSelection();
    const text = sel ? sel.toString().trim() : "";
    const tooLong = text && (text.length > 26 || /[.!?;,]/.test(text) || text.split(/\s+/).length > 4);
    if (tooLong) {
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      setSelHint({
        x: rect.left + rect.width / 2,
        y: rect.top - 6
      });
      setPopup(null);
    }
  };
  React.useEffect(() => {
    if (!selHint) return;
    const h = () => {
      setSelHint(null);
      const s = window.getSelection();
      s && s.removeAllRanges && s.removeAllRanges();
    };
    const t = setTimeout(() => window.addEventListener("mousedown", h, {
      once: true
    }), 0);
    const auto = setTimeout(() => setSelHint(null), 2600);
    return () => {
      clearTimeout(t);
      clearTimeout(auto);
      window.removeEventListener("mousedown", h);
    };
  }, [selHint]);

  // ---- dismiss popup on outside click ----
  React.useEffect(() => {
    if (!popup) return;
    const h = e => {
      if (!e.target.closest("[data-popup]") && !e.target.closest("[data-word]")) setPopup(null);
    };
    window.addEventListener("mousedown", h);
    return () => window.removeEventListener("mousedown", h);
  }, [popup]);
  const resetAll = () => {
    setScreen("initial");
    setAnalyzed(false);
    setLevel(0);
    setSelected(0);
    setPreviewLoading(false);
    setRewriting(false);
    setTerms([]);
    setPopup(null);
    setSelHint(null);
    setPanelOpen(true);
    setCopied(false);
  };
  const articleDimmed = rewriting;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      background: "var(--surface-subtle)",
      fontFamily: "var(--font-sans)",
      overflow: "hidden",
      ...accentVars
    }
  }, /*#__PURE__*/React.createElement(RuChrome, {
    url: "lemonde.example/transport/centre-ville",
    toolbarState: toolbarState,
    onToolbarClick: () => setPanelOpen(o => !o)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ru-scroll",
    style: {
      position: "relative",
      flex: 1,
      minWidth: 0,
      overflowY: "auto",
      background: READING_BG[theme]
    }
  }, /*#__PURE__*/React.createElement("div", {
    "data-word-area": true,
    onMouseUp: onArticleMouseUp,
    style: {
      opacity: articleDimmed ? 0.4 : 1,
      transition: "opacity .4s ease",
      pointerEvents: articleDimmed ? "none" : "auto"
    }
  }, /*#__PURE__*/React.createElement(RuArticleView, {
    level: analyzed ? level : 0,
    onSelectWord: selectWord,
    theme: theme,
    fontPx: tw.readingSize,
    maxWidth: RU_MEASURE[tw.measure] || 640
  }))), panelOpen && /*#__PURE__*/React.createElement("aside", {
    style: {
      width: "var(--panel-width)",
      flex: "0 0 var(--panel-width)",
      minHeight: 0,
      position: "relative",
      display: "flex",
      flexDirection: "column",
      background: "var(--surface-default)",
      borderLeft: "1px solid var(--border-default)",
      boxShadow: "var(--shadow-md)",
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement(RuPanelHeader, {
    theme: theme,
    onToggleTheme: () => setTheme(t => t === "light" ? "dark" : "light"),
    onClose: () => setPanelOpen(false),
    title: "Readup"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ru-scroll",
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      overflowY: "auto",
      minHeight: 0
    }
  }, screen === "initial" && /*#__PURE__*/React.createElement(RuInitialScreen, {
    onAnalyze: analyze
  }), screen === "loading" && /*#__PURE__*/React.createElement(RuLoadingScreen, null), screen === "difficulty" && /*#__PURE__*/React.createElement(RuDifficultyScreen, {
    selected: selected,
    applied: level,
    previewLoading: previewLoading,
    rewriting: rewriting,
    instant: tw.applyMode === "instant",
    onSelect: selectLevel,
    onCommit: commitRewrite,
    onRestore: restore,
    terms: terms,
    copied: copied,
    onCopyAll: () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    },
    onClear: () => setTerms([])
  }), screen === "error" && /*#__PURE__*/React.createElement(RuErrorScreen, _extends({}, RU_ERRORS[errorKind], {
    onAction: () => setScreen(analyzed ? "difficulty" : "initial")
  }))), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: "var(--space-4)",
      right: "var(--space-4)",
      bottom: "var(--space-4)",
      display: "flex",
      justifyContent: "center",
      animation: "ru-toast .25s ease",
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    term: toast.term
  }, "Saved")))), popup && /*#__PURE__*/React.createElement(RuPopupLayer, {
    popup: popup,
    onAnalyze: analyzeForTerm,
    onSave: saveTerm,
    saved: !!terms.find(t => t.term === popup.word.word)
  }), selHint && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left: selHint.x,
      top: selHint.y,
      transform: "translate(-50%, -100%)",
      zIndex: 92,
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      padding: "var(--space-2) var(--space-3)",
      background: "var(--surface-inverse)",
      color: "var(--text-inverse)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-body-sm)",
      fontWeight: "var(--weight-medium)",
      borderRadius: "var(--radius-sm)",
      boxShadow: "var(--shadow-sm)",
      whiteSpace: "nowrap"
    }
  }, "Select a word or short phrase")), /*#__PURE__*/React.createElement(RuStateNav, {
    onReset: resetAll,
    onSeed: () => {
      setAnalyzed(true);
      setPanelOpen(true);
      setScreen("difficulty");
      setTerms(RU_SEED_TERMS);
    },
    onError: k => {
      setErrorKind(k);
      setPanelOpen(true);
      setScreen("error");
    },
    onLongSel: () => setSelHint({
      x: Math.round(window.innerWidth * 0.32),
      y: 260
    })
  }), /*#__PURE__*/React.createElement(TweaksPanel, {
    title: "Tweaks"
  }, /*#__PURE__*/React.createElement(TweakSection, {
    label: "Brand"
  }), /*#__PURE__*/React.createElement(TweakRow, {
    label: "Accent"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "8px"
    }
  }, Object.keys(RU_ACCENTS).map(k => {
    const on = tw.accent === k;
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      type: "button",
      onClick: () => setTweak("accent", k),
      title: RU_ACCENTS[k].name,
      "aria-label": RU_ACCENTS[k].name,
      "aria-pressed": on,
      style: {
        width: "26px",
        height: "26px",
        borderRadius: "50%",
        cursor: "pointer",
        padding: 0,
        background: RU_ACCENTS[k].swatch,
        border: "2px solid " + (on ? "var(--text-primary)" : "transparent"),
        boxShadow: "0 0 0 1px rgba(0,0,0,.12) inset"
      }
    });
  }))), /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Dark mode",
    value: tw.dark,
    onChange: v => setTweak("dark", v)
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Reading"
  }), /*#__PURE__*/React.createElement(TweakSlider, {
    label: "Text size",
    value: tw.readingSize,
    min: 16,
    max: 24,
    step: 1,
    unit: "px",
    onChange: v => setTweak("readingSize", v)
  }), /*#__PURE__*/React.createElement(TweakRadio, {
    label: "Column width",
    value: tw.measure,
    options: ["narrow", "regular", "wide"],
    onChange: v => setTweak("measure", v)
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Behavior"
  }), /*#__PURE__*/React.createElement(TweakRadio, {
    label: "Difficulty",
    value: tw.applyMode,
    options: ["preview", "instant"],
    onChange: v => setTweak("applyMode", v)
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "-2px 2px 0",
      fontSize: "11px",
      lineHeight: 1.5,
      color: "var(--text-secondary)"
    }
  }, tw.applyMode === "preview" ? "Preview a level, then rewrite the full article." : "Picking a level rewrites the article immediately.")), /*#__PURE__*/React.createElement("style", null, `
        @keyframes ru-toast { from { transform: translateY(6px); } to { transform: none; } }
        @keyframes ru-load { 0% { left: -45%; } 100% { left: 100%; } }
        @keyframes ru-pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .35; transform: scale(.6); } }
        @keyframes ru-pop { from { transform: translateY(-4px); } to { transform: none; } }
        @keyframes ru-progress { 0% { width: 4%; } 60% { width: 72%; } 100% { width: 100%; } }
        /* Wireframe parity: the difficulty scale has no left "Easier" arrow — click a stop directly */
        .ru-noarrow > div > div:first-child > div:first-child { display: none !important; }
      `));
}

// ---------- Popup positioning layer ----------
function RuPopupLayer({
  popup,
  onAnalyze,
  onSave,
  saved
}) {
  const ref = React.useRef(null);
  const r = popup.rect;
  // Sensible default: centered below the word, clamped to the viewport.
  const [pos, setPos] = React.useState(() => ({
    left: Math.max(12, Math.min(r.cx - 130, window.innerWidth - 272)),
    top: r.bottom + 10,
    arrow: "top",
    arrowOffset: 120
  }));
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const w = el.offsetWidth,
      h = el.offsetHeight;
    const margin = 10;
    const below = r.bottom + margin + h < window.innerHeight - 8;
    let left = Math.max(12, Math.min(r.cx - w / 2, window.innerWidth - w - 12));
    const top = below ? r.bottom + margin : Math.max(8, r.top - margin - h);
    const arrow = below ? "top" : "bottom";
    const arrowOffset = Math.max(16, Math.min(r.cx - left - 9, w - 32));
    setPos({
      left,
      top,
      arrow,
      arrowOffset
    });
  }, [popup]);
  return /*#__PURE__*/React.createElement("div", {
    "data-popup": true,
    ref: ref,
    style: {
      position: "fixed",
      left: pos.left,
      top: pos.top,
      zIndex: 90,
      animation: "ru-pop .14s ease"
    }
  }, popup.variant === "analyzing" ? /*#__PURE__*/React.createElement(RuAnalyzingCard, {
    arrow: pos.arrow,
    arrowOffset: pos.arrowOffset,
    term: popup.word.word
  }) : /*#__PURE__*/React.createElement(InlineHelpPopup, {
    variant: popup.variant,
    arrow: pos.arrow,
    arrowOffset: pos.arrowOffset,
    term: popup.word.word,
    definition: popup.word.def,
    example: popup.word.example,
    saved: saved,
    onAnalyze: onAnalyze,
    onSave: onSave
  }));
}

// Progress card shown in-place while the article is analyzed to explain the term.
// Mirrors InlineHelpPopup's shell + pointer so it morphs seamlessly into the result.
function RuAnalyzingCard({
  arrow,
  arrowOffset,
  term
}) {
  const pointerSize = 9;
  const base = {
    position: "absolute",
    left: `${arrowOffset}px`,
    width: `${pointerSize * 2}px`,
    height: `${pointerSize}px`,
    background: "var(--surface-default)"
  };
  const pointer = arrow === "top" ? {
    ...base,
    top: `-${pointerSize - 1}px`,
    borderLeft: "1px solid var(--border-default)",
    borderTop: "1px solid var(--border-default)",
    clipPath: "polygon(0 100%, 50% 0, 100% 100%)"
  } : {
    ...base,
    bottom: `-${pointerSize - 1}px`,
    borderRight: "1px solid var(--border-default)",
    borderBottom: "1px solid var(--border-default)",
    clipPath: "polygon(0 0, 50% 100%, 100% 0)"
  };
  return /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    style: {
      position: "relative",
      maxWidth: "var(--popup-max-width)",
      width: "max-content",
      background: "var(--surface-default)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-sm)",
      padding: "var(--space-4)",
      fontFamily: "var(--font-sans)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: pointer,
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      minWidth: "164px"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-popup-body)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-primary)"
    }
  }, "Analyzing the article to explain ", /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: "var(--weight-semibold)"
    }
  }, "\u201C", term, "\u201D"), "\u2026"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "4px",
      borderRadius: "2px",
      background: "var(--accent-subtle)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: 0,
      width: "0%",
      background: "var(--accent-default)",
      borderRadius: "2px",
      animation: "ru-progress 2.5s ease-out forwards"
    }
  }))));
}

// ---------- Prototype state navigator (scaffolding, not product UI) ----------
const ruNavCard = {
  background: "var(--surface-default)",
  border: "1px solid var(--border-default)",
  borderRadius: "var(--radius-md)",
  boxShadow: "var(--shadow-md)",
  padding: "10px 12px",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  minWidth: "184px"
};
const ruNavLabel = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  fontSize: "10px",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "var(--text-secondary)",
  fontWeight: 700,
  fontFamily: "var(--font-sans)"
};
const ruNavBtn = {
  appearance: "none",
  border: "1px solid var(--border-default)",
  background: "var(--surface-subtle)",
  color: "var(--text-primary)",
  borderRadius: "var(--radius-sm)",
  padding: "5px 9px",
  fontSize: "12px",
  fontWeight: 500,
  cursor: "pointer",
  fontFamily: "var(--font-sans)",
  textAlign: "left"
};
function RuStateNav({
  onReset,
  onSeed,
  onError,
  onLongSel
}) {
  const [open, setOpen] = React.useState(true);
  const [errOpen, setErrOpen] = React.useState(false);
  const [icons, setIcons] = React.useState(false);
  const errors = [["language", "Language undetected"], ["extraction", "Extraction failed"], ["rewrite", "Rewrite failed"], ["offline", "No connection"], ["tooShort", "Article too short"]];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left: "16px",
      bottom: "16px",
      zIndex: 60
    }
  }, open ? /*#__PURE__*/React.createElement("div", {
    style: ruNavCard
  }, /*#__PURE__*/React.createElement("div", {
    style: ruNavLabel
  }, /*#__PURE__*/React.createElement("span", null, "Prototype states"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOpen(false),
    "aria-label": "Collapse",
    style: {
      appearance: "none",
      border: 0,
      background: "transparent",
      color: "var(--text-secondary)",
      cursor: "pointer",
      fontSize: "13px",
      lineHeight: 1,
      padding: 0
    }
  }, "\u2013")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "6px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: ruNavBtn,
    onClick: onReset
  }, "Reset to start"), /*#__PURE__*/React.createElement("button", {
    style: ruNavBtn,
    onClick: onSeed
  }, "Seed word list"), /*#__PURE__*/React.createElement("button", {
    style: ruNavBtn,
    onClick: () => setErrOpen(v => !v)
  }, "Error states ", errOpen ? "▾" : "▸"), errOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
      paddingLeft: "8px"
    }
  }, errors.map(([k, lbl]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    style: {
      ...ruNavBtn,
      fontSize: "11.5px",
      padding: "4px 8px"
    },
    onClick: () => {
      onError(k);
      setErrOpen(false);
    }
  }, lbl))), /*#__PURE__*/React.createElement("button", {
    style: ruNavBtn,
    onClick: onLongSel
  }, "Long-selection hint"), /*#__PURE__*/React.createElement("button", {
    style: ruNavBtn,
    onClick: () => setIcons(true)
  }, "Toolbar icon states"))) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOpen(true),
    style: {
      ...ruNavBtn,
      ...ruNavCard,
      minWidth: 0,
      flexDirection: "row",
      alignItems: "center",
      gap: "6px",
      padding: "8px 12px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "7px",
      height: "7px",
      borderRadius: "50%",
      background: "var(--accent-default)"
    }
  }), "Prototype states")), icons && /*#__PURE__*/React.createElement("div", {
    onClick: () => setIcons(false),
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(20,18,14,.45)",
      zIndex: 80,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      background: "var(--surface-default)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-md)",
      boxShadow: "var(--shadow-md)",
      padding: "var(--space-8) var(--space-10)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 var(--space-2)",
      fontSize: "var(--text-heading-lg)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--text-primary)"
    }
  }, "Toolbar icon states"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 var(--space-6)",
      fontSize: "var(--text-body-sm)",
      color: "var(--text-secondary)"
    }
  }, "Shown in the browser toolbar at 16px (1\xD7) and 32px (2\xD7)."), /*#__PURE__*/React.createElement(RuToolbarIconStates, null))));
}

// ---------- Mount ----------
(function mountReadupHiFi() {
  const NS = window.NewsDecoderDesignSystem_53d83a;
  const el = document.getElementById("stage");
  if (!NS || !NS.Badge || !el || window.__ruHiFiMounted) return;
  window.__ruHiFiMounted = true;
  ReactDOM.createRoot(el).render(/*#__PURE__*/React.createElement(RuScene, null));
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/extension/ru-app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/extension/ru-bits.jsx
try { (() => {
/* global React */
// ============================================================
// Readup Hi-Fi — chrome, header, logo, toolbar-icon states
// ============================================================

let __ruLogoSeq = 0;
function RuLogo({
  size = 20,
  color = "var(--accent-default)"
}) {
  const mid = React.useMemo(() => "ru-logo-" + ++__ruLogoSeq, []);
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 128 128",
    fill: color,
    "aria-label": "Readup",
    style: {
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("mask", {
    id: mid
  }, /*#__PURE__*/React.createElement("rect", {
    width: "128",
    height: "128",
    fill: "#fff"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M39,112 V52 H29 L48,24 L67,52 H57 V112 Z",
    fill: "#000"
  })), /*#__PURE__*/React.createElement("g", {
    mask: `url(#${mid})`
  }, /*#__PURE__*/React.createElement("rect", {
    x: "22",
    y: "16",
    width: "48",
    height: "94",
    rx: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M58,16 H74 C100,16 112,31 112,52 C112,73 100,85 74,85 H58 Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M60,76 L88,76 L112,110 L84,110 Z"
  })));
}

// Live extension toolbar icon in the browser chrome.
// state: "inactive" | "active" | "processing"
function RuToolbarIcon({
  state = "active",
  onClick
}) {
  const color = state === "inactive" ? "var(--text-disabled)" : "var(--accent-default)";
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    "aria-label": "Readup extension",
    title: state === "inactive" ? "Readup — no article detected" : state === "processing" ? "Readup — working…" : "Readup — open panel",
    style: {
      position: "relative",
      width: "30px",
      height: "30px",
      flex: "0 0 auto",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "var(--radius-sm)",
      border: "1px solid " + (hover ? "var(--border-default)" : "transparent"),
      background: hover ? "var(--surface-default)" : "transparent",
      cursor: "pointer",
      transition: "background-color .15s ease, border-color .15s ease"
    }
  }, /*#__PURE__*/React.createElement(RuLogo, {
    size: 17,
    color: color
  }), state === "processing" && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "3px",
      right: "3px",
      width: "6px",
      height: "6px",
      borderRadius: "var(--radius-pill)",
      background: "var(--accent-default)",
      animation: "ru-pulse 1.1s ease-in-out infinite"
    }
  }));
}

// Faux browser window chrome (traffic lights · url · extension icon).
function RuChrome({
  url,
  toolbarState,
  onToolbarClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: "46px",
      flex: "0 0 auto",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      padding: "0 var(--space-4)",
      background: "var(--surface-subtle)",
      borderBottom: "1px solid var(--border-default)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "8px",
      flex: "0 0 auto"
    }
  }, ["#E2655A", "#E2B23F", "#5AA86B"].map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: "11px",
      height: "11px",
      borderRadius: "50%",
      background: c,
      opacity: 0.85
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      height: "28px",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-2)",
      padding: "0 var(--space-3)",
      background: "var(--surface-default)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-sm)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-body-sm)",
      color: "var(--text-secondary)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      flex: "0 0 auto",
      opacity: 0.7
    }
  }, /*#__PURE__*/React.createElement("rect", {
    x: "5",
    y: "11",
    width: "14",
    height: "9",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 11V8a4 4 0 0 1 8 0v3"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, url)), /*#__PURE__*/React.createElement(RuToolbarIcon, {
    state: toolbarState,
    onClick: onToolbarClick
  }));
}
const ruIconBtn = {
  width: "30px",
  height: "30px",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "var(--radius-sm)",
  border: "1px solid transparent",
  background: "transparent",
  color: "var(--text-secondary)",
  cursor: "pointer",
  transition: "background-color .15s ease"
};

// Panel header — logo/back + wordmark + theme toggle + close
function RuPanelHeader({
  theme,
  onToggleTheme,
  onBack,
  onClose,
  title = "Readup"
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-2)",
      padding: "var(--space-4) var(--space-5)",
      flex: "0 0 auto",
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, onBack ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onBack,
    "aria-label": "Back",
    style: ruIconBtn,
    onMouseEnter: e => e.currentTarget.style.background = "var(--surface-subtle)",
    onMouseLeave: e => e.currentTarget.style.background = "transparent"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 5l-7 7 7 7"
  }))) : /*#__PURE__*/React.createElement(RuLogo, {
    size: 20
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-heading-lg)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--text-primary)",
      letterSpacing: "-0.01em"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onToggleTheme,
    "aria-label": "Toggle theme",
    style: ruIconBtn,
    onMouseEnter: e => e.currentTarget.style.background = "var(--surface-subtle)",
    onMouseLeave: e => e.currentTarget.style.background = "transparent"
  }, theme === "dark" ? /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"
  })) : /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 14.5A8 8 0 1 1 9.5 4 6.3 6.3 0 0 0 20 14.5Z"
  }))), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    "aria-label": "Close panel",
    style: ruIconBtn,
    onMouseEnter: e => e.currentTarget.style.background = "var(--surface-subtle)",
    onMouseLeave: e => e.currentTarget.style.background = "transparent"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M18 6L6 18"
  }))));
}

// The three toolbar extension-icon states, shown at 1× and 2× — reference card.
function RuToolbarIconStates() {
  const states = [{
    key: "inactive",
    label: "Inactive",
    sub: "non-article page",
    color: "var(--text-disabled)",
    proc: false
  }, {
    key: "active",
    label: "Active",
    sub: "article detected",
    color: "var(--accent-default)",
    proc: false
  }, {
    key: "processing",
    label: "Processing",
    sub: "analyzing / rewriting",
    color: "var(--accent-default)",
    proc: true
  }];
  const tile = {
    width: "44px",
    height: "44px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--surface-subtle)",
    border: "1px solid var(--border-default)",
    borderRadius: "var(--radius-md)"
  };
  const dot = (sz, off) => ({
    position: "absolute",
    right: off,
    top: off,
    width: sz,
    height: sz,
    borderRadius: "var(--radius-pill)",
    background: "var(--accent-default)",
    animation: "ru-pulse 1.1s ease-in-out infinite"
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-8)"
    }
  }, states.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.key,
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-3)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: tile
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      display: "inline-flex"
    }
  }, /*#__PURE__*/React.createElement(RuLogo, {
    size: 16,
    color: s.color
  }), s.proc && /*#__PURE__*/React.createElement("span", {
    style: dot("6px", "-4px")
  }))), /*#__PURE__*/React.createElement("div", {
    style: tile
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      display: "inline-flex"
    }
  }, /*#__PURE__*/React.createElement(RuLogo, {
    size: 30,
    color: s.color
  }), s.proc && /*#__PURE__*/React.createElement("span", {
    style: dot("8px", "-3px")
  })))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-label-md)",
      fontWeight: "var(--weight-medium)",
      color: "var(--text-primary)"
    }
  }, s.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-label-sm)",
      color: "var(--text-secondary)"
    }
  }, s.sub))));
}
Object.assign(window, {
  RuLogo,
  RuToolbarIcon,
  RuChrome,
  RuPanelHeader,
  RuToolbarIconStates
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/extension/ru-bits.jsx", error: String((e && e.message) || e) }); }

// ui_kits/extension/ru-data.jsx
try { (() => {
/* global React */
// ============================================================
// Readup Hi-Fi — content model
// The reader is learning FRENCH and reading a French article from
// lemonde.example. Difficulty rewrites the article (Original → Easier 3).
// Looking up a French word gives an English gloss + a French example.
// ============================================================

// Per-level article. p1 is an array of parts; one part is the looked-up
// word object {word, def, example}. p2 is a plain string.
const RU_ARTICLE = {
  kicker: "Urbanisme",
  title: "Le conseil approuve un plan de transport pour le centre-ville",
  byline: "Le Monde · Camille Roussel",
  levels: {
    0: {
      p1: ["Le conseil municipal a approuvé un plan de transport controversé pour le centre-ville à l’issue de plusieurs mois de débats ", {
        word: "houleux",
        def: "heated; stormy",
        example: "Le débat fut houleux jusqu’au vote final."
      }, ". Les élus espèrent désengorger les artères principales, tandis que les commerçants redoutent une baisse de la fréquentation."],
      p2: "Les partisans du projet soutiennent qu’il rendra la ville plus respirable ; ses détracteurs y voient une contrainte imposée sans véritable concertation avec les riverains.",
      p3: "Le calendrier de mise en œuvre s’étalera sur deux exercices budgétaires, le temps de réaménager les principaux carrefours et d’installer la nouvelle signalisation."
    },
    1: {
      p1: ["Le conseil municipal a voté un nouveau plan de transport pour le centre-ville, après plusieurs mois de débats. Les élus veulent réduire la ", {
        word: "circulation",
        def: "traffic",
        example: "La circulation est dense le matin."
      }, ". Mais les commerçants ont peur de perdre des clients."],
      p2: "Ceux qui soutiennent le projet pensent qu’il rendra la ville plus agréable. Ceux qui sont contre trouvent qu’on ne leur a pas assez demandé leur avis.",
      p3: "Le plan sera mis en place sur deux ans. Pendant ce temps, la ville va refaire les grands carrefours et poser de nouveaux panneaux."
    },
    2: {
      p1: ["Le conseil municipal a voté un nouveau plan pour les transports du centre-ville, après des mois de ", {
        word: "discussion",
        def: "discussion; talks",
        example: "La discussion a duré longtemps."
      }, ". Les élus veulent moins de voitures. Les commerçants ont peur de perdre des clients."],
      p2: "Certains aiment le projet. Ils pensent que la ville sera plus calme. D’autres ne sont pas d’accord. Ils disent qu’on ne leur a pas demandé leur avis.",
      p3: "Le plan sera mis en place sur deux ans. La ville va refaire les grands carrefours et poser de nouveaux panneaux."
    },
    3: {
      p1: ["Le conseil a voté un nouveau ", {
        word: "plan",
        def: "plan",
        example: "C’est un bon plan."
      }, " pour les transports du centre-ville. Les élus veulent moins de voitures. Les commerçants ont peur. Ils peuvent perdre des clients."],
      p2: "Des gens aiment le plan. Ils pensent que la ville sera plus calme. D’autres gens n’aiment pas le plan.",
      p3: "La ville va changer les grands carrefours. Elle va aussi poser de nouveaux panneaux. Cela va durer deux ans."
    }
  }
};

// Panel preview card text = the first paragraph as a clean string per level.
const RU_SAMPLES = {
  0: "Le conseil municipal a approuvé un plan de transport controversé pour le centre-ville à l’issue de plusieurs mois de débats houleux. Les élus espèrent désengorger les artères principales, tandis que les commerçants redoutent une baisse de la fréquentation.",
  1: "Le conseil municipal a voté un nouveau plan de transport pour le centre-ville, après plusieurs mois de débats. Les élus veulent réduire la circulation. Mais les commerçants ont peur de perdre des clients.",
  2: "Le conseil municipal a voté un nouveau plan pour les transports du centre-ville, après des mois de discussion. Les élus veulent moins de voitures. Les commerçants ont peur de perdre des clients.",
  3: "Le conseil a voté un nouveau plan pour les transports du centre-ville. Les élus veulent moins de voitures. Les commerçants ont peur. Ils peuvent perdre des clients."
};
const RU_LEVEL_LABEL = {
  0: "Original",
  1: "Easier 1",
  2: "Easier 2",
  3: "Easier 3"
};

// Two-line truncated detection preview shown before analysis.
const RU_DETECT_PREVIEW = "Le conseil municipal a approuvé un plan de transport controversé pour le centre-ville à l’issue de plusieurs mois de débats houleux…";
const RU_ERRORS = {
  language: {
    message: "We couldn’t detect the article language.",
    actionLabel: "Dismiss"
  },
  extraction: {
    message: "We couldn’t read this article. It may be behind a paywall or use an unsupported format.",
    actionLabel: "Dismiss"
  },
  rewrite: {
    message: "Something went wrong. Please try again.",
    actionLabel: "Retry"
  },
  offline: {
    message: "Check your internet connection and retry.",
    actionLabel: "Retry"
  },
  tooShort: {
    message: "This article is too short to adjust.",
    actionLabel: "Dismiss"
  }
};
const RU_SEED_TERMS = [{
  term: "houleux",
  def: "heated; stormy"
}, {
  term: "désengorger",
  def: "to relieve congestion"
}, {
  term: "artère",
  def: "a main road; thoroughfare"
}, {
  term: "fréquentation",
  def: "footfall; patronage"
}, {
  term: "riverain",
  def: "a local resident"
}];
Object.assign(window, {
  RU_ARTICLE,
  RU_SAMPLES,
  RU_LEVEL_LABEL,
  RU_DETECT_PREVIEW,
  RU_ERRORS,
  RU_SEED_TERMS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/extension/ru-data.jsx", error: String((e && e.message) || e) }); }

// ui_kits/extension/ru-screens.jsx
try { (() => {
/* global React, RU_SAMPLES, RU_LEVEL_LABEL, RU_DETECT_PREVIEW */
// ============================================================
// Readup Hi-Fi — panel screens
// ============================================================
const {
  Button,
  TextLink,
  Badge,
  DifficultyScale,
  ErrorBlock,
  EmptyState
} = window.NewsDecoderDesignSystem_53d83a;
const ruBodyPad = {
  padding: "var(--space-5)"
};
const ruMicroLabel = {
  margin: 0,
  fontSize: "var(--text-label-sm)",
  letterSpacing: "var(--tracking-caps)",
  textTransform: "uppercase",
  color: "var(--text-secondary)",
  fontWeight: "var(--weight-semibold)"
};
const ruPvCard = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  padding: "var(--space-3) var(--space-4)",
  border: "1px solid var(--border-default)",
  borderRadius: "var(--radius-md)",
  background: "var(--surface-subtle)"
};
const ruPvCap = {
  fontSize: "var(--text-label-sm)",
  letterSpacing: "var(--tracking-caps)",
  textTransform: "uppercase",
  color: "var(--text-secondary)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-2)",
  fontWeight: "var(--weight-medium)"
};
const ruPvText = {
  margin: 0,
  fontSize: "var(--text-body-sm)",
  lineHeight: "var(--leading-relaxed)",
  color: "var(--text-primary)",
  textWrap: "pretty"
};
const ruSkLine = {
  height: "9px",
  borderRadius: "3px",
  background: "var(--border-subtle)"
};
const ruTextBtn = {
  appearance: "none",
  border: 0,
  background: "none",
  padding: 0,
  cursor: "pointer",
  fontFamily: "var(--font-sans)",
  fontSize: "var(--text-label-md)",
  fontWeight: "var(--weight-medium)",
  color: "var(--accent-default)"
};

// ---- 2A · Initial (article detected) ----
function RuInitialScreen({
  onAnalyze
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: ruBodyPad
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      padding: "var(--space-4)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-md)",
      background: "var(--surface-subtle)"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    flag: "\uD83C\uDDEB\uD83C\uDDF7"
  }, "Looks like a French article"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-body-md)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-primary)",
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden"
    }
  }, RU_DETECT_PREVIEW)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    fullWidth: true,
    onClick: onAnalyze
  }, "Analyze Article")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "var(--space-4) 0 0",
      fontSize: "var(--text-body-sm)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-secondary)"
    }
  }, "We\u2019ll read the article and let you adjust its difficulty."));
}

// ---- 2B · Analysis loading (calm sliding bar + sequenced status, no spinner) ----
function RuLoadingScreen() {
  const msgs = ["Reading article…", "Analyzing difficulty…", "Almost ready…"];
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setI(p => Math.min(p + 1, msgs.length - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...ruBodyPad,
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      gap: "var(--space-5)",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: "200px",
      height: "4px",
      borderRadius: "2px",
      background: "var(--accent-subtle)",
      overflow: "hidden",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 0,
      bottom: 0,
      width: "45%",
      background: "var(--accent-default)",
      borderRadius: "2px",
      animation: "ru-load 1.3s ease-in-out infinite"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-1)"
    }
  }, msgs.map((m, idx) => /*#__PURE__*/React.createElement("p", {
    key: idx,
    style: {
      margin: 0,
      fontSize: "var(--text-body-sm)",
      fontWeight: idx === i ? "var(--weight-medium)" : "var(--weight-regular)",
      color: idx === i ? "var(--text-primary)" : idx < i ? "var(--text-secondary)" : "var(--text-disabled)",
      transition: "color .3s ease"
    }
  }, m))));
}

// ---- G3 · Difficulty control — preview-before-commit, saved terms inline ----
function RuDifficultyScreen({
  selected,
  applied,
  previewLoading,
  rewriting,
  instant,
  onSelect,
  onCommit,
  onRestore,
  terms,
  onCopyAll,
  onClear,
  copied
}) {
  const label = RU_LEVEL_LABEL[selected];
  const isPreviewing = selected !== applied;
  const empty = terms.length === 0;
  let capState = "Preview",
    capRight = null;
  if (rewriting) capState = "Preview";else if (!isPreviewing && applied === 0) capState = "Reading";else if (!isPreviewing && applied > 0) {
    capState = "Applied";
    capRight = "check";
  } else capRight = previewLoading ? "loading" : null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...ruBodyPad,
      display: "flex",
      flexDirection: "column",
      flex: "1 0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-3)",
      height: "20px",
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: ruMicroLabel
  }, "Reading level"), applied > 0 && !rewriting && /*#__PURE__*/React.createElement(TextLink, {
    onClick: onRestore
  }, "Restore original")), /*#__PURE__*/React.createElement("div", {
    className: "ru-noarrow",
    style: {
      marginTop: "var(--space-4)",
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement(DifficultyScale, {
    value: selected,
    onChange: onSelect,
    loading: rewriting,
    showDescription: false
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      ...ruPvCard,
      opacity: rewriting ? 0.5 : 1,
      marginTop: "var(--space-5)",
      transition: "opacity .3s ease",
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: ruPvCap
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: "nowrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "13px",
      marginRight: "2px"
    },
    "aria-hidden": "true"
  }, "\uD83C\uDDEB\uD83C\uDDF7"), " ", capState, " \xB7 ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--text-primary)",
      fontWeight: "var(--weight-semibold)"
    }
  }, label)), capRight === "loading" && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-label-sm)",
      color: "var(--text-secondary)",
      fontWeight: "var(--weight-medium)",
      textTransform: "none",
      letterSpacing: 0
    }
  }, "Generating\u2026"), capRight === "check" && /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--accent-default)",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  }))), previewLoading ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "7px",
      paddingTop: "2px",
      paddingBottom: "2px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: ruSkLine
  }), /*#__PURE__*/React.createElement("div", {
    style: ruSkLine
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...ruSkLine,
      width: "55%"
    }
  })) : /*#__PURE__*/React.createElement("p", {
    style: ruPvText
  }, RU_SAMPLES[selected])), rewriting ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-4)",
      flex: "0 0 auto",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-body-sm)",
      color: "var(--text-primary)",
      fontWeight: "var(--weight-medium)"
    }
  }, "Rewriting full article\u2026")) : isPreviewing && !instant ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-4)",
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    fullWidth: true,
    disabled: previewLoading,
    onClick: previewLoading ? undefined : onCommit
  }, "Rewrite full article"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "var(--space-3) 0 0",
      textAlign: "center",
      fontSize: "var(--text-label-sm)",
      color: "var(--text-secondary)"
    }
  }, "Article stays as-is until you rewrite.")) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-5)",
      paddingTop: "var(--space-4)",
      borderTop: "1px solid var(--border-subtle)",
      flex: "0 0 auto",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-3)",
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: ruMicroLabel
  }, "Saved terms (", terms.length, ")"), !empty && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onCopyAll,
    style: ruTextBtn
  }, copied ? "Copied ✓" : "Copy all"), /*#__PURE__*/React.createElement(TextLink, {
    tone: "danger",
    onClick: onClear
  }, "Clear"))), empty ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "var(--space-3) 0 0",
      fontSize: "var(--text-body-sm)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-secondary)",
      textWrap: "pretty"
    }
  }, "No terms yet. Select a word or short phrase while reading to save it here.") : /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-3)",
      display: "flex",
      flexDirection: "column"
    }
  }, terms.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.25fr",
      gap: "var(--space-3)",
      padding: "var(--space-3) 0",
      borderBottom: i === terms.length - 1 ? "none" : "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-body-sm)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--text-primary)"
    }
  }, t.term), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-body-sm)",
      color: "var(--text-secondary)",
      lineHeight: "var(--leading-normal)"
    }
  }, t.def)))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "var(--space-4) 0 0",
      flex: "0 0 auto",
      fontSize: "var(--text-label-sm)",
      color: "var(--text-secondary)",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8v4l2.5 2"
  })), "Clears when you close this tab.")));
}

// ---- G7 · Error ----
function RuErrorScreen({
  message,
  actionLabel,
  onAction
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...ruBodyPad,
      display: "flex",
      flexDirection: "column",
      flex: 1,
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(ErrorBlock, {
    message: message,
    actionLabel: actionLabel,
    onAction: onAction
  }));
}
Object.assign(window, {
  RuInitialScreen,
  RuLoadingScreen,
  RuDifficultyScreen,
  RuErrorScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/extension/ru-screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/extension/tweaks-panel.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/extension/tweaks-panel.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.ErrorBlock = __ds_scope.ErrorBlock;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.DifficultyScale = __ds_scope.DifficultyScale;

__ds_ns.InlineHelpPopup = __ds_scope.InlineHelpPopup;

})();
