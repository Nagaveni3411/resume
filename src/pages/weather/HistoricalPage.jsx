import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { getHistoricalWeather } from "../../lib/weatherstack";

function HistoricalPage() {
  const { query, units, language, fetchToken } = useOutletContext();
  const [date, setDate] = useState(() => new Date(Date.now() - 86400000).toISOString().slice(0, 10));
  const [minTemp, setMinTemp] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query.trim() || !date) return;
    let active = true;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const response = await getHistoricalWeather({ query: query.trim(), units, language, historical_date: date });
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
  }, [query, units, language, date, fetchToken]);

  const entries = useMemo(() => {
    const all = Object.entries(data?.historical || {}).map(([day, item]) => ({ day, ...item }));
    if (!minTemp) return all;
    return all.filter((item) => Number(item.mintemp) >= Number(minTemp));
  }, [data, minTemp]);

  return (
    <section className="glass page-card">
      <div className="section-title">
        <h2>Historical</h2>
        <p>Pull prior-day conditions by date with temperature filtering.</p>
      </div>

      <div className="inline-filters">
        <label>
          Historical date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>
          Min temperature filter
          <input value={minTemp} onChange={(e) => setMinTemp(e.target.value)} placeholder="e.g. 20" />
        </label>
      </div>

      {loading ? <p className="muted">Loading historical data...</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      <div className="list-stack">
        {entries.map((item) => (
          <article key={item.day} className="info-row">
            <div>
              <strong>{item.day}</strong>
              <p>{item.hourly?.[0]?.weather_descriptions?.[0] || "Condition unavailable"}</p>
            </div>
            <div className="row-metrics">
              <span>Min {item.mintemp}°</span>
              <span>Max {item.maxtemp}°</span>
              <span>Avg {item.avgtemp}°</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default HistoricalPage;
