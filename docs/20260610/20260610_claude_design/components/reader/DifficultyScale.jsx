import React from "react";

const STEPS = [
  { value: 0, label: "Original", desc: "Original — written for native speakers" },
  { value: 1, label: "Easier 1", desc: "Easier 1 — simpler words, shorter sentences" },
  { value: 2, label: "Easier 2", desc: "Easier 2 — plain language throughout" },
  { value: 3, label: "Easier 3", desc: "Easier 3 — the simplest version we can make" },
];

const CEILING_TIP = "This is already the original article";

/**
 * DifficultyScale — the core control. Horizontal track, 4 positions.
 * Original is rightmost (the ceiling); Easier 3 is leftmost (the floor).
 * Moving LEFT simplifies. Click a stop directly — there is no arrow button.
 */
export function DifficultyScale({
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

  const pick = (v) => { if (interactive) onChange(v); };

  const Tooltip = ({ text, side }) => (
    <span style={{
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
      pointerEvents: "none",
    }}>{text}</span>
  );

  return (
    <div style={{ fontFamily: "var(--font-sans)", ...style }} {...rest}>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
        {/* Track + dots (no arrow button — click a stop directly) */}
        <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: "var(--space-3)", paddingTop: "var(--space-1)" }}>
          <div style={{ position: "relative", height: "20px", display: "flex", alignItems: "center" }}>
            {/* base line */}
            <div style={{ position: "absolute", left: "6px", right: "6px", height: "2px", background: "var(--border-default)", borderRadius: "2px" }} />
            {/* dots */}
            <div style={{ position: "relative", flex: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              {display.map((s) => {
                const isActive = s.value === value;
                return (
                  <button
                    key={s.value}
                    type="button"
                    aria-label={s.label}
                    aria-pressed={isActive}
                    disabled={!interactive}
                    onClick={() => pick(s.value)}
                    style={{
                      appearance: "none", padding: 0, margin: 0, background: "none", border: 0,
                      width: "20px", height: "20px",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      cursor: interactive ? "pointer" : "default",
                    }}
                  >
                    <span style={{
                      width: isActive ? "16px" : "11px",
                      height: isActive ? "16px" : "11px",
                      borderRadius: "var(--radius-pill)",
                      background: isActive ? "var(--accent-default)" : "var(--surface-default)",
                      border: isActive ? "2px solid var(--accent-default)" : "2px solid var(--border-default)",
                      boxShadow: isActive ? "0 0 0 4px var(--accent-subtle)" : "none",
                      transition: "all .15s ease",
                    }} />
                  </button>
                );
              })}
            </div>
          </div>
          {/* labels */}
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            {display.map((s) => {
              const isActive = s.value === value;
              return (
                <span key={s.value} style={{
                  flex: 1,
                  textAlign: "center",
                  fontSize: "var(--text-label-sm)",
                  fontWeight: isActive ? "var(--weight-semibold)" : "var(--weight-medium)",
                  color: isActive ? "var(--accent-default)" : "var(--text-secondary)",
                }}>{s.label}</span>
              );
            })}
          </div>

          {/* ceiling hover region (right end) */}
          {atCeiling && !loading && (
            <span
              onMouseEnter={() => setTip("ceiling")}
              onMouseLeave={() => setTip(null)}
              style={{ position: "absolute", top: 0, right: "-10px", width: "60px", height: "20px" }}
            />
          )}
          {tip === "ceiling" && <Tooltip text={CEILING_TIP} side="right" />}

          {/* loading bar */}
          {loading && (
            <div style={{ position: "relative", height: "3px", marginTop: "var(--space-1)", background: "var(--accent-subtle)", borderRadius: "2px", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, width: "40%", background: "var(--accent-default)", borderRadius: "2px", animation: "nd-scale-rewrite 1.2s ease-in-out infinite" }} />
            </div>
          )}
        </div>
      </div>

      {showDescription && (
        <p style={{
          margin: "var(--space-4) 0 0",
          fontSize: "var(--text-body-md)",
          lineHeight: "var(--leading-relaxed)",
          color: "var(--text-secondary)",
          textWrap: "pretty",
        }}>
          {loading ? "Rewriting article…" : STEPS[value]?.desc}
        </p>
      )}

      <style>{`@keyframes nd-scale-rewrite{0%{left:-40%}100%{left:100%}}`}</style>
    </div>
  );
}
