/* global React, ReactDOM, RU_ARTICLE, RU_ERRORS, RU_SEED_TERMS,
   RuChrome, RuPanelHeader, RuToolbarIconStates,
   RuInitialScreen, RuLoadingScreen, RuDifficultyScreen, RuErrorScreen */
// ============================================================
// Readup Hi-Fi — application shell, flow state machine, mount
// ============================================================
const { InlineHelpPopup, Toast } = window.NewsDecoderDesignSystem_53d83a;
const { useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider, TweakToggle, TweakRadio } = window;

const READING_BG = { light: "#FEFCF8", dark: "#161512" };

// Accent presets — each a muted, literary tone. [default, hover, subtle] per theme.
const RU_ACCENTS = {
  sage:  { name: "Sage",  swatch: "#2E7561", light: ["#2E7561", "#245E4E", "#E1EDE8"], dark: ["#5FB89C", "#74C8AD", "#233A33"] },
  slate: { name: "Slate", swatch: "#3E6098", light: ["#3E6098", "#33507F", "#E4E9F2"], dark: ["#7FA3D6", "#97B6E0", "#26303F"] },
  plum:  { name: "Plum",  swatch: "#6E4A86", light: ["#6E4A86", "#5B3D6F", "#ECE5F1"], dark: ["#AE8FC4", "#BFA3D2", "#322840"] },
};
const RU_MEASURE = { narrow: 560, regular: 640, wide: 720 };

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "sage",
  "readingSize": 19,
  "measure": "regular",
  "applyMode": "preview",
  "dark": false
}/*EDITMODE-END*/;

