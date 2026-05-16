export default function Header({ dark, setDark, unit, setUnit, theme }) {
  const { txt, cardBg, cardBd, acc, acc2 } = theme;

  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 32,
      flexWrap: "wrap",
      gap: 12,
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 14,
          background: dark
            ? "linear-gradient(135deg,#818cf8,#c084fc)"
            : "linear-gradient(135deg,#c0392b,#e67e22)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 22,
          boxShadow: dark ? "0 4px 20px rgba(129,140,248,0.4)" : "0 4px 20px rgba(192,57,43,0.35)",
        }}>
          &#9729;
        </div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px", color: txt }}>
            WeatherGlobe
          </div>
          <div style={{ fontSize: 11, color: dark ? "#64748b" : "#9b6a7a", fontWeight: 500 }}>
            Global Weather Dashboard
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {/* Unit Toggle */}
        <div style={{
          display: "flex",
          background: dark ? "rgba(15,23,42,0.8)" : "rgba(255,255,255,0.85)",
          border: "1px solid " + cardBd,
          borderRadius: 12,
          overflow: "hidden",
          backdropFilter: "blur(12px)",
        }}>
          {["metric", "imperial"].map(u => (
            <button
              key={u}
              onClick={() => setUnit(u)}
              style={{
                padding: "8px 16px",
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 700,
                background: unit === u
                  ? (dark ? "linear-gradient(135deg,#818cf8,#c084fc)" : "linear-gradient(135deg,#c0392b,#e67e22)")
                  : "transparent",
                color: unit === u ? "#fff" : (dark ? "#64748b" : "#9b6a7a"),
                transition: "all 0.2s",
              }}
            >
              {u === "metric" ? "\u00b0C" : "\u00b0F"}
            </button>
          ))}
        </div>

        {/* Dark/Light Toggle */}
        <button
          onClick={() => setDark(d => !d)}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "8px 18px",
            background: cardBg,
            backdropFilter: "blur(12px)",
            border: "1px solid " + cardBd,
            borderRadius: 12,
            cursor: "pointer",
            color: txt,
            fontSize: 13,
            fontWeight: 700,
            transition: "all 0.2s",
          }}
        >
          <span>{dark ? "☀️" : "🌙"}</span>
          <span>{dark ? "Light" : "Dark"}</span>
        </button>
      </div>
    </header>
  );
}
