export default function NeonChip({ label, selected, onClick }) {
  return (
    <div
      className={`neon-chip ${selected ? "selected" : ""}`}
      onClick={onClick}
    >
      {label}
    </div>
  );
}
