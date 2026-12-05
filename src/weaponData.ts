import { everbrightPolestarReference } from './everbrightPolestarReference';
import { thunderflareDominionReference } from './thunderflareDominionReference';
import { luxUmbraReference } from './luxUmbraReference';
import { bloomingJadehavenReference } from './bloomingJadehavenReference';
import type { WeaponReference } from './referenceTypes';
import type { StatType } from './types';

export type WeaponType = 'Sword' | 'Broadblade' | 'Pistols' | 'Gauntlets' | 'Rectifier';
export type WeaponRarity = 1 | 2 | 3 | 4 | 5;
export type WeaponIconPath = `${'sword' | 'broadblade' | 'pistol' | 'gauntlet' | 'rectifier'}/${string}.${'png' | 'webp' | 'jpg' | 'jpeg'}`;

type KnownSecondaryStat = Extract<StatType, 'Crit Rate' | 'Crit DMG' | 'Energy Regen'>;
export type WeaponSecondaryStat =
  | { readonly suppliedLabel: 'ATK' | 'HP' | 'DEF'; readonly statType: null; readonly representation: 'unknown' }
  | { readonly suppliedLabel: 'Crit. Rate' | 'Crit. DMG' | 'Energy Regen'; readonly statType: KnownSecondaryStat };

export interface Weapon {
  readonly reference?: WeaponReference;
  readonly id: string;
  readonly name: string;
  readonly type: WeaponType;
  readonly rarity: WeaponRarity;
  readonly secondaryStat: WeaponSecondaryStat;
  /** Exact path relative to src/assets/weapons; literal %27 is intentional. */
  readonly iconPath: WeaponIconPath;
}

export const weaponCatalogSource = 'User-supplied Sword, Broadblade, Pistols, Gauntlets and Rectifier handoffs; game metadata not independently verified';

const atk = { suppliedLabel: 'ATK', statType: null, representation: 'unknown' } as const;
const hp = { suppliedLabel: 'HP', statType: null, representation: 'unknown' } as const;
const def = { suppliedLabel: 'DEF', statType: null, representation: 'unknown' } as const;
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
  { id: 'everbright-polestar', reference: everbrightPolestarReference, name: 'Everbright Polestar', type: 'Sword', rarity: 5, secondaryStat: critRate, iconPath: 'sword/Weapon_Everbright_Polestar.png' },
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

