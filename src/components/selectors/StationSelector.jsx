// PATH: src/components/selectors/StationSelector.jsx

import { useEffect, useState } from "react";
import { API_BASE } from "../../api/config";

/* -------------------------------------------------------
   CURATED STATIONS
------------------------------------------------------- */
const curatedStations = [
  { name: "Kinsale — Co. Cork", shortName: "Kinsale" },
  { name: "Cobh — Co. Cork", shortName: "Cobh" },
  { name: "Baltimore — Co. Cork", shortName: "Baltimore" },
  { name: "Dunmanus Harbour — Co. Cork", shortName: "Dunmanus Harbour" },
  { name: "Castletownbere — Co. Cork", shortName: "Castletownbere" },
  { name: "Valentia Harbour — Co. Kerry", shortName: "Valentia Harbour" },
  { name: "Dingle Harbour — Co. Kerry", shortName: "Dingle Harbour" }
];

const allStations = [...curatedStations];

/* -------------------------------------------------------
   LOCAL STORAGE CACHE
------------------------------------------------------- */
function loadCache() {
  try {
    return JSON.parse(localStorage.getItem("stationCoordsCache")) || {};
  } catch {
    return {};
  }
}

function saveCache(cache) {
  localStorage.setItem("stationCoordsCache", JSON.stringify(cache));
}

let stationCoordsCache = loadCache();

/* -------------------------------------------------------
   FETCH COORDINATES FROM WORKER
------------------------------------------------------- */
async function getStationCoords(shortName) {
  if (stationCoordsCache[shortName]) {
    return stationCoordsCache[shortName];
  }

  const url =
    `${API_BASE}/tides` +
    `?station=${encodeURIComponent(shortName)}` +
    `&date=01-01-2025`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Worker tide lookup failed");

  const data = await res.json();
  const station = data?.data?.station;

  if (!station) throw new Error("No station data returned");

  const coords = { lat: station.lat, lon: station.lon };

  stationCoordsCache[shortName] = coords;
  saveCache(stationCoordsCache);

  return coords;
}

/* -------------------------------------------------------
   COMPONENT
------------------------------------------------------- */
export default function StationSelector({ station, setStation }) {
  const [showAll, setShowAll] = useState(false);
  const [loadingStation, setLoadingStation] = useState(null);

  const stationList = showAll ? allStations : curatedStations;

  /* -------------------------------------------------------
     INITIALISE DEFAULT STATION WITH REAL COORDS
  ------------------------------------------------------- */
  useEffect(() => {
    async function init() {
      if (!station) {
        const defaultStation = curatedStations[0];

        try {
          const coords = await getStationCoords(defaultStation.shortName);

          setStation({
            ...defaultStation,
            lat: coords.lat,
            lon: coords.lon
          });
        } catch (err) {
          console.error("Failed to load default station coords:", err);
        }
      }
    }

    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* -------------------------------------------------------
     HANDLE STATION SELECTION
  ------------------------------------------------------- */
  async function handleSelect(s) {
    const finalStation =
      curatedStations.find(cs => cs.shortName === s.shortName) || curatedStations[0];

    if (!stationCoordsCache[finalStation.shortName]) {
      setLoadingStation(finalStation.shortName);
    }

    try {
      const coords = await getStationCoords(finalStation.shortName);

      setStation({
        ...finalStation,
        lat: coords.lat,
        lon: coords.lon
      });
    } catch (err) {
      console.error("Station lookup failed:", err);
    } finally {
      setLoadingStation(null);
    }
  }

  /* -------------------------------------------------------
     RENDER
  ------------------------------------------------------- */
  return (
    <div className="station-selector">

      {/* Toggle: Show All Stations */}
      <div className="selector-row">
        <span>Show All Stations</span>
        <label className="switch">
          <input
            type="checkbox"
            checked={showAll}
            onChange={(e) => setShowAll(e.target.checked)}
          />
          <span className="slider"></span>
        </label>
      </div>

      {/* Scrollable station chips */}
      <div className="selector-scroll">
        {stationList.map((s, i) => {
          const selected = station && s.shortName === station.shortName;
          const isLoading = loadingStation === s.shortName;

          return (
            <div
              key={i}
              className={`chip station-chip ${selected ? "selected" : ""}`}
              onClick={() => handleSelect(s)}
            >
              <span>{s.shortName}</span>
              {isLoading && <span className="loading-spinner"></span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
