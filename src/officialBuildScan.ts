import { validateWeaponObservation, isWeaponObservationCompatible } from './weaponProgression';
import { charactersData } from './data';
import { roverVariants } from './roverData';
import { weaponCatalog } from './weaponData';
import { echoDatabase } from './echoData';
import { isSelectableCharacterId, roverElementOrder } from './characterRoster';
import { baseCharacterId } from './characterIdentity';
import { characterWeaponType, compatibleWeaponId } from './weaponSelection';
import { updateChainLevel, updateSkillLevel, setAllForteStatNodes, skillTracks, normalizeBuildSettings, selectBuildWeapon, updateWeaponRank } from './buildSettings';
import { getForteStatNodeIds } from './utils/forteStats';
import type { SkillTrackId } from './buildSettings';
import type { BuildLibrary } from './buildStorage';
import { allEchoStats, isAmount, isEchoStat, mainStatOptions, secondaryMainStat } from './echoModel';
import { isSubstatType } from './substatReference';
import { SUBSTAT_ROLL_TABLE } from './scoring';
import type { BuildObservation, Echo, SecondaryMainStat, StatType, SubStat } from './types';

export interface CardEcho {
  index: number; echoId?: string; cost?: Echo['cost']; setId?: string;
  mainStat?: StatType; mainStatValue?: number; secondaryMainStat?: SecondaryMainStat;
  subStats: (SubStat | undefined)[]; corrected?: boolean; skip?: boolean;
}
export interface OfficialBuildScan {
  characterId?: string; characterCandidates: string[]; weaponId?: string; weaponRank?: number;
  observed: BuildObservation; skills: Partial<Record<SkillTrackId, number>>; chainLevel?: number;
  echoes: CardEcho[]; notes: string[];
}
export const emptyOfficialScan = (): OfficialBuildScan => ({ characterCandidates: [], observed: {}, skills: {}, echoes: [], notes: [] });
const normalizeName = (value: string) => value.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
export function resolveCharacterText(text: string): string[] {
  const clean = ` ${normalizeName(text)} `;
  if (/\brover\b/.test(clean)) return ['rover-m', 'rover-f'].flatMap(base => roverElementOrder.map(element => `${base}-${element.toLowerCase()}`)).filter(isSelectableCharacterId);
  const candidates = charactersData.filter(row => clean.includes(` ${normalizeName(row.name)} `));
  const longest = Math.max(0, ...candidates.map(row => normalizeName(row.name).length));
  return candidates.filter(row => normalizeName(row.name).length === longest).map(row => row.id);
}
export function resolveWeaponText(text: string): string | undefined {
  const clean = ` ${normalizeName(text)} `;
  const matches = weaponCatalog.filter(row => clean.includes(` ${normalizeName(row.name)} `));
  return matches.length === 1 ? matches[0].id : undefined;
}
/** Each OCR crop is one logical stat row, including its wrapped label. */
export function parseCardStat(text: string): SubStat | undefined {
  const numbers = Array.from(text.matchAll(/\d+(?:[.,]\d+)?\s*%?/g));
  const percentages = numbers.filter(match => match[0].includes('%'));
  const number = percentages[percentages.length - 1] ?? (numbers.length === 1 ? numbers[0] : undefined);
  if (!number || number.index === undefined || text.slice(0, number.index).trim().endsWith('-')) return;
  const labels = text.slice(0, number.index).split(/\r?\n/).map(line => line.toLowerCase().replace(/[^a-z%]/g, ''));
  const label = labels.join('');
  const candidates = allEchoStats.filter(type => {
    const key = type.toLowerCase().replace(/[^a-z%]/g, '');
    return labels.some(part => part.endsWith(key) || (/DMG Bonus$/.test(type) && (part.endsWith(key.replace(/bonus$/, '')) || part.endsWith(key.replace(/dmgbonus$/, '')))));
  }).sort((a, b) => b.length - a.length);
  let type = candidates[0];
  if (!type) return;
  if (['ATK', 'HP', 'DEF'].includes(type) && (number[0].includes('%') || label.endsWith('%'))) type = `${type}%` as StatType;
  const value = Number(number[0].replace('%', '').replace(',', '.').trim());
  return isAmount(value) ? { type, value } : undefined;
}
export const readDisplayedLevel = (text: string, max = 90): number | undefined => {
  const match = text.match(/(\d{1,2})\s*\/+\s*10/) ?? text.match(/(?:lv[.\s]*|level\s*)(\d{1,2})/i) ?? text.match(/^\s*(\d{1,2})(?:\s*\/\s*10)?\s*$/);
  const number = match ? Number(match[1]) : undefined;
  return number !== undefined && number >= 1 && number <= max ? number : undefined;
};
export function previewCardEcho(row: CardEcho): Echo | undefined {
  const identity = echoDatabase.find(echo => echo.id === row.echoId);
  if (!identity) return;
  return { echoId: identity.id, cost: identity.cost, setId: row.setId ?? '', mainStat: row.mainStat, mainStatValue: row.mainStatValue, secondaryMainStat: row.secondaryMainStat, subStats: row.subStats.filter((stat): stat is SubStat => !!stat) };
}
export function correctedCardEcho(echo: Echo, index: number): CardEcho {
  return { index, corrected: true, echoId: echo.echoId, cost: echo.cost, setId: echo.setId, mainStat: echo.mainStat, mainStatValue: echo.mainStatValue, secondaryMainStat: secondaryMainStat(echo), subStats: echo.subStats };
}
export function hasUsableOfficialScan(scan: OfficialBuildScan): boolean {
  return weaponCatalog.some(row => row.id === scan.weaponId) || Object.values(scan.skills).some(value => Number.isInteger(value) && value! >= 1 && value! <= 10) || (Number.isInteger(scan.chainLevel) && scan.chainLevel! >= 0 && scan.chainLevel! <= 6) || (Number.isInteger(scan.observed.characterLevel) && scan.observed.characterLevel! >= 1 && scan.observed.characterLevel! <= 90) || scan.echoes.some(row => !row.skip && Number.isInteger(row.index) && row.index >= 0 && row.index < 5 && echoDatabase.some(echo => echo.id === row.echoId));
}
function resolveCharacterReference(id: string) {
  const rover = id.match(/^(rover-[mf])-(.+)$/);
  if (rover) {
    const element = roverElementOrder.find(value => value.toLowerCase() === rover[2]);
    return element ? roverVariants[rover[1]]?.[element]?.reference : undefined;
  }
  return charactersData.find(row => row.id === id)?.reference;
}

