// PATH: src/components/selectors/DiveTypeSelector.jsx

import { useState, useEffect } from "react";

export default function DiveTypeSelector({ diveType, setDiveType }) {
  // Local state mirrors parent state
  const [localType, setLocalType] = useState(diveType || "shore");

  // Keep local state synced with parent
  useEffect(() => {
    if (diveType !== localType) {
      setLocalType(diveType);
    }
  }, [diveType]);

  // Handle user selection
  function handleChange(e) {
    const value = e.target.value;

    setLocalType(value);
    setDiveType(value); // Notify parent

    // Parent components will:
    // - Update spinner label (Lines Away / Kitted Brief)
    // - Show/hide Cox fields
    // - Toggle Life Jackets default
  }

  return (
    <div className="dive-type-selector">
      <label className="radio-option">
        <input
          type="radio"
          name="diveType"
          value="shore"
          checked={localType === "shore"}
          onChange={handleChange}
        />
        Shore Dive
      </label>

      <label className="radio-option">
        <input
          type="radio"
          name="diveType"
          value="boat"
          checked={localType === "boat"}
          onChange={handleChange}
        />
        Boat Dive
      </label>
    </div>
  );
}
