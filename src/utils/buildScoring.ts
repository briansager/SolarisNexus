import { secondaryMainStat } from '../echoModel';
import {
  buildEchoSlots,
  getActiveSonataSets,
  getBuildGradeTier,
  resolveCharacterScoringProfile,
  scoreEchoSubstats,
} from '../scoring';
import type { CharacterScoringContext, ScalingStat, ScoreGrade, ScoringProfile } from '../scoring';
import { sonataData } from '../sonataData';
import type { BuildObservation, Character, Echo, StatType } from '../types';
import { getWeapon, weaponCatalog } from '../weaponData';
import type { Weapon } from '../weaponData';
import { characterWeaponType } from '../weaponSelection';
import { getActiveForteStatBonuses } from './forteStats';
import type { ActiveForteStatBonuses } from './forteStats';

export const buildPillarWeights = {
  echoes: 0.5,
  stats: 0.25,
  sonata: 0.15,
  weapon: 0.1,
} as const;

export interface FinalBuildStats {
  critRate?: number;
  critDmg?: number;
  energyRegen?: number;
  atk?: number;
  hp?: number;
  def?: number;
}

export interface EndgameStatTargets {
  critRate?: number;
  critDmg?: number;
  energyRegen: number;
  primaryStat: ScalingStat;
  primaryTarget: number;
}

export interface StatThresholdItem {
  key: 'critRate' | 'critDmg' | 'energyRegen' | 'atk' | 'hp' | 'def';
  label: string;
  actual: number;
  target: number;
  ratio: number;
  clampedRatio: number;
  weight: number;
  unit: '%' | '';
  belowThreshold: boolean;
}

export interface EchoesPillarResult {
  score: number;
  rawAverage: number;
  equippedCount: number;
  totalCost: number;
  costPenaltyApplied: boolean;
  slotScores: number[];
}

export interface StatsPillarResult {
  score: number;
  estimated: boolean;
  targets: EndgameStatTargets;
  actual: FinalBuildStats;
  items: StatThresholdItem[];
  forteBonuses: ActiveForteStatBonuses;
}

export type SonataFitTier = 'optimal' | 'viable' | 'partial' | 'none';

export interface SonataPillarResult {
  score: number;
  tier: SonataFitTier;
  label: 'Optimal' | 'Viable' | 'Partial' | 'None';
  activeSets: { setId: string; name: string; pieces: number }[];
  recommendedSets: string;
  reason: string;
}

export type WeaponFitTier = 'optimal' | 'strong' | 'viable' | 'mismatch';

export interface WeaponPillarResult {
  score: number;
  tier: WeaponFitTier;
  label: 'BiS' | 'Strong' | 'Viable' | 'Mismatch';
  weaponId: string | null;
  weaponName: string | null;
  recommendedWeaponId: string | null;
  reason: string;
}

export interface CharacterBuildScore {
  available: boolean;
  totalScore: number;
  grade: ScoreGrade;
  gradeColor: string;
  gradeIcon: string;
  pillars: {
    echoes: EchoesPillarResult;
    stats: StatsPillarResult;
    sonata: SonataPillarResult;
    weapon: WeaponPillarResult;
  };
  bottlenecks: string[];
}

export interface CharacterBuildScoreInput {
  character: Character | (CharacterScoringContext & Partial<Character>);
  echoes: readonly (Echo | undefined)[];
  weaponId?: string | null;
  observed?: BuildObservation;
  finalStats?: FinalBuildStats;
  unlockedForteNodes?: Readonly<Record<string, boolean>>;
}

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));
const round1 = (value: number): number => Math.round(value * 10) / 10;

const SONATA_ELEMENT_MAP: Readonly<Record<string, string | null>> = {
  'rejuvenating-glow': null,
  'moonlit-clouds': null,
  'celestial-light': 'Spectro',
  'void-thunder': 'Electro',
  'molten-rift': 'Fusion',
  'sierra-gale': 'Aero',
  'freezing-frost': 'Glacio',
  'sun-sinking-eclipse': 'Havoc',
  'lingering-tunes': null,
  'tidebreaking-courage': null,
  'empyrean-anthem': null,
  'frosty-resolve': 'Glacio',
  'eternal-radiance': 'Spectro',
  'midnight-veil': 'Havoc',
  'gusts-of-welkin': 'Aero',
  'windward-pilgrimage': 'Aero',
  'flaming-clawprint': 'Fusion',
  'pact-of-neonlight-leap': 'Spectro',
  'rite-of-gilded-revelation': 'Spectro',
  'reel-of-spliced-memories': null,
  'sound-of-true-name': 'Aero',
  'song-of-feathered-trace': null,
  'lamp-of-nether-road': 'Fusion',
  'heart-of-evils-purge': 'Aero',
  'halo-of-starry-radiance': null,
  'trailblazing-star': 'Fusion',
  'chromatic-foam': 'Fusion',
  'wishes-of-quiet-snowfall': 'Glacio',
  'flash-of-electric-reflection': 'Electro',
  'flower-of-tinged-yearning': null,
  'heart-of-sworn-vigil': 'Electro',
  'dream-of-the-lost': null,
  'crown-of-valor': null,
  'law-of-harmony': null,
  'flamewings-shadow': 'Fusion',
  'thread-of-severed-fate': 'Havoc',
  'shadow-of-shattered-dreams': null,
};

