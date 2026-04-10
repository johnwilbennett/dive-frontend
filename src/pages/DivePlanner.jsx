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

  const planningReady =
    conditionsReady && weather && swell && risk;

  const exportReady =
    planningReady && divePlan && station && date;

  return (
    <div className="dive-planner">

      {/* ---------------------------------------------
         Station Selector
      ---------------------------------------------- */}
      <StationSelector station={station} setStation={setStation} />

      {/* ---------------------------------------------
         Date Selector
      ---------------------------------------------- */}
      <div className="input-row">
        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {/* ---------------------------------------------
         Time Selector
      ---------------------------------------------- */}
      <div className="input-row">
        <label>Time</label>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>

      {/* ---------------------------------------------
         Dive Type Selector
      ---------------------------------------------- */}
      <div className="input-row">
        <label>Dive Type</label>
        <select
          value={diveType}
          onChange={(e) => setDiveType(e.target.value)}
        >
          <option value="shore">Shore Dive</option>
          <option value="boat">Boat Dive</option>
        </select>
      </div>

      {/* ---------------------------------------------
         Loading / Error
      ---------------------------------------------- */}
      {loading && <p>Loading dive plan…</p>}
      {error && <p className="error">{error}</p>}

      {/* ---------------------------------------------
         Environmental Conditions Grid
      ---------------------------------------------- */}
      {conditionsReady && (
        <div className="conditions-grid">

          {/* WEATHER CARD */}
          <div className="neon-card condition-card">
            <h3>Weather</h3>

            <div className="weather-row">

              <div className="weather-item">
                <label>Wind</label>
                <div className="wind-display">
                  <span>{weather.current_weather.windspeed} kt</span>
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
                <span>{weather.current_weather.temperature}°C</span>
              </div>

              <div className="weather-item">
                <label>Visibility</label>
                <span>{weather.visibility} km</span>
              </div>

            </div>
          </div>

          {/* SWELL CARD */}
          <div className="neon-card condition-card">
            <h3>Swell</h3>
            <p><strong>Height:</strong> {swell.hourly.swell_height[0]} m</p>
            <p><strong>Period:</strong> {swell.hourly.swell_period[0]} s</p>
            <p><strong>Direction:</strong> {swell.hourly.swell_direction[0]}°</p>
          </div>

          {/* TIDES CARD */}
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

          {/* RISK CARD */}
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
         Dive Planning Form
      ---------------------------------------------- */}
      {planningReady && (
        <DivePlanningForm
          diveType={diveType}
          onChange={(plan) => setDivePlan(plan)}
        />
      )}

      {/* ---------------------------------------------
         Export / Share Suite
      ---------------------------------------------- */}
      {exportReady && (
        <ExportShareSection
          station={station}
          date={date}
          diveType={diveType}
          tideAnalysis={tides}
          weather={weather.current_weather}
          risk={risk}
          divePlan={divePlan}
        />
      )}
    </div>
  );
}
