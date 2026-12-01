import { echoDatabase } from './echoData';
import type { Echo, StatType, SubStat } from './types';

export interface ScanWord {
  text: string;
  bbox: { x0: number; x1: number; y0: number; y1: number };
}

export interface ScannedEcho {
  index: number;
  echoId?: string;
  mainStat?: StatType;
  flatAtk?: number;
  subStats?: SubStat[];
}

export interface BuildScanResult {
  echoes: ScannedEcho[];
}

const statNames: StatType[] = [
  'Crit Rate', 'Crit DMG', 'Energy Regen', 'Healing Bonus',
  'Aero DMG Bonus', 'Glacio DMG Bonus', 'Fusion DMG Bonus',
  'Electro DMG Bonus', 'Spectro DMG Bonus', 'Havoc DMG Bonus',
  'Basic Attack DMG Bonus', 'Heavy Attack DMG Bonus',
  'Resonance Skill DMG Bonus', 'Resonance Liberation DMG Bonus',
  'ATK%', 'HP%', 'DEF%', 'ATK', 'HP', 'DEF',
];

function matchStat(text: string): StatType | undefined {
  const clean = text.toLowerCase().replace(/[^a-z%]/g, '');
  const simple = statNames.find(name => {
    const label = name.toLowerCase().replace(/[^a-z%]/g, '');
    return clean === label || clean === label.replace(/bonus$/, '');
  });
  return simple;
}

// Preserve spatial rows and word order; capitalization is part of stat labels.
export function getScanColumns(words: readonly ScanWord[], width: number): string[][] {
  const columns: ScanWord[][] = Array.from({ length: 5 }, () => []);
  if (!Number.isFinite(width) || width <= 0) return columns.map(() => []);
  for (const word of words) {
    const { x0, x1, y0, y1 } = word.bbox;
    if (![x0, x1, y0, y1].every(Number.isFinite) || x0 < 0 || y0 < 0) continue;
    const index = Math.min(4, Math.floor(((x0 + x1) / 2) / (width / 5)));
    columns[index].push(word);
  }
  return columns.map(column => {
    const rows: { y: number; height: number; words: ScanWord[] }[] = [];
    for (const word of [...column].sort((a, b) => a.bbox.y0 - b.bbox.y0)) {
      const y = (word.bbox.y0 + word.bbox.y1) / 2;
      const height = Math.max(1, word.bbox.y1 - word.bbox.y0);
      const row = rows.find(candidate => Math.abs(candidate.y - y) <= Math.min(candidate.height, height) * 0.5);
      if (row) row.words.push(word);
      else rows.push({ y, height, words: [word] });
    }
    return rows.map(row => row.words.sort((a, b) => a.bbox.x0 - b.bbox.x0).map(word => word.text).join(' '));
  });
}

export function parseEchoLines(lines: readonly string[], index: number, expectedCost: 1 | 3 | 4): ScannedEcho {
  const patch: ScannedEcho = { index };
  const subStats: SubStat[] = [];
  let foundMain = false;
  for (const line of lines) {
    // The number must follow the label; missing numbers are not recognized zeroes.
    const match = line.trim().match(/^([^\d]+?)\s*\+?\s*(\d+(?:[.,]\d+)?)\s*(%)?\s*$/);
    if (!match) continue;
    let label = match[1].trim().replace(/[+:]$/, '').trim();
    if (/^(atk|hp|def)\s*$/i.test(label) && match[3]) label += '%';
    const type = matchStat(label);
    const value = Number(match[2].replace(',', '.'));
    if (!type || !Number.isFinite(value) || value < 0) continue;
    if (!foundMain) {
      patch.mainStat = type;
      foundMain = true;
    } else if (expectedCost !== 1 && type === 'ATK' && patch.flatAtk === undefined && subStats.length === 0) {
      patch.flatAtk = value;
    } else if (subStats.length < 5 && !subStats.some(stat => stat.type === type)) {
      subStats.push({ type, value });
    }
  }
  if (subStats.length) patch.subStats = subStats;
  return patch;
}

export function hasRecognizedFields(patch: ScannedEcho): boolean {
  return patch.echoId !== undefined || patch.mainStat !== undefined ||
    patch.flatAtk !== undefined || Boolean(patch.subStats?.length);
}

