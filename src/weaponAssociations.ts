import type { WeaponType } from './weaponData';

export interface WeaponTypeAssociation {
  readonly suppliedName: string;
  readonly weaponType: WeaponType;
  /** Canonical character IDs or existing Rover virtual form IDs. */
  readonly characterIds: readonly string[];
}

// Supplied type associations only. These are not recommendations or ownership.
// Rover's four named forms remain separate and each covers both existing genders.
export const swordResonatorAssociations = [
  { suppliedName: 'Aemeath', weaponType: 'Sword', characterIds: ['aemeath'] },
  { suppliedName: 'Brant', weaponType: 'Sword', characterIds: ['brant'] },
  { suppliedName: 'Camellya', weaponType: 'Sword', characterIds: ['camellya'] },
  { suppliedName: 'Cartethyia', weaponType: 'Sword', characterIds: ['cartethyia'] },
  { suppliedName: 'Changli', weaponType: 'Sword', characterIds: ['changli'] },
  { suppliedName: 'Danjin', weaponType: 'Sword', characterIds: ['danjin'] },
  { suppliedName: 'Hiyuki', weaponType: 'Sword', characterIds: ['hiyuki'] },
  { suppliedName: 'Qingxiao', weaponType: 'Sword', characterIds: ['qingxiao'] },
  { suppliedName: 'Qiuyuan', weaponType: 'Sword', characterIds: ['qiuyuan'] },
  { suppliedName: 'Rover-Aero', weaponType: 'Sword', characterIds: ['rover-m-aero', 'rover-f-aero'] },
  { suppliedName: 'Rover-Electro', weaponType: 'Sword', characterIds: ['rover-m-electro', 'rover-f-electro'] },
  { suppliedName: 'Rover-Havoc', weaponType: 'Sword', characterIds: ['rover-m-havoc', 'rover-f-havoc'] },
  { suppliedName: 'Rover-Spectro', weaponType: 'Sword', characterIds: ['rover-m-spectro', 'rover-f-spectro'] },
  { suppliedName: 'Sanhua', weaponType: 'Sword', characterIds: ['sanhua'] },
  { suppliedName: 'Suoming', weaponType: 'Sword', characterIds: ['suoming'] },
  { suppliedName: 'Yangyang', weaponType: 'Sword', characterIds: ['yangyang'] },
  { suppliedName: 'Yangyang: Xuanling', weaponType: 'Sword', characterIds: ['yangyang-xuanling'] },
] as const satisfies readonly WeaponTypeAssociation[];

export function getAssociatedWeaponType(characterId: string): WeaponType | undefined {
  return (swordResonatorAssociations as readonly WeaponTypeAssociation[])
    .find(association => association.characterIds.includes(characterId))?.weaponType;
}