// ---------- Faux article page (full reading typography) ----------
function RuArticleView({ level, onSelectWord, theme, fontPx, maxWidth }) {
  const lv = RU_ARTICLE.levels[level] || RU_ARTICLE.levels[0];

  const renderPara = (parts) => parts.map((p, i) =>
    typeof p === "string"
      ? <React.Fragment key={i}>{p}</React.Fragment>
      : (
        <span key={i} data-word
          onClick={(e) => onSelectWord(e, p)}
          style={{
            background: "var(--accent-subtle)", borderRadius: "3px", padding: "0 2px",
            boxShadow: "0 1.5px 0 var(--accent-default)", cursor: "pointer",
            color: "var(--text-primary)",
          }}>{p.word}</span>
      )
  );

  const pStyle = { margin: "0 0 var(--space-6)", fontSize: (fontPx || 19) + "px", lineHeight: 1.72, color: theme === "dark" ? "#D8D2C6" : "#39342C", textWrap: "pretty" };
  const titlePx = Math.round((fontPx || 19) * 2);

  return (
    <article style={{ maxWidth: (maxWidth || 640) + "px", margin: "0 auto", padding: "var(--space-12) var(--space-10) 96px", transition: "max-width .3s ease" }}>
      <p style={{ margin: "0 0 var(--space-3)", fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent-default)", fontWeight: 600 }}>{RU_ARTICLE.kicker}</p>
      <h1 style={{ margin: "0 0 var(--space-4)", fontSize: titlePx + "px", lineHeight: 1.16, color: theme === "dark" ? "#ECE7DD" : "#211E18", fontWeight: 700, letterSpacing: "-0.02em", textWrap: "balance" }}>{RU_ARTICLE.title}</h1>
      <p style={{ margin: "0 0 var(--space-8)", fontSize: "13px", color: "var(--text-secondary)", letterSpacing: "0.01em" }}>{RU_ARTICLE.byline}</p>
      <p style={pStyle}>{renderPara(lv.p1)}</p>
      <p style={pStyle}>{lv.p2}</p>
      <p style={{ ...pStyle, marginBottom: 0 }}>{lv.p3}</p>
    </article>
  );
}

// ---------- Scene ----------
function RuScene() {
  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const theme = tw.dark ? "dark" : "light";
  const accent = RU_ACCENTS[tw.accent] || RU_ACCENTS.sage;
  const [aDef, aHover, aSubtle] = accent[theme];
  const accentVars = { "--accent-default": aDef, "--accent-hover": aHover, "--accent-subtle": aSubtle };
  const setTheme = (next) => setTweak("dark", (typeof next === "function" ? next(theme) : next) === "dark");

  const [panelOpen, setPanelOpen] = React.useState(true);
  const [screen, setScreen] = React.useState("initial"); // initial|loading|difficulty|wordlist|error
  const [analyzed, setAnalyzed] = React.useState(false);
  const [level, setLevel] = React.useState(0);       // applied level (article renders at)
  const [selected, setSelected] = React.useState(0); // previewing level on the scale
  const [previewLoading, setPreviewLoading] = React.useState(false);
  const [rewriting, setRewriting] = React.useState(false);
  const [popup, setPopup] = React.useState(null);    // {rect, variant, word}
  const [toast, setToast] = React.useState(null);
  const [terms, setTerms] = React.useState([]);
  const [errorKind, setErrorKind] = React.useState("rewrite");
  const [selHint, setSelHint] = React.useState(null);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toolbarState = (screen === "loading" || rewriting) ? "processing" : "active";

  // ---- flow ----
  const analyze = () => {
    setScreen("loading"); setPopup(null); setPanelOpen(true);
    setTimeout(() => { setAnalyzed(true); setLevel(0); setSelected(0); setPreviewLoading(false); setScreen("difficulty"); }, 2600);
  };
  // Analyze triggered from the inline popup: keep the popup anchored to the word,
  // show progress inside it, then reveal the term's explanation when done.
  const analyzeForTerm = () => {
    setScreen("loading"); setPanelOpen(true);
    setPopup((p) => p ? { ...p, variant: "analyzing" } : p);
    setTimeout(() => {
      setAnalyzed(true); setLevel(0); setSelected(0); setPreviewLoading(false); setScreen("difficulty");
      setPopup((p) => p ? { ...p, variant: "post" } : p);
    }, 2600);
  };
  const selectLevel = (next) => {
    if (rewriting) return;
    setSelected(next);
    if (tw.applyMode === "instant") {
      if (next === level) { setPreviewLoading(false); return; }
      setRewriting(true);
      setTimeout(() => { setLevel(next); setRewriting(false); setPreviewLoading(false); }, 1700);
      return;
    }
    if (next !== level) { setPreviewLoading(true); setTimeout(() => setPreviewLoading(false), 850); }
    else setPreviewLoading(false);
  };
  const commitRewrite = () => {
    if (selected === level) return;
    setRewriting(true);
    setTimeout(() => { setLevel(selected); setRewriting(false); setPreviewLoading(false); }, 1700);
  };
  const restore = () => {
    setSelected(0); setPreviewLoading(false); setRewriting(true);
    setTimeout(() => { setLevel(0); setRewriting(false); }, 1500);
  };

  // ---- word lookup ----
  const selectWord = (e, wordObj) => {
    e.stopPropagation();
    setSelHint(null);
    const r = e.currentTarget.getBoundingClientRect();
    setPopup({ rect: { left: r.left, right: r.right, top: r.top, bottom: r.bottom, cx: r.left + r.width / 2 }, variant: analyzed ? "post" : "pre", word: wordObj });
  };
  const saveTerm = () => {
    if (!popup) return;
    const w = popup.word;
    setTerms((prev) => prev.find((t) => t.term === w.word) ? prev : [{ term: w.word, def: w.def }, ...prev]);
    setPopup(null);
    setToast({ term: w.word });
    setTimeout(() => setToast(null), 2200);
  };

  // ---- long-selection edge case ----
  const onArticleMouseUp = () => {
    const sel = window.getSelection();
    const text = sel ? sel.toString().trim() : "";
    const tooLong = text && (text.length > 26 || /[.!?;,]/.test(text) || text.split(/\s+/).length > 4);
    if (tooLong) {
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      setSelHint({ x: rect.left + rect.width / 2, y: rect.top - 6 });
      setPopup(null);
    }
  };
  React.useEffect(() => {
    if (!selHint) return;
    const h = () => { setSelHint(null); const s = window.getSelection(); s && s.removeAllRanges && s.removeAllRanges(); };
    const t = setTimeout(() => window.addEventListener("mousedown", h, { once: true }), 0);
    const auto = setTimeout(() => setSelHint(null), 2600);
    return () => { clearTimeout(t); clearTimeout(auto); window.removeEventListener("mousedown", h); };
  }, [selHint]);

  // ---- dismiss popup on outside click ----
  React.useEffect(() => {
    if (!popup) return;
    const h = (e) => { if (!e.target.closest("[data-popup]") && !e.target.closest("[data-word]")) setPopup(null); };
    window.addEventListener("mousedown", h);
    return () => window.removeEventListener("mousedown", h);
  }, [popup]);

  const resetAll = () => {
    setScreen("initial"); setAnalyzed(false); setLevel(0); setSelected(0);
    setPreviewLoading(false); setRewriting(false); setTerms([]); setPopup(null);
    setSelHint(null); setPanelOpen(true); setCopied(false);
  };

  const articleDimmed = rewriting;

  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", background: "var(--surface-subtle)", fontFamily: "var(--font-sans)", overflow: "hidden", ...accentVars }}>
      <RuChrome
        url="lemonde.example/transport/centre-ville"
        toolbarState={toolbarState}
        onToolbarClick={() => setPanelOpen((o) => !o)}
      />

      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        {/* Article page — text dims to ~40% while rewriting */}
        <div className="ru-scroll" style={{ position: "relative", flex: 1, minWidth: 0, overflowY: "auto", background: READING_BG[theme] }}>
          <div data-word-area onMouseUp={onArticleMouseUp}
            style={{ opacity: articleDimmed ? 0.4 : 1, transition: "opacity .4s ease", pointerEvents: articleDimmed ? "none" : "auto" }}>
            <RuArticleView level={analyzed ? level : 0} onSelectWord={selectWord} theme={theme} fontPx={tw.readingSize} maxWidth={RU_MEASURE[tw.measure] || 640} />
          </div>
        </div>

        {/* Panel */}
        {panelOpen && (
          <aside style={{
            width: "var(--panel-width)", flex: "0 0 var(--panel-width)", minHeight: 0, position: "relative",
            display: "flex", flexDirection: "column",
            background: "var(--surface-default)", borderLeft: "1px solid var(--border-default)",
            boxShadow: "var(--shadow-md)", zIndex: 2,
          }}>
            <RuPanelHeader
              theme={theme}
              onToggleTheme={() => setTheme((t) => t === "light" ? "dark" : "light")}
              onClose={() => setPanelOpen(false)}
              title="Readup"
            />
            <div className="ru-scroll" style={{ flex: 1, display: "flex", flexDirection: "column", overflowY: "auto", minHeight: 0 }}>
              {screen === "initial" && <RuInitialScreen onAnalyze={analyze} />}
              {screen === "loading" && <RuLoadingScreen />}
              {screen === "difficulty" && (
                <RuDifficultyScreen
                  selected={selected} applied={level} previewLoading={previewLoading} rewriting={rewriting}
                  instant={tw.applyMode === "instant"}
                  onSelect={selectLevel} onCommit={commitRewrite} onRestore={restore}
                  terms={terms} copied={copied}
                  onCopyAll={() => { setCopied(true); setTimeout(() => setCopied(false), 1400); }}
                  onClear={() => setTerms([])} />
              )}
              {screen === "error" && (
                <RuErrorScreen {...RU_ERRORS[errorKind]} onAction={() => setScreen(analyzed ? "difficulty" : "initial")} />
              )}
            </div>
            {/* Toast docked at panel bottom, never over the scale */}
            {toast && (
              <div style={{ position: "absolute", left: "var(--space-4)", right: "var(--space-4)", bottom: "var(--space-4)", display: "flex", justifyContent: "center", animation: "ru-toast .25s ease", zIndex: 5 }}>
                <Toast term={toast.term}>Saved</Toast>
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Inline help popup over the article */}
      {popup && <RuPopupLayer popup={popup} onAnalyze={analyzeForTerm} onSave={saveTerm} saved={!!terms.find((t) => t.term === popup.word.word)} />}

      {/* Long-selection hint */}
      {selHint && (
        <div style={{ position: "fixed", left: selHint.x, top: selHint.y, transform: "translate(-50%, -100%)", zIndex: 92, pointerEvents: "none" }}>
          <span style={{
            display: "inline-block", padding: "var(--space-2) var(--space-3)",
            background: "var(--surface-inverse)", color: "var(--text-inverse)",
            fontFamily: "var(--font-sans)", fontSize: "var(--text-body-sm)", fontWeight: "var(--weight-medium)",
            borderRadius: "var(--radius-sm)", boxShadow: "var(--shadow-sm)", whiteSpace: "nowrap",
          }}>Select a word or short phrase</span>
        </div>
      )}

      <RuStateNav
        onReset={resetAll}
        onSeed={() => { setAnalyzed(true); setPanelOpen(true); setScreen("difficulty"); setTerms(RU_SEED_TERMS); }}
        onError={(k) => { setErrorKind(k); setPanelOpen(true); setScreen("error"); }}
        onLongSel={() => setSelHint({ x: Math.round(window.innerWidth * 0.32), y: 260 })}
      />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Brand" />
        <TweakRow label="Accent">
          <div style={{ display: "flex", gap: "8px" }}>
            {Object.keys(RU_ACCENTS).map((k) => {
              const on = tw.accent === k;
              return (
                <button key={k} type="button" onClick={() => setTweak("accent", k)} title={RU_ACCENTS[k].name}
                  aria-label={RU_ACCENTS[k].name} aria-pressed={on}
                  style={{
                    width: "26px", height: "26px", borderRadius: "50%", cursor: "pointer", padding: 0,
                    background: RU_ACCENTS[k].swatch,
                    border: "2px solid " + (on ? "var(--text-primary)" : "transparent"),
                    boxShadow: "0 0 0 1px rgba(0,0,0,.12) inset",
                  }} />
              );
            })}
          </div>
        </TweakRow>
        <TweakToggle label="Dark mode" value={tw.dark} onChange={(v) => setTweak("dark", v)} />

        <TweakSection label="Reading" />
        <TweakSlider label="Text size" value={tw.readingSize} min={16} max={24} step={1} unit="px"
          onChange={(v) => setTweak("readingSize", v)} />
        <TweakRadio label="Column width" value={tw.measure} options={["narrow", "regular", "wide"]}
          onChange={(v) => setTweak("measure", v)} />

        <TweakSection label="Behavior" />
        <TweakRadio label="Difficulty" value={tw.applyMode} options={["preview", "instant"]}
          onChange={(v) => setTweak("applyMode", v)} />
        <p style={{ margin: "-2px 2px 0", fontSize: "11px", lineHeight: 1.5, color: "var(--text-secondary)" }}>
          {tw.applyMode === "preview" ? "Preview a level, then rewrite the full article." : "Picking a level rewrites the article immediately."}
        </p>
      </TweaksPanel>

      <style>{`
        @keyframes ru-toast { from { transform: translateY(6px); } to { transform: none; } }
        @keyframes ru-load { 0% { left: -45%; } 100% { left: 100%; } }
        @keyframes ru-pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .35; transform: scale(.6); } }
        @keyframes ru-pop { from { transform: translateY(-4px); } to { transform: none; } }
        @keyframes ru-progress { 0% { width: 4%; } 60% { width: 72%; } 100% { width: 100%; } }
        /* Wireframe parity: the difficulty scale has no left "Easier" arrow — click a stop directly */
        .ru-noarrow > div > div:first-child > div:first-child { display: none !important; }
      `}</style>
    </div>
  );
}

// ---------- Popup positioning layer ----------
function RuPopupLayer({ popup, onAnalyze, onSave, saved }) {
  const ref = React.useRef(null);
  const r = popup.rect;
  // Sensible default: centered below the word, clamped to the viewport.
  const [pos, setPos] = React.useState(() => ({
    left: Math.max(12, Math.min(r.cx - 130, window.innerWidth - 272)),
    top: r.bottom + 10, arrow: "top", arrowOffset: 120,
  }));
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const w = el.offsetWidth, h = el.offsetHeight;
    const margin = 10;
    const below = r.bottom + margin + h < window.innerHeight - 8;
    let left = Math.max(12, Math.min(r.cx - w / 2, window.innerWidth - w - 12));
    const top = below ? r.bottom + margin : Math.max(8, r.top - margin - h);
    const arrow = below ? "top" : "bottom";
    const arrowOffset = Math.max(16, Math.min(r.cx - left - 9, w - 32));
    setPos({ left, top, arrow, arrowOffset });
  }, [popup]);

  return (
    <div data-popup ref={ref} style={{
      position: "fixed", left: pos.left, top: pos.top,
      zIndex: 90, animation: "ru-pop .14s ease",
    }}>
      {popup.variant === "analyzing" ? (
        <RuAnalyzingCard arrow={pos.arrow} arrowOffset={pos.arrowOffset} term={popup.word.word} />
      ) : (
        <InlineHelpPopup
          variant={popup.variant}
          arrow={pos.arrow}
          arrowOffset={pos.arrowOffset}
          term={popup.word.word}
          definition={popup.word.def}
          example={popup.word.example}
          saved={saved}
          onAnalyze={onAnalyze}
          onSave={onSave}
        />
      )}
    </div>
  );
}

// Progress card shown in-place while the article is analyzed to explain the term.
// Mirrors InlineHelpPopup's shell + pointer so it morphs seamlessly into the result.
function RuAnalyzingCard({ arrow, arrowOffset, term }) {
  const pointerSize = 9;
  const base = {
    position: "absolute", left: `${arrowOffset}px`,
    width: `${pointerSize * 2}px`, height: `${pointerSize}px`,
    background: "var(--surface-default)",
  };
  const pointer = arrow === "top"
    ? { ...base, top: `-${pointerSize - 1}px`, borderLeft: "1px solid var(--border-default)", borderTop: "1px solid var(--border-default)", clipPath: "polygon(0 100%, 50% 0, 100% 100%)" }
    : { ...base, bottom: `-${pointerSize - 1}px`, borderRight: "1px solid var(--border-default)", borderBottom: "1px solid var(--border-default)", clipPath: "polygon(0 0, 50% 100%, 100% 0)" };
  return (
    <div role="dialog" style={{
      position: "relative", maxWidth: "var(--popup-max-width)", width: "max-content",
      background: "var(--surface-default)", border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-sm)", padding: "var(--space-4)",
      fontFamily: "var(--font-sans)",
    }}>
      <span style={pointer} aria-hidden="true" />
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", minWidth: "164px" }}>
        <p style={{ margin: 0, fontSize: "var(--text-popup-body)", lineHeight: "var(--leading-relaxed)", color: "var(--text-primary)" }}>
          Analyzing the article to explain <b style={{ fontWeight: "var(--weight-semibold)" }}>“{term}”</b>…
        </p>
        <div style={{ position: "relative", height: "4px", borderRadius: "2px", background: "var(--accent-subtle)", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: "0%", background: "var(--accent-default)", borderRadius: "2px", animation: "ru-progress 2.5s ease-out forwards" }} />
        </div>
      </div>
    </div>
  );
}

