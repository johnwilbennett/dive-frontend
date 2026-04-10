// PATH: src/components/cards/RiskCard.jsx

export default function RiskCard({ risk }) {
  if (!risk) return null;

  const { level, colour } = risk;

  return (
    <div className="risk-card neon-card" style={{ borderColor: colour }}>
      <h2 style={{ color: colour }}>Risk Level</h2>

      <div className="risk-level" style={{ color: colour }}>
        {level}
      </div>

      <p className="risk-note">
        Based on wind, swell height, and swell period.
      </p>
    </div>
  );
}
