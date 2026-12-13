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
 * Reverse-chronological order of appearance / banner release across Wuthering Waves versions
 * (newest first: upcoming & 3.x -> 2.x -> 1.x -> 1.0 launch). Unlisted IDs sort deterministically after listed ones.
 */
export const APPEARANCE_ORDER: readonly string[] = [
  // Upcoming & 3.3+
  'luciel', 'anna',
  'rebecca', 'lucy', 'lily', 'suoming', 'suisui', 'qingxiao',
  'yangyang-xuanling', 'jingran', 'hsin', 'lucilla', 'hiyuki',
  // 3.0 – 3.2
  'denia', 'sigrika',
  'luuk-herssen', 'aemeath',
  'mornye', 'lynae',
  // 2.0 – 2.8
  'buling', 'chisa',
  'qiuyuan', 'galbrena',
  'iuno', 'augusta',
  'phrolova',
  'lupa', 'cartethyia',
  'ciaccona', 'zani',
  'cantarella',
  'brant', 'phoebe',
  'roccia', 'carlotta',
  // 1.1 – 1.4
  'lumi', 'camellya',
  'youhu', 'shorekeeper',
  'xiangli-yao', 'zhezhi',
  'changli', 'jinhsi',
  // 1.0 Launch
  'yinlin', 'jiyan',
  'verina', 'lingyang', 'jianxin', 'encore', 'calcharo',
  'yuanwu', 'taoqi', 'mortefi', 'danjin', 'aalto', 'sanhua', 'baizhi', 'chixia', 'yangyang',
  'rover-m', 'rover-f',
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
