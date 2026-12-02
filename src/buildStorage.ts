import { charactersData } from './data';
import { echoDatabase } from './echoData';
import { sonataData } from './sonataData';
import { normalizeBuildSettings, reconcileBuildWeapon } from './buildSettings';
import type { BuildSettings } from './buildSettings';
import { characterWeaponType } from './weaponSelection';
import { isSelectableCharacterId, roverElementOrder } from './characterRoster';
import { baseCharacterId } from './characterIdentity';
import { isAmount } from './echoModel';
import type { BuildObservation, Echo, RoverElement, StatType } from './types';

export const buildStorageKey = 'solarisnexus.character-builds.v1';
export interface StoredCharacterBuild { echoes: Echo[]; selectedIndex: number; weapon: BuildSettings['weapon']; observed?: BuildObservation; }
export interface BuildLibrary {
  version: 1;
  lastCharacterId: string | null;
  roverElements: Record<string, RoverElement>;
  settings: BuildSettings;
  builds: Record<string, StoredCharacterBuild>;
}
const record = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const stats: readonly StatType[] = ['ATK', 'ATK%', 'HP', 'HP%', 'DEF', 'DEF%', 'Crit Rate', 'Crit DMG', 'Energy Regen', 'Healing Bonus', 'Aero DMG Bonus', 'Glacio DMG Bonus', 'Fusion DMG Bonus', 'Electro DMG Bonus', 'Spectro DMG Bonus', 'Havoc DMG Bonus', 'Basic Attack DMG Bonus', 'Heavy Attack DMG Bonus', 'Resonance Skill DMG Bonus', 'Resonance Liberation DMG Bonus'];
const stat = (value: unknown): value is StatType => typeof value === 'string' && stats.includes(value as StatType);
const amount = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0;
function normalizeEcho(value: unknown): Echo | undefined {
  if (!record(value)) return;
  const echo = echoDatabase.find(row => row.id === value.echoId);
  if (!echo || value.cost !== echo.cost || (value.mainStat !== undefined && !stat(value.mainStat)) || typeof value.setId !== 'string' ||
    (value.setId !== '' && !sonataData.some(row => row.id === value.setId)) || !Array.isArray(value.subStats) || value.subStats.length > 5 ||
    !value.subStats.every(row => record(row) && stat(row.type) && amount(row.value)) ||
    (value.flatAtk !== undefined && !amount(value.flatAtk)) ||
    (value.mainStatValue !== undefined && !amount(value.mainStatValue)) ||
    (value.secondaryMainStat !== undefined && (!record(value.secondaryMainStat) || !['ATK', 'HP', 'DEF'].includes(String(value.secondaryMainStat.type)) || !amount(value.secondaryMainStat.value)))) return;
  return {
    echoId: echo.id, cost: echo.cost, setId: value.setId, mainStat: value.mainStat as StatType | undefined,
    ...(isAmount(value.mainStatValue) ? { mainStatValue: value.mainStatValue } : {}),
    ...(record(value.secondaryMainStat) ? { secondaryMainStat: { type: value.secondaryMainStat.type as 'ATK' | 'HP' | 'DEF', value: value.secondaryMainStat.value as number } } : {}),
    ...(value.flatAtk !== undefined ? { flatAtk: value.flatAtk as number } : {}),
    ...(typeof value.iconId === 'string' && echoDatabase.some(row => row.id === value.iconId) ? { iconId: value.iconId } : {}),
    subStats: value.subStats.map(row => ({ type: row.type as StatType, value: row.value as number })),
  };
}
function normalizeObservation(value: Record<string, unknown>): BuildObservation {
  const result: BuildObservation = {};
  for (const key of ['characterLevel', 'weaponLevel', 'weaponAscension'] as const) {
    const number = value[key];
    if (typeof number === 'number' && Number.isInteger(number) && number >= (key === 'weaponAscension' ? 0 : 1) && number <= (key === 'weaponAscension' ? 6 : 90)) result[key] = number;
  }
  return result;
}
/** Validate untrusted stored values without touching the underlying saved text. */
export function normalizeBuildLibrary(value: unknown): BuildLibrary | undefined {
  if (!record(value) || value.version !== 1) return;
  const builds: Record<string, StoredCharacterBuild> = Object.create(null);
  if (record(value.builds)) for (const [id, build] of Object.entries(value.builds)) {
    if (!isSelectableCharacterId(id) || !record(build) || !Array.isArray(build.echoes) || build.echoes.length !== 5) continue;
    const echoes = build.echoes.map(normalizeEcho);
    if (echoes.some(row => !row)) continue;
    const character = charactersData.find(row => row.id === baseCharacterId(id));
    const weapon = reconcileBuildWeapon(normalizeBuildSettings({ weapon: build.weapon }), characterWeaponType(character?.weaponType ?? '')).weapon;
    builds[id] = { echoes: echoes as Echo[], selectedIndex: typeof build.selectedIndex === 'number' && Number.isInteger(build.selectedIndex) && build.selectedIndex >= 0 && build.selectedIndex < 5 ? build.selectedIndex : 0, weapon, ...(record(build.observed) ? { observed: normalizeObservation(build.observed) } : {}) };
  }
  const roverElements: Record<string, RoverElement> = { 'rover-m': 'Aero', 'rover-f': 'Aero' };
  if (record(value.roverElements)) for (const id of ['rover-m', 'rover-f']) {
    const element = value.roverElements[id];
    if (roverElementOrder.some(row => row === element)) roverElements[id] = element as RoverElement;
  }
  return { version: 1, lastCharacterId: isSelectableCharacterId(value.lastCharacterId) ? value.lastCharacterId : null, roverElements, settings: normalizeBuildSettings(value.settings), builds };
}
export function loadBuildLibrary(storage?: Pick<Storage, 'getItem'>): BuildLibrary | undefined {
  try { const text = (storage ?? window.localStorage).getItem(buildStorageKey); return text ? normalizeBuildLibrary(JSON.parse(text)) : undefined; }
  catch { return undefined; }
}
export function saveBuildLibrary(library: BuildLibrary, storage?: Pick<Storage, 'setItem'>): boolean {
  try { (storage ?? window.localStorage).setItem(buildStorageKey, JSON.stringify(library)); return true; }
  catch { return false; }
}
