import { charactersData } from './data';
import { roverVariants } from './roverData';
import type { Character, RoverElement } from './types';

export const elementNames = ['Glacio', 'Fusion', 'Electro', 'Aero', 'Spectro', 'Havoc'] as const;
export const roverElementOrder: readonly RoverElement[] = ['Aero', 'Electro', 'Havoc', 'Spectro'];
export const isRover = (id: string): boolean => id === 'rover-m' || id === 'rover-f';
export const rosterElement = (character: Character, roverElements: Readonly<Record<string, RoverElement>>): string =>
  isRover(character.id) ? roverElements[character.id] ?? 'Aero' : character.element;

export type RosterSortMode = 'alphabetical' | 'appearance';

/**
 * Chronological order of appearance / release across Wuthering Waves versions
 * (1.0 launch -> 1.x -> 2.x -> 3.x -> upcoming). Unlisted IDs sort deterministically after listed ones.
 */
export const APPEARANCE_ORDER: readonly string[] = [
  // 1.0 Launch
  'rover-m', 'rover-f',
  'yangyang', 'chixia', 'baizhi', 'sanhua', 'aalto', 'danjin', 'mortefi', 'taoqi', 'yuanwu',
  'calcharo', 'encore', 'jianxin', 'lingyang', 'verina',
  'jiyan', 'yinlin',
  // 1.1 – 1.4
  'jinhsi', 'changli',
  'zhezhi', 'xiangli-yao',
  'shorekeeper', 'youhu',
  'camellya', 'lumi',
  // 2.0 – 2.8
  'carlotta', 'roccia',
  'phoebe', 'brant',
  'cantarella',
  'zani', 'ciaccona',
  'cartethyia', 'lupa',
  'phrolova',
  'augusta', 'iuno',
  'galbrena', 'qiuyuan',
  'chisa', 'buling',
  // 3.0+ & Upcoming
  'lynae', 'mornye',
  'aemeath', 'luuk-herssen',
  'sigrika', 'denia',
  'hiyuki', 'lucilla', 'hsin', 'jingran', 'yangyang-xuanling',
  'qingxiao', 'suisui', 'suoming', 'lily', 'lucy', 'rebecca',
  'anna', 'luciel',
];

const appearanceIndexMap = new Map<string, number>(APPEARANCE_ORDER.map((id, index) => [id, index]));

export const getAppearanceOrderIndex = (id: string): number =>
  appearanceIndexMap.get(id) ?? Number.MAX_SAFE_INTEGER;

/** Preserve the existing name + current Rover-element AND filter, with alphabetical or appearance ordering. */
export function filterCharacters(
  query: string,
  element: string,
  roverElements: Readonly<Record<string, RoverElement>>,
  sortMode: RosterSortMode = 'alphabetical',
) {
  const search = query.trim().toLowerCase();
  const filtered = charactersData.filter(character => (!search || character.name.toLowerCase().includes(search)) &&
    (element === 'All' || rosterElement(character, roverElements) === element));
  if (sortMode === 'appearance') {
    return filtered.sort(
      (a, b) => getAppearanceOrderIndex(a.id) - getAppearanceOrderIndex(b.id)
        || b.rarity - a.rarity
        || a.name.localeCompare(b.name),
    );
  }
  return filtered.sort((a, b) => b.rarity - a.rarity || a.name.localeCompare(b.name));
}
export function isSelectableCharacterId(id: unknown): id is string {
  if (typeof id !== 'string') return false;
  const match = id.match(/^(rover-[mf])-(aero|electro|havoc|spectro)$/);
  if (match) {
    const element = roverElementOrder.find(value => value.toLowerCase() === match[2]);
    return !!element && !!roverVariants[match[1]]?.[element];
  }
  return charactersData.some(character => character.id === id && !isRover(id));
}