const SUPPORT_HEALER_SONATA_SETS = new Set([
  'rejuvenating-glow',
  'halo-of-starry-radiance',
  'flower-of-tinged-yearning',
  'moonlit-clouds',
]);

const SONATA_NAME_ALIASES: Readonly<Record<string, string>> = {
  'havoc eclipse': 'sun-sinking-eclipse',
};

const TARGET_OVERRIDES: Readonly<Record<string, Partial<EndgameStatTargets>>> = {
  baizhi: { energyRegen: 150, primaryStat: 'HP', primaryTarget: 32000 },
  verina: { energyRegen: 145, primaryStat: 'ATK', primaryTarget: 1900 },
  buling: { energyRegen: 145, primaryStat: 'ATK', primaryTarget: 1900 },
  youhu: { energyRegen: 145, primaryStat: 'ATK', primaryTarget: 1900 },
  lily: { energyRegen: 145, primaryStat: 'HP', primaryTarget: 32000 },
  suisui: { energyRegen: 145, primaryStat: 'HP', primaryTarget: 32000 },
  mornye: { energyRegen: 150, primaryStat: 'DEF', primaryTarget: 3200 },
  shorekeeper: { energyRegen: 230, primaryStat: 'HP', primaryTarget: 35000, critDmg: 220 },
  jianxin: { energyRegen: 140, primaryStat: 'ATK', primaryTarget: 2000, critRate: 60, critDmg: 220 },
  brant: { energyRegen: 250, primaryStat: 'ATK', primaryTarget: 2100, critRate: 70, critDmg: 240 },
  cartethyia: { energyRegen: 120, primaryStat: 'HP', primaryTarget: 45000, critRate: 70, critDmg: 260 },
  jingran: { energyRegen: 120, primaryStat: 'HP', primaryTarget: 45000, critRate: 70, critDmg: 260 },
  taoqi: { energyRegen: 125, primaryStat: 'DEF', primaryTarget: 3200, critRate: 65, critDmg: 240 },
  yuanwu: { energyRegen: 120, primaryStat: 'DEF', primaryTarget: 3200, critRate: 65, critDmg: 240 },
};

const STRONG_4STAR_DPS_WEAPONS = new Set([
  'autumntrace',
  'stonard',
  'augment',
  'solar-flame',
  'feather-edge',
  'aureate-zenith',
  'radiant-dawn',
  'aether-strike',
  'lumingloss',
]);

const STRONG_4STAR_SUPPORT_WEAPONS = new Set([
  'variation',
  'overture',
  'discord',
  'cadenza',
  'marcato',
  'call-of-the-abyss',
  'rectifier-25',
  'broadblade-41',
  'gauntlets-21d',
]);

const STRONG_4STAR_DEF_WEAPONS = new Set(['dauntless-evernight', 'amity-accord']);

const normalizeText = (value: string): string =>
  value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ');

