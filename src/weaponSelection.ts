import { getWeapon, weaponCatalog } from './weaponData';
import type { WeaponType } from './weaponData';

/** Only explicit character-model types establish compatibility. */
export function characterWeaponType(value: string): WeaponType | undefined {
  switch (value) {
    case 'Sword': case 'Broadblade': case 'Rectifier': return value;
    case 'Pistol': case 'Pistols': return 'Pistols';
    case 'Gauntlet': case 'Gauntlets': return 'Gauntlets';
    default: return undefined;
  }
}

export function compatibleWeaponId(id: unknown, type: WeaponType | undefined): string | null {
  const weapon = typeof id === 'string' ? getWeapon(id) : undefined;
  return weapon && (!type || weapon.type === type) ? weapon.id : null;
}

export function filterWeapons(type: WeaponType, query: string) {
  const search = query.trim().toLocaleLowerCase();
  return weaponCatalog.filter(weapon => weapon.type === type &&
    `${weapon.name} ${weapon.rarity}★ ${weapon.type} ${weapon.secondaryStat.suppliedLabel}`.toLocaleLowerCase().includes(search));
}
