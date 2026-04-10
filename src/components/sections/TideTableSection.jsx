// PATH: src/components/sections/TideTableSection.jsx

export default function TideTableSection({ tides, moonPhase, springNeap }) {
  if (!tides || tides.length === 0) {
    return (
      <div className="tide-table-section neon-card">
        <h2>Tide Table</h2>
        <p>No tide data available</p>
      </div>
    );
  }

  // Sort chronologically (just in case)
  const sorted = [...tides].sort(
    (a, b) => new Date(a.time) - new Date(b.time)
  );

  return (
    <div className="tide-table-section neon-card">
      <h2>Tide Table</h2>

      {/* Moon Phase + Spring/Neap */}
      <div className="tide-meta">
        <div className="moon-phase">
          <strong>Moon:</strong> {moonPhase}
        </div>
        <div className="spring-neap">
          <strong>Tide Type:</strong> {springNeap}
        </div>
      </div>

      {/* Tide Rows */}
      <div className="tide-table">
        {sorted.map((t, i) => {
          const time = new Date(t.time).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
          });

          return (
            <div key={i} className="tide-row">
              <span className="tide-type">{t.type}</span>
              <span className="tide-time">{time}</span>
              <span className="tide-height">{t.height} m</span>
            </div>
          );
        })}
      </div>

      <small className="tide-datum-note">
        Tide heights referenced to LAT (Lowest Astronomical Tide)
      </small>
    </div>
  );
}
