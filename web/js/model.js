export function stokesSpeedMs(dUm) {
  const d = Math.max(0.5, Number(dUm) || 5) * 1e-6;
  return (1000 * 9.81 * d * d) / (18 * 1.81e-5);
}
export function fallMinutes(dUm, heightM = 1.7) {
  return (Math.max(0.2, heightM) / stokesSpeedMs(dUm)) / 60;
}
export function fallSeconds(dUm, heightM = 1.7) {
  return Math.max(0.2, heightM) / stokesSpeedMs(dUm);
}
