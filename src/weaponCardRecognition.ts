/** Geometry belongs to the supported landscape card layout, never to a weapon/fixture. */
export const weaponCardRegions = {
  level: { x: .853, y: .467, w: .046, h: .035 },
  value: { x: .870, y: .467, w: .025, h: .035 },
  ascension: { x: .835, y: .541, w: .086, h: .029 },
} as const;

/** Substitutions are allowed only in a localized level field, not arbitrary OCR text. */
export function parseWeaponLevelText(text: string, valueOnly = false): number | undefined {
  const clean = text.trim().toUpperCase();
  const match = valueOnly ? clean.match(/^[.\s]*([0-9OIL|]{1,2})[.\s]*$/) : clean.match(/^[L1I]V[.\s]*([0-9OIL|]{1,2})[.\s]*$/);
  if (!match) return;
  const value = Number(match[1].replace(/O/g, '0').replace(/[IL|]/g, '1'));
  return Number.isInteger(value) && value >= 1 && value <= 90 ? value : undefined;
}

/** Require corroboration and preserve uncertainty if any usable candidates disagree. */
export function agreedWeaponLevel(candidates: readonly (number | undefined)[]): number | undefined {
  const known = candidates.filter((value): value is number => value !== undefined);
  return known.length >= 2 && known.every(value => value === known[0]) ? known[0] : undefined;
}

/** Six filled diamonds are positive evidence. An empty/partial/outline-only crop is not zero. */
export function recognizeWeaponAscension(data: Uint8ClampedArray, width: number, height: number): number | undefined {
  if (width < 100 || height < 18 || data.length !== width * height * 4) return;
  const gold = (x: number, y: number) => {
    const i = (Math.max(0, Math.min(height - 1, Math.round(y))) * width + Math.max(0, Math.min(width - 1, Math.round(x)))) * 4;
    return data[i] > 110 && data[i + 1] > 90 && data[i] - data[i + 2] > 28 && data[i + 1] - data[i + 2] > 18;
  };
  const scale = width / (.086 * 1920);
  for (let slot = 0; slot < 6; slot++) {
    const cx = (.8424479167 - .835 + slot * 25 / 1920) / .086 * width;
    const cy = (598.5 / 1080 - .541) / .029 * height;
    let fill = 0, samples = 0, corners = 0;
    for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (Math.abs(x) + Math.abs(y) <= 3) { samples++; if (gold(cx + x * scale, cy + y * scale)) fill++; }
    for (const dx of [-8, 8]) for (const dy of [-8, 8]) if (gold(cx + dx * scale, cy + dy * scale)) corners++;
    if (fill / samples < .8 || corners > 0) return;
  }
  return 6;
}