/** Derives role-based endgame stat targets with per-character overrides for non-ATK scalers and hybrid kits. */
export function getEndgameStatTargets(
  character: CharacterScoringContext & Partial<Character>,
  profile?: ScoringProfile,
): EndgameStatTargets {
  const resolved = profile ?? resolveCharacterScoringProfile(character);
  const scalingStat: ScalingStat = resolved.scalingStat ?? 'ATK';
  const override = character.id ? TARGET_OVERRIDES[character.id] : undefined;

  if (resolved.archetype === 'support-healer') {
    const defaultPrimary = scalingStat === 'HP' ? 32000 : scalingStat === 'DEF' ? 3200 : 1900;
    return {
      energyRegen: override?.energyRegen ?? 145,
      primaryStat: override?.primaryStat ?? scalingStat,
      primaryTarget: override?.primaryTarget ?? defaultPrimary,
      ...(override?.critRate !== undefined ? { critRate: override.critRate } : {}),
      ...(override?.critDmg !== undefined ? { critDmg: override.critDmg } : {}),
    };
  }

  const isMainDps = resolved.roleIds.includes('main-damage-dealer');
  const isEnergyHungry = (resolved.weights['Energy Regen'] ?? 0) >= 0.75;
  const defaultPrimary = scalingStat === 'HP' ? 45000 : scalingStat === 'DEF' ? 3200 : isMainDps ? 2200 : 2100;

  return {
    critRate: override?.critRate ?? 70,
    critDmg: override?.critDmg ?? 260,
    energyRegen: override?.energyRegen ?? (isEnergyHungry ? 125 : 120),
    primaryStat: override?.primaryStat ?? scalingStat,
    primaryTarget: override?.primaryTarget ?? defaultPrimary,
  };
}

function defaultMainStatValue(cost: Echo['cost'], stat: StatType): number {
  if (cost === 4) {
    if (stat === 'Crit Rate') return 22;
    if (stat === 'Crit DMG') return 44;
    if (stat === 'DEF%') return 41.8;
    if (stat === 'ATK%' || stat === 'HP%') return 33;
    return 0;
  }
  if (cost === 3) {
    if (stat === 'Energy Regen') return 32;
    if (stat === 'DEF%') return 38;
    if (stat === 'ATK%' || stat === 'HP%') return 30;
    return 0;
  }
  if (stat === 'HP%') return 22.8;
  if (stat === 'ATK%' || stat === 'DEF%') return 18;
  return 0;
}

function estimateWeaponStats(weapon: Weapon | undefined, weaponLevel?: number): {
  baseAtk: number;
  critRate: number;
  critDmg: number;
  energyRegen: number;
  atkPct: number;
  hpPct: number;
  defPct: number;
} {
  const empty = { baseAtk: 0, critRate: 0, critDmg: 0, energyRegen: 0, atkPct: 0, hpPct: 0, defPct: 0 };
  if (!weapon) return empty;

  const checkpoints = weapon.reference?.checkpoints;
  let baseAtk = weapon.rarity === 5 ? 500 : weapon.rarity === 4 ? 412 : weapon.rarity === 3 ? 325 : 240;
  let secondaryValue: number | null = null;

  if (checkpoints && checkpoints.length > 0) {
    const targetLevel = weaponLevel ?? 90;
    const match =
      [...checkpoints].reverse().find(cp => cp.level <= targetLevel) ?? checkpoints[checkpoints.length - 1];
    baseAtk = match.baseAtk;
    secondaryValue = match.secondaryValue;
  }

  const fallbackSecondary = (label: Weapon['secondaryStat']['suppliedLabel']): number => {
    const is5 = weapon.rarity === 5;
    const is4 = weapon.rarity === 4;
    if (label === 'Crit. Rate') return is5 ? 24.3 : is4 ? 20.2 : 16;
    if (label === 'Crit. DMG') return is5 ? 48.6 : is4 ? 40.5 : 32;
    if (label === 'Energy Regen') return is5 ? 51.8 : is4 ? 51.8 : 32;
    return is5 ? 36.4 : is4 ? 30.4 : 24;
  };

  const secVal = secondaryValue ?? fallbackSecondary(weapon.secondaryStat.suppliedLabel);
  const label = weapon.secondaryStat.suppliedLabel;
  return {
    baseAtk,
    critRate: label === 'Crit. Rate' ? secVal : 0,
    critDmg: label === 'Crit. DMG' ? secVal : 0,
    energyRegen: label === 'Energy Regen' ? secVal : 0,
    atkPct: label === 'ATK' ? secVal : 0,
    hpPct: label === 'HP' ? secVal : 0,
    defPct: label === 'DEF' ? secVal : 0,
  };
}

