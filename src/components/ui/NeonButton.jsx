export default function NeonButton({ children, onClick }) {
  return (
    <button className="neon-button" onClick={onClick}>
      {children}
    </button>
  );
}
