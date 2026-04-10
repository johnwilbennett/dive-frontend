// PATH: src/components/sections/DivePlanningForm.jsx

import { useState, useEffect } from "react";

export default function DivePlanningForm({ diveType, onChange }) {
  /* ---------------------------------------------
     FORM STATE
  ---------------------------------------------- */
  const [diveSite, setDiveSite] = useState("");
  const [time, setTime] = useState("");
  const [timeLabel, setTimeLabel] = useState("");

  const [dod, setDod] = useState("");
  const [assistantDod, setAssistantDod] = useState("");

  const [cox, setCox] = useState("");
  const [coxMode, setCoxMode] = useState("Dedicated Cox");

  const [participation, setParticipation] = useState("Open to All");
  const [maxDepth, setMaxDepth] = useState("");

  const [equipment, setEquipment] = useState({
    torches: false,
    lifeJackets: false,
    smb: false,
    skipperApproval: false
  });

  const categoriesList = [
    "Reef",
    "Wreck",
    "Drift",
    "Deep",
    "Night",
    "Snorkel",
    "Photography",
    "Training",
    "Citizen Science",
    "Fitness Test"
  ];

  const [categories, setCategories] = useState([]);
  const [notes, setNotes] = useState("");

  /* ---------------------------------------------
     AUTO‑LOGIC
  ---------------------------------------------- */

  // Update time label + boat equipment defaults
  useEffect(() => {
    if (diveType === "boat") {
      setTimeLabel("Lines Away Time");
      setEquipment((e) => ({
        ...e,
        lifeJackets: true,
        smb: true,
        skipperApproval: false
      }));
    } else {
      setTimeLabel("Kitted Dive Brief Time");
      setEquipment((e) => ({
        ...e,
        lifeJackets: false,
        smb: false,
        skipperApproval: false
      }));
    }
  }, [diveType]);

  // Auto‑select Deep category if depth > 20 m
  useEffect(() => {
    if (maxDepth > 20 && !categories.includes("Deep")) {
      setCategories((prev) => [...prev, "Deep"]);
    }
  }, [maxDepth]);

  // Push full object to parent
  useEffect(() => {
    onChange({
      diveSite,
      time,
      timeLabel,
      dod,
      assistantDod,
      cox: diveType === "boat" ? cox : null,
      coxMode: diveType === "boat" ? coxMode : null,
      participation,
      maxDepth,
      equipment,
      categories,
      notes
    });
  }, [
    diveSite,
    time,
    timeLabel,
    dod,
    assistantDod,
    cox,
    coxMode,
    participation,
    maxDepth,
    equipment,
    categories,
    notes,
    diveType,
    onChange
  ]);

  /* ---------------------------------------------
     CATEGORY CHIP TOGGLER
  ---------------------------------------------- */
  const toggleCategory = (cat) => {
    setCategories((prev) =>
      prev.includes(cat)
        ? prev.filter((c) => c !== cat)
        : [...prev, cat]
    );
  };

  /* ---------------------------------------------
     RENDER
  ---------------------------------------------- */
  return (
    <div className="dive-planning-form neon-card">
      <h2>Dive Planning Form</h2>

      <div className="form-grid">

        {/* Dive Site */}
        <div className="form-row">
          <label>Dive Site</label>
          <input
            type="text"
            value={diveSite}
            onChange={(e) => setDiveSite(e.target.value)}
          />
        </div>

        {/* Time */}
        <div className="form-row">
          <label>{timeLabel}</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>

        {/* DOD */}
        <div className="form-row">
          <label>DOD</label>
          <input
            type="text"
            value={dod}
            onChange={(e) => setDod(e.target.value)}
          />
        </div>

        {/* Assistant DOD */}
        <div className="form-row">
          <label>Assistant DOD</label>
          <input
            type="text"
            value={assistantDod}
            onChange={(e) => setAssistantDod(e.target.value)}
          />
        </div>

        {/* Cox (Boat Only) */}
        {diveType === "boat" && (
          <>
            <div className="form-row">
              <label>Cox</label>
              <input
                type="text"
                value={cox}
                onChange={(e) => setCox(e.target.value)}
              />
            </div>

            <div className="form-row">
              <label>Cox Mode</label>
              <select
                value={coxMode}
                onChange={(e) => setCoxMode(e.target.value)}
              >
                <option value="Dedicated Cox">Dedicated Cox</option>
                <option value="Split Cox">Split Cox</option>
              </select>
            </div>
          </>
        )}

        {/* Participation */}
        <div className="form-row">
          <label>Participation</label>
          <select
            value={participation}
            onChange={(e) => setParticipation(e.target.value)}
          >
            <option value="Open to All">Open to All</option>
            <option value="Restricted to D2+">Restricted to D2+</option>
          </select>
        </div>

        {/* Max Depth */}
        <div className="form-row">
          <label>Max Depth (m)</label>
          <input
            type="number"
            value={maxDepth}
            onChange={(e) => setMaxDepth(e.target.value)}
          />
        </div>

        {/* Equipment */}
        <div className="form-row">
          <label>Equipment</label>
          <div className="checkbox-group">

            <label>
              <input
                type="checkbox"
                checked={equipment.torches}
                onChange={(e) =>
                  setEquipment((prev) => ({
                    ...prev,
                    torches: e.target.checked
                  }))
                }
              />
              Torches Required
            </label>

            <label>
              <input
                type="checkbox"
                checked={equipment.lifeJackets}
                onChange={(e) =>
                  setEquipment((prev) => ({
                    ...prev,
                    lifeJackets: e.target.checked
                  }))
                }
                disabled={diveType === "boat"}
              />
              Life Jackets Required
            </label>

            <label>
              <input
                type="checkbox"
                checked={equipment.smb}
                onChange={(e) =>
                  setEquipment((prev) => ({
                    ...prev,
                    smb: e.target.checked
                  }))
                }
                disabled={diveType === "boat"}
              />
              SMB Required
            </label>

            <label>
              <input
                type="checkbox"
                checked={equipment.skipperApproval}
                onChange={(e) =>
                  setEquipment((prev) => ({
                    ...prev,
                    skipperApproval: e.target.checked
                  }))
                }
                disabled={diveType === "boat"}
              />
              Skipper Approval Required
            </label>

          </div>
        </div>

        {/* Categories */}
        <div className="form-row full-width">
          <label>Dive Categories</label>
          <div className="category-chips">
            {categoriesList.map((cat) => (
              <div
                key={cat}
                className={`chip ${categories.includes(cat) ? "selected" : ""}`}
                onClick={() => toggleCategory(cat)}
              >
                {cat}
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="form-row full-width">
          <label>Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

      </div>
    </div>
  );
}
