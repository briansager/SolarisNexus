import type { StatType } from './types';

export type WeaponType = 'Sword' | 'Broadblade' | 'Pistols' | 'Gauntlets' | 'Rectifier';
export type WeaponRarity = 1 | 2 | 3 | 4 | 5;
export type WeaponIconPath = `${'sword' | 'broadblade' | 'pistol' | 'gauntlet' | 'rectifier'}/${string}.${'png' | 'webp' | 'jpg' | 'jpeg'}`;

type KnownSecondaryStat = Extract<StatType, 'Crit Rate' | 'Crit DMG' | 'Energy Regen'>;
export type WeaponSecondaryStat =
  | { readonly suppliedLabel: 'ATK' | 'HP'; readonly statType: null; readonly representation: 'unknown' }
  | { readonly suppliedLabel: 'Crit. Rate' | 'Crit. DMG' | 'Energy Regen'; readonly statType: KnownSecondaryStat };

export interface Weapon {
  readonly id: string;
  readonly name: string;
  readonly type: WeaponType;
  readonly rarity: WeaponRarity;
  readonly secondaryStat: WeaponSecondaryStat;
  /** Exact path relative to src/assets/weapons; literal %27 is intentional. */
  readonly iconPath: WeaponIconPath;
}

export const weaponCatalogSource = 'User-supplied Sword handoff; game metadata not independently verified';

const atk = { suppliedLabel: 'ATK', statType: null, representation: 'unknown' } as const;
const hp = { suppliedLabel: 'HP', statType: null, representation: 'unknown' } as const;
const critRate = { suppliedLabel: 'Crit. Rate', statType: 'Crit Rate' } as const;
const critDmg = { suppliedLabel: 'Crit. DMG', statType: 'Crit DMG' } as const;
const energyRegen = { suppliedLabel: 'Energy Regen', statType: 'Energy Regen' } as const;

