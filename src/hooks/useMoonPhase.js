// PATH: src/hooks/useMoonPhase.js

export default function useMoonPhase(date) {
  if (!date) return {};

  const d = new Date(date);
  const lp = 2551443; // lunar period (seconds)
  const now = d.getTime() / 1000;
  const new_moon = new Date("2001-01-01").getTime() / 1000;

  const phase = ((now - new_moon) % lp) / lp;
  const illumination = Math.round(phase * 100);

  let name = "New Moon";
  if (phase < 0.25) name = "Waxing Crescent";
  else if (phase < 0.5) name = "First Quarter";
  else if (phase < 0.75) name = "Waxing Gibbous";
  else name = "Full Moon";

  return { phase, illumination, name };
}