/** Estimates final character combat stats from checkpoints, equipped weapon, Echo main/substats, active 2-pc Sonata effects, and toggled Forte stat nodes. */
export function estimateFinalBuildStats(
  character: CharacterScoringContext & Partial<Character>,
  echoes: readonly (Echo | undefined)[],
  weaponId?: string | null,
  observed?: BuildObservation,
  unlockedForteNodes?: Readonly<Record<string, boolean>>,
): FinalBuildStats {
  const checkpoints = character.reference?.checkpoints;
  let baseHp = 10500;
  let baseAtk = 400;
  let baseDef = 1150;
  if (checkpoints && checkpoints.length > 0) {
    const targetLevel = observed?.characterLevel ?? 90;
    const cp = [...checkpoints].reverse().find(row => row.level <= targetLevel) ?? checkpoints[checkpoints.length - 1];
    baseHp = cp.baseHp;
    baseAtk = cp.baseAtk;
    baseDef = cp.baseDef;
  }

  const weapon = weaponId ? getWeapon(weaponId) : undefined;
  const wStats = estimateWeaponStats(weapon, observed?.weaponLevel);
  const forteBonuses = getActiveForteStatBonuses(character.reference, unlockedForteNodes);

  let critRate = 5 + wStats.critRate + forteBonuses.critRate;
  let critDmg = 150 + wStats.critDmg + forteBonuses.critDmg;
  let energyRegen = 100 + wStats.energyRegen + forteBonuses.energyRegen;
  let atkPct = wStats.atkPct + forteBonuses.atkPct;
  let hpPct = wStats.hpPct + forteBonuses.hpPct;
  let defPct = wStats.defPct + forteBonuses.defPct;
  let flatAtk = 0;
  let flatHp = 0;
  let flatDef = 0;

  const validEchoes = echoes.slice(0, buildEchoSlots).filter((e): e is Echo => Boolean(e && (e.echoId || e.subStats.length > 0)));
  for (const echo of validEchoes) {
    if (echo.mainStat) {
      const value = echo.mainStatValue ?? defaultMainStatValue(echo.cost, echo.mainStat);
      if (echo.mainStat === 'Crit Rate') critRate += value;
      else if (echo.mainStat === 'Crit DMG') critDmg += value;
      else if (echo.mainStat === 'Energy Regen') energyRegen += value;
      else if (echo.mainStat === 'ATK%') atkPct += value;
      else if (echo.mainStat === 'HP%') hpPct += value;
      else if (echo.mainStat === 'DEF%') defPct += value;
      else if (echo.mainStat === 'ATK') flatAtk += value;
      else if (echo.mainStat === 'HP') flatHp += value;
      else if (echo.mainStat === 'DEF') flatDef += value;
    }

    const secondary = secondaryMainStat(echo);
    if (secondary) {
      if (secondary.type === 'ATK') flatAtk += secondary.value;
      else if (secondary.type === 'HP') flatHp += secondary.value;
      else if (secondary.type === 'DEF') flatDef += secondary.value;
    } else if (echo.echoId) {
      if (echo.cost === 4) flatAtk += 150;
      else if (echo.cost === 3) flatAtk += 100;
      else flatHp += 2280;
    }

    for (const sub of echo.subStats) {
      if (!sub || typeof sub.value !== 'number' || !Number.isFinite(sub.value) || sub.value <= 0) continue;
      if (sub.type === 'Crit Rate') critRate += sub.value;
      else if (sub.type === 'Crit DMG') critDmg += sub.value;
      else if (sub.type === 'Energy Regen') energyRegen += sub.value;
      else if (sub.type === 'ATK%') atkPct += sub.value;
      else if (sub.type === 'HP%') hpPct += sub.value;
      else if (sub.type === 'DEF%') defPct += sub.value;
      else if (sub.type === 'ATK') flatAtk += sub.value;
      else if (sub.type === 'HP') flatHp += sub.value;
      else if (sub.type === 'DEF') flatDef += sub.value;
    }
  }

  for (const active of getActiveSonataSets(validEchoes)) {
    const set = sonataData.find(row => row.id === active.setId);
    if (!set?.twoPiece) continue;
    if (/Energy Regen \+10%/i.test(set.twoPiece)) energyRegen += 10;
    if (/ATK \+10%/i.test(set.twoPiece)) atkPct += 10;
    if (/HP \+10%/i.test(set.twoPiece)) hpPct += 10;
  }

  return {
    critRate: round1(critRate),
    critDmg: round1(critDmg),
    energyRegen: round1(energyRegen),
    atk: Math.round((baseAtk + wStats.baseAtk) * (1 + atkPct / 100) + flatAtk),
    hp: Math.round(baseHp * (1 + hpPct / 100) + flatHp),
    def: Math.round(baseDef * (1 + defPct / 100) + flatDef),
  };
}