// ---------- Prototype state navigator (scaffolding, not product UI) ----------
const ruNavCard = {
  background: "var(--surface-default)", border: "1px solid var(--border-default)",
  borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-md)",
  padding: "10px 12px", display: "flex", flexDirection: "column", gap: "8px", minWidth: "184px",
};
const ruNavLabel = {
  display: "flex", alignItems: "center", justifyContent: "space-between",
  fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase",
  color: "var(--text-secondary)", fontWeight: 700, fontFamily: "var(--font-sans)",
};
const ruNavBtn = {
  appearance: "none", border: "1px solid var(--border-default)", background: "var(--surface-subtle)",
  color: "var(--text-primary)", borderRadius: "var(--radius-sm)", padding: "5px 9px",
  fontSize: "12px", fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-sans)", textAlign: "left",
};

function RuStateNav({ onReset, onSeed, onError, onLongSel }) {
  const [open, setOpen] = React.useState(true);
  const [errOpen, setErrOpen] = React.useState(false);
  const [icons, setIcons] = React.useState(false);
  const errors = [["language", "Language undetected"], ["extraction", "Extraction failed"], ["rewrite", "Rewrite failed"], ["offline", "No connection"], ["tooShort", "Article too short"]];
  return (
    <>
      <div style={{ position: "fixed", left: "16px", bottom: "16px", zIndex: 60 }}>
        {open ? (
          <div style={ruNavCard}>
            <div style={ruNavLabel}>
              <span>Prototype states</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Collapse"
                style={{ appearance: "none", border: 0, background: "transparent", color: "var(--text-secondary)", cursor: "pointer", fontSize: "13px", lineHeight: 1, padding: 0 }}>–</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <button style={ruNavBtn} onClick={onReset}>Reset to start</button>
              <button style={ruNavBtn} onClick={onSeed}>Seed word list</button>
              <button style={ruNavBtn} onClick={() => setErrOpen((v) => !v)}>Error states {errOpen ? "▾" : "▸"}</button>
              {errOpen && (
                <div style={{ display: "flex", flexDirection: "column", gap: "4px", paddingLeft: "8px" }}>
                  {errors.map(([k, lbl]) => (
                    <button key={k} style={{ ...ruNavBtn, fontSize: "11.5px", padding: "4px 8px" }} onClick={() => { onError(k); setErrOpen(false); }}>{lbl}</button>
                  ))}
                </div>
              )}
              <button style={ruNavBtn} onClick={onLongSel}>Long-selection hint</button>
              <button style={ruNavBtn} onClick={() => setIcons(true)}>Toolbar icon states</button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => setOpen(true)} style={{ ...ruNavBtn, ...ruNavCard, minWidth: 0, flexDirection: "row", alignItems: "center", gap: "6px", padding: "8px 12px" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--accent-default)" }} />
            Prototype states
          </button>
        )}
      </div>

      {icons && (
        <div onClick={() => setIcons(false)} style={{ position: "fixed", inset: 0, background: "rgba(20,18,14,.45)", zIndex: 80, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "var(--surface-default)", border: "1px solid var(--border-default)", borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-md)", padding: "var(--space-8) var(--space-10)" }}>
            <p style={{ margin: "0 0 var(--space-2)", fontSize: "var(--text-heading-lg)", fontWeight: "var(--weight-semibold)", color: "var(--text-primary)" }}>Toolbar icon states</p>
            <p style={{ margin: "0 0 var(--space-6)", fontSize: "var(--text-body-sm)", color: "var(--text-secondary)" }}>Shown in the browser toolbar at 16px (1×) and 32px (2×).</p>
            <RuToolbarIconStates />
          </div>
        </div>
      )}
    </>
  );
}

// ---------- Mount ----------
(function mountReadupHiFi() {
  const NS = window.NewsDecoderDesignSystem_53d83a;
  const el = document.getElementById("stage");
  if (!NS || !NS.Badge || !el || window.__ruHiFiMounted) return;
  window.__ruHiFiMounted = true;
  ReactDOM.createRoot(el).render(<RuScene />);
})();
