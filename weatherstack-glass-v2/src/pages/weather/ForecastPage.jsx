import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { getForecastWeather } from "../../lib/weatherstack";

function ForecastPage() {
  const { query, units, language, fetchToken } = useOutletContext();
  const [days, setDays] = useState("5");
  const [filterText, setFilterText] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query.trim()) return;
    let active = true;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const response = await getForecastWeather({ query: query.trim(), units, language, forecast_days: days });
        if (active) setData(response);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [query, units, language, days, fetchToken]);

  const rows = useMemo(() => {
    const all = Object.entries(data?.forecast || {}).map(([date, item]) => ({ date, ...item }));
    if (!filterText.trim()) return all;
    return all.filter((item) => (item.hourly?.[0]?.weather_descriptions?.[0] || "").toLowerCase().includes(filterText.toLowerCase()));
  }, [data, filterText]);

  return (
    <section className="glass page-card">
      <div className="section-title">
        <h2>Forecast</h2>
        <p>Multi-day outlook with filterable weather descriptions.</p>
      </div>

      <div className="inline-filters">
        <label>
          Days
          <select value={days} onChange={(e) => setDays(e.target.value)}>
            <option value="3">3</option>
            <option value="5">5</option>
            <option value="7">7</option>
            <option value="10">10</option>
          </select>
        </label>
        <label>
          Condition filter
          <input value={filterText} onChange={(e) => setFilterText(e.target.value)} placeholder="rain, cloud, sunny..." />
        </label>
      </div>

      {loading ? <p className="muted">Loading forecast...</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      <div className="list-stack">
        {rows.map((item) => (
          <article key={item.date} className="info-row">
            <div>
              <strong>{item.date}</strong>
              <p>{item.hourly?.[0]?.weather_descriptions?.[0] || "Condition unavailable"}</p>
            </div>
            <div className="row-metrics">
              <span>Min {item.mintemp}°</span>
              <span>Max {item.maxtemp}°</span>
              <span>UV {item.uv_index ?? "N/A"}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ForecastPage;