function evaluateEchoesPillar(
  echoes: readonly (Echo | undefined)[],
  character: CharacterScoringContext & Partial<Character>,
): EchoesPillarResult {
  const slotScores: number[] = [];
  let equippedCount = 0;
  let totalCost = 0;

  for (let i = 0; i < buildEchoSlots; i++) {
    const echo = echoes[i];
    const isEquipped = Boolean(echo && (echo.echoId || echo.subStats.length > 0));
    if (!isEquipped || !echo) {
      slotScores.push(0);
      continue;
    }
    equippedCount++;
    totalCost += echo.cost;
    const scored = scoreEchoSubstats(echo, character);
    slotScores.push(scored.score ?? 0);
  }

  const rawAverage = slotScores.reduce((sum, value) => sum + value, 0) / buildEchoSlots;
  const costPenaltyApplied = equippedCount === buildEchoSlots && totalCost < 12;
  const score = clamp(rawAverage * (costPenaltyApplied ? 0.95 : 1), 0, 100);

  return {
    score: round1(score),
    rawAverage: round1(rawAverage),
    equippedCount,
    totalCost,
    costPenaltyApplied,
    slotScores: slotScores.map(round1),
  };
}

function evaluateStatsPillar(
  actual: FinalBuildStats,
  targets: EndgameStatTargets,
  estimated: boolean,
  forteBonuses: ActiveForteStatBonuses,
): StatsPillarResult {
  const items: StatThresholdItem[] = [];
  const hasCritRate = targets.critRate !== undefined;
  const hasCritDmg = targets.critDmg !== undefined;

  let critRateW = 0;
  let critDmgW = 0;
  let primaryW = 0.45;
  let erW = 0.55;

  if (hasCritRate && hasCritDmg) {
    critRateW = 0.3;
    critDmgW = 0.3;
    primaryW = 0.25;
    erW = 0.15;
  } else if (hasCritDmg) {
    critDmgW = 0.2;
    primaryW = 0.35;
    erW = 0.45;
  } else if (hasCritRate) {
    critRateW = 0.2;
    primaryW = 0.35;
    erW = 0.45;
  }

  const pushItem = (
    key: StatThresholdItem['key'],
    label: string,
    actualValue: number,
    targetValue: number,
    weight: number,
    unit: '%' | '',
    maxRatio: number,
  ) => {
    const safeActual = Number.isFinite(actualValue) ? Math.max(0, actualValue) : 0;
    const ratio = targetValue > 0 ? safeActual / targetValue : 0;
    const clampedRatio = clamp(ratio, 0, maxRatio);
    items.push({
      key,
      label,
      actual: round1(safeActual),
      target: targetValue,
      ratio,
      clampedRatio,
      weight,
      unit,
      belowThreshold: safeActual < targetValue * 0.92,
    });
  };

  if (hasCritRate && targets.critRate !== undefined) {
    pushItem('critRate', 'Crit Rate', actual.critRate ?? 0, targets.critRate, critRateW, '%', 1.1);
  }
  if (hasCritDmg && targets.critDmg !== undefined) {
    pushItem('critDmg', 'Crit DMG', actual.critDmg ?? 0, targets.critDmg, critDmgW, '%', 1.1);
  }

  // Energy Regen is strictly clamped at 1.0 so overcapping never inflates the Stat pillar.
  pushItem('energyRegen', 'Energy Regen', actual.energyRegen ?? 0, targets.energyRegen, erW, '%', 1.0);

  const primaryKey = targets.primaryStat.toLowerCase() as 'atk' | 'hp' | 'def';
  pushItem(
    primaryKey,
    targets.primaryStat,
    actual[primaryKey] ?? 0,
    targets.primaryTarget,
    primaryW,
    '',
    1.1,
  );

  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
  const weightedRatio = totalWeight > 0
    ? items.reduce((sum, item) => sum + item.clampedRatio * item.weight, 0) / totalWeight
    : 0;
  const score = clamp(weightedRatio * 100, 0, 100);

  return {
    score: round1(score),
    estimated,
    targets,
    actual,
    items,
    forteBonuses,
  };
}

function parseRecommendedSonata(recommendedSets?: string): { pieces: number; setId: string }[] {
  if (!recommendedSets || recommendedSets === '-') return [];
  const clauses = recommendedSets.split('+').map(part => part.trim()).filter(Boolean);
  const parsed: { pieces: number; setId: string }[] = [];

  for (const clause of clauses) {
    const match = clause.match(/^(\d+)-pc\s+(.+)$/i);
    if (!match) continue;
    const pieces = Number(match[1]);
    const nameKey = normalizeText(match[2]);
    const aliasId = SONATA_NAME_ALIASES[nameKey];
    const found = aliasId
      ? sonataData.find(set => set.id === aliasId)
      : sonataData.find(set => normalizeText(set.name) === nameKey);
    if (found) parsed.push({ pieces, setId: found.id });
  }
  return parsed;
}

