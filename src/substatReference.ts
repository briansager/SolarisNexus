import type { StatType } from './types';

/** Community-documented individual rolls, researched 2026-12-10, not official Kuro verification.
 * Percentages are percentage points. Endpoints only: no discrete roll ladder is inferred. */
export const substatRanges = {
  HP: { minimum: 320, maximum: 580 }, ATK: { minimum: 30, maximum: 60 }, DEF: { minimum: 40, maximum: 70 },
  'HP%': { minimum: 6.4, maximum: 11.6 }, 'ATK%': { minimum: 6.4, maximum: 11.6 }, 'DEF%': { minimum: 8.1, maximum: 14.7 },
  'Crit Rate': { minimum: 6.3, maximum: 10.5 }, 'Crit DMG': { minimum: 12.6, maximum: 21 },
  'Energy Regen': { minimum: 6.8, maximum: 12.4 },
  'Basic Attack DMG Bonus': { minimum: 6.4, maximum: 11.6 }, 'Heavy Attack DMG Bonus': { minimum: 6.4, maximum: 11.6 },
  'Resonance Skill DMG Bonus': { minimum: 6.4, maximum: 11.6 }, 'Resonance Liberation DMG Bonus': { minimum: 6.4, maximum: 11.6 },
} as const satisfies Partial<Record<StatType, { minimum: number; maximum: number }>>;
export type SubstatType = keyof typeof substatRanges;
export const substatTypes = Object.keys(substatRanges) as SubstatType[];
export const isSubstatType = (type: string): type is SubstatType => Object.prototype.hasOwnProperty.call(substatRanges, type);
export const substatResearch = {
  date: '2026-12-10', attribution: 'Community-documented ranges; not independently verified official Kuro data.',
  sources: [
    { name: 'Prydwen Echoes Stats', url: 'https://www.prydwen.gg/wuthering-waves/guides/echo-stats' },
    { name: 'Wuthering Waves community wiki — Echo/Stats', url: 'https://wutheringwaves.fandom.com/wiki/Echo/Stats' },
  ],
} as const;
/** Absolute tolerance in stored units for representation noise, never legal-roll rounding. */
export const substatTolerance = 1e-9;
export function substatValueIssues(type: SubstatType, value: number): string[] {
  if (!Number.isFinite(value)) return ['Nonfinite value'];
  const range = substatRanges[type];
  if (value < 0) return ['Negative value', 'Below documented minimum'];
  if (value < range.minimum - substatTolerance) return ['Below documented minimum'];
  if (value > range.maximum + substatTolerance) return ['Above documented maximum'];
  return [];
}
export function rollQuality(type: SubstatType, value: number): number | null {
  if (substatValueIssues(type, value).length) return null;
  const range = substatRanges[type];
  return 100 * (value - range.minimum) / (range.maximum - range.minimum);
}
