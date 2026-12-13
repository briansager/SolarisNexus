import { artworkCorrelation, confidentImageMatch } from './scannerImageMath';

export interface SonataTemplate {
  readonly id: string;
  readonly pixels: Uint8ClampedArray;
}

function glyphSignature(ink: Uint8ClampedArray): Uint8Array {
  const points: [number, number][] = [];
  for (let i = 0; i < ink.length; i += 4) {
    if (ink[i + 3] > 100 && ink[i] + ink[i + 1] + ink[i + 2] > 350) {
      points.push([(i / 4) % 64, Math.floor(i / 4 / 64)]);
    }
  }
  const result = new Uint8Array(32 * 32);
  if (points.length < 15) return result;
  let left = 64, top = 64, right = -1, bottom = -1;
  for (const [x, y] of points) {
    if (x < left) left = x;
    if (x > right) right = x;
    if (y < top) top = y;
    if (y > bottom) bottom = y;
  }
  const width = right - left + 1;
  const height = bottom - top + 1;
  for (const [x, y] of points) {
    result[Math.min(31, Math.floor(((y - top) * 32) / height)) * 32 + Math.min(31, Math.floor(((x - left) * 32) / width))] = 1;
  }
  return result;
}

export function glyphShapeSimilarity(a: Uint8Array, b: Uint8Array): number {
  let same = 0;
  let union = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] && b[i]) same++;
    if (a[i] || b[i]) union++;
  }
  return union ? same / union : 0;
}

/**
 * Extracts a 32x32 normalized glyph mask from a 64x64 RGBA Sonata icon.
 * Handles white-on-dark, dark-on-white (e.g. Eternal Radiance), AND
 * colored/luminous glyphs on dark discs (e.g. Void Thunder, Molten Rift,
 * Freezing Frost, Sierra Gale, Celestial Light, Sun-Sinking Eclipse).
 */
export function extractSonataGlyph(data: Uint8ClampedArray): Uint8Array {
  let brightInterior = 0;
  let darkInterior = 0;
  for (let i = 0; i < data.length; i += 4) {
    const x = (i / 4) % 64 - 31.5;
    const y = Math.floor(i / 4 / 64) - 31.5;
    if (x * x + y * y > 24 * 24 || data[i + 3] <= 100) continue;
    const minC = Math.min(data[i], data[i + 1], data[i + 2]);
    const maxC = Math.max(data[i], data[i + 1], data[i + 2]);
    if (minC > 200 && maxC - minC < 60) brightInterior++;
    else if (maxC < 75) darkInterior++;
  }

  const ink = new Uint8ClampedArray(data.length);
  if (brightInterior > darkInterior * 1.5 && darkInterior > 40) {
    // Dark glyph on bright/white disc
    for (let i = 0; i < data.length; i += 4) {
      const x = (i / 4) % 64 - 31.5;
      const y = Math.floor(i / 4 / 64) - 31.5;
      if (x * x + y * y <= 24 * 24 && data[i + 3] > 100 && Math.max(data[i], data[i + 1], data[i + 2]) < 105) {
        ink[i] = ink[i + 1] = ink[i + 2] = ink[i + 3] = 255;
      }
    }
    return glyphSignature(ink);
  }

  // Bright OR vividly colored foreground glyph on dark disc (handles Void Thunder, Molten Rift, etc.)
  for (let i = 0; i < data.length; i += 4) {
    const x = (i / 4) % 64 - 31.5;
    const y = Math.floor(i / 4 / 64) - 31.5;
    if (x * x + y * y > 26 * 26 || data[i + 3] <= 100) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const sat = maxC - minC;
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    if ((minC > 165 && sat < 90) || (maxC > 125 && (luma > 105 || sat > 48))) {
      ink[i] = ink[i + 1] = ink[i + 2] = ink[i + 3] = 255;
    }
  }
  return glyphSignature(ink);
}

function foregroundMeanRgb(data: Uint8ClampedArray): [number, number, number] | null {
  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  let count = 0;
  for (let i = 0; i < data.length; i += 4) {
    const x = (i / 4) % 64 - 31.5;
    const y = Math.floor(i / 4 / 64) - 31.5;
    if (x * x + y * y > 24 * 24 || data[i + 3] <= 100) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    if (maxC > 110 && (maxC - minC > 35 || minC > 160)) {
      rSum += r;
      gSum += g;
      bSum += b;
      count++;
    }
  }
  return count >= 12 ? [rSum / count, gSum / count, bSum / count] : null;
}

export function foregroundChromaSimilarity(a: Uint8ClampedArray, b: Uint8ClampedArray): number {
  const ca = foregroundMeanRgb(a);
  const cb = foregroundMeanRgb(b);
  if (!ca || !cb) return 0;
  const dot = ca[0] * cb[0] + ca[1] * cb[1] + ca[2] * cb[2];
  const magA = Math.hypot(ca[0], ca[1], ca[2]);
  const magB = Math.hypot(cb[0], cb[1], cb[2]);
  if (!magA || !magB) return 0;
  const cosine = Math.max(0, dot / (magA * magB));
  const diff = (Math.abs(ca[0] - cb[0]) + Math.abs(ca[1] - cb[1]) + Math.abs(ca[2] - cb[2])) / (3 * 255);
  return Math.max(0, cosine * (1 - 0.5 * diff));
}

export function matchSonataIcon(
  source: Uint8ClampedArray,
  templates: readonly SonataTemplate[],
  allowedSetIds?: readonly string[],
): string | undefined {
  if (allowedSetIds?.length === 1) return allowedSetIds[0];
  const pool = allowedSetIds?.length ? templates.filter(row => allowedSetIds.includes(row.id)) : templates;
  if (!pool.length) return undefined;

  const sourceGlyph = extractSonataGlyph(source);
  const combined = pool
    .map(row => {
      const shape = glyphShapeSimilarity(sourceGlyph, extractSonataGlyph(row.pixels));
      const art = Math.max(0, artworkCorrelation(source, row.pixels));
      const chroma = foregroundChromaSimilarity(source, row.pixels);
      return {
        id: row.id,
        score: 0.55 * shape + 0.25 * art + 0.2 * chroma,
      };
    })
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

  const direct = confidentImageMatch(combined, 0.42, 0.04);
  if (direct) return direct;

  const artOnly = pool
    .map(row => ({ id: row.id, score: artworkCorrelation(source, row.pixels) }))
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return confidentImageMatch(artOnly, 0.55, 0.06);
}
