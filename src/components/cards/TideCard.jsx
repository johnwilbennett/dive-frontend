export default function TideCard({ tides, tideState }) {
  if (!tides || tides.length === 0) return null;

  const next = tides.find(t => new Date(t.time) > new Date());

  return (
    <div className="tide-card neon-card">
      <h2>Tides</h2>

      <div className="wc-row">
        <span className="label">State</span>
        <span className="value">{tideState}</span>
      </div>

      {next && (
        <div className="wc-row">
          <span className="label">Next</span>
          <span className="value">
            {next.type} @ {new Date(next.time).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit"
            })}
          </span>
        </div>
      )}
    </div>
  );
}
