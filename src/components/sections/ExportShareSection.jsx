// PATH: src/components/sections/ExportShareSection.jsx

import { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";

export default function ExportShareSection({
  station,
  date,
  diveType,
  tideAnalysis,
  weather,
  risk,
  divePlan
}) {
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const pdfRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => pdfRef.current,
    documentTitle: `Dive Plan - ${station?.name || "Dive"}`,
  });

  if (!divePlan || !station || !tideAnalysis || !weather || !risk) return null;

  /* ---------------------------------------------
     Extract dive plan fields
  ---------------------------------------------- */
  const {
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
    notes
  } = divePlan;

  /* ---------------------------------------------
     Build summaries
  ---------------------------------------------- */
  const mapsLink = `https://maps.google.com/?q=${station.lat},${station.lon}`;

  const weatherSummary =
    `${weather.current_weather.windspeed} kt ` +
    `${weather.current_weather.winddirection}°, ` +
    `${weather.visibility} km vis, ` +
    `${weather.current_weather.temperature}°C`;

  const hw = tideAnalysis.closestHigh
    ? `${tideAnalysis.closestHigh.time} (${tideAnalysis.closestHigh.height} m)`
    : "N/A";

  const lw = tideAnalysis.closestLow
    ? `${tideAnalysis.closestLow.time} (${tideAnalysis.closestLow.height} m)`
    : "N/A";

  /* ---------------------------------------------
     Equipment summary (ONLY torches + lifejackets)
  ---------------------------------------------- */
  const equipmentList = [];
  if (equipment.torches) equipmentList.push("Torches");
  if (equipment.lifejackets) equipmentList.push("Lifejackets");

  const equipmentSummary = equipmentList.length ? equipmentList.join(", ") : "None";
  const categorySummary = categories.length ? categories.join(", ") : "None";

  /* ---------------------------------------------
     Build shareable message
  ---------------------------------------------- */
  const message = `
Dive Plan — ${station.name}
${date}

Location: ${diveSite}
Map: ${mapsLink}

${timeLabel}: ${time}
Dive Type: ${diveType === "boat" ? "Boat" : "Shore"}

High Water: ${hw}
Low Water: ${lw}

Weather: ${weatherSummary}
Risk Level: ${risk.level}

DOD: ${dod || "N/A"}
Assistant DOD: ${assistantDod || "N/A"}

${diveType === "boat" ? `Cox: ${cox || "N/A"} (${coxMode})` : ""}

Participation: ${participation}
Max Depth: ${maxDepth} m

Equipment: ${equipmentSummary}
Categories: ${categorySummary}

Notes:
${notes || "None"}
  `.trim();

  const encoded = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/?text=${encoded}`;
  const emailUrl = `mailto:?subject=Dive Plan — ${station.name}&body=${encoded}`;

  /* ---------------------------------------------
     Clipboard copy
  ---------------------------------------------- */
  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /* ---------------------------------------------
     RENDER
  ---------------------------------------------- */
  return (
    <div className="export-section neon-card">
      <h2>Share</h2>

      {/* Preview */}
      <button className="preview-btn" onClick={() => setShowPreview(true)}>
        Preview Message
      </button>

      {/* WhatsApp */}
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        <button className="whatsapp-btn">
          <span className="wa-icon">🟢</span>
          Send via WhatsApp
        </button>
      </a>

      {/* Email */}
      <a href={emailUrl}>
        <button className="email-btn">📧 Send via Email</button>
      </a>

      {/* Copy */}
      <button className="copy-btn" onClick={copyToClipboard}>
        Copy Message
      </button>

      {copied && <div className="copy-toast">Copied!</div>}

      {/* PDF Export */}
      <button className="pdf-btn" onClick={handlePrint}>
        📄 Save as PDF
      </button>

      {/* Hidden printable PDF content */}
      <div style={{ display: "none" }}>
        <div ref={pdfRef} className="pdf-container">
          <h1>Dive Plan — {station.name}</h1>
          <p><strong>Date:</strong> {date}</p>

          <h2>Location</h2>
          <p><strong>Site:</strong> {diveSite}</p>
          <p><strong>Map:</strong> {mapsLink}</p>

          <h2>Dive Details</h2>
          <p><strong>{timeLabel}:</strong> {time}</p>
          <p><strong>Dive Type:</strong> {diveType === "boat" ? "Boat" : "Shore"}</p>

          <h2>Tides</h2>
          <p><strong>High Water:</strong> {hw}</p>
          <p><strong>Low Water:</strong> {lw}</p>

          <h2>Weather</h2>
          <p><strong>Wind:</strong> {weather.current_weather.windspeed} kt {weather.current_weather.winddirection}°</p>
          <p><strong>Visibility:</strong> {weather.visibility} km</p>
          <p><strong>Temperature:</strong> {weather.current_weather.temperature}°C</p>

          <h2>Risk</h2>
          <p><strong>Risk Level:</strong> {risk.level}</p>

          <h2>Personnel</h2>
          <p><strong>DOD:</strong> {dod}</p>
          <p><strong>Assistant DOD:</strong> {assistantDod}</p>
          {diveType === "boat" && (
            <>
              <p><strong>Cox:</strong> {cox}</p>
              <p><strong>Cox Mode:</strong> {coxMode}</p>
            </>
          )}

          <h2>Participation</h2>
          <p>{participation}</p>

          <h2>Depth</h2>
          <p><strong>Max Depth:</strong> {maxDepth} m</p>

          <h2>Equipment</h2>
          <p>{equipmentSummary}</p>

          <h2>Categories</h2>
          <p>{categorySummary}</p>

          <h2>Notes</h2>
          <p>{notes || "None"}</p>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="preview-overlay" onClick={() => setShowPreview(false)}>
          <div className="preview-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Message Preview</h3>
            <pre className="preview-text">{message}</pre>
            <button className="close-btn" onClick={() => setShowPreview(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
