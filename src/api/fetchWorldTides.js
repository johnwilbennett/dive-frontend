// PATH: src/api/fetchWorldTides.js

import { API_BASE } from "./config";

// Fetch station coordinates from your Worker API
export async function fetchWorldTidesStation(shortName) {
  const url = `${API_BASE}/tides?station=${encodeURIComponent(shortName)}&date=01-01-2025`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("WorldTides lookup failed");

  const data = await res.json();

  if (!data?.data?.station) {
    throw new Error("No station data returned");
  }

  return {
    lat: data.data.station.lat,
    lon: data.data.station.lon
  };
}
