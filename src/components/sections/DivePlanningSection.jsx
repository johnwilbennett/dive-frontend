// PATH: src/components/sections/DivePlanningSection.jsx

export default function DivePlanningSection({
  tideAnalysis,
  risk,
  weather,
  swell
}) {
  if (!tideAnalysis || !risk || !weather || !swell) return null;

  /* -------------------------------------------------------
     RECOMMENDED WINDOW LOGIC (FINAL SPEC)
  ------------------------------------------------------- */

  const window = (() => {
    // 1. Hard stop: High risk
    if (risk.level === "High") {
      return {
        label: "Not Recommended",
        reason: "Conditions exceed safe thresholds.",
        colour: "#ff4444"
      };
    }

    // 2. Slack tide = ideal
    if (tideAnalysis.state === "Slack") {
      return {
        label: "Ideal",
        reason: "Slack tide provides minimal current.",
        colour: "#2fffee"
      };
    }

    // 3. Flooding or Ebbing (moderate current)
    if (tideAnalysis.state === "Flooding" || tideAnalysis.state === "Ebbing") {
      return {
        label: "Acceptable",
        reason: "Moderate current expected. Suitable for experienced divers.",
        colour: "#ffaa00"
      };
    }

    // 4. Fallback
    return {
      label: "Unknown",
      reason: "Insufficient tide data.",
      colour: "#888"
    };
  })();

  return (
    <div className="dive-planning-section neon-card">
      <h2>Dive Planning</h2>

      {/* Recommended Window */}
      <div className="dp-row">
        <span className="label">Recommended Window</span>
        <span className="value" style={{ color: window.colour }}>
          {window.label}
        </span>
      </div>

      <p className="dp-reason">{window.reason}</p>

      <div className="dp-subtitle">Factors Considered</div>

      {/* Tide */}
      <div className="dp-row">
        <span className="label">Tide State</span>
        <span className="value">{tideAnalysis.state}</span>
      </div>

      <div className="dp-row">
        <span className="label">Flow</span>
        <span className="value">{tideAnalysis.flow}</span>
      </div>

      <div className="dp-row">
        <span className="label">Spring / Neap</span>
        <span className="value">{tideAnalysis.springNeap}</span>
      </div>

      {/* Risk */}
      <div className="dp-row">
        <span className="label">Risk Level</span>
        <span className="value" style={{ color: risk.colour }}>
          {risk.level}
        </span>
      </div>

      {/* Weather */}
      <div className="dp-row">
        <span className="label">Wind</span>
        <span className="value">
          {weather.windSpeed} kt • {weather.windDirection}°
        </span>
      </div>

      <div className="dp-row">
        <span className="label">Visibility</span>
        <span className="value">{weather.visibility} km</span>
      </div>

      <div className="dp-row">
        <span className="label">UV Index</span>
        <span className="value">{weather.uv}</span>
      </div>

      {/* Swell */}
      <div className="dp-row">
        <span className="label">Swell</span>
        <span className="value">
          {swell.height} m • {swell.period}s
        </span>
      </div>
    </div>
  );
}
