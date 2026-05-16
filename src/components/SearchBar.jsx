export default function SearchBar({ query, setQuery, onSearch, hist, setHist, showHist, setShowHist, theme, dark }) {
  const { txt, muted, cardBg, cardBd, acc, inputBg } = theme;

  return (
    <div style={{ position: "relative", marginBottom: 28 }}>
      <form
        onSubmit={e => { e.preventDefault(); onSearch(query); setShowHist(false); }}
        style={{ display: "flex", gap: 10 }}
      >
        {/* Search Icon + Input */}
        <div style={{ flex: 1, position: "relative" }}>
          <span style={{
            position: "absolute", left: 16, top: "50%",
            transform: "translateY(-50%)", fontSize: 16, opacity: 0.5,
          }}>
            &#128269;
          </span>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => hist.length > 0 && setShowHist(true)}
            onBlur={() => setTimeout(() => setShowHist(false), 150)}
            placeholder="Search city... e.g. Dhaka, London, Tokyo"
            style={{
              width: "100%",
              background: inputBg,
              backdropFilter: "blur(12px)",
              border: "1px solid " + cardBd,
              borderRadius: 14,
              padding: "15px 20px 15px 46px",
              fontSize: 15,
              color: txt,
              outline: "none",
              fontFamily: "inherit",
              transition: "border-color 0.2s",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            background: dark
              ? "linear-gradient(135deg,#818cf8,#c084fc)"
              : "linear-gradient(135deg,#c0392b,#e67e22)",
            border: "none",
            borderRadius: 14,
            padding: "15px 28px",
            fontSize: 15,
            fontWeight: 700,
            color: "#fff",
            cursor: "pointer",
            whiteSpace: "nowrap",
            boxShadow: dark
              ? "0 4px 20px rgba(129,140,248,0.4)"
              : "0 4px 20px rgba(192,57,43,0.35)",
            transition: "transform 0.15s, opacity 0.15s",
            fontFamily: "inherit",
          }}
          onMouseOver={e => e.target.style.opacity = "0.9"}
          onMouseOut={e => e.target.style.opacity = "1"}
        >
          Search
        </button>
      </form>

      {/* History Dropdown */}
      {showHist && hist.length > 0 && (
        <div style={{
          position: "absolute",
          top: "calc(100% + 8px)",
          left: 0, right: 100,
          background: dark ? "rgba(8,12,28,0.98)" : "rgba(255,250,248,0.98)",
          backdropFilter: "blur(20px)",
          border: "1px solid " + cardBd,
          borderRadius: 14,
          overflow: "hidden",
          zIndex: 999,
          boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
        }}>
          <div style={{
            padding: "10px 16px 6px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid " + cardBd,
          }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: muted, textTransform: "uppercase", letterSpacing: 1 }}>
              Recent Searches
            </span>
            <button
              onClick={() => { setHist([]); localStorage.removeItem("wg_hist"); }}
              style={{ background: "none", border: "none", color: "#ef4444", fontSize: 11, cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}
            >
              Clear all
            </button>
          </div>
          {hist.map((c, i) => (
            <div
              key={i}
              style={{
                padding: "11px 16px",
                cursor: "pointer",
                fontSize: 14,
                color: txt,
                display: "flex",
                alignItems: "center",
                gap: 10,
                transition: "background 0.15s",
              }}
              onMouseOver={e => e.currentTarget.style.background = dark ? "rgba(129,140,248,0.1)" : "rgba(192,57,43,0.07)"}
              onMouseOut={e => e.currentTarget.style.background = "transparent"}
              onMouseDown={() => { setQuery(c); onSearch(c); setShowHist(false); }}
            >
              <span style={{ color: muted, fontSize: 12 }}>&#128336;</span>
              {c}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
