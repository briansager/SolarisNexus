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

export const broadbladeResonatorAssociations = [
  { suppliedName: 'Augusta', weaponType: 'Broadblade', characterIds: ['augusta'] },
  { suppliedName: 'Calcharo', weaponType: 'Broadblade', characterIds: ['calcharo'] },
  { suppliedName: 'Chisa', weaponType: 'Broadblade', characterIds: ['chisa'] },
  { suppliedName: 'Jingran', weaponType: 'Broadblade', characterIds: ['jingran'] },
  { suppliedName: 'Jinhsi', weaponType: 'Broadblade', characterIds: ['jinhsi'] },
  { suppliedName: 'Jiyan', weaponType: 'Broadblade', characterIds: ['jiyan'] },
  { suppliedName: 'Lumi', weaponType: 'Broadblade', characterIds: ['lumi'] },
  { suppliedName: 'Lupa', weaponType: 'Broadblade', characterIds: ['lupa'] },
  { suppliedName: 'Mornye', weaponType: 'Broadblade', characterIds: ['mornye'] },
  { suppliedName: 'Taoqi', weaponType: 'Broadblade', characterIds: ['taoqi'] },
] as const satisfies readonly WeaponTypeAssociation[];

export const pistolResonatorAssociations = [
  { suppliedName: 'Aalto', weaponType: 'Pistols', characterIds: ['aalto'] },
  { suppliedName: 'Carlotta', weaponType: 'Pistols', characterIds: ['carlotta'] },
  { suppliedName: 'Chixia', weaponType: 'Pistols', characterIds: ['chixia'] },
  { suppliedName: 'Ciaccona', weaponType: 'Pistols', characterIds: ['ciaccona'] },
  { suppliedName: 'Galbrena', weaponType: 'Pistols', characterIds: ['galbrena'] },
  { suppliedName: 'Lily', weaponType: 'Pistols', characterIds: ['lily'] },
  { suppliedName: 'Lucy', weaponType: 'Pistols', characterIds: ['lucy'] },
  { suppliedName: 'Lynae', weaponType: 'Pistols', characterIds: ['lynae'] },
  { suppliedName: 'Mortefi', weaponType: 'Pistols', characterIds: ['mortefi'] },
  { suppliedName: 'Rebecca', weaponType: 'Pistols', characterIds: ['rebecca'] },
] as const satisfies readonly WeaponTypeAssociation[];

export const gauntletResonatorAssociations = [
  { suppliedName: 'Iuno', weaponType: 'Gauntlets', characterIds: ['iuno'] },
  { suppliedName: 'Jianxin', weaponType: 'Gauntlets', characterIds: ['jianxin'] },
  { suppliedName: 'Lingyang', weaponType: 'Gauntlets', characterIds: ['lingyang'] },
  { suppliedName: 'Luuk Herssen', weaponType: 'Gauntlets', characterIds: ['luuk-herssen'] },
  { suppliedName: 'Roccia', weaponType: 'Gauntlets', characterIds: ['roccia'] },
  { suppliedName: 'Sigrika', weaponType: 'Gauntlets', characterIds: ['sigrika'] },
  { suppliedName: 'Xiangli Yao', weaponType: 'Gauntlets', characterIds: ['xiangli-yao'] },
  { suppliedName: 'Youhu', weaponType: 'Gauntlets', characterIds: ['youhu'] },
  { suppliedName: 'Yuanwu', weaponType: 'Gauntlets', characterIds: ['yuanwu'] },
  { suppliedName: 'Zani', weaponType: 'Gauntlets', characterIds: ['zani'] },
] as const satisfies readonly WeaponTypeAssociation[];

export const weaponTypeAssociations: readonly WeaponTypeAssociation[] = [
  ...swordResonatorAssociations,
  ...broadbladeResonatorAssociations,
  ...pistolResonatorAssociations,
  ...gauntletResonatorAssociations,
];

export function getAssociatedWeaponType(characterId: string): WeaponType | undefined {
  return weaponTypeAssociations
    .find(association => association.characterIds.includes(characterId))?.weaponType;
}