function evaluateSonataPillar(
  echoes: readonly (Echo | undefined)[],
  character: CharacterScoringContext & Partial<Character>,
  profile: ScoringProfile,
): SonataPillarResult {
  const counts = new Map<string, number>();
  for (const echo of echoes.slice(0, buildEchoSlots)) {
    if (echo?.setId && (echo.echoId || echo.subStats.length > 0)) {
      counts.set(echo.setId, (counts.get(echo.setId) ?? 0) + 1);
    }
  }

  const activeSets: { setId: string; name: string; pieces: number }[] = [];
  for (const [setId, count] of counts.entries()) {
    const set = sonataData.find(row => row.id === setId);
    const minPieces = set?.onePiece ? 1 : set?.threePiece && !set.twoPiece ? 3 : 2;
    if (count >= minPieces) {
      activeSets.push({ setId, name: set?.name ?? setId, pieces: count });
    }
  }

  const recommendedText = character.recommendedSets ?? '-';
  const recommended = parseRecommendedSonata(recommendedText);
  const charElement = character.element;
  const isWrongElement = (setId: string): boolean => {
    const setEl = SONATA_ELEMENT_MAP[setId];
    return Boolean(setEl && charElement && setEl !== charElement);
  };

  // Optimal: every clause of recommendedSets satisfied
  if (recommended.length > 0 && recommended.every(req => (counts.get(req.setId) ?? 0) >= req.pieces)) {
    return {
      score: 100,
      tier: 'optimal',
      label: 'Optimal',
      activeSets,
      recommendedSets: recommendedText,
      reason: `Active Sonata matches recommended ${recommendedText}.`,
    };
  }

  const validActive = activeSets.filter(entry => !isWrongElement(entry.setId));
  const hasWrongElementActive = activeSets.some(entry => isWrongElement(entry.setId));

  // Check for full 5-pc compatible set, or compatible 3-pc + 2-pc, or 2-pc + 2-pc
  const full5 = validActive.find(entry => {
    const set = sonataData.find(row => row.id === entry.setId);
    return Boolean(set?.fivePiece && entry.pieces >= 5);
  });
  const active3pc = validActive.find(entry => {
    const set = sonataData.find(row => row.id === entry.setId);
    return Boolean(set?.threePiece && entry.pieces >= 3);
  });
  const active2pcList = validActive.filter(entry => {
    const set = sonataData.find(row => row.id === entry.setId);
    return Boolean(set?.twoPiece && entry.pieces >= 2);
  });

  // Support/Healer running a wrong-role DPS elemental 5-pc vs healer/support set is still viable if same element
  const isOptimalFallback =
    recommended.length === 0 &&
    Boolean(
      (full5 && (profile.archetype !== 'support-healer' || SUPPORT_HEALER_SONATA_SETS.has(full5.setId))) ||
      (active3pc && active2pcList.length >= 1),
    );

  if (isOptimalFallback) {
    return {
      score: 100,
      tier: 'optimal',
      label: 'Optimal',
      activeSets,
      recommendedSets: recommendedText,
      reason: 'Full compatible Sonata Set active.',
    };
  }

  if (full5 || (active3pc && active2pcList.length >= 1) || active2pcList.length >= 2) {
    return {
      score: 80,
      tier: 'viable',
      label: 'Viable',
      activeSets,
      recommendedSets: recommendedText,
      reason: full5
        ? `${full5.name} (5-pc) is a viable alternative to ${recommendedText}.`
        : '2-pc + 2-pc / hybrid Sonata combination is active.',
    };
  }

  if (validActive.length > 0) {
    return {
      score: 45,
      tier: 'partial',
      label: 'Partial',
      activeSets,
      recommendedSets: recommendedText,
      reason: `Only partial Sonata bonus active (${validActive.map(s => `${s.name} ${s.pieces}-pc`).join(', ')}).`,
    };
  }

  return {
    score: 0,
    tier: 'none',
    label: 'None',
    activeSets,
    recommendedSets: recommendedText,
    reason: hasWrongElementActive
      ? `Active Sonata set does not match ${charElement ?? 'character'} attribute.`
      : 'No active Sonata Set bonus.',
  };
}

function resolveRecommendedWeaponId(character: CharacterScoringContext & Partial<Character>): string | null {
  const fromRef = (character.reference as { recommendedWeaponId?: string } | undefined)?.recommendedWeaponId;
  if (fromRef) return fromRef;
  if (character.bestWeapon && character.bestWeapon !== '-') {
    const key = normalizeText(character.bestWeapon);
    const matched = weaponCatalog.find(w => normalizeText(w.name) === key);
    if (matched) return matched.id;
  }
  return null;
}

