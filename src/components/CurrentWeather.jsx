import { weatherIcon, tColor, fDate, fTime, toTemp, toWind } from "../utils/helpers.js";

export default function CurrentWeather({ weather, unit, theme, dark }) {
  const { txt, muted, cardBg, cardBd, statBg, acc, glow } = theme;
  const sym = unit === "metric" ? "\u00b0C" : "\u00b0F";
  const wu  = unit === "metric" ? "m/s" : "mph";

  const stats = [
    ["Humidity",    weather.main.humidity + "%"],
    ["Wind",        toWind(weather.wind.speed, unit) + " " + wu],
    ["Pressure",    weather.main.pressure + " hPa"],
    ["Visibility",  (weather.visibility / 1000).toFixed(1) + " km"],
    ["Sunrise",     fTime(weather.sys.sunrise, weather.timezone)],
    ["Sunset",      fTime(weather.sys.sunset, weather.timezone)],
    ["Cloud Cover", weather.clouds.all + "%"],
    ["Min / Max",   toTemp(weather.main.temp_min, unit) + sym + " / " + toTemp(weather.main.temp_max, unit) + sym],
  ];

  return (
    <div style={{
      background: cardBg,
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      border: "1px solid " + cardBd,
      borderRadius: 24,
      padding: "28px",
      boxShadow: glow,
      marginBottom: 0,
    }}>
      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
        <div>
          {/* Country badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: dark ? "rgba(129,140,248,0.15)" : "rgba(192,57,43,0.1)",
            border: "1px solid " + (dark ? "rgba(129,140,248,0.3)" : "rgba(192,57,43,0.25)"),
            borderRadius: 999,
            padding: "4px 12px",
            fontSize: 11, fontWeight: 700,
            color: dark ? "#818cf8" : "#c0392b",
            marginBottom: 10,
            textTransform: "uppercase", letterSpacing: 1,
          }}>
            &#128205; {weather.sys.country} &bull; {fDate(weather.dt)}
          </div>

          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-1.5px", color: txt, marginBottom: 4 }}>
            {weather.name}
          </div>
          <div style={{ color: muted, fontSize: 13 }}>
            {weather.coord.lat.toFixed(2)}&deg;N &bull; {weather.coord.lon.toFixed(2)}&deg;E
          </div>
        </div>

        {/* Weather icon with glow */}
        <div style={{
          width: 90, height: 90,
          background: dark ? "rgba(129,140,248,0.1)" : "rgba(192,57,43,0.08)",
          borderRadius: 999,
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: dark ? "0 0 30px rgba(129,140,248,0.2)" : "0 0 30px rgba(192,57,43,0.15)",
        }}>
          <img src={weatherIcon(weather.weather[0].icon)} alt="" style={{ width: 72, height: 72 }} />
        </div>
      </div>

      {/* Temperature */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 16, margin: "20px 0 24px" }}>
        <div style={{
          fontSize: 88,
          fontWeight: 900,
          lineHeight: 1,
          letterSpacing: "-4px",
          color: tColor(weather.main.temp, dark),
          textShadow: dark ? "0 0 40px rgba(129,140,248,0.3)" : "none",
        }}>
          {toTemp(weather.main.temp, unit)}{sym}
        </div>
        <div style={{ paddingBottom: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 18, textTransform: "capitalize", color: txt, marginBottom: 6 }}>
            {weather.weather[0].description}
          </div>
          <div style={{
            display: "inline-block",
            background: dark ? "rgba(129,140,248,0.1)" : "rgba(192,57,43,0.08)",
            borderRadius: 8, padding: "3px 10px",
            fontSize: 13, color: muted, fontWeight: 600,
          }}>
            Feels like {toTemp(weather.main.feels_like, unit)}{sym}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ borderTop: "1px solid " + cardBd, marginBottom: 20 }} />

      {/* Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {stats.map(([l, v]) => (
          <div key={l} style={{
            background: statBg,
            borderRadius: 14,
            padding: "14px 16px",
            border: "1px solid " + (dark ? "rgba(99,102,241,0.1)" : "rgba(192,57,43,0.08)"),
          }}>
            <div style={{ fontSize: 11, color: muted, fontWeight: 700, marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.8 }}>
              {l}
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: txt }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
