/* global React */
// ============================================================
// Readup Hi-Fi — chrome, header, logo, toolbar-icon states
// ============================================================

let __ruLogoSeq = 0;
function RuLogo({ size = 20, color = "var(--accent-default)" }) {
  const mid = React.useMemo(() => "ru-logo-" + (++__ruLogoSeq), []);
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill={color} aria-label="Readup" style={{ display: "block" }}>
      <mask id={mid}>
        <rect width="128" height="128" fill="#fff" />
        <path d="M39,112 V52 H29 L48,24 L67,52 H57 V112 Z" fill="#000" />
      </mask>
      <g mask={`url(#${mid})`}>
        <rect x="22" y="16" width="48" height="94" rx="3" />
        <path d="M58,16 H74 C100,16 112,31 112,52 C112,73 100,85 74,85 H58 Z" />
        <path d="M60,76 L88,76 L112,110 L84,110 Z" />
      </g>
    </svg>
  );
}

// Live extension toolbar icon in the browser chrome.
// state: "inactive" | "active" | "processing"
function RuToolbarIcon({ state = "active", onClick }) {
  const color = state === "inactive" ? "var(--text-disabled)" : "var(--accent-default)";
  const [hover, setHover] = React.useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label="Readup extension"
      title={state === "inactive" ? "Readup — no article detected" : state === "processing" ? "Readup — working…" : "Readup — open panel"}
      style={{
        position: "relative", width: "30px", height: "30px", flex: "0 0 auto",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        borderRadius: "var(--radius-sm)",
        border: "1px solid " + (hover ? "var(--border-default)" : "transparent"),
        background: hover ? "var(--surface-default)" : "transparent",
        cursor: "pointer", transition: "background-color .15s ease, border-color .15s ease",
      }}
    >
      <RuLogo size={17} color={color} />
      {state === "processing" && (
        <span style={{
          position: "absolute", top: "3px", right: "3px", width: "6px", height: "6px",
          borderRadius: "var(--radius-pill)", background: "var(--accent-default)",
          animation: "ru-pulse 1.1s ease-in-out infinite",
        }} />
      )}
    </button>
  );
}

// Faux browser window chrome (traffic lights · url · extension icon).
function RuChrome({ url, toolbarState, onToolbarClick }) {
  return (
    <div style={{
      height: "46px", flex: "0 0 auto", display: "flex", alignItems: "center", gap: "var(--space-3)",
      padding: "0 var(--space-4)", background: "var(--surface-subtle)",
      borderBottom: "1px solid var(--border-default)",
    }}>
      <div style={{ display: "flex", gap: "8px", flex: "0 0 auto" }}>
        {["#E2655A", "#E2B23F", "#5AA86B"].map((c, i) => (
          <span key={i} style={{ width: "11px", height: "11px", borderRadius: "50%", background: c, opacity: 0.85 }} />
        ))}
      </div>
      <div style={{
        flex: 1, minWidth: 0, height: "28px", display: "flex", alignItems: "center", gap: "var(--space-2)",
        padding: "0 var(--space-3)", background: "var(--surface-default)",
        border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-sm)",
        fontFamily: "var(--font-sans)", fontSize: "var(--text-body-sm)", color: "var(--text-secondary)",
      }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "0 0 auto", opacity: 0.7 }}>
          <rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{url}</span>
      </div>
      <RuToolbarIcon state={toolbarState} onClick={onToolbarClick} />
    </div>
  );
}

const ruIconBtn = {
  width: "30px", height: "30px", display: "inline-flex", alignItems: "center", justifyContent: "center",
  borderRadius: "var(--radius-sm)", border: "1px solid transparent", background: "transparent",
  color: "var(--text-secondary)", cursor: "pointer", transition: "background-color .15s ease",
};

// Panel header — logo/back + wordmark + theme toggle + close
function RuPanelHeader({ theme, onToggleTheme, onBack, onClose, title = "Readup" }) {
  return (
    <header style={{
      display: "flex", alignItems: "center", gap: "var(--space-2)",
      padding: "var(--space-4) var(--space-5)", flex: "0 0 auto",
      borderBottom: "1px solid var(--border-subtle)",
    }}>
      {onBack ? (
        <button type="button" onClick={onBack} aria-label="Back" style={ruIconBtn}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-subtle)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
      ) : <RuLogo size={20} />}
      <span style={{ fontSize: "var(--text-heading-lg)", fontWeight: "var(--weight-semibold)", color: "var(--text-primary)", letterSpacing: "-0.01em" }}>{title}</span>
      <span style={{ flex: 1 }} />
      <button type="button" onClick={onToggleTheme} aria-label="Toggle theme" style={ruIconBtn}
        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-subtle)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
        {theme === "dark" ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4.5" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" /></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4 6.3 6.3 0 0 0 20 14.5Z" /></svg>
        )}
      </button>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Close panel" style={ruIconBtn}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-subtle)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      )}
    </header>
  );
}

// The three toolbar extension-icon states, shown at 1× and 2× — reference card.
function RuToolbarIconStates() {
  const states = [
    { key: "inactive", label: "Inactive", sub: "non-article page", color: "var(--text-disabled)", proc: false },
    { key: "active", label: "Active", sub: "article detected", color: "var(--accent-default)", proc: false },
    { key: "processing", label: "Processing", sub: "analyzing / rewriting", color: "var(--accent-default)", proc: true },
  ];
  const tile = {
    width: "44px", height: "44px", display: "inline-flex", alignItems: "center", justifyContent: "center",
    background: "var(--surface-subtle)", border: "1px solid var(--border-default)", borderRadius: "var(--radius-md)",
  };
  const dot = (sz, off) => ({
    position: "absolute", right: off, top: off, width: sz, height: sz,
    borderRadius: "var(--radius-pill)", background: "var(--accent-default)",
    animation: "ru-pulse 1.1s ease-in-out infinite",
  });
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      {states.map((s) => (
        <div key={s.key} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-3)" }}>
          <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
            <div style={tile}><span style={{ position: "relative", display: "inline-flex" }}><RuLogo size={16} color={s.color} />{s.proc && <span style={dot("6px", "-4px")} />}</span></div>
            <div style={tile}><span style={{ position: "relative", display: "inline-flex" }}><RuLogo size={30} color={s.color} />{s.proc && <span style={dot("8px", "-3px")} />}</span></div>
          </div>
          <span style={{ fontSize: "var(--text-label-md)", fontWeight: "var(--weight-medium)", color: "var(--text-primary)" }}>{s.label}</span>
          <span style={{ fontSize: "var(--text-label-sm)", color: "var(--text-secondary)" }}>{s.sub}</span>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { RuLogo, RuToolbarIcon, RuChrome, RuPanelHeader, RuToolbarIconStates });
