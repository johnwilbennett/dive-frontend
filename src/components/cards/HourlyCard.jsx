// PATH: src/components/cards/HourlyCard.jsx

import { getCardinal16 } from "../../utils/cardinal";

export default function HourlyCard({ hour, isSelected }) {
  if (!hour) return null;

  const {
    time,
    windSpeed,
    windDir,
    windBft,
    swellHeight,
    swellPeriod,
    swellDir,
    tideState,
    riskColour
  } = hour;

  // Convert degrees → 16‑point compass
  const windCompass = getCardinal16(windDir);
  const swellCompass = getCardinal16(swellDir);

  // Tide state styling
  const tideClass =
    tideState === "Slack"
      ? "tide-slack"
      : tideState === "Flooding"
      ? "tide-flood"
      : "tide-ebb";

  return (
    <div
      className={`hourly-card ${isSelected ? "selected" : ""}`}
      style={{ borderColor: riskColour }}
    >
      {/* Time */}
      <div className="hourly-time">{time}</div>

      {/* Wind */}
      <div className="hourly-block">
        <div className="label">Wind</div>
        <div className="value">
          {windSpeed} kt • {windDir}° {windCompass} • Bft {windBft}
        </div>

        {/* Wind arrow (FROM direction) */}
        <div
          className="arrow arrow-wind"
          style={{ transform: `rotate(${windDir + 180}deg)` }}
        />
      </div>

      {/* Swell */}
      <div className="hourly-block">
        <div className="label">Swell</div>
        <div className="value">
          {swellHeight} m @ {swellPeriod}s • {swellDir}° {swellCompass}
        </div>

        {/* Swell arrow (TO direction) */}
        <div
          className="arrow arrow-swell"
          style={{ transform: `rotate(${swellDir}deg)` }}
        />
      </div>

      {/* Tide State */}
      <div className="hourly-block">
        <div className="label">Tide</div>
        <div className={`value ${tideClass}`}>{tideState}</div>
      </div>
    </div>
  );
}
