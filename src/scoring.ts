import { secondaryMainStat } from './echoModel';
import type { CharacterReference } from './referenceTypes';
import type { Echo, StatType, StatWeights } from './types';
import { isSubstatType, rollQuality, substatRanges, substatTypes, substatValueIssues } from './substatReference';
import type { SubstatType } from './substatReference';

export const scoringVersion = 'echo-scoring-v3-2026-12-12';
export const echoSubstatSlots = 5;
export const buildEchoSlots = 5;

export type ScoreStatus = 'complete' | 'partial' | 'invalid' | 'unavailable';
export type ScoreGrade = 'SSS' | 'SS' | 'S' | 'A' | 'B';
export type ScalingStat = 'ATK' | 'HP' | 'DEF';
export type RoleArchetype = 'dps' | 'support-healer';
export type MainStatFit = 'optimal' | 'acceptable' | 'mismatch' | 'unknown';
export type SubstatRollTierLabel = 'Max' | 'High' | 'Mid' | 'Low';

export interface SubstatRollSpec {
  readonly min: number;
  readonly max: number;
  readonly steps: readonly number[];
}

export interface SubstatRollTier {
  readonly label: SubstatRollTierLabel;
  readonly ceilingRatio: number;
  readonly ceilingPercent: number;
  readonly nearestStep: number;
  readonly stepIndex: number;
  readonly stepCount: number;
}

/** Canonical 5-star Echo substat roll ceilings and discrete roll steps. */
export const SUBSTAT_ROLL_TABLE: Readonly<Record<SubstatType, SubstatRollSpec>> = {
  'Crit Rate': { min: 6.3, max: 10.5, steps: [6.3, 6.9, 7.5, 8.1, 8.7, 9.3, 9.9, 10.5] },
  'Crit DMG': { min: 12.6, max: 21.0, steps: [12.6, 13.8, 15.0, 16.2, 17.4, 18.6, 19.8, 21.0] },
  'ATK%': { min: 6.4, max: 11.6, steps: [6.4, 7.1, 7.9, 8.6, 9.4, 10.1, 10.9, 11.6] },
  'HP%': { min: 6.4, max: 11.6, steps: [6.4, 7.1, 7.9, 8.6, 9.4, 10.1, 10.9, 11.6] },
  'Basic Attack DMG Bonus': { min: 6.4, max: 11.6, steps: [6.4, 7.1, 7.9, 8.6, 9.4, 10.1, 10.9, 11.6] },
  'Heavy Attack DMG Bonus': { min: 6.4, max: 11.6, steps: [6.4, 7.1, 7.9, 8.6, 9.4, 10.1, 10.9, 11.6] },
  'Resonance Skill DMG Bonus': { min: 6.4, max: 11.6, steps: [6.4, 7.1, 7.9, 8.6, 9.4, 10.1, 10.9, 11.6] },
  'Resonance Liberation DMG Bonus': { min: 6.4, max: 11.6, steps: [6.4, 7.1, 7.9, 8.6, 9.4, 10.1, 10.9, 11.6] },
  'DEF%': { min: 8.1, max: 14.7, steps: [8.1, 9.0, 10.0, 10.9, 11.8, 12.8, 13.8, 14.7] },
  'Energy Regen': { min: 6.8, max: 12.4, steps: [6.8, 7.6, 8.4, 9.2, 10.0, 10.8, 11.6, 12.4] },
  HP: { min: 320, max: 580, steps: [320, 360, 390, 430, 470, 510, 540, 580] },
  ATK: { min: 30, max: 70, steps: [30, 40, 50, 60, 70] },
  DEF: { min: 40, max: 70, steps: [40, 50, 60, 70] },
};

/** Returns roll efficiency as a ratio against the documented ceiling (0–1), or null if out of range. */
export function getSubstatCeilingRatio(type: SubstatType, value: number): number | null {
  if (!Number.isFinite(value)) return null;
  const spec = SUBSTAT_ROLL_TABLE[type];
  if (!spec || value < spec.min - 1e-9 || value > spec.max + 1e-9) return null;
  return Math.min(1, value / spec.max);
}

/** Clamps a numeric substat value into its documented [min, max] roll ceiling range. */
export function clampSubstatValue(type: SubstatType, value: number): number {
  const spec = SUBSTAT_ROLL_TABLE[type];
  if (!Number.isFinite(value)) return spec.min;
  if (value < spec.min) return spec.min;
  if (value > spec.max) return spec.max;
  return value;
}

