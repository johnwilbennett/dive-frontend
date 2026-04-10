// PATH: src/components/selectors/DatePicker.jsx

export default function DatePicker({ date, setDate }) {
  // Build today + next 7 days (8 total)
  const days = Array.from({ length: 8 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);

    const iso = d.toISOString().split("T")[0];

    const label = d.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short"
    });

    return { iso, label };
  });

  return (
    <div className="date-picker">
      <div className="date-scroll">
        {days.map((d) => {
          const selected = d.iso === date;

          return (
            <div
              key={d.iso}
              className={`date-chip ${selected ? "selected" : ""}`}
              onClick={() => setDate(d.iso)}
            >
              {d.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
