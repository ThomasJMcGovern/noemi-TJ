export const clamp = (n, lo = 0, hi = 12) => Math.min(hi, Math.max(lo, Number.isFinite(n) ? n : lo));
export const streets = [
  { src: '/art/noho-christmas-day.png', label: 'The beginning · winter daylight', start: 0, end: 3 },
  { src: '/art/afternoon.png', label: 'Sweet moments · golden afternoon', start: 3, end: 6 },
  { src: '/art/twilight.png', label: 'A life together · twilight', start: 6, end: 10 },
  { src: '/art/workshop-night.png', label: 'Our Christmas · under the stars', start: 10, end: 12 },
];
export const anchors = [[.56,.59],[.38,.58],[.69,.57],[.68,.52],[.24,.55],[.85,.51],[.36,.47],[.43,.56],[.18,.51],[.86,.52],[.29,.69],[.13,.45],[.60,.53]];
export const landmarkNames = ['Where our paths meet','The curb at NoHo Diner','Our first weekend','The little station','Our Valentine’s cinema','Our soundtrack','Your birthday snow globe','Our adventures','Made together','Our little home','Our kind of Halloween','Two little droids','A gift for Noemi'];
export function streetAt(progress) {
  const p = clamp(progress);
  const index = Math.max(0, streets.findLastIndex(s => p >= s.start));
  const street = streets[index];
  return { index, local: (p - street.start) / (street.end - street.start), blend: index < 3 ? clamp((p - street.end + .45) / .45, 0, 1) : 0 };
}
export function nearestStop(progress) { return Math.round(clamp(progress)); }
export function nextStop(progress, direction = 1) { return clamp(direction > 0 ? Math.floor(progress + .02) + 1 : Math.ceil(progress - .02) - 1); }
// Authored depth surface: near street and shop fronts move faster than the distant skyline.
export function depthAt(u, v) {
  const ground = Math.min(65, 3.7 / Math.max(.055, v - .40));
  const side = Math.max(0, Math.abs(u - .55) - .10) / .45;
  const facade = 9 + 38 * (1 - Math.min(1, side));
  const wallWeight = Math.min(1, side * 2) * Math.min(1, Math.max(0, (v - .12) * 5));
  return ground * (1 - wallWeight) + facade * wallWeight;
}
