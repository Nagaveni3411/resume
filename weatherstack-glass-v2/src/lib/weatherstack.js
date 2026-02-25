const API_KEY = "274a8e13b955baa80fc0223770d3a736";
const BASE_URL = "http://api.weatherstack.com";
const CACHE_TTL_MS = 5 * 60 * 1000;
const responseCache = new Map();

function getCacheKey(endpoint, params) {
  const ordered = Object.keys(params)
    .sort()
    .reduce((acc, key) => {
      acc[key] = params[key];
      return acc;
    }, {});
  return `${endpoint}:${JSON.stringify(ordered)}`;
}

async function fetchWeatherstack(endpoint, params = {}) {
  const requestParams = { access_key: API_KEY, ...params };
  const cacheKey = getCacheKey(endpoint, requestParams);
  const now = Date.now();
  const cached = responseCache.get(cacheKey);

  if (cached && now - cached.createdAt < CACHE_TTL_MS) {
    return cached.payload;
  }

  const query = new URLSearchParams(requestParams);
  const url = `${BASE_URL}${endpoint}?${query.toString()}`;

  const response = await fetch(url);
  const payload = await response.json();

  if (!response.ok || payload?.success === false) {
    const info = payload?.error?.info || "Request failed. Please try again.";
    throw new Error(info);
  }

  responseCache.set(cacheKey, { payload, createdAt: now });
  return payload;
}

export function getCurrentWeather({ query, units, language }) {
  return fetchWeatherstack("/current", { query, units, language });
}

export function getForecastWeather({ query, units, language, forecast_days }) {
  return fetchWeatherstack("/forecast", { query, units, language, forecast_days });
}

export function getHistoricalWeather({ query, units, language, historical_date }) {
  return fetchWeatherstack("/historical", { query, units, language, historical_date });
}

export function getMarineWeather({ units, language, lat, lon }) {
  return fetchWeatherstack("/marine", { units, language, lat, lon });
}

export function getLocationLookup({ query, limit = 10 }) {
  return fetchWeatherstack("/locations", { query, limit });
}

export const weatherstackConfig = {
  baseUrl: BASE_URL,
  endpoints: ["/current", "/forecast", "/historical", "/marine", "/locations"]
};