function evaluateWeaponPillar(
  weaponId: string | null | undefined,
  character: CharacterScoringContext & Partial<Character>,
  profile: ScoringProfile,
): WeaponPillarResult {
  const recommendedId = resolveRecommendedWeaponId(character);
  if (!weaponId) {
    return {
      score: 30,
      tier: 'mismatch',
      label: 'Mismatch',
      weaponId: null,
      weaponName: null,
      recommendedWeaponId: recommendedId,
      reason: `No weapon equipped (recommended: ${character.bestWeapon ?? recommendedId ?? 'BiS weapon'}).`,
    };
  }

  const weapon = getWeapon(weaponId);
  if (!weapon) {
    return {
      score: 30,
      tier: 'mismatch',
      label: 'Mismatch',
      weaponId,
      weaponName: null,
      recommendedWeaponId: recommendedId,
      reason: 'Equipped weapon is unrecognized.',
    };
  }

  const expectedType = character.weaponType ? characterWeaponType(character.weaponType) : null;
  if (expectedType && weapon.type !== expectedType) {
    return {
      score: 30,
      tier: 'mismatch',
      label: 'Mismatch',
      weaponId: weapon.id,
      weaponName: weapon.name,
      recommendedWeaponId: recommendedId,
      reason: `${weapon.name} (${weapon.type}) does not match ${expectedType}.`,
    };
  }

  const matchesBestName =
    Boolean(character.bestWeapon && normalizeText(character.bestWeapon) === normalizeText(weapon.name));
  if (weapon.id === recommendedId || matchesBestName) {
    return {
      score: 100,
      tier: 'optimal',
      label: 'BiS',
      weaponId: weapon.id,
      weaponName: weapon.name,
      recommendedWeaponId: recommendedId,
      reason: `${weapon.name} is the recommended BiS weapon.`,
    };
  }

  const sec = weapon.secondaryStat.suppliedLabel;
  const scaling = profile.scalingStat ?? 'ATK';
  const isSupport = profile.archetype === 'support-healer';

  if (weapon.rarity <= 3) {
    return {
      score: 30,
      tier: 'mismatch',
      label: 'Mismatch',
      weaponId: weapon.id,
      weaponName: weapon.name,
      recommendedWeaponId: recommendedId,
      reason: `${weapon.name} is a ${weapon.rarity}★ weapon and falls far behind endgame options.`,
    };
  }

  if (isSupport) {
    if ((weapon.rarity === 5 && sec === 'Energy Regen') || STRONG_4STAR_SUPPORT_WEAPONS.has(weapon.id)) {
      return {
        score: 85,
        tier: 'strong',
        label: 'Strong',
        weaponId: weapon.id,
        weaponName: weapon.name,
        recommendedWeaponId: recommendedId,
        reason: `${weapon.name} provides top-tier Energy Regen / support utility.`,
      };
    }
    if (
      sec === scaling ||
      (character.id === 'shorekeeper' && sec === 'Crit. DMG') ||
      (weapon.rarity === 5 && (sec === 'Crit. Rate' || sec === 'Crit. DMG' || sec === 'HP'))
    ) {
      return {
        score: 65,
        tier: 'viable',
        label: 'Viable',
        weaponId: weapon.id,
        weaponName: weapon.name,
        recommendedWeaponId: recommendedId,
        reason: `${weapon.name} is a usable stat-stick for ${character.name ?? 'this support'}.`,
      };
    }
    return {
      score: 30,
      tier: 'mismatch',
      label: 'Mismatch',
      weaponId: weapon.id,
      weaponName: weapon.name,
      recommendedWeaponId: recommendedId,
      reason: `${weapon.name} (${sec}) does not match ${scaling}-scaling Support/Healer needs.`,
    };
  }

  // DPS / Sub-DPS evaluation
  const isCritWeapon = sec === 'Crit. Rate' || sec === 'Crit. DMG';
  const isStrong5Star =
    weapon.rarity === 5 &&
    (isCritWeapon ||
      (scaling === 'HP' && sec === 'HP') ||
      (character.id === 'brant' && sec === 'Energy Regen'));
  const isStrong4Star =
    weapon.rarity === 4 &&
    (STRONG_4STAR_DPS_WEAPONS.has(weapon.id) || (scaling === 'DEF' && STRONG_4STAR_DEF_WEAPONS.has(weapon.id)));

  if (isStrong5Star || isStrong4Star) {
    return {
      score: 85,
      tier: 'strong',
      label: 'Strong',
      weaponId: weapon.id,
      weaponName: weapon.name,
      recommendedWeaponId: recommendedId,
      reason: `${weapon.name} is a strong ${weapon.rarity}★ DPS alternative.`,
    };
  }

  const matchesScaling = sec === scaling;
  const isSubDpsEr = sec === 'Energy Regen' && (profile.weights['Energy Regen'] ?? 0) >= 0.75;
  if (matchesScaling || isSubDpsEr || (weapon.rarity === 5 && sec === 'ATK' && scaling === 'ATK')) {
    return {
      score: 65,
      tier: 'viable',
      label: 'Viable',
      weaponId: weapon.id,
      weaponName: weapon.name,
      recommendedWeaponId: recommendedId,
      reason: `${weapon.name} is a viable ${sec} stat-stick.`,
    };
  }

  return {
    score: 30,
    tier: 'mismatch',
    label: 'Mismatch',
    weaponId: weapon.id,
    weaponName: weapon.name,
    recommendedWeaponId: recommendedId,
    reason: `${weapon.name} (${sec}) mismatches ${scaling}-scaling DPS priorities.`,
  };
}

