// PATH: src/pages/DivePlanner.jsx

import { useState } from "react";
import StationSelector from "../components/selectors/StationSelector";
import useDiveData from "../hooks/useDiveData";

import DivePlanningForm from "../components/sections/DivePlanningForm";
import ExportShareSection from "../components/sections/ExportShareSection";

export default function DivePlanner() {
  const [station, setStation] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [diveType, setDiveType] = useState("shore");
  const [divePlan, setDivePlan] = useState(null);

  /* -------------------------------------------------------
     FETCH CONDITIONS FROM WORKER
  ------------------------------------------------------- */
  const {
    weather,
    swell,
    tides,
    risk,
    requirements,
    loading,
    error
  } = useDiveData({ station, date, time });

  const conditionsReady =
    weather && swell && tides && risk && !loading && !error;

  const planningReady = conditionsReady;

  const exportReady =
    planningReady && divePlan && station && date;

  return (
    <div className="dive-planner">

      {/* ---------------------------------------------
         STATION SELECTOR
      ---------------------------------------------- */}
      <StationSelector station={station} setStation={setStation} />

      {/* ---------------------------------------------
         DATE SELECTOR
      ---------------------------------------------- */}
      <div className="neon-card form-row">
        <label className="label">Date</label>
        <input
          type="date"
          className="value"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {/* ---------------------------------------------
         TIME SELECTOR
      ---------------------------------------------- */}
      <div className="neon-card form-row">
        <label className="label">Time</label>
        <input
          type="time"
          className="value"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>

      {/* ---------------------------------------------
         DIVE TYPE SELECTOR
      ---------------------------------------------- */}
      <div className="neon-card form-row">
        <label className="label">Dive Type</label>
        <select
          className="value"
          value={diveType}
          onChange={(e) => setDiveType(e.target.value)}
        >
          <option value="shore">Shore Dive</option>
          <option value="boat">Boat Dive</option>
        </select>
      </div>

      {/* ---------------------------------------------
         LOADING / ERROR
      ---------------------------------------------- */}
      {loading && (
        <div className="neon-card">
          <p>Loading dive plan…</p>
        </div>
      )}

      {error && (
        <div className="neon-card">
          <p className="error">{error}</p>
        </div>
      )}

      {/* ---------------------------------------------
         ENVIRONMENTAL CONDITIONS GRID
      ---------------------------------------------- */}
      {conditionsReady && (
        <div className="conditions-grid">

          {/* WEATHER */}
          <div className="neon-card condition-card">
            <h3>Weather</h3>

            <div className="weather-row">

              <div className="weather-item">
                <label>Wind</label>
                <div className="wind-display">
                  <span className="value">
                    {weather.current_weather.windspeed} kt
                  </span>
                  <div
                    className="wind-arrow"
                    style={{
                      transform: `rotate(${weather.current_weather.winddirection}deg)`
                    }}
                  ></div>
                </div>
              </div>

              <div className="weather-item">
                <label>Temperature</label>
                <span className="value">
                  {weather.current_weather.temperature}°C
                </span>
              </div>

              <div className="weather-item">
                <label>Visibility</label>
                <span className="value">{weather.visibility} km</span>
              </div>

            </div>
          </div>

          {/* SWELL */}
          <div className="neon-card condition-card">
            <h3>Swell</h3>
            <p><strong>Height:</strong> {swell.hourly.swell_height[0]} m</p>
            <p><strong>Period:</strong> {swell.hourly.swell_period[0]} s</p>
            <p><strong>Direction:</strong> {swell.hourly.swell_direction[0]}°</p>
          </div>

          {/* TIDES */}
          <div className="neon-card condition-card">
            <h3>Tides</h3>
            <p>
              <strong>High Water:</strong>{" "}
              {tides.closestHigh?.time || "N/A"}{" "}
              ({tides.closestHigh?.height ?? "N/A"} m)
            </p>
            <p>
              <strong>Low Water:</strong>{" "}
              {tides.closestLow?.time || "N/A"}{" "}
              ({tides.closestLow?.height ?? "N/A"} m)
            </p>
          </div>

          {/* RISK */}
          <div className="neon-card condition-card">
            <h3>Risk Level</h3>
            <p className="risk-text" style={{ color: risk.colour }}>
              {risk.level}
            </p>
            <p className="risk-desc">{risk.description}</p>
          </div>

        </div>
      )}

      {/* ---------------------------------------------
         DIVE PLANNING FORM
      ---------------------------------------------- */}
      {planningReady && (
        <div className="neon-card">
          <DivePlanningForm
            diveType={diveType}
            onChange={(plan) => setDivePlan(plan)}
          />
        </div>
      )}

      {/* ---------------------------------------------
         EXPORT / SHARE SUITE
      ---------------------------------------------- */}
      {exportReady && (
        <div className="neon-card">
          <ExportShareSection
            station={station}
            date={date}
            diveType={diveType}
            tideAnalysis={tides}
            weather={weather}   // full weather object
            risk={risk}
            divePlan={divePlan}
          />
        </div>
      )}
    </div>
  );
}