export const broadbladeWeapons = [
  { id: 'ages-of-harvest', name: 'Ages of Harvest', type: 'Broadblade', rarity: 5, secondaryStat: critRate, iconPath: 'broadblade/Weapon_Ages_of_Harvest.png' },
  { id: 'aureate-zenith', name: 'Aureate Zenith', type: 'Broadblade', rarity: 4, secondaryStat: critDmg, iconPath: 'broadblade/Weapon_Aureate_Zenith.png' },
  { id: 'autumntrace', name: 'Autumntrace', type: 'Broadblade', rarity: 4, secondaryStat: critRate, iconPath: 'broadblade/Weapon_Autumntrace.png' },
  { id: 'beguiling-melody', name: 'Beguiling Melody', type: 'Broadblade', rarity: 3, secondaryStat: atk, iconPath: 'broadblade/Weapon_Beguiling_Melody.png' },
  { id: 'broadblade-of-night', name: 'Broadblade of Night', type: 'Broadblade', rarity: 3, secondaryStat: atk, iconPath: 'broadblade/Weapon_Broadblade_of_Night.png' },
  { id: 'broadblade-of-voyager', name: 'Broadblade of Voyager', type: 'Broadblade', rarity: 3, secondaryStat: energyRegen, iconPath: 'broadblade/Weapon_Broadblade_of_Voyager.png' },
  { id: 'broadblade-41', name: 'Broadblade#41', type: 'Broadblade', rarity: 4, secondaryStat: energyRegen, iconPath: 'broadblade/Weapon_Broadblade41.png' },
  { id: 'dauntless-evernight', name: 'Dauntless Evernight', type: 'Broadblade', rarity: 4, secondaryStat: def, iconPath: 'broadblade/Weapon_Dauntless_Evernight.png' },
  { id: 'discord', name: 'Discord', type: 'Broadblade', rarity: 4, secondaryStat: energyRegen, iconPath: 'broadblade/Weapon_Discord.png' },
  { id: 'guardian-broadblade', name: 'Guardian Broadblade', type: 'Broadblade', rarity: 3, secondaryStat: atk, iconPath: 'broadblade/Weapon_Guardian_Broadblade.png' },
  { id: 'helios-cleaver', name: 'Helios Cleaver', type: 'Broadblade', rarity: 4, secondaryStat: atk, iconPath: 'broadblade/Weapon_Helios_Cleaver.png' },
  { id: 'kumokiri', name: 'Kumokiri', type: 'Broadblade', rarity: 5, secondaryStat: critRate, iconPath: 'broadblade/Weapon_Kumokiri.png' },
  { id: 'lustrous-razor', name: 'Lustrous Razor', type: 'Broadblade', rarity: 5, secondaryStat: atk, iconPath: 'broadblade/Weapon_Lustrous_Razor.png' },
  { id: 'meditations-on-mercy', name: 'Meditations on Mercy', type: 'Broadblade', rarity: 4, secondaryStat: atk, iconPath: 'broadblade/Weapon_Meditations_on_Mercy.png' },
  { id: 'originite-type-i', name: 'Originite: Type I', type: 'Broadblade', rarity: 3, secondaryStat: def, iconPath: 'broadblade/Weapon_Originite_Type_I.png' },
  { id: 'radiance-cleaver', name: 'Radiance Cleaver', type: 'Broadblade', rarity: 5, secondaryStat: critDmg, iconPath: 'broadblade/Weapon_Radiance_Cleaver.png' },
  { id: 'starfield-calibrator', name: 'Starfield Calibrator', type: 'Broadblade', rarity: 5, secondaryStat: energyRegen, iconPath: 'broadblade/Weapon_Starfield_Calibrator.png' },
  { id: 'thousandfold-deliverance', name: 'Thousandfold Deliverance', type: 'Broadblade', rarity: 5, secondaryStat: hp, iconPath: 'broadblade/Weapon_Thousandfold_Deliverance.png' },
  { id: 'thunderflare-dominion', reference: thunderflareDominionReference, name: 'Thunderflare Dominion', type: 'Broadblade', rarity: 5, secondaryStat: critRate, iconPath: 'broadblade/Weapon_Thunderflare_Dominion.png' },
  { id: 'training-broadblade', name: 'Training Broadblade', type: 'Broadblade', rarity: 1, secondaryStat: atk, iconPath: 'broadblade/Weapon_Training_Broadblade.png' },
  { id: 'tyro-broadblade', name: 'Tyro Broadblade', type: 'Broadblade', rarity: 2, secondaryStat: atk, iconPath: 'broadblade/Weapon_Tyro_Broadblade.png' },
  { id: 'verdant-summit', name: 'Verdant Summit', type: 'Broadblade', rarity: 5, secondaryStat: critDmg, iconPath: 'broadblade/Weapon_Verdant_Summit.png' },
  { id: 'waning-redshift', name: 'Waning Redshift', type: 'Broadblade', rarity: 4, secondaryStat: atk, iconPath: 'broadblade/Weapon_Waning_Redshift.png' },
  { id: 'wildfire-mark', name: 'Wildfire Mark', type: 'Broadblade', rarity: 5, secondaryStat: critDmg, iconPath: 'broadblade/Weapon_Wildfire_Mark.png' },
] as const satisfies readonly Weapon[];

