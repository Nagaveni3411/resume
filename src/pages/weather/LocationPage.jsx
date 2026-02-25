import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { getLocationLookup } from "../../lib/weatherstack";

function LocationPage() {
  const { query, fetchToken } = useOutletContext();
  const [countryFilter, setCountryFilter] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query.trim()) return;
    let active = true;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const response = await getLocationLookup({ query: query.trim(), limit: 15 });
        const locations = response?.results || response?.location || [];
        if (active) setData(Array.isArray(locations) ? locations : [locations]);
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
  }, [query, fetchToken]);

  const rows = useMemo(() => {
    if (!countryFilter.trim()) return data;
    return data.filter((item) => (item.country || "").toLowerCase().includes(countryFilter.toLowerCase()));
  }, [countryFilter, data]);

  return (
    <section className="glass page-card">
      <div className="section-title">
        <h2>Location Search</h2>
        <p>Resolve cities and regions before pulling weather endpoint details.</p>
      </div>

      <div className="inline-filters">
        <label>
          Country filter
          <input value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)} placeholder="India, USA..." />
        </label>
      </div>

      {loading ? <p className="muted">Searching locations...</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      <div className="list-stack">
        {rows.map((item, index) => (
          <article key={`${item.name}-${item.region}-${index}`} className="info-row">
            <div>
              <strong>{item.name || "Unknown"}</strong>
              <p>{item.region || "-"}, {item.country || "-"}</p>
            </div>
            <div className="row-metrics">
              <span>Lat {item.lat || "N/A"}</span>
              <span>Lon {item.lon || "N/A"}</span>
              <span>TZ {item.timezone_id || "N/A"}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default LocationPage;