// IDs and image associations are explicit and independent of display punctuation.
// No values, curves, passives, ranks, or weapon recommendations are inferred.
export const swordWeapons = [
  { id: 'azure-oath', name: 'Azure Oath', type: 'Sword', rarity: 5, secondaryStat: critRate, iconPath: 'sword/Weapon_Azure_Oath.png' },
  { id: 'blazing-brilliance', name: 'Blazing Brilliance', type: 'Sword', rarity: 5, secondaryStat: critDmg, iconPath: 'sword/Weapon_Blazing_Brilliance.png' },
  { id: 'bloodpacts-pledge', name: "Bloodpact's Pledge", type: 'Sword', rarity: 5, secondaryStat: energyRegen, iconPath: 'sword/Weapon_Bloodpact%27s_Pledge.png' },
  { id: 'commando-of-conviction', name: 'Commando of Conviction', type: 'Sword', rarity: 4, secondaryStat: atk, iconPath: 'sword/Weapon_Commando_of_Conviction.png' },
  { id: 'defiers-thorn', name: "Defier's Thorn", type: 'Sword', rarity: 5, secondaryStat: hp, iconPath: 'sword/Weapon_Defier%27s_Thorn.png' },
  { id: 'emerald-of-genesis', name: 'Emerald of Genesis', type: 'Sword', rarity: 5, secondaryStat: critRate, iconPath: 'sword/Weapon_Emerald_of_Genesis.png' },
  { id: 'emerald-sentence', name: 'Emerald Sentence', type: 'Sword', rarity: 5, secondaryStat: critRate, iconPath: 'sword/Weapon_Emerald_Sentence.png' },
  { id: 'endless-collapse', name: 'Endless Collapse', type: 'Sword', rarity: 4, secondaryStat: atk, iconPath: 'sword/Weapon_Endless_Collapse.png' },
  { id: 'everbright-polestar', name: 'Everbright Polestar', type: 'Sword', rarity: 5, secondaryStat: critRate, iconPath: 'sword/Weapon_Everbright_Polestar.png' },
  { id: 'fables-of-wisdom', name: 'Fables of Wisdom', type: 'Sword', rarity: 4, secondaryStat: atk, iconPath: 'sword/Weapon_Fables_of_Wisdom.png' },
  { id: 'feather-edge', name: 'Feather Edge', type: 'Sword', rarity: 4, secondaryStat: critRate, iconPath: 'sword/Weapon_Feather_Edge.png' },
  { id: 'frostburn', name: 'Frostburn', type: 'Sword', rarity: 5, secondaryStat: critRate, iconPath: 'sword/Weapon_Frostburn.png' },
  { id: 'glint-of-clouds', name: 'Glint of Clouds', type: 'Sword', rarity: 5, secondaryStat: critRate, iconPath: 'sword/Weapon_Glint_of_Clouds.png' },
  { id: 'guardian-sword', name: 'Guardian Sword', type: 'Sword', rarity: 3, secondaryStat: hp, iconPath: 'sword/Weapon_Guardian_Sword.png' },
  { id: 'laser-shearer', name: 'Laser Shearer', type: 'Sword', rarity: 5, secondaryStat: energyRegen, iconPath: 'sword/Weapon_Laser_Shearer.png' },
  { id: 'lumingloss', name: 'Lumingloss', type: 'Sword', rarity: 4, secondaryStat: atk, iconPath: 'sword/Weapon_Lumingloss.png' },
  { id: 'lunar-cutter', name: 'Lunar Cutter', type: 'Sword', rarity: 4, secondaryStat: atk, iconPath: 'sword/Weapon_Lunar_Cutter.png' },
  { id: 'originite-type-ii', name: 'Originite: Type II', type: 'Sword', rarity: 3, secondaryStat: atk, iconPath: 'sword/Weapon_Originite_Type_II.png' },
  { id: 'overture', name: 'Overture', type: 'Sword', rarity: 4, secondaryStat: energyRegen, iconPath: 'sword/Weapon_Overture.png' },
  { id: 'red-spring', name: 'Red Spring', type: 'Sword', rarity: 5, secondaryStat: critRate, iconPath: 'sword/Weapon_Red_Spring.png' },
  { id: 'somnoire-anchor', name: 'Somnoire Anchor', type: 'Sword', rarity: 4, secondaryStat: atk, iconPath: 'sword/Weapon_Somnoire_Anchor.png' },
  { id: 'sword-of-night', name: 'Sword of Night', type: 'Sword', rarity: 3, secondaryStat: atk, iconPath: 'sword/Weapon_Sword_of_Night.png' },
  { id: 'sword-of-voyager', name: 'Sword of Voyager', type: 'Sword', rarity: 3, secondaryStat: energyRegen, iconPath: 'sword/Weapon_Sword_of_Voyager.png' },
  { id: 'sword-18', name: 'Sword#18', type: 'Sword', rarity: 4, secondaryStat: atk, iconPath: 'sword/Weapon_Sword18.png' },
  { id: 'training-sword', name: 'Training Sword', type: 'Sword', rarity: 1, secondaryStat: atk, iconPath: 'sword/Weapon_Training_Sword.png' },
  { id: 'tyro-sword', name: 'Tyro Sword', type: 'Sword', rarity: 2, secondaryStat: atk, iconPath: 'sword/Weapon_Tyro_Sword.png' },
  { id: 'unflickering-valor', name: 'Unflickering Valor', type: 'Sword', rarity: 5, secondaryStat: energyRegen, iconPath: 'sword/Weapon_Unflickering_Valor.png' },
  { id: 'unspoken-rue', name: 'Unspoken Rue', type: 'Sword', rarity: 5, secondaryStat: critRate, iconPath: 'sword/Weapon_Unspoken_Rue.png' },
] as const satisfies readonly Weapon[];

export type SwordWeaponId = typeof swordWeapons[number]['id'];
export const weaponCatalog: readonly Weapon[] = swordWeapons;
export const getWeapon = (id: string): Weapon | undefined => weaponCatalog.find(weapon => weapon.id === id);

// A type icon has no weapon ID, rarity, or secondary stat.
export const weaponTypeIconPaths: Readonly<Partial<Record<WeaponType, WeaponIconPath>>> = {
  Sword: 'sword/Sword_Icon.png',
};