function compatibleMainStat(type: StatType | undefined, cost: 1 | 3 | 4): boolean {
  if (!type) return false;
  const flat = ['ATK', 'HP', 'DEF'].includes(type);
  return cost === 1 ? flat : !flat;
}

export function validScanPatches(result: BuildScanResult, current?: readonly Echo[]): ScannedEcho[] {
  const seen = new Set<number>();
  return result.echoes.flatMap(patch => {
    if (!Number.isInteger(patch.index) || patch.index < 0 || patch.index > 4 || seen.has(patch.index)) return [];
    seen.add(patch.index);
    const valid: ScannedEcho = { index: patch.index };
    if (echoDatabase.some(echo => echo.id === patch.echoId)) valid.echoId = patch.echoId;
    if (patch.mainStat && statNames.includes(patch.mainStat)) valid.mainStat = patch.mainStat;
    if (patch.flatAtk !== undefined && Number.isFinite(patch.flatAtk) && patch.flatAtk >= 0) valid.flatAtk = patch.flatAtk;
    const stats = patch.subStats?.filter(stat => statNames.includes(stat.type) && Number.isFinite(stat.value) && stat.value >= 0);
    if (stats?.length) valid.subStats = stats.filter((stat, index) => stats.findIndex(other => other.type === stat.type) === index).slice(0, 5);
    const existing = current?.[patch.index];
    let matched = echoDatabase.find(echo => echo.id === valid.echoId);
    if (existing && matched && !compatibleMainStat(valid.mainStat ?? existing.mainStat, matched.cost)) {
      // A required main stat cannot be guessed when an icon implies a new cost.
      delete valid.echoId;
      matched = undefined;
    }
    const cost = matched?.cost ?? existing?.cost;
    if (cost && valid.mainStat && !compatibleMainStat(valid.mainStat, cost)) delete valid.mainStat;
    if (cost === 1) delete valid.flatAtk;
    return hasRecognizedFields(valid) ? [valid] : [];
  });
}

export function applyScanResult(current: Echo[], result: BuildScanResult): Echo[] {
  const patches = validScanPatches(result, current);
  if (!patches.length) return current;
  return current.map((echo, index) => {
    const patch = patches.find(item => item.index === index);
    if (!patch) return echo;
    const next = { ...echo, subStats: echo.subStats.map(stat => ({ ...stat })) };
    if (patch.echoId) {
      const matched = echoDatabase.find(item => item.id === patch.echoId)!;
      next.echoId = matched.id;
      next.iconId = matched.id;
      next.cost = matched.cost;
      // Keep a compatible manual Sonata; never guess the first possible set.
      if (!matched.sonataSets.includes(next.setId)) next.setId = '';
      if (next.cost === 1) next.flatAtk = undefined;
    }
    if (patch.mainStat) next.mainStat = patch.mainStat;
    if (patch.flatAtk !== undefined && next.cost !== 1) next.flatAtk = patch.flatAtk;
    if (patch.subStats?.length === 5) next.subStats = patch.subStats.map(stat => ({ ...stat }));
    else if (patch.subStats) {
      // Update known types first, then put newly recognized types in unused slots.
      const reserved = new Set(patch.subStats.map(stat => next.subStats.findIndex(existing => existing.type === stat.type)).filter(slot => slot >= 0));
      for (const stat of patch.subStats) {
        let slot = next.subStats.findIndex(existing => existing.type === stat.type);
        if (slot < 0) {
          slot = next.subStats.findIndex((_, i) => !reserved.has(i));
          if (slot < 0 && next.subStats.length < 5) slot = next.subStats.length;
        }
        if (slot >= 0) { next.subStats[slot] = { ...stat }; reserved.add(slot); }
      }
    }
    return next;
  });
}

export function describeScan(patch: ScannedEcho): string {
  const parts: string[] = [];
  if (patch.echoId) parts.push(echoDatabase.find(echo => echo.id === patch.echoId)?.name || 'Echo');
  if (patch.mainStat) parts.push(`main stat ${patch.mainStat}`);
  if (patch.flatAtk !== undefined) parts.push(`base ATK ${patch.flatAtk}`);
  if (patch.subStats) parts.push(...patch.subStats.map(stat => `${stat.type} ${stat.value}`));
  return `Slot ${patch.index + 1}: ${parts.join(', ')}`;
}
