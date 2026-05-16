import { weatherIcon, tColor, toTemp, toWind } from "../utils/helpers.js";

export default function TabsSection({ tab, setTab, forecast, weather, unit, theme, dark }) {
  const { txt, muted, cardBg, cardBd, statBg, acc, glow } = theme;
  const sym = unit === "metric" ? "\u00b0C" : "\u00b0F";
  const wu  = unit === "metric" ? "m/s" : "mph";

  const tabs = [
    ["forecast", "&#128197; 5-Day Forecast"],
    ["hourly",   "&#9201; Hourly"],
    ["details",  "&#128202; Details"],
  ];

  const detailItems = [
    ["Feels Like",     toTemp(weather.main.feels_like, unit) + sym],
    ["Humidity",       weather.main.humidity + "%"],
    ["Wind Speed",     toWind(weather.wind.speed, unit) + " " + wu],
    ["Wind Direction", weather.wind.deg + "\u00b0"],
    ["Pressure",       weather.main.pressure + " hPa"],
    ["Visibility",     (weather.visibility / 1000).toFixed(1) + " km"],
    ["Cloudiness",     weather.clouds.all + "%"],
    ["Sunrise",        new Date((weather.sys.sunrise + weather.timezone) * 1000).toUTCString().slice(17, 22)],
    ["Sunset",         new Date((weather.sys.sunset  + weather.timezone) * 1000).toUTCString().slice(17, 22)],
    ["Coordinates",    weather.coord.lat.toFixed(2) + "\u00b0, " + weather.coord.lon.toFixed(2) + "\u00b0"],
  ];

  return (
    <div style={{
      background: cardBg,
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      border: "1px solid " + cardBd,
      borderRadius: 24,
      padding: "24px",
      marginTop: 14,
      boxShadow: glow,
    }}>
      {/* Tab Buttons */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {tabs.map(([id, lbl]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            dangerouslySetInnerHTML={{ __html: lbl }}
            style={{
              padding: "9px 20px",
              borderRadius: 12,
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              border: "1px solid " + (tab === id ? "transparent" : cardBd),
              background: tab === id
                ? (dark ? "linear-gradient(135deg,#818cf8,#c084fc)" : "linear-gradient(135deg,#c0392b,#e67e22)")
                : statBg,
              color: tab === id ? "#fff" : muted,
              fontFamily: "inherit",
              transition: "all 0.2s",
              boxShadow: tab === id
                ? (dark ? "0 4px 16px rgba(129,140,248,0.35)" : "0 4px 16px rgba(192,57,43,0.3)")
                : "none",
            }}
          />
        ))}
      </div>

      {/* 5-Day Forecast */}
      {tab === "forecast" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10 }} className="wg-fc-grid">
          {forecast.map((day, i) => (
            <div
              key={i}
              className="wg-fc"
              style={{
                background: statBg,
                borderRadius: 18,
                padding: "18px 10px",
                textAlign: "center",
                border: "1px solid " + (dark ? "rgba(99,102,241,0.12)" : "rgba(192,57,43,0.08)"),
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseOver={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = dark ? "0 12px 30px rgba(129,140,248,0.2)" : "0 12px 30px rgba(192,57,43,0.15)"; }}
              onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: muted, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>
                {i === 0 ? "Today" : new Date(day.dt * 1000).toLocaleDateString("en-US", { weekday: "short" })}
              </div>
              <div style={{
                width: 52, height: 52, margin: "0 auto 6px",
                background: dark ? "rgba(129,140,248,0.1)" : "rgba(192,57,43,0.07)",
                borderRadius: 999,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <img src={weatherIcon(day.weather[0].icon)} alt="" style={{ width: 44, height: 44 }} />
              </div>
              <div style={{ fontWeight: 800, fontSize: 22, color: tColor(day.main.temp, dark), marginBottom: 4 }}>
                {toTemp(day.main.temp, unit)}{sym}
              </div>
              <div style={{ fontSize: 11, color: muted, textTransform: "capitalize", marginBottom: 8 }}>
                {day.weather[0].description}
              </div>
              <div style={{ fontSize: 11, color: muted, background: dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)", borderRadius: 8, padding: "6px 4px" }}>
                <div>&#128167; {day.main.humidity}%</div>
                <div>&#128168; {toWind(day.wind.speed, unit)} {wu}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hourly */}
      {tab === "hourly" && (
        <div style={{ overflowX: "auto", paddingBottom: 8 }}>
          <div style={{ display: "flex", gap: 10, minWidth: "max-content" }}>
            {forecast.map((item, i) => (
              <div key={i} style={{
                background: statBg,
                borderRadius: 16,
                padding: "16px 14px",
                textAlign: "center",
                minWidth: 100,
                border: "1px solid " + (dark ? "rgba(99,102,241,0.1)" : "rgba(192,57,43,0.07)"),
              }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: muted, marginBottom: 8 }}>
                  {new Date(item.dt * 1000).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                </div>
                <img src={weatherIcon(item.weather[0].icon)} alt="" style={{ width: 40, height: 40 }} />
                <div style={{ fontWeight: 800, fontSize: 18, color: tColor(item.main.temp, dark), marginTop: 4 }}>
                  {toTemp(item.main.temp, unit)}{sym}
                </div>
                <div style={{ fontSize: 11, color: muted, marginTop: 6 }}>
                  &#128167; {item.main.humidity}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Details */}
      {tab === "details" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px,1fr))", gap: 10 }}>
          {detailItems.map(([l, v]) => (
            <div key={l} style={{
              background: statBg,
              borderRadius: 14,
              padding: "16px",
              border: "1px solid " + (dark ? "rgba(99,102,241,0.1)" : "rgba(192,57,43,0.07)"),
            }}>
              <div style={{ fontSize: 11, color: muted, fontWeight: 700, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 }}>{l}</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: txt }}>{v}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
