// PATH: src/hooks/useDiveData.js

import { useEffect, useState } from "react";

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
    if (!station || !date || !time) return;

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const isoTime = `${date}T${time}`;

        const url =
          `https://my-dive-worker.johnwilbennett.workers.dev/diveplan` +
          `?lat=${station.lat}` +
          `&lon=${station.lon}` +
          `&time=${isoTime}` +
          `&dive_type=${station.diveType || "shore"}` +
          `&night=${station.night || false}`;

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
          drysuitRecommended: false,
          boatBriefingRequired: false,
          smbRequired: false,
          lifejacketsRequired: false,
          skipperApprovalRequired: false
        };

        setConditions({
          weather,
          swell,
          tides,
          risk,
          requirements
        });

      } catch (err) {
        setError(err.message || "Failed to load dive data.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [station, date, time]);

  return { ...conditions, loading, error };
}
