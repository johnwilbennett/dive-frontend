// PATH: src/hooks/useRiskCalculator.js

export default function useRiskCalculator({ weather, swell }) {
  if (!weather || !swell) return { level: "Unknown", colour: "#666" };

  const wind = weather.windBft || 0;
  const height = swell.height || 0;
  const period = swell.period || 0;

  let score = 0;

  // Wind contribution
  if (wind >= 6) score += 3;
  else if (wind >= 4) score += 2;
  else if (wind >= 2) score += 1;

  // Swell height
  if (height >= 2.5) score += 3;
  else if (height >= 1.5) score += 2;
  else if (height >= 0.8) score += 1;

  // Swell period
  if (period >= 14) score += 2;
  else if (period >= 10) score += 1;

  // Final risk level
  if (score >= 6) return { level: "High", colour: "#ff4444" };
  if (score >= 3) return { level: "Moderate", colour: "#ffaa00" };
  return { level: "Low", colour: "#44ff88" };
}
