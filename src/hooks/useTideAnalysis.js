// PATH: src/hooks/useTideAnalysis.js

export default function useTideAnalysis(tides, time) {
  if (!tides || !Array.isArray(tides)) return {};

  const current = new Date(time).getTime();

  const sorted = tides
    .map(t => ({ ...t, ts: new Date(t.time).getTime() }))
    .sort((a, b) => a.ts - b.ts);

  let prev = null;
  let next = null;

  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i].ts <= current) prev = sorted[i];
    if (sorted[i].ts > current && !next) next = sorted[i];
  }

  let state = "Unknown";

  if (prev && next) {
    if (prev.type === "Low" && next.type === "High") state = "Flooding";
    if (prev.type === "High" && next.type === "Low") state = "Ebbing";

    const diff = Math.abs(current - prev.ts);
    if (diff < 20 * 60 * 1000) state = "Slack";
  }

  return {
    previous: prev,
    next,
    state
  };
}
