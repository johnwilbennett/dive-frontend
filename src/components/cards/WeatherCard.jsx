export default function WeatherCard({ weather }) {
  if (!weather) return null;

  const {
    summary,
    windSpeed,
    windDirection,
    windBft,
    visibility,
    temperature
  } = weather;

  return (
    <div className="weather-card neon-card">
      <h2>Weather</h2>

      <div className="wc-row">
        <span className="label">Summary</span>
        <span className="value">{summary}</span>
      </div>

      <div className="wc-row">
        <span className="label">Wind</span>
        <span className="value">
          {windSpeed} kt • {windDirection}° • Bft {windBft}
        </span>
      </div>

      <div className="wc-row">
        <span className="label">Visibility</span>
        <span className="value">{visibility} km</span>
      </div>

      <div className="wc-row">
        <span className="label">Temp</span>
        <span className="value">{temperature}°C</span>
      </div>
    </div>
  );
}