/** Validates a substat value against SUBSTAT_ROLL_TABLE ceilings (rejecting impossible values like 99 Crit Rate). */
export function validateSubstatCeiling(type: SubstatType, value: number): {
  readonly valid: boolean;
  readonly min: number;
  readonly max: number;
  readonly clamped: number;
  readonly error?: string;
} {
  const spec = SUBSTAT_ROLL_TABLE[type];
  const unit = ['HP', 'ATK', 'DEF'].includes(type) ? '' : '%';
  if (!Number.isFinite(value) || value < 0) {
    return {
      valid: false,
      min: spec.min,
      max: spec.max,
      clamped: spec.min,
      error: `${type} must be a valid number within ${spec.min}–${spec.max}${unit}.`,
    };
  }
  if (value > spec.max + 1e-9) {
    return {
      valid: false,
      min: spec.min,
      max: spec.max,
      clamped: spec.max,
      error: `${type} value ${value}${unit} exceeds maximum roll ceiling (${spec.max}${unit}).`,
    };
  }
  if (value < spec.min - 1e-9) {
    return {
      valid: false,
      min: spec.min,
      max: spec.max,
      clamped: spec.min,
      error: `${type} value ${value}${unit} is below minimum roll (${spec.min}${unit}).`,
    };
  }
  return { valid: true, min: spec.min, max: spec.max, clamped: value };
}