/** Computes the 4-pillar Character Build Score (Echoes 50%, Stats 25%, Sonata 15%, Weapon 10%), grade (SSS–B), and bottlenecks. */
export function scoreCharacterBuild(input: CharacterBuildScoreInput): CharacterBuildScore {
  const { character, echoes, weaponId, observed, finalStats, unlockedForteNodes } = input;
  const profile = resolveCharacterScoringProfile(character);

  const echoesPillar = evaluateEchoesPillar(echoes, character);
  const targets = getEndgameStatTargets(character, profile);
  const estimated = !finalStats;
  const forteBonuses = getActiveForteStatBonuses(character.reference, unlockedForteNodes);
  const resolvedStats =
    finalStats ?? estimateFinalBuildStats(character, echoes, weaponId, observed, unlockedForteNodes);
  const statsPillar = evaluateStatsPillar(resolvedStats, targets, estimated, forteBonuses);
  const sonataPillar = evaluateSonataPillar(echoes, character, profile);
  const weaponPillar = evaluateWeaponPillar(weaponId, character, profile);

  const totalScore = round1(
    clamp(
      echoesPillar.score * buildPillarWeights.echoes +
        statsPillar.score * buildPillarWeights.stats +
        sonataPillar.score * buildPillarWeights.sonata +
        weaponPillar.score * buildPillarWeights.weapon,
      0,
      100,
    ),
  );

  const tier = getBuildGradeTier(totalScore);
  const grade: ScoreGrade = tier.label === 'Unavailable' ? 'B' : tier.label;

  const bottlenecks: string[] = [];
  if (echoesPillar.equippedCount < buildEchoSlots) {
    bottlenecks.push(`Only ${echoesPillar.equippedCount}/5 Echoes equipped (empty slots count as 0).`);
  } else if (echoesPillar.totalCost < 12) {
    bottlenecks.push(`Total Echo Cost is below 12 (${echoesPillar.totalCost}/12).`);
  }

  for (const item of statsPillar.items) {
    if (item.belowThreshold) {
      const actualStr = item.unit === '%' ? `${Math.round(item.actual)}%` : `${Math.round(item.actual)}`;
      const targetStr = item.unit === '%' ? `${item.target}%` : `${item.target}`;
      bottlenecks.push(`${item.label} is below target (${actualStr} / ${targetStr}).`);
    }
  }

  if (sonataPillar.tier === 'partial') {
    bottlenecks.push(
      `Sonata Set bonus is only partial${character.recommendedSets && character.recommendedSets !== '-' ? ` (recommended: ${character.recommendedSets})` : ''}.`,
    );
  } else if (sonataPillar.tier === 'none') {
    bottlenecks.push(
      `${sonataPillar.reason}${character.recommendedSets && character.recommendedSets !== '-' ? ` Recommended: ${character.recommendedSets}.` : ''}`,
    );
  }

  if (weaponPillar.tier === 'mismatch') {
    bottlenecks.push(weaponPillar.reason);
  }

  return {
    available: profile.available,
    totalScore,
    grade,
    gradeColor: tier.color,
    gradeIcon: tier.icon,
    pillars: {
      echoes: echoesPillar,
      stats: statsPillar,
      sonata: sonataPillar,
      weapon: weaponPillar,
    },
    bottlenecks,
  };
}
