import { useState } from "react";
import StationSelector from "./selectors/StationSelector";
import DiveTypeSelector from "./selectors/DiveTypeSelector";
import PrettyResults from "./PrettyResults";

export default function DivePlanner() {
  const [station, setStation] = useState(null);
  const [diveType, setDiveType] = useState("shore");
  const [diveTime, setDiveTime] = useState("");
  const [night, setNight] = useState(false);

  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState(null);

  async function generatePlan() {
    if (!station?.lat || !station?.lon || !diveTime) {
      setError("Please select a station and choose a dive time.");
      return;
    }

    setLoading(true);
    setError(null);
    setPlan(null);

    const url =
      `https://my-dive-worker.johnwilbennett.workers.dev/diveplan` +
      `?lat=${station.lat}` +
      `&lon=${station.lon}` +
      `&time=${encodeURIComponent(diveTime)}` +
      `&dive_type=${diveType}` +
      `&night=${night}`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Worker error");
      } else {
        setPlan(data);
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dive-planner">

      {/* Station selection */}
      <StationSelector station={station} setStation={setStation} />

      {/* Dive type selection */}
      <DiveTypeSelector diveType={diveType} setDiveType={setDiveType} />

      {/* Night dive toggle */}
      <label className="night-toggle">
        <input
          type="checkbox"
          checked={night}
          onChange={(e) => setNight(e.target.checked)}
        />
        Night Dive
      </label>

      {/* Date/time input */}
      <input
        type="datetime-local"
        value={diveTime}
        onChange={(e) => setDiveTime(e.target.value)}
        className="time-input"
      />

      {/* Generate button */}
      <button onClick={generatePlan} disabled={loading}>
        {loading ? "Loading..." : "Generate Dive Plan"}
      </button>

      {/* Error */}
      {error && <div className="error">{error}</div>}

      {/* Pretty results */}
      <PrettyResults plan={plan} />
    </div>
  );
}
