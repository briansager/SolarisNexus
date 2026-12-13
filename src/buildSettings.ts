import { compatibleWeaponId } from './weaponSelection';
import type { WeaponType } from './weaponData';
import type { CharacterReference, ReferenceAction, WeaponReference } from './referenceTypes';

/** Stable upgrade tracks, independent of character-specific skill names. */
export const skillTracks = [
  { id: 'basic-attack', label: 'Normal Attack', category: 'Basic Attack' },
  { id: 'resonance-skill', label: 'Resonance Skill', category: 'Resonance Skill' },
  { id: 'forte-circuit', label: 'Forte Circuit', category: 'Forte Circuit' },
  { id: 'resonance-liberation', label: 'Resonance Liberation', category: 'Resonance Liberation' },
  { id: 'intro-skill', label: 'Intro Skill', category: 'Intro Skill' },
] as const;
export type SkillTrackId = typeof skillTracks[number]['id'];
export type SkillLevels = Readonly<Record<SkillTrackId, number>>;
export type UnlockedForteNodes = Readonly<Record<string, boolean>>;
export interface BuildSettings {
  readonly chainLevels: Readonly<Record<string, number>>;
  readonly skillLevels: Readonly<Record<string, SkillLevels>>;
  readonly unlockedForteNodes: Readonly<Record<string, UnlockedForteNodes>>;
  readonly activeModes?: Readonly<Record<string, string>>;
  readonly weapon: { readonly weaponId: string; readonly rank: number | null } | null;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const validInteger = (value: unknown, max: number): number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= max ? value : 1;
const safeKey = (id: string): boolean => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
export const normalizeSkillLevel = (value: unknown) => validInteger(value, 10);
export const normalizeWeaponRank = (value: unknown) => validInteger(value, 5);

export function normalizeSkillLevels(value: unknown): SkillLevels {
  const record = isRecord(value) ? value : {};
  return Object.fromEntries(skillTracks.map(track => [track.id, normalizeSkillLevel(record[track.id])])) as Record<SkillTrackId, number>;
}

export function normalizeUnlockedForteNodes(value: unknown): UnlockedForteNodes {
  const record = isRecord(value) ? value : {};
  const result: Record<string, boolean> = Object.create(null);
  for (const [nodeId, active] of Object.entries(record)) {
    if (safeKey(nodeId) && typeof active === 'boolean') {
      result[nodeId] = active;
    }
  }
  return result;
}

/** Older builds can omit these fields. No persistence is introduced here. */
export function normalizeBuildSettings(value: unknown): BuildSettings {
  const record = isRecord(value) ? value : {};
  const skillLevels: Record<string, SkillLevels> = Object.create(null);
  if (isRecord(record.skillLevels)) {
    for (const [id, levels] of Object.entries(record.skillLevels)) {
      if (safeKey(id)) skillLevels[id] = normalizeSkillLevels(levels);
    }
  }
  const chainLevels: Record<string, number> = Object.create(null);
  if (isRecord(record.chainLevels)) for (const [id, level] of Object.entries(record.chainLevels)) {
    if (safeKey(id)) chainLevels[id] = normalizeChainLevel(level);
  }
  const unlockedForteNodes: Record<string, UnlockedForteNodes> = Object.create(null);
  if (isRecord(record.unlockedForteNodes)) {
    for (const [id, nodes] of Object.entries(record.unlockedForteNodes)) {
      if (safeKey(id)) unlockedForteNodes[id] = normalizeUnlockedForteNodes(nodes);
    }
  }
  const activeModes: Record<string, string> = Object.create(null);
  if (isRecord(record.activeModes)) {
    for (const [id, mode] of Object.entries(record.activeModes)) {
      if (safeKey(id) && typeof mode === 'string' && mode.trim().length > 0 && mode.length <= 64) {
        activeModes[id] = mode.trim();
      }
    }
  }
  const selected = isRecord(record.weapon) ? record.weapon : {};
  const weaponId = compatibleWeaponId(selected.weaponId, undefined);
  return {
    skillLevels,
    chainLevels,
    unlockedForteNodes,
    activeModes,
    weapon: weaponId ? { weaponId, rank: selected.rank === null ? null : normalizeWeaponRank(selected.rank) } : null,
  };
}

export function getSkillLevels(settings: BuildSettings, characterId: string): SkillLevels {
  return normalizeSkillLevels(settings.skillLevels[characterId]);
}

export function updateSkillLevel(settings: BuildSettings, characterId: string, track: SkillTrackId, level: number): BuildSettings {
  return {
    ...settings,
    skillLevels: { ...settings.skillLevels, [characterId]: { ...getSkillLevels(settings, characterId), [track]: normalizeSkillLevel(level) } },
  };
}

export function getUnlockedForteNodes(settings: BuildSettings, characterId: string): UnlockedForteNodes {
  return normalizeUnlockedForteNodes(settings.unlockedForteNodes?.[characterId]);
}

export function toggleForteStatNode(
  settings: BuildSettings,
  characterId: string,
  nodeId: string,
  unlocked?: boolean,
): BuildSettings {
  if (!safeKey(nodeId)) return settings;
  const current = getUnlockedForteNodes(settings, characterId);
  const nextValue = unlocked !== undefined ? Boolean(unlocked) : !current[nodeId];
  return {
    ...settings,
    unlockedForteNodes: {
      ...settings.unlockedForteNodes,
      [characterId]: { ...current, [nodeId]: nextValue },
    },
  };
}

export function setAllForteStatNodes(
  settings: BuildSettings,
  characterId: string,
  nodeIds: readonly string[],
  unlocked: boolean,
): BuildSettings {
  const current = getUnlockedForteNodes(settings, characterId);
  const next: Record<string, boolean> = { ...current };
  for (const nodeId of nodeIds) {
    if (safeKey(nodeId)) next[nodeId] = unlocked;
  }
  return {
    ...settings,
    unlockedForteNodes: {
      ...settings.unlockedForteNodes,
      [characterId]: next,
    },
  };
}

export function selectBuildWeapon(settings: BuildSettings, id: unknown, type: WeaponType | undefined): BuildSettings {
  const weaponId = compatibleWeaponId(id, type);
  return { ...settings, weapon: weaponId ? { weaponId, rank: settings.weapon?.weaponId === weaponId ? settings.weapon.rank : 1 } : null };
}

export function reconcileBuildWeapon(settings: BuildSettings, type: WeaponType | undefined): BuildSettings {
  return selectBuildWeapon(settings, settings.weapon?.weaponId, type);
}

export function updateWeaponRank(settings: BuildSettings, rank: unknown): BuildSettings {
  return settings.weapon ? { ...settings, weapon: { ...settings.weapon, rank: normalizeWeaponRank(rank) } } : settings;
}

export const getTrackReference = (reference: CharacterReference | undefined, id: SkillTrackId) =>
  reference?.skills.find(skill => skill.category === skillTracks.find(track => track.id === id)?.category);

/** Only literal supplied endpoints are available. Never interpolate levels 2–9. */
export function scalingForLevel(action: ReferenceAction, level: number): string | undefined {
  return level === 1 ? action.level1 : level === 10 ? action.level10 : undefined;
}

export const passiveForRank = (reference: WeaponReference | undefined, rank: unknown) =>
  rank === null ? undefined : reference?.passive.ranks.find(row => row.rank === normalizeWeaponRank(rank));


export const normalizeChainLevel = (value: unknown): number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 6 ? value : 0;
export const getChainLevel = (settings: BuildSettings, characterId: string): number =>
  normalizeChainLevel(settings.chainLevels?.[characterId]);
export function updateChainLevel(settings: BuildSettings, characterId: string, value: unknown): BuildSettings {
  return { ...settings, chainLevels: { ...settings.chainLevels, [characterId]: normalizeChainLevel(value) } };
}

/** Replacement text takes precedence; base text stays available for inactive reference only. */
export function skillPresentation(reference: CharacterReference | undefined, skillId: string, chainLevel: number) {
  const base = reference?.skills.find(skill => skill.id === skillId);
  const replacement = reference?.chain?.filter(node => node.sequence <= normalizeChainLevel(chainLevel) && node.replacesSkillId === skillId && node.replacementDescriptions).sort((a, b) => b.sequence - a.sequence)[0];
  return { base, descriptions: replacement?.replacementDescriptions ?? base?.descriptions ?? [], replacement };
}

export const activeChainSequences = (level: unknown): number[] => Array.from({ length: normalizeChainLevel(level) }, (_, i) => i + 1);

export function getActiveMode(
  settings: BuildSettings,
  characterId: string,
  reference?: CharacterReference,
): string | null {
  const modes = reference?.modes ?? [];
  if (modes.length === 0) return null;
  const saved = settings.activeModes?.[characterId];
  if (saved && modes.some(mode => mode.id === saved)) return saved;
  return modes[0].id;
}

export function updateActiveMode(
  settings: BuildSettings,
  characterId: string,
  modeId: string,
): BuildSettings {
  const trimmed = modeId.trim();
  if (!safeKey(characterId) || !trimmed || trimmed.length > 64) return settings;
  return {
    ...settings,
    activeModes: {
      ...settings.activeModes,
      [characterId]: trimmed,
    },
  };
}
