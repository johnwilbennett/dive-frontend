export default function SwellCard({ swell }) {
  if (!swell) return null;

  const { height, period, direction } = swell;

  return (
    <div className="swell-card neon-card">
      <h2>Swell</h2>

      <div className="wc-row">
        <span className="label">Height</span>
        <span className="value">{height} m</span>
      </div>

      <div className="wc-row">
        <span className="label">Period</span>
        <span className="value">{period} s</span>
      </div>

      <div className="wc-row">
        <span className="label">Direction</span>
        <span className="value">{direction}°</span>
      </div>
    </div>
  );
}
