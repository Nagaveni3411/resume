import { Outlet } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import QueryFilters from "../../components/weather/QueryFilters";

function WeatherWorkspace() {
  const [queryInput, setQueryInput] = useState("Bengaluru");
  const [unitsInput, setUnitsInput] = useState("m");
  const [languageInput, setLanguageInput] = useState("en");
  const [query, setQuery] = useState("Bengaluru");
  const [units, setUnits] = useState("m");
  const [language, setLanguage] = useState("en");
  const [fetchToken, setFetchToken] = useState(1);
  const [fetchCoolingDown, setFetchCoolingDown] = useState(false);
  const cooldownRef = useRef(null);

  function handleFetch() {
    if (fetchCoolingDown) return;
    setQuery(queryInput);
    setUnits(unitsInput);
    setLanguage(languageInput);
    setFetchToken((prev) => prev + 1);
    setFetchCoolingDown(true);
    clearTimeout(cooldownRef.current);
    cooldownRef.current = setTimeout(() => setFetchCoolingDown(false), 700);
  }

  useEffect(() => () => clearTimeout(cooldownRef.current), []);

  return (
    <div className="workspace-stack">
      <QueryFilters
        query={queryInput}
        onQueryChange={setQueryInput}
        units={unitsInput}
        onUnitsChange={setUnitsInput}
        language={languageInput}
        onLanguageChange={setLanguageInput}
        onFetch={handleFetch}
        fetchDisabled={fetchCoolingDown}
      />
      <Outlet context={{ query, units, language, fetchToken }} />
    </div>
  );
}

export default WeatherWorkspace;
