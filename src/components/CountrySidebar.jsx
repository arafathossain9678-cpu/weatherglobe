export default function CountrySidebar({ country, theme, dark }) {
  const { txt, muted, cardBg, cardBd, acc, glow } = theme;

  const rows = [
    ["Capital",      country.capital?.[0]],
    ["Region",       (country.region || "") + (country.subregion ? " \u00b7 " + country.subregion : "")],
    ["Population",   country.population?.toLocaleString()],
    ["Area",         country.area?.toLocaleString() + " km\u00b2"],
    ["Currency",     Object.values(country.currencies || {}).map(c => c.name + " (" + c.symbol + ")").join(", ")],
    ["Language",     Object.values(country.languages || {}).slice(0, 2).join(", ")],
    ["Timezone",     country.timezones?.[0]],
    ["Calling Code", "+" + (country.idd?.root || "").replace("+", "") + (country.idd?.suffixes?.[0] || "")],
  ];

  return (
    <div style={{
      background: cardBg,
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      border: "1px solid " + cardBd,
      borderRadius: 24,
      padding: "24px",
      boxShadow: glow,
    }}>
      {/* Section label */}
      <div style={{
        fontSize: 11, fontWeight: 700, color: muted,
        textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 16,
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <div style={{
          width: 3, height: 14,
          background: dark ? "linear-gradient(#818cf8,#c084fc)" : "linear-gradient(#c0392b,#e67e22)",
          borderRadius: 4,
        }} />
        Country Info
      </div>

      {/* Flag + name */}
      <div style={{
        display: "flex", alignItems: "center", gap: 14, marginBottom: 20,
        padding: "14px",
        background: dark ? "rgba(129,140,248,0.08)" : "rgba(192,57,43,0.06)",
        borderRadius: 16,
        border: "1px solid " + (dark ? "rgba(129,140,248,0.15)" : "rgba(192,57,43,0.12)"),
      }}>
        <img
          src={country.flags?.png}
          alt="flag"
          style={{ width: 58, height: 40, objectFit: "cover", borderRadius: 8, border: "1px solid " + cardBd, boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}
        />
        <div>
          <div style={{ fontWeight: 800, fontSize: 18, color: txt, marginBottom: 2 }}>{country.name?.common}</div>
          <div style={{ color: muted, fontSize: 11, lineHeight: 1.4 }}>{country.name?.official}</div>
        </div>
      </div>

      {/* Info rows */}
      {rows.map(([l, v]) => (
        <div key={l} style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 10,
          padding: "9px 0",
          borderBottom: "1px solid " + (dark ? "rgba(99,102,241,0.1)" : "rgba(192,57,43,0.07)"),
          fontSize: 13,
        }}>
          <span style={{ color: muted, flexShrink: 0, fontWeight: 500 }}>{l}</span>
          <span style={{ fontWeight: 700, textAlign: "right", wordBreak: "break-word", color: txt }}>{v || "N/A"}</span>
        </div>
      ))}

      {/* Google Maps link */}
      {country.maps?.googleMaps && (
        <a
          href={country.maps.googleMaps}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            marginTop: 16,
            padding: "10px",
            background: dark ? "rgba(129,140,248,0.1)" : "rgba(192,57,43,0.08)",
            border: "1px solid " + (dark ? "rgba(129,140,248,0.2)" : "rgba(192,57,43,0.15)"),
            borderRadius: 12,
            color: acc,
            fontWeight: 700,
            fontSize: 13,
            textDecoration: "none",
            transition: "opacity 0.2s",
          }}
          onMouseOver={e => e.currentTarget.style.opacity = "0.75"}
          onMouseOut={e => e.currentTarget.style.opacity = "1"}
        >
          &#128506; View on Google Maps
        </a>
      )}
    </div>
  );
}