/** Classifies a valid substat roll into Max / High / Mid / Low against its discrete ceiling ladder. */
export function getSubstatRollTier(type: SubstatType, value: number): SubstatRollTier | null {
  const ceilingRatio = getSubstatCeilingRatio(type, value);
  if (ceilingRatio === null) return null;
  const spec = SUBSTAT_ROLL_TABLE[type];
  let bestIdx = 0;
  let bestDiff = Math.abs(value - spec.steps[0]);
  for (let i = 1; i < spec.steps.length; i++) {
    const diff = Math.abs(value - spec.steps[i]);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  const ceilingPercent = Math.round(ceilingRatio * 1000) / 10;
  const label: SubstatRollTierLabel =
    ceilingPercent >= 98 || bestIdx === spec.steps.length - 1
      ? 'Max'
      : ceilingPercent >= 82
        ? 'High'
        : ceilingPercent >= 68
          ? 'Mid'
          : 'Low';
  return {
    label,
    ceilingRatio,
    ceilingPercent,
    nearestStep: spec.steps[bestIdx],
    stepIndex: bestIdx,
    stepCount: spec.steps.length,
  };
}

export type CombatRoleId =
  | 'main-damage-dealer'
  | 'sub-dps'
  | 'support-and-healer'
  | 'basic-attack-damage'
  | 'heavy-attack-damage'
  | 'resonance-skill-damage'
  | 'resonance-liberation-damage'
  | 'concerto-efficiency'
  | 'resonance-energy-regeneration'
  | 'def-scaling'
  | 'coordinated-attack'
  | 'echo-skill-damage'
  | 'shield'
  | 'other';

export interface CharacterScoringContext {
  id?: string;
  name?: string;
  element?: string;
  roles?: readonly string[];
  scalingStat?: ScalingStat;
  archetype?: RoleArchetype;
  mainStat4?: string;
  mainStat3?: string;
  mainStat1?: string;
  weights?: StatWeights;
  reference?: Pick<CharacterReference, 'roles'>;
}

interface CharacterScoringOverride {
  scalingStat?: ScalingStat;
  archetype?: RoleArchetype;
  energyHungry?: number;
  weightOverrides?: Partial<Record<SubstatType, number>>;
  extraOptimal4Cost?: StatType[];
  extraAcceptable4Cost?: StatType[];
  extraOptimal3Cost?: StatType[];
  extraAcceptable3Cost?: StatType[];
}

export interface ScoringProfile {
  available: boolean;
  weights: Partial<Record<SubstatType, number>>;
  idealTypes: SubstatType[];
  denominator: number;
  unassignedTypes: SubstatType[];
  issues: string[];
  source: 'role-driven' | 'supplied-weights';
  archetype?: RoleArchetype;
  scalingStat?: ScalingStat;
  element?: string;
  roleIds: CombatRoleId[];
  hasSupportHealerRole?: boolean;
  extraOptimal4Cost?: StatType[];
  extraAcceptable4Cost?: StatType[];
  extraOptimal3Cost?: StatType[];
  extraAcceptable3Cost?: StatType[];
}

export interface MainStatEvaluation {
  cost: Echo['cost'];
  mainStat?: StatType;
  fit: MainStatFit;
  label: 'Optimal' | 'Acceptable' | 'Mismatch' | 'Unknown';
  multiplier: number;
  expectedOptimal: StatType[];
  expectedAcceptable: StatType[];
  reason: string;
}

export interface SubstatScoreRow {
  index: number;
  type?: string;
  value?: number;
  quality: number | null;
  normalizedRoll: number | null;
  ceilingPercent?: number | null;
  rollTier?: SubstatRollTierLabel | null;
  rawWeight: number | null;
  weight: number | null;
  contribution: number | null;
  contributing: boolean;
  valid: boolean;
  issues: string[];
}

export interface EchoSubstatScore {
  version: typeof scoringVersion;
  status: ScoreStatus;
  /** Final Echo score (0–100) combining substat score and main stat multiplier. */
  score: number | null;
  /** Pure 5-slot unique substat score (0–100) prior to main stat multiplier. */
  substatScore: number | null;
  mainStat: MainStatEvaluation | null;
  mainStatMultiplier: number;
  numerator: number;
  denominator: number;
  knownCount: number;
  contributingStats: SubstatType[];
  rows: SubstatScoreRow[];
  profile: ScoringProfile;
  /** Historical non-substat rule retained in raw units, never blended with the percentage. */
  legacySecondaryScore: number | null;
}

export interface BuildSubstatScore extends Omit<EchoSubstatScore, 'rows' | 'mainStat' | 'mainStatMultiplier' | 'contributingStats'> {
  echoes: EchoSubstatScore[];
}

const ELEMENT_DMG_STAT: Readonly<Record<string, StatType>> = {
  Aero: 'Aero DMG Bonus',
  Glacio: 'Glacio DMG Bonus',
  Fusion: 'Fusion DMG Bonus',
  Electro: 'Electro DMG Bonus',
  Spectro: 'Spectro DMG Bonus',
  Havoc: 'Havoc DMG Bonus',
};

const SCALING_STAT_KEYS: Readonly<Record<ScalingStat, { pct: SubstatType; flat: SubstatType }>> = {
  ATK: { pct: 'ATK%', flat: 'ATK' },
  HP: { pct: 'HP%', flat: 'HP' },
  DEF: { pct: 'DEF%', flat: 'DEF' },
};

const DMG_ROLE_SUBSTATS: Readonly<Partial<Record<CombatRoleId, SubstatType>>> = {
  'basic-attack-damage': 'Basic Attack DMG Bonus',
  'heavy-attack-damage': 'Heavy Attack DMG Bonus',
  'resonance-skill-damage': 'Resonance Skill DMG Bonus',
  'resonance-liberation-damage': 'Resonance Liberation DMG Bonus',
};

const CHARACTER_SCORING_OVERRIDES: Readonly<Record<string, CharacterScoringOverride>> = {
  // HP scalers
  baizhi: { scalingStat: 'HP', archetype: 'support-healer' },
  cartethyia: { scalingStat: 'HP', archetype: 'dps' },
  jingran: { scalingStat: 'HP', archetype: 'dps' },
  lily: { scalingStat: 'HP', archetype: 'support-healer' },
  shorekeeper: {
    scalingStat: 'HP',
    archetype: 'support-healer',
    extraOptimal4Cost: ['Crit DMG'],
    weightOverrides: { 'Crit DMG': 0.65, 'Crit Rate': 0.25 },
  },
  suisui: { scalingStat: 'HP', archetype: 'support-healer' },

  // DEF scalers
  mornye: { scalingStat: 'DEF', archetype: 'support-healer' },
  taoqi: { scalingStat: 'DEF', archetype: 'dps', energyHungry: 0.75 },
  yuanwu: { scalingStat: 'DEF', archetype: 'dps' },

  // Pure ATK Support & Healers
  verina: { scalingStat: 'ATK', archetype: 'support-healer' },
  buling: { scalingStat: 'ATK', archetype: 'support-healer' },
  youhu: { scalingStat: 'ATK', archetype: 'support-healer' },

  // Hybrid Support/Healer + Damage kits
  brant: {
    scalingStat: 'ATK',
    archetype: 'dps',
    energyHungry: 0.85,
    extraOptimal3Cost: ['Energy Regen'],
    extraAcceptable4Cost: ['Healing Bonus'],
  },
  cantarella: { scalingStat: 'ATK', archetype: 'dps', energyHungry: 0.75, extraAcceptable4Cost: ['Healing Bonus'] },
  chisa: { scalingStat: 'ATK', archetype: 'dps', energyHungry: 0.75, extraAcceptable4Cost: ['Healing Bonus'] },
  iuno: { scalingStat: 'ATK', archetype: 'dps', energyHungry: 0.75, extraAcceptable4Cost: ['Healing Bonus'] },
  jianxin: {
    scalingStat: 'ATK',
    archetype: 'support-healer',
    extraOptimal4Cost: ['Crit Rate', 'Crit DMG'],
    weightOverrides: {
      'Energy Regen': 0.9,
      'ATK%': 0.9,
      'Crit Rate': 0.65,
      'Crit DMG': 0.65,
      'Heavy Attack DMG Bonus': 0.45,
      ATK: 0.3,
    },
  },

  // Energy-hungry / Concerto Efficiency Sub-DPS & supports
  aalto: { energyHungry: 0.75, weightOverrides: { 'Basic Attack DMG Bonus': 0.6 } },
  ciaccona: { energyHungry: 0.75, weightOverrides: { 'Resonance Liberation DMG Bonus': 0.55 } },
  lumi: { energyHungry: 0.75 },
  lynae: { energyHungry: 0.75 },
  mortefi: { energyHungry: 0.75, weightOverrides: { 'Resonance Liberation DMG Bonus': 0.65 } },
  roccia: { energyHungry: 0.75 },
  sanhua: { energyHungry: 0.8, weightOverrides: { 'Resonance Liberation DMG Bonus': 0.55, 'Resonance Skill DMG Bonus': 0.55 } },
  sigrika: { energyHungry: 0.75 },
  yangyang: { energyHungry: 0.8, weightOverrides: { 'Resonance Liberation DMG Bonus': 0.6 } },
  yinlin: { energyHungry: 0.75, weightOverrides: { 'Resonance Skill DMG Bonus': 0.65 } },
  zhezhi: { energyHungry: 0.75 },
  'rover-m-spectro': { energyHungry: 0.75, weightOverrides: { 'Resonance Skill DMG Bonus': 0.6, 'Resonance Liberation DMG Bonus': 0.6 } },
  'rover-f-spectro': { energyHungry: 0.75, weightOverrides: { 'Resonance Skill DMG Bonus': 0.6, 'Resonance Liberation DMG Bonus': 0.6 } },
};

/** Normalizes reference role strings into canonical IDs while excluding Outro amplification/buff roles from personal DMG types. */
export function normalizeCombatRoleId(role: string): CombatRoleId {
  const normalized = role.trim().toLowerCase().replace(/\s+/g, ' ');
  if (normalized.includes('amplification') || normalized.includes('buff')) return 'other';
  if (normalized === 'main damage dealer' || normalized.includes('main damage') || normalized.includes('main dps')) {
    return 'main-damage-dealer';
  }
  if (normalized.includes('sub-dps') || normalized.includes('sub dps')) return 'sub-dps';
  if (normalized.includes('support and healer') || normalized.includes('healer')) return 'support-and-healer';
  if (normalized === 'basic attack dmg' || normalized === 'basic attack damage') return 'basic-attack-damage';
  if (normalized === 'heavy attack dmg' || normalized === 'heavy attack damage') return 'heavy-attack-damage';
  if (normalized === 'resonance skill dmg' || normalized === 'resonance skill damage') return 'resonance-skill-damage';
  if (normalized === 'resonance liberation dmg' || normalized === 'resonance liberation damage') return 'resonance-liberation-damage';
  if (normalized.includes('concerto efficiency')) return 'concerto-efficiency';
  if (normalized.includes('energy regeneration')) return 'resonance-energy-regeneration';
  if (normalized.includes('def-scaling') || normalized.includes('def scaling')) return 'def-scaling';
  if (normalized.includes('coordinated attack')) return 'coordinated-attack';
  if (normalized.includes('echo skill')) return 'echo-skill-damage';
  if (normalized.includes('shield')) return 'shield';
  return 'other';
}

function isCharacterContext(target: CharacterScoringContext | StatWeights): target is CharacterScoringContext {
  if (!target || typeof target !== 'object') return false;
  return (
    'id' in target ||
    'element' in target ||
    'roles' in target ||
    'reference' in target ||
    'weights' in target ||
    'scalingStat' in target ||
    'archetype' in target ||
    'mainStat1' in target ||
    'mainStat3' in target ||
    'mainStat4' in target
  );
}

function uniqueStats(stats: readonly (StatType | undefined)[]): StatType[] {
  const seen = new Set<StatType>();
  const result: StatType[] = [];
  for (const stat of stats) {
    if (stat && !seen.has(stat)) {
      seen.add(stat);
      result.push(stat);
    }
  }
  return result;
}

function buildProfileFromWeights(
  rawWeights: StatWeights,
  meta: Pick<
    ScoringProfile,
    | 'source'
    | 'archetype'
    | 'scalingStat'
    | 'element'
    | 'roleIds'
    | 'hasSupportHealerRole'
    | 'extraOptimal4Cost'
    | 'extraAcceptable4Cost'
    | 'extraOptimal3Cost'
    | 'extraAcceptable3Cost'
  >,
): ScoringProfile {
  const weights: ScoringProfile['weights'] = {};
  const issues: string[] = [];
  for (const [type, weight] of Object.entries(rawWeights)) {
    if (weight === undefined) continue;
    if (typeof weight !== 'number' || !Number.isFinite(weight) || weight < 0) {
      issues.push(`Invalid supplied weight: ${type}`);
    } else if (isSubstatType(type)) {
      weights[type] = weight;
    }
  }
  const idealTypes = substatTypes
    .filter(type => (weights[type] ?? 0) > 0)
    .sort((a, b) => weights[b]! - weights[a]!)
    .slice(0, echoSubstatSlots);
  const denominator = idealTypes.reduce((sum, type) => sum + weights[type]!, 0);
  if (!Number.isFinite(denominator)) issues.push('Ideal denominator overflow');
  if (denominator > Number.MAX_VALUE / buildEchoSlots) {
    issues.push('Weight scale exceeds safe five-slot aggregation');
  }
  return {
    available: issues.length === 0 && denominator > 0,
    weights,
    idealTypes,
    denominator: Number.isFinite(denominator) && denominator <= Number.MAX_VALUE / buildEchoSlots ? denominator : 0,
    unassignedTypes: substatTypes.filter(type => (weights[type] ?? 0) <= 0),
    issues,
    ...meta,
  };
}

/** Direct-weight scoring profile (top 5 unique substat weights, no max-roll multiplication). */
export function scoringProfile(rawWeights: StatWeights): ScoringProfile {
  return buildProfileFromWeights(rawWeights, { source: 'supplied-weights', roleIds: [] });
}

function inferScalingStat(
  character: CharacterScoringContext,
  roleIds: readonly CombatRoleId[],
  override?: CharacterScoringOverride,
): ScalingStat {
  if (character.scalingStat) return character.scalingStat;
  if (override?.scalingStat) return override.scalingStat;
  if (roleIds.includes('def-scaling')) return 'DEF';
  if (character.mainStat1?.includes('HP%')) return 'HP';
  if (character.mainStat1?.includes('DEF%')) return 'DEF';
  if (character.mainStat1?.includes('ATK%')) return 'ATK';
  const weights = character.weights;
  if (weights) {
    if ((weights['HP%'] ?? 0) > 0 && !(weights['ATK%'] ?? 0)) return 'HP';
    if ((weights['DEF%'] ?? 0) > 0 && !(weights['ATK%'] ?? 0)) return 'DEF';
  }
  return 'ATK';
}

/** Derives a character's complete substat weight and main-stat profile from roles, attribute, scaling stat, and kit overrides. */
export function resolveCharacterScoringProfile(character: CharacterScoringContext): ScoringProfile {
  const rawRoles = character.roles ?? character.reference?.roles ?? [];
  const roleIds = rawRoles.map(normalizeCombatRoleId);
  const override = character.id ? CHARACTER_SCORING_OVERRIDES[character.id] : undefined;

  // Unresolved Rover base records (mainStat1: '-') and upcoming TBD kits (mainStat1: 'TBD', weights: {}, no roles) remain unavailable.
  const hasRealMainStat1 = Boolean(character.mainStat1 && character.mainStat1 !== '-' && character.mainStat1.toUpperCase() !== 'TBD');
  const hasAnyIdentity = Boolean(
    rawRoles.length > 0 ||
    override ||
    character.scalingStat ||
    character.archetype ||
    hasRealMainStat1 ||
    (character.element && character.element.toUpperCase() !== 'TBD' && character.weights && Object.keys(character.weights).length > 0),
  );
  if (!hasAnyIdentity) {
    return scoringProfile(character.weights ?? {});
  }

  const scalingStat = inferScalingStat(character, roleIds, override);
  const dmgTypeRoles = roleIds.filter(role => role in DMG_ROLE_SUBSTATS);
  const hasExplicitDpsRole = roleIds.includes('main-damage-dealer') || roleIds.includes('sub-dps');
  const hasDamageRole = hasExplicitDpsRole || dmgTypeRoles.length > 0;
  const hasSupportHealerRole =
    roleIds.includes('support-and-healer') ||
    (character.mainStat4?.toLowerCase().includes('healing bonus') ?? false);

  const archetype: RoleArchetype =
    character.archetype ??
    override?.archetype ??
    (hasSupportHealerRole && !hasDamageRole ? 'support-healer' : 'dps');

  const { pct: pctStat, flat: flatStat } = SCALING_STAT_KEYS[scalingStat];
  const derived: Partial<Record<SubstatType, number>> = {};

  if (archetype === 'support-healer') {
    derived['Energy Regen'] = 1.0;
    derived[pctStat] = 0.9;
    derived[flatStat] = 0.35;
    derived['Crit Rate'] = 0.25;
    derived['Crit DMG'] = 0.25;
  } else {
    derived['Crit Rate'] = 1.0;
    derived['Crit DMG'] = 1.0;
    derived[pctStat] = 0.75;
    derived['Energy Regen'] = hasSupportHealerRole ? 0.75 : 0.55;
    derived[flatStat] = 0.25;
  }

  for (const role of dmgTypeRoles) {
    const stat = DMG_ROLE_SUBSTATS[role];
    if (stat) derived[stat] = Math.max(derived[stat] ?? 0, 0.65);
  }

  if (roleIds.includes('concerto-efficiency') || roleIds.includes('resonance-energy-regeneration')) {
    derived['Energy Regen'] = Math.max(derived['Energy Regen'] ?? 0, 0.8);
  }
  if (override?.energyHungry !== undefined) {
    derived['Energy Regen'] = Math.max(derived['Energy Regen'] ?? 0, override.energyHungry);
  }
  if (archetype === 'dps' && character.mainStat3?.toLowerCase().includes('energy regen')) {
    derived['Energy Regen'] = Math.max(derived['Energy Regen'] ?? 0, 0.75);
  }

  if (override?.weightOverrides) {
    for (const [stat, weight] of Object.entries(override.weightOverrides) as [SubstatType, number][]) {
      derived[stat] = weight;
    }
  }

  return buildProfileFromWeights(derived, {
    source: 'role-driven',
    archetype,
    scalingStat,
    element: character.element,
    roleIds,
    hasSupportHealerRole,
    extraOptimal4Cost: override?.extraOptimal4Cost,
    extraAcceptable4Cost: override?.extraAcceptable4Cost,
    extraOptimal3Cost: override?.extraOptimal3Cost,
    extraAcceptable3Cost: override?.extraAcceptable3Cost,
  });
}

function resolveProfile(target: CharacterScoringContext | StatWeights): ScoringProfile {
  return isCharacterContext(target) ? resolveCharacterScoringProfile(target) : scoringProfile(target);
}

/** Evaluates an Echo's Main Stat fit (Optimal / Acceptable / Mismatch) by cost, role archetype, attribute, and scaling stat. */
export function evaluateMainStat(
  echo: Pick<Echo, 'cost' | 'mainStat'> | undefined,
  profile: ScoringProfile,
): MainStatEvaluation | null {
  if (!echo || profile.source !== 'role-driven' || !profile.available || !profile.archetype || !profile.scalingStat) {
    return null;
  }

  const { cost, mainStat } = echo;
  const archetype = profile.archetype;
  const scalingStat = profile.scalingStat;
  const { pct: pctStat } = SCALING_STAT_KEYS[scalingStat];
  const elementDmgStat = profile.element ? ELEMENT_DMG_STAT[profile.element] : undefined;

  let expectedOptimal: StatType[] = [];
  let expectedAcceptable: StatType[] = [];
  let acceptableMultiplier = 0.75;

  if (cost === 4) {
    if (archetype === 'support-healer') {
      expectedOptimal = uniqueStats(['Healing Bonus', pctStat, ...(profile.extraOptimal4Cost ?? [])]);
      expectedAcceptable = uniqueStats(['Crit Rate', ...(profile.extraAcceptable4Cost ?? [])]).filter(
        stat => !expectedOptimal.includes(stat),
      );
      acceptableMultiplier = 0.75;
    } else {
      expectedOptimal = uniqueStats(['Crit Rate', 'Crit DMG', ...(profile.extraOptimal4Cost ?? [])]);
      expectedAcceptable = uniqueStats([
        pctStat,
        profile.hasSupportHealerRole ? 'Healing Bonus' : undefined,
        ...(profile.extraAcceptable4Cost ?? []),
      ]).filter(stat => !expectedOptimal.includes(stat));
      acceptableMultiplier = 0.75;
    }
  } else if (cost === 3) {
    if (archetype === 'support-healer') {
      expectedOptimal = uniqueStats(['Energy Regen', pctStat, ...(profile.extraOptimal3Cost ?? [])]);
      expectedAcceptable = uniqueStats([elementDmgStat, ...(profile.extraAcceptable3Cost ?? [])]).filter(
        stat => !expectedOptimal.includes(stat),
      );
      acceptableMultiplier = 0.8;
    } else {
      expectedOptimal = uniqueStats([elementDmgStat, ...(profile.extraOptimal3Cost ?? [])]);
      expectedAcceptable = uniqueStats([pctStat, 'Energy Regen', ...(profile.extraAcceptable3Cost ?? [])]).filter(
        stat => !expectedOptimal.includes(stat),
      );
      acceptableMultiplier = 0.85;
    }
  } else {
    expectedOptimal = [pctStat];
    expectedAcceptable = [];
    acceptableMultiplier = 0.75;
  }

  if (!mainStat) {
    return {
      cost,
      mainStat: undefined,
      fit: 'unknown',
      label: 'Unknown',
      multiplier: 1,
      expectedOptimal,
      expectedAcceptable,
      reason: `Main stat not recorded (expected ${expectedOptimal.join(' or ')}).`,
    };
  }

  const roleDesc = archetype === 'support-healer' ? 'Support & Healer' : 'DPS / Sub-DPS';
  if (expectedOptimal.includes(mainStat)) {
    return {
      cost,
      mainStat,
      fit: 'optimal',
      label: 'Optimal',
      multiplier: 1.0,
      expectedOptimal,
      expectedAcceptable,
      reason: `${mainStat} is Optimal on ${cost}-Cost for ${roleDesc}.`,
    };
  }

  if (expectedAcceptable.includes(mainStat)) {
    return {
      cost,
      mainStat,
      fit: 'acceptable',
      label: 'Acceptable',
      multiplier: acceptableMultiplier,
      expectedOptimal,
      expectedAcceptable,
      reason: `${mainStat} is Acceptable on ${cost}-Cost (${Math.round(acceptableMultiplier * 100)}% multiplier; Optimal: ${expectedOptimal.join(' / ')}).`,
    };
  }

  return {
    cost,
    mainStat,
    fit: 'mismatch',
    label: 'Mismatch',
    multiplier: 0.45,
    expectedOptimal,
    expectedAcceptable,
    reason: `${mainStat} is a Mismatch on ${cost}-Cost (45% multiplier; expected ${expectedOptimal.join(' or ')}).`,
  };
}

function secondaryScore(echo: Echo | undefined, weights: StatWeights | undefined): number | null {
  if (!echo) return 0;
  const secondary = secondaryMainStat(echo);
  if (secondary?.type !== 'ATK') return 0;
  const weight = weights?.ATK ?? 0;
  const result = secondary.value * weight;
  return Number.isFinite(result) && secondary.value >= 0 && Number.isFinite(weight) && weight >= 0 ? result : null;
}

export function scoreEchoSubstats(
  echo: Echo | undefined,
  target: CharacterScoringContext | StatWeights,
): EchoSubstatScore {
  const profile = resolveProfile(target);
  const rawSupply = isCharacterContext(target) ? target.weights : target;
  const stats = echo?.subStats ?? [];
  const occurrences = new Map<string, number>();
  for (const stat of stats) {
    if (stat?.type) occurrences.set(stat.type, (occurrences.get(stat.type) ?? 0) + 1);
  }

  const rows: SubstatScoreRow[] = Array.from({ length: Math.max(echoSubstatSlots, stats.length) }, (_, index) => {
    const stat = stats[index];
    const base = {
      index,
      type: stat?.type,
      value: stat?.value,
      quality: null,
      normalizedRoll: null,
      rawWeight: null,
      weight: null,
      contribution: null,
      contributing: false,
      valid: false,
    };
    if (!stat || stat.value === undefined) return { ...base, issues: ['Unknown / unrecorded substat'] };
    const issues: string[] = [];
    if (index >= echoSubstatSlots) issues.push('Extra row beyond five slots');
    if ((occurrences.get(stat.type) ?? 0) > 1) issues.push('Duplicate type; all copies excluded');
    if (!isSubstatType(stat.type)) return { ...base, issues: [...issues, 'Not an eligible substat type'] };
    const type = stat.type;
    issues.push(...substatValueIssues(type, stat.value));
    const weight = profile.weights[type] ?? null;
    const rawWeight = weight;
    if (issues.length) return { ...base, rawWeight, weight, issues };
    const normalizedRoll = Math.min(stat.value / substatRanges[type].maximum, 1);
    const tierInfo = getSubstatRollTier(type, stat.value);
    const contribution = profile.available && weight !== null ? normalizedRoll * weight : null;
    const contributing = Boolean(profile.available && weight !== null && weight > 0);
    return {
      ...base,
      valid: true,
      normalizedRoll,
      ceilingPercent: tierInfo?.ceilingPercent ?? null,
      rollTier: tierInfo?.label ?? null,
      rawWeight,
      weight,
      quality: rollQuality(type, stat.value),
      contribution,
      contributing,
      issues,
    };
  });

  const numerator = rows.reduce((sum, row) => sum + (row.contribution ?? 0), 0);
  const knownCount = rows.filter(row => row.valid).length;
  const invalid = rows.some(row => row.issues.some(issue => issue !== 'Unknown / unrecorded substat'));
  const substatScore = profile.available ? 100 * (numerator / profile.denominator) : null;
  const mainStat = evaluateMainStat(echo, profile);
  const mainStatMultiplier = mainStat ? mainStat.multiplier : 1;
  const score = substatScore !== null ? substatScore * mainStatMultiplier : null;
  const contributingStats = rows
    .filter((row): row is SubstatScoreRow & { type: SubstatType } => row.contributing && typeof row.type === 'string' && isSubstatType(row.type))
    .map(row => row.type);

  return {
    version: scoringVersion,
    profile,
    rows,
    numerator,
    denominator: profile.denominator,
    knownCount,
    substatScore,
    mainStat,
    mainStatMultiplier,
    score,
    contributingStats,
    status: !profile.available ? 'unavailable' : invalid ? 'invalid' : knownCount < echoSubstatSlots ? 'partial' : 'complete',
    legacySecondaryScore: secondaryScore(echo, rawSupply),
  };
}

export const scoreEcho = scoreEchoSubstats;

export const scoreNumber = (value: number | null | undefined, digits = 2): string =>
  value === null || value === undefined || !Number.isFinite(value) ? 'Unavailable' : value.toFixed(digits);

export function scoreLabel(score: Pick<EchoSubstatScore, 'score' | 'status'>): string {
  if (score.score === null) return 'Scoring unavailable';
  const value = `${scoreNumber(score.score)}%`;
  return score.status === 'complete' ? value : `${value} · Partial${score.status === 'invalid' ? ' / invalid' : ''}`;
}

/** Five full denominators, including missing/empty Echoes; never average only detected slots. */
export function scoreBuildSubstats(
  echoes: readonly Echo[],
  target: CharacterScoringContext | StatWeights,
): BuildSubstatScore {
  const slots = Array.from({ length: buildEchoSlots }, (_, i) => scoreEchoSubstats(echoes[i], target));
  const profile = slots[0].profile;
  const numerator = slots.reduce((sum, echo) => sum + echo.numerator, 0);
  const denominator = profile.denominator * buildEchoSlots;
  const secondary = slots.map(echo => echo.legacySecondaryScore);
  const secondaryTotal = secondary.reduce<number>((sum, value) => sum + (value ?? 0), 0);
  const substatScore = profile.available
    ? slots.reduce((sum, echo) => sum + (echo.substatScore ?? 0), 0) / buildEchoSlots
    : null;
  const score = profile.available
    ? slots.reduce((sum, echo) => sum + (echo.score ?? 0), 0) / buildEchoSlots
    : null;

  return {
    version: scoringVersion,
    profile,
    echoes: slots,
    numerator,
    denominator,
    knownCount: slots.reduce((sum, echo) => sum + echo.knownCount, 0),
    substatScore,
    score,
    status: !profile.available
      ? 'unavailable'
      : echoes.length > buildEchoSlots || slots.some(echo => echo.status === 'invalid')
        ? 'invalid'
        : slots.some(echo => echo.status !== 'complete')
          ? 'partial'
          : 'complete',
    legacySecondaryScore: secondary.some(value => value === null) || !Number.isFinite(secondaryTotal) ? null : secondaryTotal,
  };
}

export const scoreBuild = scoreBuildSubstats;

/** Numeric compatibility entry points; UI/import/restored builds all use this derivation. */
export const calculateEchoScore = (echo: Echo, target: CharacterScoringContext | StatWeights): number | null =>
  scoreEchoSubstats(echo, target).score;

export const calculateBuildScore = (echoes: Echo[], target: CharacterScoringContext | StatWeights): number | null =>
  scoreBuildSubstats(echoes, target).score;

export function getActiveSonataSets(echoes: Echo[]): { setId: string; pieces: number }[] {
  const counts: Record<string, number> = {};
  for (const echo of echoes) if (echo.setId) counts[echo.setId] = (counts[echo.setId] ?? 0) + 1;
  return Object.entries(counts)
    .filter(([, count]) => count >= 2)
    .map(([setId, pieces]) => ({ setId, pieces }));
}

export interface ScoreTier {
  label: ScoreGrade | 'Unavailable';
  color: string;
  icon: string;
}

export const scoreTierThresholds = [
  { threshold: 86, label: 'SSS' as ScoreGrade, color: 'text-yellow-400', icon: 'S_triple.png' },
  { threshold: 76, label: 'SS' as ScoreGrade, color: 'text-amber-300', icon: 'S_double.png' },
  { threshold: 66, label: 'S' as ScoreGrade, color: 'text-yellow-300', icon: 'S_single.png' },
  { threshold: 55, label: 'A' as ScoreGrade, color: 'text-purple-400', icon: 'A.png' },
] as const;

export const buildGradeThresholds = [
  { threshold: 88, label: 'SSS' as ScoreGrade, color: 'text-yellow-400', icon: 'S_triple.png' },
  { threshold: 80, label: 'SS' as ScoreGrade, color: 'text-amber-300', icon: 'S_double.png' },
  { threshold: 71, label: 'S' as ScoreGrade, color: 'text-yellow-300', icon: 'S_single.png' },
  { threshold: 60, label: 'A' as ScoreGrade, color: 'text-purple-400', icon: 'A.png' },
] as const;

const FLOOR_B_TIER: ScoreTier = { label: 'B', color: 'text-blue-400', icon: 'B.png' };
const UNAVAILABLE_TIER: ScoreTier = { label: 'Unavailable', color: 'text-slate-400', icon: 'dash.png' };

export function getScoreTier(
  score: number | null,
  mainStatFit?: MainStatFit,
): ScoreTier {
  if (score === null || !Number.isFinite(score)) {
    return UNAVAILABLE_TIER;
  }
  const tier: ScoreTier = scoreTierThresholds.find(entry => score >= entry.threshold) ?? FLOOR_B_TIER;
  if (mainStatFit === 'mismatch' && tier.label !== 'B') {
    return FLOOR_B_TIER;
  }
  return tier;
}

export function getBuildGradeTier(score: number | null): ScoreTier {
  if (score === null || !Number.isFinite(score)) {
    return UNAVAILABLE_TIER;
  }
  return buildGradeThresholds.find(entry => score >= entry.threshold) ?? FLOOR_B_TIER;
}
