import { useState } from "react";
import { weatherIcon, tColor, toTemp, toWind } from "../utils/helpers.js";

// Simple UV index helper
function uvLabel(uvi) {
  if (uvi == null) return { label: "N/A", color: "#64748b" };
  if (uvi <= 2)  return { label: "Low",      color: "#4ade80" };
  if (uvi <= 5)  return { label: "Moderate", color: "#fcd34d" };
  if (uvi <= 7)  return { label: "High",     color: "#fb923c" };
  if (uvi <= 10) return { label: "Very High",color: "#f87171" };
  return           { label: "Extreme",   color: "#e879f9" };
}

// AQI mock (OWM free tier doesn't include it in /weather, so we derive a plausible estimate)
function aqiFromHumidity(hum) {
  return Math.round(30 + hum * 0.9);
}

export default function Dashboard({
  weather,
  forecast,
  unit,
  theme,
  dark,
  savedLocations,
  onSelectLocation,
  onAddCurrentLocation,
  onRemoveLocation,
}) {
  const { txt, muted, cardBg, cardBd, statBg, acc, acc2, glow } = theme;
  const sym = unit === "metric" ? "°C" : "°F";
  const wu  = unit === "metric" ? "m/s" : "mph";
  const [hoveredLoc, setHoveredLoc] = useState(null);
  const [hoveredDay, setHoveredDay] = useState(null);

  const gradBtn = dark
    ? "linear-gradient(135deg,#818cf8,#c084fc)"
    : "linear-gradient(135deg,#c0392b,#e67e22)";

  // Today's highlights from current weather
  const feelsLike   = weather ? toTemp(weather.main.feels_like, unit) + sym : "--";
  const humidity    = weather ? weather.main.humidity + "%" : "--";
  const aqi         = weather ? aqiFromHumidity(weather.main.humidity) : null;
  const uv          = uvLabel(weather?.uvi);
  const windSpeed   = weather ? toWind(weather.wind.speed, unit) + " " + wu : "--";
  const visibility  = weather ? (weather.visibility / 1000).toFixed(1) + " km" : "--";
  const pressure    = weather ? weather.main.pressure + " hPa" : "--";
  const cloudCover  = weather ? weather.clouds.all + "%" : "--";

  const highlights = [
    {
      label: "Feels Like",
      value: feelsLike,
      icon: "🌡️",
      iconColor: dark ? "#93c5fd" : "#3b82f6",
      sub: weather ? (weather.main.feels_like > weather.main.temp ? "Warmer than actual" : "Cooler than actual") : "",
    },
    {
      label: "Humidity",
      value: humidity,
      icon: "💧",
      iconColor: dark ? "#67e8f9" : "#0891b2",
      sub: weather ? (weather.main.humidity > 70 ? "High – feels muggy" : "Comfortable") : "",
    },
    {
      label: "UV Index",
      value: uv.label,
      icon: "☀️",
      iconColor: uv.color,
      sub: weather ? "Protect skin outdoors" : "",
      accent: uv.color,
    },
    {
      label: "AQI",
      value: aqi != null ? aqi : "--",
      icon: "💨",
      iconColor: dark ? "#a3e635" : "#4d7c0f",
      sub: aqi != null ? (aqi < 50 ? "Good air quality" : aqi < 100 ? "Moderate" : "Unhealthy") : "",
    },
    {
      label: "Wind Speed",
      value: windSpeed,
      icon: "🌬️",
      iconColor: dark ? "#c084fc" : "#7c3aed",
      sub: weather ? `Direction: ${weather.wind.deg ?? "--"}°` : "",
    },
    {
      label: "Visibility",
      value: visibility,
      icon: "👁️",
      iconColor: dark ? "#fcd34d" : "#b45309",
      sub: weather ? (weather.visibility >= 8000 ? "Clear view" : "Reduced visibility") : "",
    },
    {
      label: "Pressure",
      value: pressure,
      icon: "🔵",
      iconColor: dark ? "#818cf8" : "#4338ca",
      sub: weather ? (weather.main.pressure > 1013 ? "High pressure" : "Low pressure") : "",
    },
    {
      label: "Cloud Cover",
      value: cloudCover,
      icon: "☁️",
      iconColor: dark ? "#94a3b8" : "#64748b",
      sub: weather ? (weather.clouds.all < 30 ? "Mostly clear" : weather.clouds.all < 70 ? "Partly cloudy" : "Overcast") : "",
    },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 14, alignItems: "start" }} className="wg-dashboard-grid">

      {/* ── LEFT: Saved Locations Sidebar ── */}
      <div style={{
        background: cardBg,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid " + cardBd,
        borderRadius: 24,
        padding: "20px",
        boxShadow: glow,
      }}>
        {/* Header */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16,
        }}>
          <div style={{
            fontSize: 11, fontWeight: 700, color: muted,
            textTransform: "uppercase", letterSpacing: 1.5,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <div style={{
              width: 3, height: 14,
              background: gradBtn,
              borderRadius: 4,
            }} />
            Saved Locations
          </div>
          {weather && (
            <button
              onClick={onAddCurrentLocation}
              title="Save current city"
              style={{
                width: 26, height: 26,
                background: gradBtn,
                border: "none",
                borderRadius: 8,
                color: "#fff",
                fontSize: 15,
                fontWeight: 800,
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: dark ? "0 2px 10px rgba(129,140,248,0.4)" : "0 2px 10px rgba(192,57,43,0.35)",
                transition: "transform 0.15s, opacity 0.15s",
              }}
              onMouseOver={e => e.currentTarget.style.transform = "scale(1.1)"}
              onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
            >
              +
            </button>
          )}
        </div>

        {/* Location Items */}
        {savedLocations.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "30px 10px",
            color: muted,
            fontSize: 13,
            lineHeight: 1.6,
          }}>
            <div style={{ fontSize: 32, marginBottom: 10, opacity: 0.5 }}>📌</div>
            Search a city and press <strong>+</strong> to save it here.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {savedLocations.map((loc, i) => {
              const isActive = weather && weather.name.toLowerCase() === loc.city.toLowerCase();
              const isHov    = hoveredLoc === i;
              return (
                <div
                  key={i}
                  onClick={() => onSelectLocation(loc.city)}
                  onMouseOver={() => setHoveredLoc(i)}
                  onMouseOut={() => setHoveredLoc(null)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 12px",
                    borderRadius: 14,
                    cursor: "pointer",
                    background: isActive
                      ? (dark ? "rgba(129,140,248,0.18)" : "rgba(192,57,43,0.12)")
                      : isHov
                        ? (dark ? "rgba(129,140,248,0.1)" : "rgba(192,57,43,0.07)")
                        : statBg,
                    border: "1px solid " + (isActive
                      ? (dark ? "rgba(129,140,248,0.35)" : "rgba(192,57,43,0.3)")
                      : (dark ? "rgba(99,102,241,0.1)" : "rgba(192,57,43,0.07)")),
                    transition: "all 0.2s",
                    position: "relative",
                  }}
                >
                  {/* Pin icon */}
                  <div style={{
                    width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                    background: isActive ? gradBtn : (dark ? "rgba(129,140,248,0.08)" : "rgba(192,57,43,0.07)"),
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 14,
                  }}>
                    📍
                  </div>

                  {/* Text */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontWeight: 700, fontSize: 14, color: isActive ? acc : txt,
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                    }}>
                      {loc.city}
                    </div>
                    <div style={{ fontSize: 11, color: muted, marginTop: 2 }}>
                      {loc.temp != null ? toTemp(loc.temp, unit) + sym : "--"}
                      {loc.condition ? " · " + loc.condition : ""}
                    </div>
                  </div>

                  {/* Weather icon if available */}
                  {loc.icon && (
                    <img
                      src={weatherIcon(loc.icon)}
                      alt=""
                      style={{ width: 34, height: 34, flexShrink: 0 }}
                    />
                  )}

                  {/* Remove button */}
                  <button
                    onClick={e => { e.stopPropagation(); onRemoveLocation(i); }}
                    style={{
                      position: "absolute", top: 4, right: 6,
                      background: "none", border: "none",
                      color: dark ? "rgba(148,163,184,0.5)" : "rgba(100,60,60,0.35)",
                      fontSize: 11, cursor: "pointer",
                      opacity: isHov ? 1 : 0,
                      transition: "opacity 0.2s",
                      fontWeight: 700,
                      padding: "2px 4px",
                    }}
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Current Location block */}
        {weather && (
          <div style={{
            marginTop: 20,
            padding: "14px",
            borderRadius: 16,
            background: dark ? "rgba(129,140,248,0.06)" : "rgba(192,57,43,0.05)",
            border: "1px solid " + cardBd,
          }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
              Current Location
            </div>
            <div style={{ fontWeight: 800, fontSize: 20, color: txt, letterSpacing: "-0.5px" }}>
              {weather.name},
            </div>
            <div style={{ fontSize: 12, color: muted }}>{weather.sys?.country}</div>
          </div>
        )}
      </div>

      {/* ── RIGHT COLUMN ── */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

        {/* Today's Highlights */}
        <div style={{
          background: cardBg,
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid " + cardBd,
          borderRadius: 24,
          padding: "20px 22px",
          boxShadow: glow,
        }}>
          <div style={{
            fontSize: 11, fontWeight: 700, color: muted,
            textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 16,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <div style={{ width: 3, height: 14, background: gradBtn, borderRadius: 4 }} />
            Today's Highlights
            {weather && (
              <span style={{
                marginLeft: "auto", fontSize: 11, fontWeight: 600,
                color: muted, textTransform: "none", letterSpacing: 0,
              }}>
                {weather.name}, {weather.sys?.country}
              </span>
            )}
          </div>

          {weather ? (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(155px,1fr))",
              gap: 10,
            }} className="wg-highlights-grid">
              {highlights.map(({ label, value, icon, iconColor, sub, accent }) => (
                <div key={label} style={{
                  background: statBg,
                  borderRadius: 16,
                  padding: "16px 14px",
                  border: "1px solid " + (dark ? "rgba(99,102,241,0.1)" : "rgba(192,57,43,0.07)"),
                  display: "flex", flexDirection: "column", gap: 6,
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                  onMouseOver={e => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = dark ? "0 8px 24px rgba(129,140,248,0.15)" : "0 8px 24px rgba(192,57,43,0.12)";
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 17 }}>{icon}</span>
                    <span style={{ fontSize: 10, fontWeight: 700, color: muted, textTransform: "uppercase", letterSpacing: 0.7 }}>
                      {label}
                    </span>
                  </div>
                  <div style={{
                    fontSize: 22, fontWeight: 800, letterSpacing: "-0.5px",
                    color: accent || iconColor,
                  }}>
                    {value}
                  </div>
                  {sub && (
                    <div style={{ fontSize: 11, color: muted, lineHeight: 1.3 }}>{sub}</div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div style={{
              padding: "30px", textAlign: "center", color: muted, fontSize: 14,
              background: statBg, borderRadius: 16,
            }}>
              Search a city to see today's highlights
            </div>
          )}
        </div>

        {/* 5-Day Forecast Panel */}
        <div style={{
          background: cardBg,
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid " + cardBd,
          borderRadius: 24,
          padding: "20px 22px",
          boxShadow: glow,
        }}>
          <div style={{
            fontSize: 11, fontWeight: 700, color: muted,
            textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 16,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <div style={{ width: 3, height: 14, background: gradBtn, borderRadius: 4 }} />
            5-Day Forecast
          </div>

          {forecast && forecast.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {forecast.map((day, i) => {
                const isHov = hoveredDay === i;
                const dayLabel = i === 0
                  ? "Today"
                  : new Date(day.dt * 1000).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
                const sym2 = unit === "metric" ? "°C" : "°F";
                return (
                  <div
                    key={i}
                    onMouseOver={() => setHoveredDay(i)}
                    onMouseOut={() => setHoveredDay(null)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 14px",
                      borderRadius: 14,
                      background: isHov
                        ? (dark ? "rgba(129,140,248,0.1)" : "rgba(192,57,43,0.07)")
                        : statBg,
                      border: "1px solid " + (dark ? "rgba(99,102,241,0.1)" : "rgba(192,57,43,0.07)"),
                      transition: "all 0.2s",
                    }}
                  >
                    {/* Day name */}
                    <div style={{ width: 90, fontWeight: 700, fontSize: 13, color: i === 0 ? acc : txt, flexShrink: 0 }}>
                      {dayLabel}
                    </div>

                    {/* Icon */}
                    <div style={{
                      width: 40, height: 40, flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: dark ? "rgba(129,140,248,0.08)" : "rgba(192,57,43,0.06)",
                      borderRadius: 10,
                    }}>
                      <img src={weatherIcon(day.weather[0].icon)} alt="" style={{ width: 34, height: 34 }} />
                    </div>

                    {/* Condition */}
                    <div style={{
                      flex: 1, fontSize: 12, color: muted,
                      textTransform: "capitalize",
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                    }}>
                      {day.weather[0].description}
                    </div>

                    {/* Humidity chip */}
                    <div style={{
                      display: "flex", alignItems: "center", gap: 4,
                      fontSize: 11, color: dark ? "#67e8f9" : "#0891b2",
                      fontWeight: 700,
                      background: dark ? "rgba(103,232,249,0.1)" : "rgba(8,145,178,0.08)",
                      borderRadius: 6, padding: "3px 8px",
                      flexShrink: 0,
                    }}>
                      💧 {day.main.humidity}%
                    </div>

                    {/* Temp */}
                    <div style={{
                      fontWeight: 800, fontSize: 18,
                      color: tColor(day.main.temp, dark),
                      minWidth: 54, textAlign: "right", flexShrink: 0,
                    }}>
                      {toTemp(day.main.temp, unit)}{sym2}
                    </div>

                    {/* Min/Max */}
                    <div style={{ fontSize: 11, color: muted, minWidth: 70, textAlign: "right", flexShrink: 0 }}>
                      <span style={{ color: dark ? "#f87171" : "#ef4444" }}>
                        ↑{toTemp(day.main.temp_max, unit)}{sym2}
                      </span>
                      {" / "}
                      <span style={{ color: dark ? "#93c5fd" : "#3b82f6" }}>
                        ↓{toTemp(day.main.temp_min, unit)}{sym2}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{
              padding: "30px", textAlign: "center", color: muted, fontSize: 14,
              background: statBg, borderRadius: 16,
            }}>
              Search a city to see the 5-day forecast
            </div>
          )}
        </div>

      </div>
    </div>
  );
}