/* global React, RU_SAMPLES, RU_LEVEL_LABEL, RU_DETECT_PREVIEW */
// ============================================================
// Readup Hi-Fi — panel screens
// ============================================================
const { Button, TextLink, Badge, DifficultyScale, ErrorBlock, EmptyState } = window.NewsDecoderDesignSystem_53d83a;

const ruBodyPad = { padding: "var(--space-5)" };
const ruMicroLabel = {
  margin: 0, fontSize: "var(--text-label-sm)", letterSpacing: "var(--tracking-caps)",
  textTransform: "uppercase", color: "var(--text-secondary)", fontWeight: "var(--weight-semibold)",
};
const ruPvCard = {
  display: "flex", flexDirection: "column", gap: "var(--space-3)",
  padding: "var(--space-3) var(--space-4)", border: "1px solid var(--border-default)",
  borderRadius: "var(--radius-md)", background: "var(--surface-subtle)",
};
const ruPvCap = {
  fontSize: "var(--text-label-sm)", letterSpacing: "var(--tracking-caps)", textTransform: "uppercase",
  color: "var(--text-secondary)", display: "flex", alignItems: "center", justifyContent: "space-between",
  gap: "var(--space-2)", fontWeight: "var(--weight-medium)",
};
const ruPvText = { margin: 0, fontSize: "var(--text-body-sm)", lineHeight: "var(--leading-relaxed)", color: "var(--text-primary)", textWrap: "pretty" };
const ruSkLine = { height: "9px", borderRadius: "3px", background: "var(--border-subtle)" };
const ruTextBtn = {
  appearance: "none", border: 0, background: "none", padding: 0, cursor: "pointer",
  fontFamily: "var(--font-sans)", fontSize: "var(--text-label-md)", fontWeight: "var(--weight-medium)",
  color: "var(--accent-default)",
};

