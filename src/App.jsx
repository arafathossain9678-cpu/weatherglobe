import { useState, useCallback } from "react";
import { API_KEY, OWM, COUNTRIES, getBg, getTheme } from "./utils/helpers.js";

import Header         from "./components/Header.jsx";
import SearchBar      from "./components/SearchBar.jsx";
import CurrentWeather from "./components/CurrentWeather.jsx";
import CountrySidebar from "./components/CountrySidebar.jsx";
import TabsSection    from "./components/TabsSection.jsx";
import EmptyState     from "./components/EmptyState.jsx";
import Dashboard      from "./components/Dashboard.jsx";

export default function App() {
  const [query,   setQuery]   = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast,setForecast]= useState([]);
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [dark,    setDark]    = useState(true);
  const [unit,    setUnit]    = useState("metric");
  const [tab,     setTab]     = useState("forecast");
  const [mainTab, setMainTab] = useState("weather");
  const [hist,    setHist]    = useState(() => {
    try { return JSON.parse(localStorage.getItem("wg_hist") || "[]"); }
    catch { return []; }
  });
  const [showHist, setShowHist] = useState(false);

  const [savedLocations, setSavedLocations] = useState(() => {
    try { return JSON.parse(localStorage.getItem("wg_saved") || "[]"); }
    catch { return []; }
  });

  const theme = getTheme(dark);
  const bg = weather
    ? getBg(weather.weather[0].main, dark)
    : (dark
      ? "linear-gradient(135deg,#0a0a1a,#0f172a,#1e293b)"
      : "linear-gradient(135deg,#fff5f0,#ffe4d6,#fff0e6)");

  const search = useCallback(async (city) => {
    if (!city || !city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);
    setForecast([]);
    setCountry(null);

    try {
      const [r1, r2] = await Promise.all([
        fetch(OWM + "/weather?q=" + encodeURIComponent(city) + "&appid=" + API_KEY + "&units=" + unit),
        fetch(OWM + "/forecast?q=" + encodeURIComponent(city) + "&appid=" + API_KEY + "&units=" + unit + "&cnt=40"),
      ]);

      if (!r1.ok) {
        if (r1.status === 401) throw new Error("Invalid API Key! Go to openweathermap.org and get a free key.");
        if (r1.status === 404) throw new Error("City not found: \"" + city + "\". Try another name.");
        throw new Error("Server error (" + r1.status + "). Please try again.");
      }

      const w = await r1.json();
      const f = await r2.json();
      setWeather(w);

      const days = {};
      f.list.forEach(item => {
        const k = new Date(item.dt * 1000).toDateString();
        if (!days[k]) days[k] = item;
      });
      setForecast(Object.values(days).slice(0, 5));

      try {
        const cr = await fetch(COUNTRIES + "/alpha/" + w.sys.country);
        if (cr.ok) { const cd = await cr.json(); setCountry(cd[0]); }
      } catch (_) {}

      setHist(prev => {
        const next = [city, ...prev.filter(x => x.toLowerCase() !== city.toLowerCase())].slice(0, 8);
        try { localStorage.setItem("wg_hist", JSON.stringify(next)); } catch (_) {}
        return next;
      });
    } catch (e) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [unit]);

  const handleAddCurrentLocation = useCallback(() => {
    if (!weather) return;
    const city = weather.name;
    setSavedLocations(prev => {
      const alreadySaved = prev.some(l => l.city.toLowerCase() === city.toLowerCase());
      if (alreadySaved) return prev;
      const entry = {
        city,
        country: weather.sys?.country,
        temp: weather.main.temp,
        condition: weather.weather[0].description,
        icon: weather.weather[0].icon,
      };
      const next = [entry, ...prev].slice(0, 10);
      try { localStorage.setItem("wg_saved", JSON.stringify(next)); } catch (_) {}
      return next;
    });
  }, [weather]);

  const handleRemoveLocation = useCallback((idx) => {
    setSavedLocations(prev => {
      const next = prev.filter((_, i) => i !== idx);
      try { localStorage.setItem("wg_saved", JSON.stringify(next)); } catch (_) {}
      return next;
    });
  }, []);

  const handleSelectLocation = useCallback((city) => {
    setQuery(city);
    search(city);
  }, [search]);

  const gradBtn = dark
    ? "linear-gradient(135deg,#818cf8,#c084fc)"
    : "linear-gradient(135deg,#c0392b,#e67e22)";

  return (
    <div style={{ minHeight: "100vh", background: bg, transition: "background 1.2s ease", color: theme.txt }}>

      <div style={{
        position: "fixed", top: -120, right: -120,
        width: 400, height: 400, borderRadius: "50%",
        background: dark ? "rgba(129,140,248,0.08)" : "rgba(192,57,43,0.07)",
        filter: "blur(60px)", pointerEvents: "none", zIndex: 0,
      }} />
      <div style={{
        position: "fixed", bottom: -100, left: -100,
        width: 350, height: 350, borderRadius: "50%",
        background: dark ? "rgba(192,132,252,0.07)" : "rgba(230,126,34,0.07)",
        filter: "blur(60px)", pointerEvents: "none", zIndex: 0,
      }} />

      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "24px 16px 60px", position: "relative", zIndex: 1 }}>

        <Header dark={dark} setDark={setDark} unit={unit} setUnit={setUnit} theme={theme} />

        <SearchBar
          query={query} setQuery={setQuery}
          onSearch={search}
          hist={hist} setHist={setHist}
          showHist={showHist} setShowHist={setShowHist}
          theme={theme} dark={dark}
        />

        {/* Main Tab Navigation */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {[
            { id: "weather",   label: "🌤️ Weather" },
            { id: "dashboard", label: "📊 Dashboard" },
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setMainTab(id)}
              style={{
                padding: "9px 22px",
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                border: "1px solid " + (mainTab === id ? "transparent" : theme.cardBd),
                background: mainTab === id ? gradBtn : theme.statBg,
                color: mainTab === id ? "#fff" : theme.muted,
                fontFamily: "inherit",
                transition: "all 0.2s",
                boxShadow: mainTab === id
                  ? (dark ? "0 4px 16px rgba(129,140,248,0.35)" : "0 4px 16px rgba(192,57,43,0.3)")
                  : "none",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {error && !loading && (
          <EmptyState error={error} loading={false} theme={theme} dark={dark} />
        )}

        {mainTab === "weather" && (
          <>
            {(loading || (!weather && !error)) && (
              <EmptyState error={null} loading={loading} theme={theme} dark={dark} />
            )}

            {!loading && weather && (
              <>
                <div
                  className="wg-main-grid wg-ani wg-ani-1"
                  style={{ display: "grid", gridTemplateColumns: "1fr 330px", gap: 14, alignItems: "start" }}
                >
                  <CurrentWeather weather={weather} unit={unit} theme={theme} dark={dark} />
                  {country && <CountrySidebar country={country} theme={theme} dark={dark} />}
                </div>

                <TabsSection
                  tab={tab} setTab={setTab}
                  forecast={forecast}
                  weather={weather}
                  unit={unit}
                  theme={theme}
                  dark={dark}
                />
              </>
            )}
          </>
        )}

        {mainTab === "dashboard" && (
          <Dashboard
            weather={weather}
            forecast={forecast}
            unit={unit}
            theme={theme}
            dark={dark}
            savedLocations={savedLocations}
            onSelectLocation={handleSelectLocation}
            onAddCurrentLocation={handleAddCurrentLocation}
            onRemoveLocation={handleRemoveLocation}
          />
        )}

        <div style={{ textAlign: "center", color: theme.muted, fontSize: 12, marginTop: 32, opacity: 0.7 }}>
          WeatherGlobe &bull; Powered by OpenWeatherMap + REST Countries API
        </div>
      </div>
    </div>
  );
}