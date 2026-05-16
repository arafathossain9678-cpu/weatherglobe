export default function EmptyState({ error, loading, theme, dark }) {
  const { txt, muted, cardBg, cardBd } = theme;

  if (loading) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 240, gap: 20 }}>
        <div style={{
          width: 48, height: 48,
          border: "3px solid " + cardBd,
          borderTop: "3px solid " + (dark ? "#818cf8" : "#c0392b"),
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }} />
        <div style={{ color: muted, fontSize: 15, fontWeight: 500 }}>Fetching weather data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        background: "rgba(239,68,68,0.12)",
        border: "1px solid rgba(239,68,68,0.35)",
        borderRadius: 16,
        padding: "20px 24px",
        marginBottom: 16,
        display: "flex",
        alignItems: "flex-start",
        gap: 14,
      }}>
        <div style={{ fontSize: 24, flexShrink: 0 }}>&#9888;&#65039;</div>
        <div>
          <div style={{ fontWeight: 700, color: "#fca5a5", marginBottom: 4, fontSize: 15 }}>Something went wrong</div>
          <div style={{ color: "#f87171", fontSize: 14 }}>{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", padding: "80px 20px" }}>
      {/* Animated cloud */}
      <div style={{
        fontSize: 80,
        marginBottom: 20,
        opacity: 0.6,
        animation: "float 3s ease-in-out infinite",
      }}>
        &#9925;
      </div>
      <div style={{ fontSize: 26, fontWeight: 800, color: txt, marginBottom: 10, letterSpacing: "-0.5px" }}>
        Explore Global Weather
      </div>
      <div style={{ color: muted, fontSize: 15, maxWidth: 360, margin: "0 auto", lineHeight: 1.6 }}>
        Search any city to see live weather, 5-day forecast and country details.
      </div>

      {/* Hint chips */}
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
        {["Dhaka", "London", "Tokyo", "New York", "Dubai"].map(city => (
          <div key={city} style={{
            padding: "6px 16px",
            borderRadius: 999,
            border: "1px solid " + cardBd,
            fontSize: 13,
            color: muted,
            background: cardBg,
            backdropFilter: "blur(8px)",
          }}>
            {city}
          </div>
        ))}
      </div>
    </div>
  );
}
