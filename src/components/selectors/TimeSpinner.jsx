// PATH: src/components/selectors/TimeSpinner.jsx

export default function TimeSpinner({ time, setTime }) {
  // Build 24 hours in HH:00 format
  const hours = Array.from({ length: 24 }).map((_, i) => {
    const label = i.toString().padStart(2, "0") + ":00";
    return label;
  });

  return (
    <div className="time-spinner">
      <div className="time-scroll">
        {hours.map((h) => {
          const selected = h === time;

          return (
            <div
              key={h}
              className={`time-chip ${selected ? "selected" : ""}`}
              onClick={() => setTime(h)}
            >
              {h}
            </div>
          );
        })}
      </div>
    </div>
  );
}
