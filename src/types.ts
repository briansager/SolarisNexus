import type { CharacterReference } from './referenceTypes';

export type StatType = 
  | 'ATK' | 'ATK%' | 'HP' | 'HP%' | 'DEF' | 'DEF%'
  | 'Crit Rate' | 'Crit DMG' | 'Energy Regen' | 'Healing Bonus'
  | 'Aero DMG Bonus' | 'Glacio DMG Bonus' | 'Fusion DMG Bonus' | 'Electro DMG Bonus' | 'Spectro DMG Bonus' | 'Havoc DMG Bonus'
  | 'Basic Attack DMG Bonus' | 'Heavy Attack DMG Bonus' | 'Resonance Skill DMG Bonus' | 'Resonance Liberation DMG Bonus';

export interface SubStat {
  type: StatType;
  value: number;
}

export interface SecondaryMainStat { type: 'ATK' | 'HP' | 'DEF'; value: number; }
export interface BuildObservation { characterLevel?: number; weaponLevel?: number; weaponAscension?: number; }

export interface Echo {
  echoId: string;
  iconId?: string; // NEW: Tracks the visual icon match
  cost: 1 | 3 | 4;
  setId: string;
  mainStat?: StatType;
  mainStatValue?: number;
  secondaryMainStat?: SecondaryMainStat;
  /** Legacy saves/scanners only. New values use secondaryMainStat. */
  flatAtk?: number;
  subStats: SubStat[];
}

export type StatWeights = {
  [key in StatType]?: number;
};

export interface Character {
  reference?: CharacterReference;
  id: string;
  name: string;
  rarity: 4 | 5;
  element: string;
  weaponType: string;
  bestWeapon: string;
  bestEcho: string;
  recommendedSets: string;
  mainStat4: string;
  mainStat3: string;
  mainStat1: string;
  weights: StatWeights;
}

export type RoverGender = 'm' | 'f';
export type RoverElement = 'Aero' | 'Electro' | 'Havoc' | 'Spectro';

export interface RoverElementVariant {
  reference?: CharacterReference;
  bestWeapon: string;
  bestEcho: string;
  recommendedSets: string;
  mainStat4: string;
  mainStat3: string;
  mainStat1: string;
  weights: StatWeights;
}

export type RoverVariantsMap = {
  [characterId: string]: {
    [E in RoverElement]?: RoverElementVariant;
  };
};

export interface SonataSet {
  id: string;
  name: string;
  twoPiece: string;
  fivePiece: string;
  threePiece?: string;
  onePiece?: string;
}