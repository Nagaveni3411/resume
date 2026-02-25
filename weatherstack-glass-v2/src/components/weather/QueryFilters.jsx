function QueryFilters({
  query,
  onQueryChange,
  units,
  onUnitsChange,
  language,
  onLanguageChange,
  onFetch,
  fetchDisabled
}) {
  return (
    <section className="glass section-head">
      <div>
        <h1>Weather Intelligence Platform</h1>
        <p>Search locations and switch endpoint views for current, forecast, historical, marine, and location data.</p>
      </div>

      <div className="toolbar">
        <label>
          Location Search
          <input value={query} onChange={(e) => onQueryChange(e.target.value)} placeholder="City, airport, lat,long..." />
        </label>

        <label>
          Units
          <select value={units} onChange={(e) => onUnitsChange(e.target.value)}>
            <option value="m">Metric</option>
            <option value="s">Scientific</option>
            <option value="f">Fahrenheit</option>
          </select>
        </label>

        <label>
          Language
          <select value={language} onChange={(e) => onLanguageChange(e.target.value)}>
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="hi">Hindi</option>
          </select>
        </label>

        <div className="fetch-cta">
          <button type="button" onClick={onFetch} disabled={fetchDisabled} className="fetch-btn">
            {fetchDisabled ? "Please wait..." : "Fetch"}
          </button>
          <p>Use Fetch to control API usage.</p>
        </div>
      </div>
    </section>
  );
}

export default QueryFilters;
