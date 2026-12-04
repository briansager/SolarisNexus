import { getWeapon } from './weaponData';
import type { WeaponCheckpoint } from './referenceTypes';
import type { BuildObservation } from './types';

export const hasWeaponCheckpoints = (weaponId: string): boolean => !!getWeapon(weaponId)?.reference?.checkpoints.length;
export const checkpointKey = (row: Pick<WeaponCheckpoint, 'level' | 'ascension'>) => `${row.level}:${row.ascension}`;
export function weaponCheckpoint(weaponId: string | null, level?: number, ascension?: number) {
  return weaponId ? getWeapon(weaponId)?.reference?.checkpoints.find(row => row.level === level && row.ascension === ascension) : undefined;
}
export function setWeaponCheckpoint(observed: BuildObservation | undefined, weaponId: string, key: string): BuildObservation {
  const next = { ...observed };
  if (!key) { delete next.weaponLevel; delete next.weaponAscension; return next; }
  const row = getWeapon(weaponId)?.reference?.checkpoints.find(item => checkpointKey(item) === key);
  if (!row) throw Error('Choose a supplied weapon checkpoint.');
  return { ...next, weaponLevel: row.level, weaponAscension: row.ascension };
}
/** Build observations are stored independently of numerical catalog coverage. */
export function editWeaponObservation(observed: BuildObservation | undefined, weaponId: string, key: 'weaponLevel' | 'weaponAscension', value: number | undefined): BuildObservation {
  const next = { ...observed };
  if (value === undefined) delete next[key];
  else {
    if (!Number.isInteger(value) || value < (key === 'weaponLevel' ? 1 : 0) || value > (key === 'weaponLevel' ? 90 : 6)) throw Error('Choose a valid weapon level or ascension phase.');
    next[key] = value;
  }
  if (key === 'weaponLevel' && !isWeaponObservationCompatible(weaponId, next)) delete next.weaponAscension;
  validateWeaponObservation(weaponId, next);
  return next;
}
/** Unknown phase stays unknown, even at a level that has a single supplied row. */
export function validateWeaponObservation(weaponId: string, observed: BuildObservation): void {
  if (observed.weaponLevel === undefined || observed.weaponAscension === undefined) return;
  const reference = getWeapon(weaponId)?.reference;
  if (reference) {
    const phase = reference.checkpoints.filter(row => row.ascension === observed.weaponAscension);
    if (!phase.length || observed.weaponLevel < Math.min(...phase.map(row => row.level)) || observed.weaponLevel > Math.max(...phase.map(row => row.levelCap))) throw Error('That level and ascension pair is outside the supplied checkpoint ranges. Choose a compatible phase or leave it unknown.');
  }
}
export function isWeaponObservationCompatible(weaponId: string, observed: BuildObservation): boolean {
  try { validateWeaponObservation(weaponId, observed); return true; } catch { return false; }
}
