export default function PrettyResults({ plan }) {
  if (!plan) return null;

  const { weather, swell, tides, risk, requirements } = plan;

  return (
    <div className="pretty-results">

      {/* RISK */}
      <div className="neon-card condition-card" style={{ borderColor: risk.colour }}>
        <h3 className="risk-text" style={{ color: risk.colour }}>
          {risk.level}
        </h3>
        <p className="risk-desc">{risk.description}</p>
      </div>

      {/* WEATHER */}
      <div className="neon-card condition-card">
        <h3>Weather</h3>
        {weather?.current_weather ? (
          <div className="weather-row">

            <div className="weather-item">
              <label>Temperature</label>
              <span className="value">
                {weather.current_weather.temperature}°C
              </span>
            </div>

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
              <label>Visibility</label>
              <span className="value">
                {weather.visibility} km
              </span>
            </div>

          </div>
        ) : (
          <p>No weather data available.</p>
        )}
      </div>

      {/* SWELL */}
      <div className="neon-card condition-card">
        <h3>Swell</h3>
        {swell?.hourly ? (
          <>
            <p><strong>Height:</strong> {swell.hourly.swell_height?.[0] ?? 0} m</p>
            <p><strong>Period:</strong> {swell.hourly.swell_period?.[0] ?? 0} s</p>
            <p><strong>Direction:</strong> {swell.hourly.swell_direction?.[0] ?? 0}°</p>
          </>
        ) : (
          <p>No swell data available.</p>
        )}
      </div>

      {/* TIDES */}
      <div className="neon-card condition-card">
        <h3>Tides</h3>
        {tides ? (
          <>
            <p>
              <strong>Closest High Tide:</strong>{" "}
              {tides.closestHigh?.time || "N/A"} ({tides.closestHigh?.height ?? "N/A"} m)
            </p>
            <p>
              <strong>Closest Low Tide:</strong>{" "}
              {tides.closestLow?.time || "N/A"} ({tides.closestLow?.height ?? "N/A"} m)
            </p>
          </>
        ) : (
          <p>No tide data available.</p>
        )}
      </div>

      {/* REQUIREMENTS */}
      <div className="neon-card condition-card">
        <h3>Requirements</h3>

        <p>
          <strong>Torches Required:</strong>{" "}
          {requirements.torchesRequired ? "Yes" : "No"}
        </p>

        <p>
          <strong>Lifejackets Required:</strong>{" "}
          {requirements.lifejacketsRequired ? "Yes" : "No"}
        </p>

      </div>

    </div>
  );
}
