import { charactersData } from './data';
import { roverVariants } from './roverData';
import type { Character, RoverElement } from './types';

export const elementNames = ['Glacio', 'Fusion', 'Electro', 'Aero', 'Spectro', 'Havoc'] as const;
export const roverElementOrder: readonly RoverElement[] = ['Aero', 'Electro', 'Havoc', 'Spectro'];
export const isRover = (id: string): boolean => id === 'rover-m' || id === 'rover-f';
export const rosterElement = (character: Character, roverElements: Readonly<Record<string, RoverElement>>): string =>
  isRover(character.id) ? roverElements[character.id] ?? 'Aero' : character.element;

/** Preserve the existing name + current Rover-element AND filter and rarity/name ordering. */
export function filterCharacters(query: string, element: string, roverElements: Readonly<Record<string, RoverElement>>) {
  const search = query.trim().toLowerCase();
  return charactersData.filter(character => (!search || character.name.toLowerCase().includes(search)) &&
    (element === 'All' || rosterElement(character, roverElements) === element))
    .sort((a, b) => b.rarity - a.rarity || a.name.localeCompare(b.name));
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