/** Produces one complete snapshot; unrecognized data never crosses into another Echo identity. */
export function applyOfficialScan(library: BuildLibrary, scan: OfficialBuildScan, fallback: readonly Echo[]): BuildLibrary {
  if (!isSelectableCharacterId(scan.characterId) || !hasUsableOfficialScan(scan)) throw new Error('Choose a character and recognize or enter at least one usable field.');
  const id = scan.characterId;
  const previous = library.builds[id];
  let settings = library.settings ?? normalizeBuildSettings(undefined);
  const echoes = (previous?.echoes ?? fallback).map(echo => ({ ...echo, subStats: echo.subStats.map(stat => ({ ...stat })) }));
  const seen = new Set<number>();
  for (const row of scan.echoes) {
    if (row.skip || !Number.isInteger(row.index) || row.index < 0 || row.index >= 5 || seen.has(row.index)) continue;
    seen.add(row.index);
    const identity = echoDatabase.find(echo => echo.id === row.echoId);
    if (!identity) continue;
    if (row.cost !== undefined && row.cost !== identity.cost) throw new Error(`Slot ${row.index + 1}: cost does not match the selected Echo.`);
    const old = echoes[row.index];
    const same = old.echoId === identity.id;
    const next: Echo = same && !row.corrected ? { ...old, subStats: [...old.subStats] } : { echoId: identity.id, cost: identity.cost, setId: '', subStats: [] };
    if (row.setId !== undefined) {
      if (row.setId !== '' && !identity.sonataSets.includes(row.setId)) throw new Error(`Slot ${row.index + 1}: choose a compatible Sonata set.`);
      next.setId = row.setId;
    }
    if (row.mainStat !== undefined && isEchoStat(row.mainStat)) {
      if (!mainStatOptions(identity.cost, same ? old.mainStat : undefined).includes(row.mainStat)) throw new Error(`Slot ${row.index + 1}: choose a main-stat type compatible with this cost.`);
      if (row.mainStat !== next.mainStat) delete next.mainStatValue;
      next.mainStat = row.mainStat;
    }
    if (isAmount(row.mainStatValue) && row.mainStat && next.mainStat) next.mainStatValue = row.mainStatValue;
    if (row.secondaryMainStat && ['ATK', 'HP', 'DEF'].includes(row.secondaryMainStat.type) && isAmount(row.secondaryMainStat.value)) { next.secondaryMainStat = { ...row.secondaryMainStat }; delete next.flatAtk; }
    next.subStats = Array.from({ length: 5 }, (_, i) => {
      const recognized = row.subStats[i];
      if (recognized && isEchoStat(recognized.type) && isAmount(recognized.value)) {
        if (isSubstatType(recognized.type) && recognized.value > SUBSTAT_ROLL_TABLE[recognized.type].max + 1e-9) {
          return next.subStats[i];
        }
        return { ...recognized };
      }
      return next.subStats[i];
    }).filter((stat): stat is SubStat => !!stat);
    echoes[row.index] = next;
  }
  for (const track of skillTracks) {
    const value = scan.skills[track.id];
    if (Number.isInteger(value) && value! >= 1 && value! <= 10) settings = updateSkillLevel(settings, id, track.id, value!);
  }
  if (Number.isInteger(scan.chainLevel) && scan.chainLevel! >= 0 && scan.chainLevel! <= 6) settings = updateChainLevel(settings, id, scan.chainLevel);
  const statNodeIds = getForteStatNodeIds(resolveCharacterReference(id));
  if (statNodeIds.length > 0) settings = setAllForteStatNodes(settings, id, statNodeIds, true);
  settings = { ...settings, weapon: previous?.weapon ?? null };
  if (scan.weaponId) {
    const character = charactersData.find(row => row.id === baseCharacterId(id));
    const type = characterWeaponType(character?.weaponType ?? '');
    if (!compatibleWeaponId(scan.weaponId, type)) throw new Error('The selected weapon is incompatible with the confirmed character.');
    settings = selectBuildWeapon(settings, scan.weaponId, type);
    if (scan.weaponId !== previous?.weapon?.weaponId && scan.weaponRank === undefined && settings.weapon) settings = { ...settings, weapon: { ...settings.weapon, rank: null } };
    if (scan.weaponRank !== undefined) {
      if (!Number.isInteger(scan.weaponRank) || scan.weaponRank < 1 || scan.weaponRank > 5) throw new Error('Choose a weapon rank from 1 through 5, or leave it unknown.');
      settings = updateWeaponRank(settings, scan.weaponRank);
    }
  }
  const observed = { ...previous?.observed };
  if (scan.weaponId && scan.weaponId !== previous?.weapon?.weaponId) { delete observed.weaponLevel; delete observed.weaponAscension; }
  for (const key of ['characterLevel', 'weaponLevel', 'weaponAscension'] as const) {
    const value = scan.observed[key];
    if (value === undefined) continue;
    if (!Number.isInteger(value) || value < (key === 'weaponAscension' ? 0 : 1) || value > (key === 'weaponAscension' ? 6 : 90)) throw new Error('Enter a valid displayed level or ascension, or leave it unknown.');
    if (key === 'characterLevel' || scan.weaponId) observed[key] = value;
  }
  if (scan.weaponId && scan.observed.weaponAscension === undefined && !isWeaponObservationCompatible(scan.weaponId, observed)) delete observed.weaponAscension;
  if (scan.weaponId) validateWeaponObservation(scan.weaponId, observed);
  const roverElements = { ...library.roverElements };
  const rover = id.match(/^(rover-[mf])-(.+)$/);
  if (rover) { const element = roverElementOrder.find(value => value.toLowerCase() === rover[2]); if (element) roverElements[rover[1]] = element; }
  return { ...library, version: 1, lastCharacterId: id, roverElements, settings, builds: { ...library.builds, [id]: { echoes, weapon: settings.weapon, selectedIndex: 0, observed } } };
}
