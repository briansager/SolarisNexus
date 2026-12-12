import { normalizeForteStatId } from '../iconAssets';
import type { ForteStatId } from '../iconAssets';
import type { CharacterReference, SkillTreeNode } from '../referenceTypes';

export interface ForteStatBonusMeta {
  readonly id: ForteStatId;
  readonly label: string;
  readonly shortLabel: string;
  readonly lowerValue: number;
  readonly upperValue: number;
  readonly glyph: string;
  readonly element?: 'Fusion' | 'Aero' | 'Glacio' | 'Electro' | 'Spectro' | 'Havoc';
}

export const FORTE_STAT_BONUS_META: Readonly<Record<ForteStatId, ForteStatBonusMeta>> = {
  'crit-rate': {
    id: 'crit-rate',
    label: 'Crit Rate',
    shortLabel: '+Crit Rate',
    lowerValue: 1.2,
    upperValue: 2.8,
    glyph: '✧',
  },
  'crit-dmg': {
    id: 'crit-dmg',
    label: 'Crit DMG',
    shortLabel: '+Crit DMG',
    lowerValue: 2.4,
    upperValue: 5.6,
    glyph: '✦',
  },
  atk: {
    id: 'atk',
    label: 'ATK',
    shortLabel: '+ATK',
    lowerValue: 1.8,
    upperValue: 4.2,
    glyph: '⚔︎',
  },
  hp: {
    id: 'hp',
    label: 'HP',
    shortLabel: '+HP',
    lowerValue: 1.8,
    upperValue: 4.2,
    glyph: '♥',
  },
  def: {
    id: 'def',
    label: 'DEF',
    shortLabel: '+DEF',
    lowerValue: 2.28,
    upperValue: 5.32,
    glyph: '⛨',
  },
  'healing-bonus': {
    id: 'healing-bonus',
    label: 'Healing Bonus',
    shortLabel: '+Heal',
    lowerValue: 1.8,
    upperValue: 4.2,
    glyph: '✚',
  },
  'energy-regen': {
    id: 'energy-regen',
    label: 'Energy Regen',
    shortLabel: '+ER',
    lowerValue: 1.8,
    upperValue: 4.2,
    glyph: '⚡',
  },
  'fusion-dmg-bonus': {
    id: 'fusion-dmg-bonus',
    label: 'Fusion DMG Bonus',
    shortLabel: '+Fusion DMG',
    lowerValue: 1.8,
    upperValue: 4.2,
    glyph: '✧',
    element: 'Fusion',
  },
  'aero-dmg-bonus': {
    id: 'aero-dmg-bonus',
    label: 'Aero DMG Bonus',
    shortLabel: '+Aero DMG',
    lowerValue: 1.8,
    upperValue: 4.2,
    glyph: '✧',
    element: 'Aero',
  },
  'glacio-dmg-bonus': {
    id: 'glacio-dmg-bonus',
    label: 'Glacio DMG Bonus',
    shortLabel: '+Glacio DMG',
    lowerValue: 1.8,
    upperValue: 4.2,
    glyph: '✧',
    element: 'Glacio',
  },
  'electro-dmg-bonus': {
    id: 'electro-dmg-bonus',
    label: 'Electro DMG Bonus',
    shortLabel: '+Electro DMG',
    lowerValue: 1.8,
    upperValue: 4.2,
    glyph: '✧',
    element: 'Electro',
  },
  'spectro-dmg-bonus': {
    id: 'spectro-dmg-bonus',
    label: 'Spectro DMG Bonus',
    shortLabel: '+Spectro DMG',
    lowerValue: 1.8,
    upperValue: 4.2,
    glyph: '✧',
    element: 'Spectro',
  },
  'havoc-dmg-bonus': {
    id: 'havoc-dmg-bonus',
    label: 'Havoc DMG Bonus',
    shortLabel: '+Havoc DMG',
    lowerValue: 1.8,
    upperValue: 4.2,
    glyph: '✧',
    element: 'Havoc',
  },
};

export type ForteStatNode = Extract<SkillTreeNode, { kind: 'stat' }>;

export interface ResolvedForteStatNode {
  readonly id: string;
  readonly statId: ForteStatId | null;
  readonly position: 'upper' | 'lower';
  readonly shortLabel: string;
  readonly fullLabel: string;
  readonly value: number;
  readonly formattedValue: string;
  readonly glyph: string;
}

