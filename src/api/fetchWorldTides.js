// PATH: src/api/fetchWorldTides.js

const API_KEY = import.meta.env.VITE_WORLDTIDES_KEY;

export async function fetchWorldTidesStation(shortName) {
  const url = `https://www.worldtides.info/api/v3?extremes&station=${encodeURIComponent(shortName)}&key=${API_KEY}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("WorldTides lookup failed");

  const data = await res.json();

  if (!data.station) throw new Error("No station data returned");

  return {
    lat: data.station.lat,
    lon: data.station.lon
  };
}
