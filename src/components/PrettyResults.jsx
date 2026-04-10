export default function PrettyResults({ plan }) {
  if (!plan) return null;

  const { weather, swell, tides, risk, requirements, time } = plan;

  return (
    <div className="pretty-results">

      {/* Risk Level */}
      <div className="risk-box" style={{ background: risk.colour }}>
        <h2>Risk Level: {risk.level}</h2>
      </div>

      {/* Time */}
      <div className="result-section">
        <h3>Dive Time</h3>
        <p><strong>Type:</strong> {time.type}</p>
        <p><strong>Value:</strong> {time.value}</p>
      </div>

      {/* Weather */}
      <div className="result-section">
        <h3>Weather</h3>
        {weather?.current_weather ? (
          <>
            <p><strong>Temperature:</strong> {weather.current_weather.temperature}°C</p>
            <p><strong>Wind:</strong> {weather.current_weather.windspeed} km/h</p>
            <p><strong>Wind (Beaufort):</strong> {weather.current_weather.windspeed_bft}</p>
            <p><strong>Direction:</strong> {weather.current_weather.winddirection}°</p>
          </>
        ) : (
          <p>No weather data.</p>
        )}
      </div>

      {/* Swell */}
      <div className="result-section">
        <h3>Swell</h3>
        {swell?.hourly ? (
          <>
            <p><strong>Wave Height:</strong> {swell.hourly.wave_height_m?.[0]?.toFixed(2)} m</p>
            <p><strong>Swell Height:</strong> {swell.hourly.swell_wave_height_m?.[0]?.toFixed(2)} m</p>
            <p><strong>Wave Period:</strong> {swell.hourly.wave_period?.[0]} s</p>
          </>
        ) : (
          <p>No swell data.</p>
        )}
      </div>

      {/* Tides */}
      <div className="result-section">
        <h3>Tides</h3>
        {tides ? (
          <>
            <p><strong>Nearest High Tide:</strong> {tides.nearest_high?.type} at {new Date(tides.nearest_high?.time).toLocaleString()}</p>
            <p><strong>Nearest Low Tide:</strong> {tides.nearest_low?.type} at {new Date(tides.nearest_low?.time).toLocaleString()}</p>
            <p><strong>Mid Tide:</strong> {tides.is_mid_tide ? "Yes" : "No"}</p>
          </>
        ) : (
          <p>No tide data.</p>
        )}
      </div>

      {/* Requirements */}
      <div className="result-section">
        <h3>Requirements</h3>
        <p><strong>Life Jackets:</strong> {requirements.life_jackets ? "Yes" : "No"}</p>
        <p><strong>Torches:</strong> {requirements.torches ? "Yes" : "No"}</p>
        {requirements.torches && (
          <p><strong>Torches Needed:</strong> {requirements.torches_quantity}</p>
        )}
      </div>

    </div>
  );
}
