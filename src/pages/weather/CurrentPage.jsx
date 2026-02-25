import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { getCurrentWeather } from "../../lib/weatherstack";

function CurrentPage() {
  const { query, units, language, fetchToken } = useOutletContext();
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
        const response = await getCurrentWeather({ query: query.trim(), units, language });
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
  }, [query, units, language, fetchToken]);

  return (
    <section className="glass page-card">
      <div className="section-title">
        <h2>Current Weather</h2>
        <p>Live conditions for the selected location.</p>
      </div>

      {loading ? <p className="muted">Loading current conditions...</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      {data?.current ? (
        <div className="info-grid two-col">
          <div className="info-tile">
            <span>Location</span>
            <strong>{data.location?.name}, {data.location?.country}</strong>
          </div>
          <div className="info-tile">
            <span>Temperature</span>
            <strong>{data.current.temperature}°</strong>
          </div>
          <div className="info-tile">
            <span>Condition</span>
            <strong>{data.current.weather_descriptions?.[0] || "N/A"}</strong>
          </div>
          <div className="info-tile">
            <span>Humidity</span>
            <strong>{data.current.humidity}%</strong>
          </div>
          <div className="info-tile">
            <span>Wind Speed</span>
            <strong>{data.current.wind_speed}</strong>
          </div>
          <div className="info-tile">
            <span>Visibility</span>
            <strong>{data.current.visibility}</strong>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default CurrentPage;
