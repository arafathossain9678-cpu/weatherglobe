export const API_KEY = "086b015dd45bfa25b547eb11b4bbe796";
export const OWM = "https://api.openweathermap.org/data/2.5";
export const COUNTRIES = "https://restcountries.com/v3.1";

export function weatherIcon(code) {
  return "https://openweathermap.org/img/wn/" + code + "@2x.png";
}

export function getBg(main, dark) {
  const d = {
    Clear:        "linear-gradient(135deg,#0a0a1a,#1a0a2e,#0d1b3e)",
    Clouds:       "linear-gradient(135deg,#0f172a,#1e293b,#0f172a)",
    Rain:         "linear-gradient(135deg,#071a3e,#0c2a6b,#071a3e)",
    Drizzle:      "linear-gradient(135deg,#0a1628,#112244,#0a1628)",
    Thunderstorm: "linear-gradient(135deg,#0d0021,#1a0035,#0d0021)",
    Snow:         "linear-gradient(135deg,#0a1520,#0f2535,#0a1520)",
  };
  const l = {
    Clear:        "linear-gradient(135deg,#fff5f0,#ffe4d6,#fff0e6)",
    Clouds:       "linear-gradient(135deg,#f5f0ff,#ede8f5,#f9f5ff)",
    Rain:         "linear-gradient(135deg,#fff0f5,#fce4ec,#fff0f5)",
    Drizzle:      "linear-gradient(135deg,#fff5f8,#fde8ef,#fff5f8)",
    Thunderstorm: "linear-gradient(135deg,#3d0020,#5c0030,#3d0020)",
    Snow:         "linear-gradient(135deg,#fff8f0,#fff0e0,#fff8f0)",
  };
  return (dark ? d : l)[main] || (dark ? "linear-gradient(135deg,#0f172a,#1e293b)" : "linear-gradient(135deg,#fff5f0,#fff0e6)");
}

export function tColor(t, dark) {
  if (dark) {
    if (t <= 0)  return "#93c5fd";
    if (t <= 15) return "#67e8f9";
    if (t <= 25) return "#6ee7b7";
    if (t <= 35) return "#fcd34d";
    return "#f87171";
  } else {
    if (t <= 0)  return "#1d4ed8";
    if (t <= 15) return "#0891b2";
    if (t <= 25) return "#7c3aed";
    if (t <= 35) return "#c2410c";
    return "#9b1c1c";
  }
}

export function fDate(dt) {
  return new Date(dt * 1000).toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric",
  });
}

export function fTime(dt, tz) {
  return new Date((dt + tz) * 1000).toUTCString().slice(17, 22);
}

export function toTemp(c, unit) {
  return unit === "metric" ? Math.round(c) : Math.round(c * 9 / 5 + 32);
}

export function toWind(ms, unit) {
  return unit === "metric" ? Number(ms).toFixed(1) : (ms * 2.237).toFixed(1);
}

export function getTheme(dark) {
  if (dark) {
    return {
      txt:     "#e2e8f0",
      muted:   "#64748b",
      cardBg:  "rgba(15,23,42,0.75)",
      cardBd:  "rgba(99,102,241,0.25)",
      statBg:  "rgba(99,102,241,0.1)",
      acc:     "#818cf8",
      acc2:    "#c084fc",
      inputBg: "rgba(15,23,42,0.8)",
      tagBg:   "rgba(99,102,241,0.15)",
      glow:    "0 0 40px rgba(99,102,241,0.15)",
    };
  } else {
    return {
      txt:     "#1a0010",
      muted:   "#7c3a5a",
      cardBg:  "rgba(255,255,255,0.85)",
      cardBd:  "rgba(180,30,60,0.2)",
      statBg:  "rgba(220,50,30,0.07)",
      acc:     "#c0392b",
      acc2:    "#e67e22",
      inputBg: "rgba(255,255,255,0.9)",
      tagBg:   "rgba(192,57,43,0.1)",
      glow:    "0 0 40px rgba(192,57,43,0.1)",
    };
  }
}