export type BroadbladeWeaponId = typeof broadbladeWeapons[number]['id'];
export const pistolWeapons = [
  { id: 'cadenza', name: 'Cadenza', type: 'Pistols', rarity: 4, secondaryStat: energyRegen, iconPath: 'pistol/Weapon_Cadenza.png' },
  { id: 'guardian-pistols', name: 'Guardian Pistols', type: 'Pistols', rarity: 3, secondaryStat: atk, iconPath: 'pistol/Weapon_Guardian_Pistols.png' },
  { id: 'lullaby', name: 'Lullaby', type: 'Pistols', rarity: 5, secondaryStat: energyRegen, iconPath: 'pistol/Weapon_Lullaby.png' },
  { id: 'lux-and-umbra', reference: luxUmbraReference, name: 'Lux & Umbra', type: 'Pistols', rarity: 5, secondaryStat: critDmg, iconPath: 'pistol/Weapon_Lux_%26_Umbra.png' },
  { id: 'novaburst', name: 'Novaburst', type: 'Pistols', rarity: 4, secondaryStat: atk, iconPath: 'pistol/Weapon_Novaburst.png' },
  { id: 'originite-type-iii', name: 'Originite: Type III', type: 'Pistols', rarity: 3, secondaryStat: atk, iconPath: 'pistol/Weapon_Originite_Type_III.png' },
  { id: 'phasic-homogenizer', name: 'Phasic Homogenizer', type: 'Pistols', rarity: 5, secondaryStat: critDmg, iconPath: 'pistol/Weapon_Phasic_Homogenizer.png' },
  { id: 'pistols-of-night', name: 'Pistols of Night', type: 'Pistols', rarity: 3, secondaryStat: atk, iconPath: 'pistol/Weapon_Pistols_of_Night.png' },
  { id: 'pistols-of-voyager', name: 'Pistols of Voyager', type: 'Pistols', rarity: 3, secondaryStat: atk, iconPath: 'pistol/Weapon_Pistols_of_Voyager.png' },
  { id: 'pistols-26', name: 'Pistols#26', type: 'Pistols', rarity: 4, secondaryStat: atk, iconPath: 'pistol/Weapon_Pistols26.png' },
  { id: 'relativistic-jet', name: 'Relativistic Jet', type: 'Pistols', rarity: 4, secondaryStat: atk, iconPath: 'pistol/Weapon_Relativistic_Jet.png' },
  { id: 'romance-in-farewell', name: 'Romance in Farewell', type: 'Pistols', rarity: 4, secondaryStat: atk, iconPath: 'pistol/Weapon_Romance_in_Farewell.png' },
  { id: 'skull-thrasher', name: 'Skull Thrasher', type: 'Pistols', rarity: 5, secondaryStat: critDmg, iconPath: 'pistol/Weapon_Skull_Thrasher.png' },
  { id: 'solar-flame', name: 'Solar Flame', type: 'Pistols', rarity: 4, secondaryStat: critRate, iconPath: 'pistol/Weapon_Solar_Flame.png' },
  { id: 'spectral-trigger', name: 'Spectral Trigger', type: 'Pistols', rarity: 5, secondaryStat: critDmg, iconPath: 'pistol/Weapon_Spectral_Trigger.png' },
  { id: 'spectrum-blaster', name: 'Spectrum Blaster', type: 'Pistols', rarity: 5, secondaryStat: critRate, iconPath: 'pistol/Weapon_Spectrum_Blaster.png' },
  { id: 'static-mist', name: 'Static Mist', type: 'Pistols', rarity: 5, secondaryStat: critRate, iconPath: 'pistol/Weapon_Static_Mist.png' },
  { id: 'the-last-dance', name: 'The Last Dance', type: 'Pistols', rarity: 5, secondaryStat: critDmg, iconPath: 'pistol/Weapon_The_Last_Dance.png' },
  { id: 'thunderbolt', name: 'Thunderbolt', type: 'Pistols', rarity: 4, secondaryStat: atk, iconPath: 'pistol/Weapon_Thunderbolt.png' },
  { id: 'training-pistols', name: 'Training Pistols', type: 'Pistols', rarity: 1, secondaryStat: atk, iconPath: 'pistol/Weapon_Training_Pistols.png' },
  { id: 'tyro-pistols', name: 'Tyro Pistols', type: 'Pistols', rarity: 2, secondaryStat: atk, iconPath: 'pistol/Weapon_Tyro_Pistols.png' },
  { id: 'undying-flame', name: 'Undying Flame', type: 'Pistols', rarity: 4, secondaryStat: atk, iconPath: 'pistol/Weapon_Undying_Flame.png' },
  { id: 'woodland-aria', name: 'Woodland Aria', type: 'Pistols', rarity: 5, secondaryStat: critRate, iconPath: 'pistol/Weapon_Woodland_Aria.png' },
] as const satisfies readonly Weapon[];