// ---- 2A · Initial (article detected) ----
function RuInitialScreen({ onAnalyze }) {
  return (
    <div style={ruBodyPad}>
      <div style={{
        display: "flex", flexDirection: "column", gap: "var(--space-3)", padding: "var(--space-4)",
        border: "1px solid var(--border-default)", borderRadius: "var(--radius-md)", background: "var(--surface-subtle)",
      }}>
        <Badge flag="🇫🇷">Looks like a French article</Badge>
        <p style={{ margin: 0, fontSize: "var(--text-body-md)", lineHeight: "var(--leading-relaxed)", color: "var(--text-primary)", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {RU_DETECT_PREVIEW}
        </p>
      </div>
      <div style={{ marginTop: "var(--space-5)" }}>
        <Button variant="primary" fullWidth onClick={onAnalyze}>Analyze Article</Button>
      </div>
      <p style={{ margin: "var(--space-4) 0 0", fontSize: "var(--text-body-sm)", lineHeight: "var(--leading-relaxed)", color: "var(--text-secondary)" }}>
        We’ll read the article and let you adjust its difficulty.
      </p>
    </div>
  );
}

// ---- 2B · Analysis loading (calm sliding bar + sequenced status, no spinner) ----
function RuLoadingScreen() {
  const msgs = ["Reading article…", "Analyzing difficulty…", "Almost ready…"];
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setI((p) => Math.min(p + 1, msgs.length - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ ...ruBodyPad, flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "var(--space-5)", textAlign: "center" }}>
      <div style={{ width: "100%", maxWidth: "200px", height: "4px", borderRadius: "2px", background: "var(--accent-subtle)", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", top: 0, bottom: 0, width: "45%", background: "var(--accent-default)", borderRadius: "2px", animation: "ru-load 1.3s ease-in-out infinite" }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
        {msgs.map((m, idx) => (
          <p key={idx} style={{ margin: 0, fontSize: "var(--text-body-sm)", fontWeight: idx === i ? "var(--weight-medium)" : "var(--weight-regular)", color: idx === i ? "var(--text-primary)" : idx < i ? "var(--text-secondary)" : "var(--text-disabled)", transition: "color .3s ease" }}>{m}</p>
        ))}
      </div>
    </div>
  );
}

// ---- G3 · Difficulty control — preview-before-commit, saved terms inline ----
function RuDifficultyScreen({ selected, applied, previewLoading, rewriting, instant, onSelect, onCommit, onRestore, terms, onCopyAll, onClear, copied }) {
  const label = RU_LEVEL_LABEL[selected];
  const isPreviewing = selected !== applied;
  const empty = terms.length === 0;
  let capState = "Preview", capRight = null;
  if (rewriting) capState = "Preview";
  else if (!isPreviewing && applied === 0) capState = "Reading";
  else if (!isPreviewing && applied > 0) { capState = "Applied"; capRight = "check"; }
  else capRight = previewLoading ? "loading" : null;

  return (
    <div style={{ ...ruBodyPad, display: "flex", flexDirection: "column", flex: "1 0 auto" }}>
      {/* Header row — fixed height so "Restore original" never shifts the layout */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--space-3)", height: "20px", flex: "0 0 auto" }}>
        <p style={ruMicroLabel}>Reading level</p>
        {applied > 0 && !rewriting && (
          <TextLink onClick={onRestore}>Restore original</TextLink>
        )}
      </div>

      <div className="ru-noarrow" style={{ marginTop: "var(--space-4)", flex: "0 0 auto" }}>
        <DifficultyScale value={selected} onChange={onSelect} loading={rewriting} showDescription={false} />
      </div>

      {/* Sample paragraph at the selected level */}
      <div style={{ ...ruPvCard, opacity: rewriting ? 0.5 : 1, marginTop: "var(--space-5)", transition: "opacity .3s ease", flex: "0 0 auto" }}>
        <div style={ruPvCap}>
          <span style={{ whiteSpace: "nowrap" }}>
            <span style={{ fontSize: "13px", marginRight: "2px" }} aria-hidden="true">🇫🇷</span>
            {" "}{capState} · <b style={{ color: "var(--text-primary)", fontWeight: "var(--weight-semibold)" }}>{label}</b>
          </span>
          {capRight === "loading" && <span style={{ fontSize: "var(--text-label-sm)", color: "var(--text-secondary)", fontWeight: "var(--weight-medium)", textTransform: "none", letterSpacing: 0 }}>Generating…</span>}
          {capRight === "check" && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-default)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}><path d="M20 6 9 17l-5-5" /></svg>
          )}
        </div>
        {previewLoading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "7px", paddingTop: "2px", paddingBottom: "2px" }}>
            <div style={ruSkLine} /><div style={ruSkLine} /><div style={{ ...ruSkLine, width: "55%" }} />
          </div>
        ) : (
          <p style={ruPvText}>{RU_SAMPLES[selected]}</p>
        )}
      </div>

      {/* Commit / status */}
      {rewriting ? (
        <div style={{ marginTop: "var(--space-4)", flex: "0 0 auto", display: "flex", alignItems: "center", gap: "var(--space-3)", justifyContent: "center" }}>
          <span style={{ fontSize: "var(--text-body-sm)", color: "var(--text-primary)", fontWeight: "var(--weight-medium)" }}>Rewriting full article…</span>
        </div>
      ) : isPreviewing && !instant ? (
        <div style={{ marginTop: "var(--space-4)", flex: "0 0 auto" }}>
          <Button variant="primary" fullWidth disabled={previewLoading} onClick={previewLoading ? undefined : onCommit}>Rewrite full article</Button>
          <p style={{ margin: "var(--space-3) 0 0", textAlign: "center", fontSize: "var(--text-label-sm)", color: "var(--text-secondary)" }}>Article stays as-is until you rewrite.</p>
        </div>
      ) : null}

      {/* Saved terms — inline, always visible (no extra navigation) */}
      <div style={{ marginTop: "var(--space-5)", paddingTop: "var(--space-4)", borderTop: "1px solid var(--border-subtle)", flex: "0 0 auto", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--space-3)", flex: "0 0 auto" }}>
          <p style={ruMicroLabel}>Saved terms ({terms.length})</p>
          {!empty && (
            <span style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
              <button type="button" onClick={onCopyAll} style={ruTextBtn}>{copied ? "Copied ✓" : "Copy all"}</button>
              <TextLink tone="danger" onClick={onClear}>Clear</TextLink>
            </span>
          )}
        </div>

        {empty ? (
          <p style={{ margin: "var(--space-3) 0 0", fontSize: "var(--text-body-sm)", lineHeight: "var(--leading-relaxed)", color: "var(--text-secondary)", textWrap: "pretty" }}>
            No terms yet. Select a word or short phrase while reading to save it here.
          </p>
        ) : (
          <div style={{ marginTop: "var(--space-3)", display: "flex", flexDirection: "column" }}>
            {terms.map((t, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: "var(--space-3)", padding: "var(--space-3) 0", borderBottom: i === terms.length - 1 ? "none" : "1px solid var(--border-subtle)" }}>
                <span style={{ fontSize: "var(--text-body-sm)", fontWeight: "var(--weight-semibold)", color: "var(--text-primary)" }}>{t.term}</span>
                <span style={{ fontSize: "var(--text-body-sm)", color: "var(--text-secondary)", lineHeight: "var(--leading-normal)" }}>{t.def}</span>
              </div>
            ))}
          </div>
        )}

        <p style={{ margin: "var(--space-4) 0 0", flex: "0 0 auto", fontSize: "var(--text-label-sm)", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "0 0 auto" }}><circle cx="12" cy="12" r="9" /><path d="M12 8v4l2.5 2" /></svg>
          Clears when you close this tab.
        </p>
      </div>
    </div>
  );
}

// ---- G7 · Error ----
function RuErrorScreen({ message, actionLabel, onAction }) {
  return (
    <div style={{ ...ruBodyPad, display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>
      <ErrorBlock message={message} actionLabel={actionLabel} onAction={onAction} />
    </div>
  );
}

Object.assign(window, { RuInitialScreen, RuLoadingScreen, RuDifficultyScreen, RuErrorScreen });
