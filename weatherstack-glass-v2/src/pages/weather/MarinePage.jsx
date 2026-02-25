import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { getMarineWeather } from "../../lib/weatherstack";

function MarinePage() {
  const { units, language, fetchToken } = useOutletContext();
  const [lat, setLat] = useState("12.9716");
  const [lon, setLon] = useState("77.5946");
  const [hourFilter, setHourFilter] = useState("12");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!lat || !lon) return;
    let active = true;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const response = await getMarineWeather({ units, language, lat, lon });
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
  }, [lat, lon, units, language, fetchToken]);

  const hourly = useMemo(() => {
    const firstDay = Object.values(data?.marine || {})[0];
    const rows = firstDay?.hourly || [];
    return rows.filter((item) => (hourFilter ? String(item.time || "").includes(hourFilter) : true));
  }, [data, hourFilter]);

  return (
    <section className="glass page-card">
      <div className="section-title">
        <h2>Marine</h2>
        <p>Sea and nearshore conditions for specified latitude and longitude.</p>
      </div>

      <div className="inline-filters three-col">
        <label>
          Latitude
          <input value={lat} onChange={(e) => setLat(e.target.value)} placeholder="12.9716" />
        </label>
        <label>
          Longitude
          <input value={lon} onChange={(e) => setLon(e.target.value)} placeholder="77.5946" />
        </label>
        <label>
          Hour filter
          <input value={hourFilter} onChange={(e) => setHourFilter(e.target.value)} placeholder="0, 6, 12, 18" />
        </label>
      </div>

      {loading ? <p className="muted">Loading marine data...</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      <div className="list-stack">
        {hourly.map((item, index) => (
          <article key={`${item.time}-${index}`} className="info-row">
            <div>
              <strong>{item.time || "Hour"}</strong>
              <p>Wave height {item.sig_height_m || "N/A"} m</p>
            </div>
            <div className="row-metrics">
              <span>Temp {item.water_temp || "N/A"}°</span>
              <span>Swell {item.swell_height_m || "N/A"} m</span>
              <span>Wind {item.wind_speed || "N/A"}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MarinePage;