export type PistolWeaponId = typeof pistolWeapons[number]['id'];
export const gauntletWeapons = [
  { id: 'abyss-surges', name: "Abyss Surges", type: 'Gauntlets', rarity: 5, secondaryStat: atk, iconPath: 'gauntlet/Weapon_Abyss_Surges.png' },
  { id: 'aether-strike', name: "Aether Strike", type: 'Gauntlets', rarity: 4, secondaryStat: critDmg, iconPath: 'gauntlet/Weapon_Aether_Strike.png' },
  { id: 'amity-accord', name: "Amity Accord", type: 'Gauntlets', rarity: 4, secondaryStat: def, iconPath: 'gauntlet/Weapon_Amity_Accord.png' },
  { id: 'blazing-justice', name: "Blazing Justice", type: 'Gauntlets', rarity: 5, secondaryStat: critDmg, iconPath: 'gauntlet/Weapon_Blazing_Justice.png' },
  { id: 'celestial-spiral', name: "Celestial Spiral", type: 'Gauntlets', rarity: 4, secondaryStat: atk, iconPath: 'gauntlet/Weapon_Celestial_Spiral.png' },
  { id: 'daybreakers-spine', name: "Daybreaker's Spine", type: 'Gauntlets', rarity: 5, secondaryStat: critRate, iconPath: 'gauntlet/Weapon_Daybreaker%27s_Spine.png' },
  { id: 'gauntlets-of-night', name: "Gauntlets of Night", type: 'Gauntlets', rarity: 3, secondaryStat: atk, iconPath: 'gauntlet/Weapon_Gauntlets_of_Night.png' },
  { id: 'gauntlets-of-voyager', name: "Gauntlets of Voyager", type: 'Gauntlets', rarity: 3, secondaryStat: def, iconPath: 'gauntlet/Weapon_Gauntlets_of_Voyager.png' },
  { id: 'gauntlets-21d', name: "Gauntlets#21D", type: 'Gauntlets', rarity: 4, secondaryStat: energyRegen, iconPath: 'gauntlet/Weapon_Gauntlets21D.png' },
  { id: 'guardian-gauntlets', name: "Guardian Gauntlets", type: 'Gauntlets', rarity: 3, secondaryStat: def, iconPath: 'gauntlet/Weapon_Guardian_Gauntlets.png' },
  { id: 'hollow-mirage', name: "Hollow Mirage", type: 'Gauntlets', rarity: 4, secondaryStat: atk, iconPath: 'gauntlet/Weapon_Hollow_Mirage.png' },
  { id: 'legend-of-drunken-hero', name: "Legend of Drunken Hero", type: 'Gauntlets', rarity: 4, secondaryStat: atk, iconPath: 'gauntlet/Weapon_Legend_of_Drunken_Hero.png' },
  { id: 'marcato', name: "Marcato", type: 'Gauntlets', rarity: 4, secondaryStat: energyRegen, iconPath: 'gauntlet/Weapon_Marcato.png' },
  { id: 'moongazers-sigil', name: "Moongazer's Sigil", type: 'Gauntlets', rarity: 5, secondaryStat: critRate, iconPath: 'gauntlet/Weapon_Moongazer%27s_Sigil.png' },
  { id: 'originite-type-iv', name: "Originite: Type IV", type: 'Gauntlets', rarity: 3, secondaryStat: critDmg, iconPath: 'gauntlet/Weapon_Originite_Type_IV.png' },
  { id: 'pulsation-bracer', name: "Pulsation Bracer", type: 'Gauntlets', rarity: 5, secondaryStat: critRate, iconPath: 'gauntlet/Weapon_Pulsation_Bracer.png' },
  { id: 'solsworn-ciphers', name: "Solsworn Ciphers", type: 'Gauntlets', rarity: 5, secondaryStat: critDmg, iconPath: 'gauntlet/Weapon_Solsworn_Ciphers.png' },
  { id: 'stonard', name: "Stonard", type: 'Gauntlets', rarity: 4, secondaryStat: critRate, iconPath: 'gauntlet/Weapon_Stonard.png' },
  { id: 'tragicomedy', name: "Tragicomedy", type: 'Gauntlets', rarity: 5, secondaryStat: critRate, iconPath: 'gauntlet/Weapon_Tragicomedy.png' },
  { id: 'training-gauntlets', name: "Training Gauntlets", type: 'Gauntlets', rarity: 1, secondaryStat: atk, iconPath: 'gauntlet/Weapon_Training_Gauntlets.png' },
  { id: 'tyro-gauntlets', name: "Tyro Gauntlets", type: 'Gauntlets', rarity: 2, secondaryStat: atk, iconPath: 'gauntlet/Weapon_Tyro_Gauntlets.png' },
  { id: 'veritys-handle', name: "Verity's Handle", type: 'Gauntlets', rarity: 5, secondaryStat: critRate, iconPath: 'gauntlet/Weapon_Verity%27s_Handle.png' },
] as const satisfies readonly Weapon[];

