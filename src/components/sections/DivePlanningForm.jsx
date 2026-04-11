import { useState } from "react";

export default function DivePlanningForm({ diveType, onChange }) {
  const [depth, setDepth] = useState("");
  const [duration, setDuration] = useState("");
  const [experience, setExperience] = useState("beginner");

  // Only torches + lifejackets remain
  const [equipment, setEquipment] = useState({
    torches: false,
    lifejackets: false
  });

  function updatePlan(updated = {}) {
    const plan = {
      depth,
      duration,
      experience,
      equipment,
      ...updated
    };
    onChange(plan);
  }

  function toggleEquipment(key) {
    const updated = { ...equipment, [key]: !equipment[key] };
    setEquipment(updated);
    updatePlan({ equipment: updated });
  }

  return (
    <div className="dive-planning-form">

      {/* DEPTH */}
      <div className="form-row neon-card">
        <label className="label">Depth (m)</label>
        <input
          type="number"
          className="value"
          value={depth}
          onChange={(e) => {
            setDepth(e.target.value);
            updatePlan({ depth: e.target.value });
          }}
        />
      </div>

      {/* DURATION */}
      <div className="form-row neon-card">
        <label className="label">Duration (min)</label>
        <input
          type="number"
          className="value"
          value={duration}
          onChange={(e) => {
            setDuration(e.target.value);
            updatePlan({ duration: e.target.value });
          }}
        />
      </div>

      {/* EXPERIENCE */}
      <div className="form-row neon-card full-width">
        <label className="label">Experience Level</label>

        <div className="category-chips">
          {["beginner", "intermediate", "advanced"].map((lvl) => (
            <div
              key={lvl}
              className={`chip ${experience === lvl ? "selected" : ""}`}
              onClick={() => {
                setExperience(lvl);
                updatePlan({ experience: lvl });
              }}
            >
              {lvl}
            </div>
          ))}
        </div>
      </div>

      {/* EQUIPMENT */}
      <div className="form-row neon-card full-width">
        <label className="label">Equipment</label>

        <div className="checkbox-group">

          <label>
            <input
              type="checkbox"
              checked={equipment.torches}
              onChange={() => toggleEquipment("torches")}
            />
            Torches Required
          </label>

          <label>
            <input
              type="checkbox"
              checked={equipment.lifejackets}
              onChange={() => toggleEquipment("lifejackets")}
            />
            Lifejackets Required
          </label>

        </div>
      </div>

    </div>
  );
}
