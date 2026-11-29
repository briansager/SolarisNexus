/** All numeric percentages are percentage points: 12 means 12%, never 0.12. */
export type PercentPoints = number;
export interface Provenance {
  readonly source: string;
  readonly verification: 'user-supplied';
  readonly unresolved: readonly string[];
}
export interface Checkpoint {
  readonly level: number;
  readonly ascension: number;
  readonly levelCap: number;
  readonly baseAtk: number;
}
export interface CharacterCheckpoint extends Checkpoint {
  readonly baseHp: number;
  readonly baseDef: number;
}
export interface WeaponCheckpoint extends Checkpoint {
  readonly critRatePercent: PercentPoints;
}
export interface UpgradeCost {
  readonly from: number;
  readonly to: number;
  readonly shellCredit: number;
  readonly materials: Readonly<Record<string, number>>;
}
export interface MaterialTotals {
  readonly shellCredit: number;
  readonly materials: Readonly<Record<string, number>>;
}
export function totalUpgradeCosts(costs: readonly UpgradeCost[]): MaterialTotals {
  const materials: Record<string, number> = {};
  let shellCredit = 0;
  for (const cost of costs) {
    shellCredit += cost.shellCredit;
    for (const [name, count] of Object.entries(cost.materials)) materials[name] = (materials[name] ?? 0) + count;
  }
  return { shellCredit, materials };
}
export type DamageClassification = 'Resonance Skill DMG';
export interface ReferenceAction {
  readonly name: string;
  readonly form?: 'Answering' | 'Illumining';
  readonly state?: 'Mechanism Dominion';
  readonly mode?: 'Unison' | 'Electro Flare';
  /** Absent means not explicitly established by supplied wording. Never infer from track. */
  readonly damageClassification?: DamageClassification;
  /** Literal supplied multi-hit expressions; display only, never eval. */
  readonly level1?: string;
  readonly level10?: string;
  readonly fixedScaling?: string;
  readonly cooldownSeconds?: number;
}
export interface ReferenceSkill {
  readonly id: string;
  readonly category: 'Basic Attack' | 'Resonance Skill' | 'Resonance Liberation' | 'Forte Circuit' | 'Intro Skill' | 'Outro Skill' | 'Inherent Skill';
  readonly name: string;
  readonly actions: readonly ReferenceAction[];
  readonly descriptions: readonly string[];
}
export interface ReferenceMode {
  readonly id: 'Unison' | 'Electro Flare';
  readonly descriptions: readonly string[];
}
export interface CharacterReference {
  readonly provenance: Provenance;
  readonly title: string;
  readonly roles: readonly string[];
  readonly recommendedWeaponId: string;
  readonly checkpoints: readonly CharacterCheckpoint[];
  readonly ascensionCosts: readonly UpgradeCost[];
  readonly suppliedAscensionTotals: MaterialTotals;
  readonly mechanics: readonly string[];
  readonly modes: readonly ReferenceMode[];
  readonly skills: readonly ReferenceSkill[];
}
export interface PassiveRank {
  readonly rank: 1 | 2 | 3 | 4 | 5;
  readonly allAttributeDmgBonusPercent: PercentPoints;
  readonly resonanceSkillDmgAmplificationPercent: PercentPoints;
  readonly electroResIgnoredPercent: PercentPoints;
  readonly electroFlareDmgTakenAmplificationPercent: PercentPoints;
}
export interface PassiveEffect {
  readonly parameter: Exclude<keyof PassiveRank, 'rank'>;
  readonly kind: 'attribute-dmg-bonus' | 'damage-amplification' | 'resistance-ignored' | 'damage-taken-amplification';
  readonly description: string;
  readonly trigger: string;
  readonly recipient: string;
  readonly durationSeconds?: number;
  readonly triggerIntervalSeconds?: number;
}
export interface WeaponReference {
  readonly provenance: Provenance;
  readonly checkpoints: readonly WeaponCheckpoint[];
  readonly passive: {
    readonly name: string;
    readonly description: string;
    readonly ranks: readonly PassiveRank[];
    readonly effects: readonly PassiveEffect[];
    readonly rankUpgradeCosts: readonly UpgradeCost[];
  };
  readonly acquisition: string;
  readonly releaseDate: string;
  readonly associatedCharacterId: string;
  readonly recommendation: string;
  readonly ascensionCosts: readonly UpgradeCost[];
  readonly suppliedAscensionTotals: MaterialTotals;
}