export type GauntletWeaponId = typeof gauntletWeapons[number]['id'];
// Firstlight uses a literal apostrophe in the actual source filename.
export const rectifierWeapons = [
  { id: 'augment', name: "Augment", type: 'Rectifier', rarity: 4, secondaryStat: critRate, iconPath: "rectifier/Weapon_Augment.png" },
  { id: 'blooming-jadehaven', reference: bloomingJadehavenReference, name: "Blooming Jadehaven", type: 'Rectifier', rarity: 5, secondaryStat: critRate, iconPath: "rectifier/Weapon_Blooming_Jadehaven.png" },
  { id: 'boson-astrolabe', name: "Boson Astrolabe", type: 'Rectifier', rarity: 5, secondaryStat: energyRegen, iconPath: "rectifier/Weapon_Boson_Astrolabe.png" },
  { id: 'call-of-the-abyss', name: "Call of the Abyss", type: 'Rectifier', rarity: 4, secondaryStat: energyRegen, iconPath: "rectifier/Weapon_Call_of_the_Abyss.png" },
  { id: 'comet-flare', name: "Comet Flare", type: 'Rectifier', rarity: 4, secondaryStat: hp, iconPath: "rectifier/Weapon_Comet_Flare.png" },
  { id: 'cosmic-ripples', name: "Cosmic Ripples", type: 'Rectifier', rarity: 5, secondaryStat: atk, iconPath: "rectifier/Weapon_Cosmic_Ripples.png" },
  { id: 'firstlights-herald', name: "Firstlight's Herald", type: 'Rectifier', rarity: 5, secondaryStat: energyRegen, iconPath: "rectifier/Weapon_Firstlight's_Herald.png" },
  { id: 'forged-dwarf-star', name: "Forged Dwarf Star", type: 'Rectifier', rarity: 5, secondaryStat: critRate, iconPath: "rectifier/Weapon_Forged_Dwarf_Star.png" },
  { id: 'freeze-frame', name: "Freeze Frame", type: 'Rectifier', rarity: 5, secondaryStat: critRate, iconPath: "rectifier/Weapon_Freeze_Frame.png" },
  { id: 'fusion-accretion', name: "Fusion Accretion", type: 'Rectifier', rarity: 4, secondaryStat: atk, iconPath: "rectifier/Weapon_Fusion_Accretion.png" },
  { id: 'guardian-rectifier', name: "Guardian Rectifier", type: 'Rectifier', rarity: 3, secondaryStat: atk, iconPath: "rectifier/Weapon_Guardian_Rectifier.png" },
  { id: 'jinzhou-keeper', name: "Jinzhou Keeper", type: 'Rectifier', rarity: 4, secondaryStat: atk, iconPath: "rectifier/Weapon_Jinzhou_Keeper.png" },
  { id: 'lethean-elegy', name: "Lethean Elegy", type: 'Rectifier', rarity: 5, secondaryStat: critRate, iconPath: "rectifier/Weapon_Lethean_Elegy.png" },
  { id: 'luminous-hymn', name: "Luminous Hymn", type: 'Rectifier', rarity: 5, secondaryStat: critRate, iconPath: "rectifier/Weapon_Luminous_Hymn.png" },
  { id: 'oceans-gift', name: "Ocean's Gift", type: 'Rectifier', rarity: 4, secondaryStat: atk, iconPath: "rectifier/Weapon_Ocean%27s_Gift.png" },
  { id: 'originite-type-v', name: "Originite: Type V", type: 'Rectifier', rarity: 3, secondaryStat: hp, iconPath: "rectifier/Weapon_Originite_Type_V.png" },
  { id: 'radiant-dawn', name: "Radiant Dawn", type: 'Rectifier', rarity: 4, secondaryStat: critDmg, iconPath: "rectifier/Weapon_Radiant_Dawn.png" },
  { id: 'rectifier-of-night', name: "Rectifier of Night", type: 'Rectifier', rarity: 3, secondaryStat: atk, iconPath: "rectifier/Weapon_Rectifier_of_Night.png" },
  { id: 'rectifier-of-voyager', name: "Rectifier of Voyager", type: 'Rectifier', rarity: 3, secondaryStat: energyRegen, iconPath: "rectifier/Weapon_Rectifier_of_Voyager.png" },
  { id: 'rectifier-25', name: "Rectifier#25", type: 'Rectifier', rarity: 4, secondaryStat: energyRegen, iconPath: "rectifier/Weapon_Rectifier25.png" },
  { id: 'rime-draped-sprouts', name: "Rime-Draped Sprouts", type: 'Rectifier', rarity: 5, secondaryStat: critDmg, iconPath: "rectifier/Weapon_Rime-Draped_Sprouts.png" },
  { id: 'stellar-symphony', name: "Stellar Symphony", type: 'Rectifier', rarity: 5, secondaryStat: energyRegen, iconPath: "rectifier/Weapon_Stellar_Symphony.png" },
  { id: 'stringmaster', name: "Stringmaster", type: 'Rectifier', rarity: 5, secondaryStat: critRate, iconPath: "rectifier/Weapon_Stringmaster.png" },
  { id: 'training-rectifier', name: "Training Rectifier", type: 'Rectifier', rarity: 1, secondaryStat: atk, iconPath: "rectifier/Weapon_Training_Rectifier.png" },
  { id: 'tyro-rectifier', name: "Tyro Rectifier", type: 'Rectifier', rarity: 2, secondaryStat: atk, iconPath: "rectifier/Weapon_Tyro_Rectifier.png" },
  { id: 'variation', name: "Variation", type: 'Rectifier', rarity: 4, secondaryStat: energyRegen, iconPath: "rectifier/Weapon_Variation.png" },
  { id: 'waltz-in-masquerade', name: "Waltz in Masquerade", type: 'Rectifier', rarity: 4, secondaryStat: atk, iconPath: "rectifier/Weapon_Waltz_in_Masquerade.png" },
  { id: 'whispers-of-sirens', name: "Whispers of Sirens", type: 'Rectifier', rarity: 5, secondaryStat: critDmg, iconPath: "rectifier/Weapon_Whispers_of_Sirens.png" },
] as const satisfies readonly Weapon[];

export type RectifierWeaponId = typeof rectifierWeapons[number]['id'];
export const weaponCatalog: readonly Weapon[] = [...swordWeapons, ...broadbladeWeapons, ...pistolWeapons, ...gauntletWeapons, ...rectifierWeapons];
export const getWeapon = (id: string): Weapon | undefined => weaponCatalog.find(weapon => weapon.id === id);

// Generic type artwork is separate from individual weapon records.
export type WeaponTypeIconPath = `./assets/gameicons/${string}.png`;
export const weaponTypes: readonly WeaponType[] = ['Sword', 'Broadblade', 'Pistols', 'Gauntlets', 'Rectifier'];
export const weaponTypeIconPaths: Readonly<Record<WeaponType, WeaponTypeIconPath>> = {
  Sword: './assets/gameicons/Sword_Icon.png',
  Broadblade: './assets/gameicons/Broadblade_Icon.png',
  Pistols: './assets/gameicons/Pistols_Icon.png',
  Gauntlets: './assets/gameicons/Gauntlets_Icon.png',
  Rectifier: './assets/gameicons/Rectifier_Icon.png',
};
