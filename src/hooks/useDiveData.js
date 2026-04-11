// PATH: src/hooks/useDiveData.js

import { useEffect, useState } from "react";
import { API_BASE } from "../api/config";

export default function useDiveData({ station, date, time }) {
  const [conditions, setConditions] = useState({
    weather: null,
    swell: null,
    tides: null,
    risk: null,
    requirements: null
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("useDiveData received station:", station);

    // Validate station BEFORE calling API
    if (
      !station ||
      station.lat == null ||
      station.lon == null ||
      isNaN(station.lat) ||
      isNaN(station.lon)
    ) {
      console.warn("useDiveData: Invalid station object", station);
      return;
    }

    if (!date || !time) return;

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const isoTime = `${date}T${time}`;

        // Determine night mode (simple rule: after 20:00)
        const hour = Number(time.split(":")[0]);
        const night = hour >= 20;

        // NEW: station.shortName is required by Worker
        const stationName = station.shortName || station.name;

        const url =
          `${API_BASE}/diveplan` +
          `?lat=${station.lat}` +
          `&lon=${station.lon}` +
          `&time=${encodeURIComponent(isoTime)}` +
          `&dive_type=shore` +               // Worker expects this
          `&night=${night}` +                 // Worker expects this
          `&station=${encodeURIComponent(stationName)}`; // FIXED

        console.log("Fetching:", url);

        const res = await fetch(url);
        if (!res.ok) throw new Error("Worker returned an error");

        const data = await res.json();

        /* ---------------------------------------------
           Normalise Weather
        ---------------------------------------------- */
        const weather = data.weather || {
          current_weather: {
            temperature: null,
            windspeed: null,
            winddirection: null
          },
          visibility: null
        };

        /* ---------------------------------------------
           Normalise Swell
        ---------------------------------------------- */
        const swell = data.swell || {
          hourly: {
            swell_height: [0],
            swell_period: [0],
            swell_direction: [0]
          }
        };

        /* ---------------------------------------------
           Normalise Tides
        ---------------------------------------------- */
        const tides = data.tides || {
          closestHigh: null,
          closestLow: null
        };

        /* ---------------------------------------------
           Normalise Risk
        ---------------------------------------------- */
        const risk = data.risk || {
          level: "Unknown",
          colour: "#888",
          description: "Risk data unavailable."
        };

        /* ---------------------------------------------
           Normalise Requirements
        ---------------------------------------------- */
        const requirements = data.requirements || {
          torchesRequired: false,
          lifejacketsRequired: false
        };

        setConditions({
          weather,
          swell,
          tides,
          risk,
          requirements
        });

      } catch (err) {
        console.error("useDiveData error:", err);
        setError(err.message || "Failed to load dive data.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [station, date, time]);

  return { ...conditions, loading, error };
}
