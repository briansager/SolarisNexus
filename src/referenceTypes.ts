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
export type WeaponCheckpoint = Checkpoint & (
  | { readonly critRatePercent: PercentPoints; readonly critDmgPercent?: never }
  | { readonly critDmgPercent: PercentPoints; readonly critRatePercent?: never }
);
export const checkpointSecondary = (row: WeaponCheckpoint) => row.critDmgPercent !== undefined
  ? { label: 'Crit. DMG', value: row.critDmgPercent }
  : { label: 'Crit. Rate', value: row.critRatePercent };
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
export type DamageClassification = 'Resonance Skill DMG' | 'Resonance Liberation DMG' | 'Tune Rupture DMG' | 'Heavy Attack DMG' | 'Echo Skill DMG' | 'Basic Attack DMG' | 'Spectro Frazzle DMG';
export interface ReferenceAction {
  readonly name: string;
  readonly form?: 'Answering' | 'Illumining' | 'Aemeath' | 'Mech' | 'Threshold State' | 'Demon Hypostasis';
  readonly state?: 'Mechanism Dominion' | 'Sworn Allegiance';
  readonly mode?: 'Unison' | 'Electro Flare' | 'Tune Rupture' | 'Fusion Burst';
  readonly scalingBase?: 'Tune AMP';
  readonly sourceNotes?: readonly string[];
  /** Absent means not explicitly established by supplied wording. Never infer from track. */
  readonly damageClassification?: DamageClassification;
  /** Literal supplied multi-hit expressions; display only, never eval. */
  readonly level1?: string;
  readonly level10?: string;
  readonly fixedScaling?: string;
  readonly cooldownSeconds?: number;
  readonly staminaCost?: number;
  readonly staminaPerSecond?: number;
  readonly energyCost?: number;
  readonly concertoGain?: number;
  readonly fixedDamage?: { readonly amount: number; readonly element: 'Fusion'; readonly receivesDamageBuffs: false };
}
export interface ReferenceSkill {
  readonly id: string;
  readonly category: 'Basic Attack' | 'Resonance Skill' | 'Resonance Liberation' | 'Forte Circuit' | 'Intro Skill' | 'Outro Skill' | 'Inherent Skill' | 'Tune Break';
  readonly name: string;
  readonly actions: readonly ReferenceAction[];
  readonly descriptions: readonly string[];
  /** Supplied skills with no asserted in-game tree position remain in details. */
  readonly treeVisibility?: 'details-only';
}
export interface ReferenceMode {
  readonly id: 'Unison' | 'Electro Flare' | 'Tune Rupture' | 'Fusion Burst';
  readonly descriptions: readonly string[];
}
export type SkillTreeNode =
  | { readonly id: string; readonly category: ReferenceSkill['category']; readonly position: 'upper' | 'lower'; readonly kind: 'inherent'; readonly skillId: string }
  | {
      readonly id: string;
      readonly category: ReferenceSkill['category'];
      readonly position: 'upper' | 'lower';
      readonly kind: 'stat';
      readonly suppliedSymbol?: 'star' | 'crossed-swords';
      readonly statType?: string;
      readonly label?: string;
      readonly value?: number;
    };
export interface ResonanceChainNode {
  readonly sequence: 1 | 2 | 3 | 4 | 5 | 6;
  readonly id: string;
  readonly name: string;
  readonly descriptions: readonly string[];
  readonly unresolved?: readonly string[];
  readonly replacesSkillId?: string;
  readonly replacementDescriptions?: readonly string[];
  readonly actions?: readonly ReferenceAction[];
}
export interface CharacterReference {
  readonly nodes?: readonly SkillTreeNode[];
  readonly chain?: readonly ResonanceChainNode[];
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
  readonly allAttributeDmgBonusPercent?: PercentPoints;
  readonly atkBonusPercent?: PercentPoints;
  readonly heavyAttackDmgBonusPercent?: PercentPoints;
  readonly heavyAttackDefIgnoredPerStackPercent?: PercentPoints;
  readonly heavyAttackDmgAmplificationCapPercent?: PercentPoints;
  readonly echoSkillDmgAmplificationCapPercent?: PercentPoints;
  readonly resonanceSkillDmgAmplificationPercent?: PercentPoints;
  readonly electroResIgnoredPercent?: PercentPoints;
  readonly electroFlareDmgTakenAmplificationPercent?: PercentPoints;
  readonly defIgnoredPercent?: PercentPoints;
  readonly fusionResIgnoredPercent?: PercentPoints;
}
export interface PassiveEffect {
  readonly parameter: Exclude<keyof PassiveRank, 'rank'>;
  readonly kind: 'attribute-dmg-bonus' | 'atk-bonus' | 'damage-bonus' | 'damage-amplification' | 'resistance-ignored' | 'defense-ignored' | 'damage-taken-amplification';
  readonly description: string;
  readonly trigger: string;
  readonly recipient: string;
  readonly durationSeconds?: number;
  readonly triggerIntervalSeconds?: number;
  readonly maxStacks?: number;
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
