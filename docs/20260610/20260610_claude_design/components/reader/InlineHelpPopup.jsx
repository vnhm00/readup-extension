import React from "react";
import { Button } from "../core/Button.jsx";

/**
 * InlineHelpPopup — floats over article text, anchored to the selected word.
 * Three variants: "pre" (invite to analyze), "analyzing" (in-place progress while the
 * article is analyzed to explain the term), and "post" (term + definition + example + save).
 */
export function InlineHelpPopup({
  variant = "post",
  term = "ubiquitous",
  definition = "present everywhere; found in all places",
  example = "Smartphones are now ubiquitous in modern life.",
  arrow = "top",       // which edge the pointer sits on
  arrowOffset = 28,    // px from the left edge to the pointer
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
    borderTop: "1px solid var(--border-default)",
  };
  const pointer = arrow === "top"
    ? { ...pointerCommon, top: `-${pointerSize - 1}px`, clipPath: "polygon(0 100%, 50% 0, 100% 100%)" }
    : { ...pointerCommon, bottom: `-${pointerSize - 1}px`, borderLeft: "none", borderTop: "none", borderRight: "1px solid var(--border-default)", borderBottom: "1px solid var(--border-default)", clipPath: "polygon(0 0, 50% 100%, 100% 0)" };

  return (
    <div
      role="dialog"
      style={{
        position: "relative",
        maxWidth: "var(--popup-max-width)",
        width: "max-content",
        background: "var(--surface-default)",
        border: "1px solid var(--border-default)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-sm)",
        padding: "var(--space-4)",
        fontFamily: "var(--font-sans)",
        ...style,
      }}
      {...rest}
    >
      <span style={pointer} aria-hidden="true" />

      {variant === "pre" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          <p style={{ margin: 0, fontSize: "var(--text-popup-body)", lineHeight: "var(--leading-relaxed)", color: "var(--text-primary)" }}>
            Analyze the article to explain this term.
          </p>
          <Button variant="primary" size="sm" onClick={onAnalyze}>Analyze Article</Button>
        </div>
      ) : variant === "analyzing" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", minWidth: "164px" }}>
          <p style={{ margin: 0, fontSize: "var(--text-popup-body)", lineHeight: "var(--leading-relaxed)", color: "var(--text-primary)" }}>
            Analyzing the article to explain <b style={{ fontWeight: "var(--weight-semibold)" }}>“{term}”</b>…
          </p>
          <div style={{ position: "relative", height: "4px", borderRadius: "2px", background: "var(--accent-subtle)", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: "0%", background: "var(--accent-default)", borderRadius: "2px", animation: "nd-help-progress 2.5s ease-out forwards" }} />
          </div>
          <style>{`@keyframes nd-help-progress{0%{width:4%}60%{width:72%}100%{width:100%}}`}</style>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          <h3 style={{ margin: 0, fontSize: "var(--text-popup-term)", fontWeight: "var(--weight-semibold)", lineHeight: "var(--leading-tight)", color: "var(--text-primary)" }}>
            {term}
          </h3>
          <div style={{ height: "1px", background: "var(--border-subtle)" }} />
          <p style={{ margin: 0, fontSize: "var(--text-popup-body)", lineHeight: "var(--leading-relaxed)", color: "var(--text-primary)" }}>
            <span style={{ color: "var(--text-secondary)" }}>Definition: </span>{definition}
          </p>
          <p style={{ margin: 0, fontSize: "var(--text-popup-body)", lineHeight: "var(--leading-relaxed)", color: "var(--text-secondary)", fontStyle: "italic" }}>
            “{example}”
          </p>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "var(--space-1)" }}>
            <Button variant="secondary" size="sm" onClick={onSave} disabled={saved}
              iconRight={!saved && (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              )}>
              {saved ? "Saved" : "Save term"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
