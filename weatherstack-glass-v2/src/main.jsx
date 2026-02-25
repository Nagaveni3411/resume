import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./index.css";
import WeatherShell from "./components/weather/WeatherShell";
import CurrentPage from "./pages/weather/CurrentPage";
import ForecastPage from "./pages/weather/ForecastPage";
import HistoricalPage from "./pages/weather/HistoricalPage";
import MarinePage from "./pages/weather/MarinePage";
import LocationPage from "./pages/weather/LocationPage";
import WeatherWorkspace from "./pages/weather/WeatherWorkspace";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WeatherShell />}>
          <Route element={<WeatherWorkspace />}>
            <Route index element={<CurrentPage />} />
            <Route path="forecast" element={<ForecastPage />} />
            <Route path="historical" element={<HistoricalPage />} />
            <Route path="marine" element={<MarinePage />} />
            <Route path="location" element={<LocationPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);