const round2 = (value: number): number => Math.round(value * 100) / 100;

export function formatFortePercent(value: number): string {
  const rounded = round2(value);
  return `+${Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toString()}%`;
}

export function getForteStatBonusMeta(statOrSymbol: string | null | undefined): ForteStatBonusMeta | undefined {
  const id = normalizeForteStatId(statOrSymbol);
  return id ? FORTE_STAT_BONUS_META[id] : undefined;
}

export function resolveForteStatNode(node: ForteStatNode): ResolvedForteStatNode {
  const statId = normalizeForteStatId(node.statType ?? node.suppliedSymbol);
  const meta = statId ? FORTE_STAT_BONUS_META[statId] : undefined;
  const value =
    typeof node.value === 'number' && Number.isFinite(node.value)
      ? node.value
      : meta
        ? node.position === 'upper'
          ? meta.upperValue
          : meta.lowerValue
        : 0;
  const shortLabel = node.label ?? meta?.shortLabel ?? '+Stat';
  const fullLabel = node.label ?? meta?.label ?? 'Stat Bonus';
  const glyph = meta?.glyph ?? (node.suppliedSymbol === 'star' ? '✧' : '⚔︎');

  return {
    id: node.id,
    statId,
    position: node.position,
    shortLabel,
    fullLabel,
    value,
    formattedValue: formatFortePercent(value),
    glyph,
  };
}

export function getForteStatNodes(reference?: Pick<CharacterReference, 'nodes'>): ForteStatNode[] {
  return (reference?.nodes ?? []).filter((node): node is ForteStatNode => node.kind === 'stat');
}

export function getForteStatNodeIds(reference?: Pick<CharacterReference, 'nodes'>): string[] {
  return getForteStatNodes(reference).map(node => node.id);
}

export interface ActiveForteStatBonuses {
  readonly critRate: number;
  readonly critDmg: number;
  readonly atkPct: number;
  readonly hpPct: number;
  readonly defPct: number;
  readonly healingBonus: number;
  readonly energyRegen: number;
  readonly elementDmgBonus: Readonly<Partial<Record<'Fusion' | 'Aero' | 'Glacio' | 'Electro' | 'Spectro' | 'Havoc', number>>>;
  readonly activeNodeCount: number;
  readonly totalNodeCount: number;
}

/** Sums only the currently toggled-on Forte stat-bonus nodes for a character. */
export function getActiveForteStatBonuses(
  reference?: Pick<CharacterReference, 'nodes'>,
  unlockedForteNodes?: Readonly<Record<string, boolean>>,
): ActiveForteStatBonuses {
  const statNodes = getForteStatNodes(reference);
  let critRate = 0;
  let critDmg = 0;
  let atkPct = 0;
  let hpPct = 0;
  let defPct = 0;
  let healingBonus = 0;
  let energyRegen = 0;
  let activeNodeCount = 0;
  const elementDmgBonus: Partial<Record<'Fusion' | 'Aero' | 'Glacio' | 'Electro' | 'Spectro' | 'Havoc', number>> = {};

  for (const node of statNodes) {
    if (!unlockedForteNodes?.[node.id]) continue;
    activeNodeCount++;
    const resolved = resolveForteStatNode(node);
    const { statId, value } = resolved;
    if (!statId || value <= 0) continue;

    switch (statId) {
      case 'crit-rate':
        critRate += value;
        break;
      case 'crit-dmg':
        critDmg += value;
        break;
      case 'atk':
        atkPct += value;
        break;
      case 'hp':
        hpPct += value;
        break;
      case 'def':
        defPct += value;
        break;
      case 'healing-bonus':
        healingBonus += value;
        break;
      case 'energy-regen':
        energyRegen += value;
        break;
      default: {
        const element = FORTE_STAT_BONUS_META[statId].element;
        if (element) {
          elementDmgBonus[element] = round2((elementDmgBonus[element] ?? 0) + value);
        }
        break;
      }
    }
  }

  return {
    critRate: round2(critRate),
    critDmg: round2(critDmg),
    atkPct: round2(atkPct),
    hpPct: round2(hpPct),
    defPct: round2(defPct),
    healingBonus: round2(healingBonus),
    energyRegen: round2(energyRegen),
    elementDmgBonus,
    activeNodeCount,
    totalNodeCount: statNodes.length,
  };
}
