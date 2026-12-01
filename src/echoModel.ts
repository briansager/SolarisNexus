import type { Echo, SecondaryMainStat, StatType } from './types';
export const allEchoStats: readonly StatType[] = ['ATK', 'ATK%', 'HP', 'HP%', 'DEF', 'DEF%', 'Crit Rate', 'Crit DMG', 'Energy Regen', 'Healing Bonus', 'Aero DMG Bonus', 'Glacio DMG Bonus', 'Fusion DMG Bonus', 'Electro DMG Bonus', 'Spectro DMG Bonus', 'Havoc DMG Bonus', 'Basic Attack DMG Bonus', 'Heavy Attack DMG Bonus', 'Resonance Skill DMG Bonus', 'Resonance Liberation DMG Bonus'];
export const flatStats = ['ATK', 'HP', 'DEF'] as const;
export const isEchoStat = (value: unknown): value is StatType => typeof value === 'string' && allEchoStats.includes(value as StatType);
export const isAmount = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0;
export function secondaryMainStat(echo: Pick<Echo, 'secondaryMainStat' | 'flatAtk'>): SecondaryMainStat | undefined {
  return echo.secondaryMainStat ?? (echo.flatAtk !== undefined ? { type: 'ATK', value: echo.flatAtk } : undefined);
}
export const statLabel = (type: StatType | undefined): string => type?.replace('%', '') ?? 'Unknown';
export const statValue = (type: StatType | undefined, value: number | undefined): string => value === undefined ? 'Unknown' : `${value}${type && !flatStats.includes(type as typeof flatStats[number]) ? '%' : ''}`;
export function mainStatOptions(cost: Echo['cost'], legacy?: StatType): readonly StatType[] {
  const valid = cost === 1 ? ['ATK%', 'HP%', 'DEF%'] as StatType[] : allEchoStats.filter(type => !flatStats.includes(type as typeof flatStats[number]));
  return legacy && !valid.includes(legacy) ? [legacy, ...valid] : valid;
}
