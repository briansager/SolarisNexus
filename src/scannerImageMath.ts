/** Alpha-masked correlation tolerates the card's different artwork lighting; it never uses URL filenames. */
export function artworkCorrelation(source: Uint8ClampedArray, template: Uint8ClampedArray): number {
  let n = 0, a = 0, b = 0, aa = 0, bb = 0, ab = 0;
  for (let i = 0; i < source.length; i += 4) {
    if (template[i + 3] < 200 || (template[i] + template[i + 1] + template[i + 2]) / 3 < 40) continue;
    for (let c = 0; c < 3; c++) { const x = source[i + c], y = template[i + c]; n++; a += x; b += y; aa += x * x; bb += y * y; ab += x * y; }
  }
  if (n < 300) return -1;
  const denominator = Math.sqrt((aa - a * a / n) * (bb - b * b / n));
  return denominator > 0 ? (ab - a * b / n) / denominator : -1;
}
/** Never break an ambiguous visual tie by candidate ordering. */
export function confidentImageMatch(candidates: readonly { id: string; score: number }[], threshold: number, margin: number): string | undefined {
  const sorted = candidates.filter(row => Number.isFinite(row.score)).slice().sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return sorted[0]?.score >= threshold && sorted[0].score - (sorted[1]?.score ?? -1) >= margin ? sorted[0].id : undefined;
}
