import { aaltoReference } from './aaltoReference';
import { aemeathReference } from './aemeathReference';
import { annaReference } from './annaReference';
import { augustaReference } from './augustaReference';
import { baizhiReference } from './baizhiReference';
import { brantReference } from './brantReference';
import { bulingReference } from './bulingReference';
import { calcharoReference } from './calcharoReference';
import { camellyaReference } from './camellyaReference';
import { cantarellaReference } from './cantarellaReference';
import { carlottaReference } from './carlottaReference';
import { cartethyiaReference } from './cartethyiaReference';
import { changliReference } from './changliReference';
import { chisaReference } from './chisaReference';
import { chixiaReference } from './chixiaReference';
import { ciacconaReference } from './ciacconaReference';
import { danjinReference } from './danjinReference';
import { deniaReference } from './deniaReference';
import { encoreReference } from './encoreReference';
import { galbrenaReference } from './galbrenaReference';
import { hiyukiReference } from './hiyukiReference';
import { hsinReference } from './hsinReference';
import { lilyReference } from './lilyReference';
import { lucyReference } from './lucyReference';
import { qingxiaoReference } from './qingxiaoReference';
import { rebeccaReference } from './rebeccaReference';
import { suisuiReference } from './suisuiReference';
import { suomingReference } from './suomingReference';
import { yangyangXuanlingReference } from './yangyangXuanlingReference';
import { iunoReference } from './iunoReference';
import { jianxinReference } from './jianxinReference';
import { jingranReference } from './jingranReference';
import { jinhsiReference } from './jinhsiReference';
import { jiyanReference } from './jiyanReference';
import { lingyangReference } from './lingyangReference';
import { lucillaReference } from './lucillaReference';
import { lucielReference } from './lucielReference';
import { lumiReference } from './lumiReference';
import { lupaReference } from './lupaReference';
import { luukHerssenReference } from './luukHerssenReference';
import { lynaeReference } from './lynaeReference';
import { mornyeReference } from './mornyeReference';
import { mortefiReference } from './mortefiReference';
import { phoebeReference } from './phoebeReference';
import { phrolovaReference } from './phrolovaReference';
import { qiuyuanReference } from './qiuyuanReference';
import { rocciaReference } from './rocciaReference';
import { sanhuaReference } from './sanhuaReference';
import { shorekeeperReference } from './shorekeeperReference';
import { sigrikaReference } from './sigrikaReference';
import { taoqiReference } from './taoqiReference';
import { verinaReference } from './verinaReference';
import { xiangliYaoReference } from './xiangliYaoReference';
import { yangyangReference } from './yangyangReference';
import { yinlinReference } from './yinlinReference';
import { youhuReference } from './youhuReference';
import { yuanwuReference } from './yuanwuReference';
import { zaniReference } from './zaniReference';
import { zhezhiReference } from './zhezhiReference';
import type { Character } from './types';

export const charactersData: Character[] = [
  // ============================================
  // 5-STAR CHARACTERS
  // ============================================
  {
    id: 'aemeath', reference: aemeathReference, name: 'Aemeath', rarity: 5, element: 'Fusion', weaponType: 'Sword',
    bestWeapon: 'Everbright Polestar', bestEcho: 'Sigillum', recommendedSets: '5-pc Trailblazing Star',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Fusion DMG or ATK%', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Fusion DMG Bonus': 1.0 }
  },
  {
    id: 'anna', reference: annaReference, name: 'Anna', rarity: 5, element: 'Fusion', weaponType: 'Rectifier',
    bestWeapon: 'TBD', bestEcho: 'TBD', recommendedSets: 'TBD',
    mainStat4: 'TBD', mainStat3: 'TBD', mainStat1: 'TBD',
    weights: {}
  },
  {
    id: 'augusta', reference: augustaReference, name: 'Augusta', rarity: 5, element: 'Electro', weaponType: 'Broadblade',
    bestWeapon: 'Thunderflare Dominion', bestEcho: 'The False Sovereign', recommendedSets: '3-pc Crown of Valor + 2-pc Void Thunder',
    mainStat4: 'Crit DMG or Crit Rate', mainStat3: 'Electro DMG or ATK%', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Electro DMG Bonus': 1.0 }
  },
  {
    id: 'brant', reference: brantReference, name: 'Brant', rarity: 5, element: 'Fusion', weaponType: 'Sword',
    bestWeapon: 'Unflickering Valor', bestEcho: 'Dragon of Dirge', recommendedSets: '5-pc Tidebreaking Courage',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Energy Regen or Fusion DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Fusion DMG Bonus': 1.0, 'Energy Regen': 0.5 }
  },
  {
    id: 'calcharo', reference: calcharoReference, name: 'Calcharo', rarity: 5, element: 'Electro', weaponType: 'Broadblade',
    bestWeapon: 'Lustrous Razor', bestEcho: 'Nightmare: Thundering Mephis', recommendedSets: '5-pc Void Thunder',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Electro DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Electro DMG Bonus': 1.0 }
  },
  {
    id: 'camellya', reference: camellyaReference, name: 'Camellya', rarity: 5, element: 'Havoc', weaponType: 'Sword',
    bestWeapon: 'Red Spring', bestEcho: 'Nightmare: Crownless', recommendedSets: '5-pc Havoc Eclipse',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Havoc DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Havoc DMG Bonus': 1.0 }
  },
  {
    id: 'cantarella', reference: cantarellaReference, name: 'Cantarella', rarity: 5, element: 'Havoc', weaponType: 'Rectifier',
    bestWeapon: 'Whispers of Sirens', bestEcho: 'Lorelei', recommendedSets: '5-pc Midnight Veil',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Havoc DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Havoc DMG Bonus': 1.0 }
  },
  {
    id: 'carlotta', reference: carlottaReference, name: 'Carlotta', rarity: 5, element: 'Glacio', weaponType: 'Pistol',
    bestWeapon: 'The Last Dance', bestEcho: 'Sentry Construct', recommendedSets: '5-pc Frosty Resolve',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Glacio DMG or ATK%', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Glacio DMG Bonus': 1.0 }
  },
  {
    id: 'cartethyia', reference: cartethyiaReference, name: 'Cartethyia', rarity: 5, element: 'Aero', weaponType: 'Sword',
    bestWeapon: "Defier's Thorn", bestEcho: 'Reminiscence: Fleurdelys', recommendedSets: '5-pc Windward Pilgrimage',
    mainStat4: 'Crit Rate & Crit DMG', mainStat3: '-', mainStat1: 'HP%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'HP%': 1.0, 'Aero DMG Bonus': 1.0 }
  },
  {
    id: 'changli', reference: changliReference, name: 'Changli', rarity: 5, element: 'Fusion', weaponType: 'Sword',
    bestWeapon: 'Blazing Brilliance', bestEcho: 'Nightmare: Inferno Rider', recommendedSets: '5-pc Molten Rift',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Fusion DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Fusion DMG Bonus': 1.0 }
  },
  {
    id: 'chisa', reference: chisaReference, name: 'Chisa', rarity: 5, element: 'Havoc', weaponType: 'Broadblade',
    bestWeapon: 'Kumokiri', bestEcho: 'Reminiscence: Threnodian - Leviathan', recommendedSets: '3-pc Thread of Severed Fate + 2-pc Havoc Eclipse',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'ATK% or Havoc DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Havoc DMG Bonus': 1.0 }
  },
  {
    id: 'ciaccona', reference: ciacconaReference, name: 'Ciaccona', rarity: 5, element: 'Aero', weaponType: 'Pistol',
    bestWeapon: 'Woodland Aria', bestEcho: 'Reminiscence: Fleurdelys', recommendedSets: '5-pc Gusts of Welkin',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Aero DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Aero DMG Bonus': 1.0 }
  },
  {
    id: 'denia', reference: deniaReference, name: 'Denia', rarity: 5, element: 'Fusion', weaponType: 'Rectifier',
    bestWeapon: 'Forged Dwarf Star', bestEcho: 'Reminiscence: Denia', recommendedSets: '5-pc Chromatic Foam',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Fusion DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Fusion DMG Bonus': 1.0 }
  },
  {
    id: 'encore', reference: encoreReference, name: 'Encore', rarity: 5, element: 'Fusion', weaponType: 'Rectifier',
    bestWeapon: 'Stringmaster', bestEcho: 'Nightmare: Inferno Rider', recommendedSets: '5-pc Molten Rift',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Fusion DMG', mainStat1: 'ATK% or Energy Regen',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Fusion DMG Bonus': 1.0 }
  },
  {
    id: 'galbrena', reference: galbrenaReference, name: 'Galbrena', rarity: 5, element: 'Fusion', weaponType: 'Pistol',
    bestWeapon: 'Lux & Umbra', bestEcho: 'Corrosaurus', recommendedSets: "3-pc Flamewing's Shadow + 2-pc Flaming Clawprint",
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Fusion DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Fusion DMG Bonus': 1.0 }
  },
  {
    id: 'hiyuki', reference: hiyukiReference, name: 'Hiyuki', rarity: 5, element: 'Glacio', weaponType: 'Sword',
    bestWeapon: 'Frostburn', bestEcho: 'Reminiscence: Threnodian - Voidborne Construct', recommendedSets: '5-pc Wishes of Quiet Snowfall',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Glacio DMG or ATK%', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Glacio DMG Bonus': 1.0 }
  },
  {
    id: 'hsin', reference: hsinReference, name: 'Hsin', rarity: 5, element: 'Electro', weaponType: 'Rectifier',
    bestWeapon: 'Blooming Jadehaven', bestEcho: 'Reminiscence: Suhsin the Inevitable', recommendedSets: '5-pc Heart of Sworn Vigil',
    mainStat4: 'Crit DMG or Crit Rate', mainStat3: 'Electro DMG and ATK', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Electro DMG Bonus': 1.0 }
  },
  {
    id: 'iuno', reference: iunoReference, name: 'Iuno', rarity: 5, element: 'Aero', weaponType: 'Gauntlet',
    bestWeapon: "Moongazer's Sigil", bestEcho: 'Lady of the Sea', recommendedSets: '3-pc Crown of Valor + 2-pc Sierra Gale',
    mainStat4: 'Crit DMG or Crit Rate', mainStat3: 'Aero DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Aero DMG Bonus': 1.0 }
  },
  {
    id: 'jianxin', reference: jianxinReference, name: 'Jianxin', rarity: 5, element: 'Aero', weaponType: 'Gauntlet',
    bestWeapon: "Verity's Handle", bestEcho: 'Impermanence Heron', recommendedSets: '5-pc Moonlit Clouds',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Aero DMG or Energy Regen', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Aero DMG Bonus': 1.0 }
  },
  {
    id: 'jingran', reference: jingranReference, name: 'Jingran', rarity: 5, element: 'Fusion', weaponType: 'Broadblade',
    bestWeapon: 'Thousandfold Deliverance', bestEcho: 'Myriad Snare: Rustfire Chassis', recommendedSets: '5-pc Lamp of Nether Road',
    mainStat4: 'Crit DMG or Crit Rate', mainStat3: '-', mainStat1: 'HP%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'HP%': 1.0, 'Fusion DMG Bonus': 1.0 }
  },
  {
    id: 'jinhsi', reference: jinhsiReference, name: 'Jinhsi', rarity: 5, element: 'Spectro', weaponType: 'Broadblade',
    bestWeapon: 'Ages of Harvest', bestEcho: 'Jué', recommendedSets: '5-pc Celestial Light',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Spectro DMG or ATK%', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Spectro DMG Bonus': 1.0 }
  },
  {
    id: 'jiyan', reference: jiyanReference, name: 'Jiyan', rarity: 5, element: 'Aero', weaponType: 'Broadblade',
    bestWeapon: 'Verdant Summit', bestEcho: 'Nightmare: Feilian Beringal', recommendedSets: '5-pc Sierra Gale',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Aero DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Aero DMG Bonus': 1.0 }
  },
  {
    id: 'lily', reference: lilyReference, name: 'Lily', rarity: 5, element: 'Spectro', weaponType: 'Pistol',
    bestWeapon: 'Lullaby', bestEcho: 'Formrender', recommendedSets: '5-pc Flower of Tinged Yearning',
    mainStat4: 'Healing Bonus or HP%', mainStat3: 'Energy Regen or HP%', mainStat1: 'HP%',
    weights: { 'Energy Regen': 1.5, 'HP%': 1.0, 'Healing Bonus': 1.0 }
  },
  {
    id: 'lingyang', reference: lingyangReference, name: 'Lingyang', rarity: 5, element: 'Glacio', weaponType: 'Gauntlet',
    bestWeapon: 'Abyss Surges', bestEcho: 'Sentry Construct', recommendedSets: '5-pc Frosty Resolve',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Glacio DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Glacio DMG Bonus': 1.0 }
  },
  {
    id: 'luciel', reference: lucielReference, name: 'Lucielle', rarity: 5, element: 'Spectro', weaponType: 'Pistol',
    bestWeapon: 'TBD', bestEcho: 'TBD', recommendedSets: 'TBD',
    mainStat4: 'TBD', mainStat3: 'TBD', mainStat1: 'TBD',
    weights: {}
  },
  {
    id: 'lucilla', reference: lucillaReference, name: 'Lucilla', rarity: 5, element: 'Glacio', weaponType: 'Rectifier',
    bestWeapon: 'Freeze Frame', bestEcho: 'Glommoth', recommendedSets: '5-pc Wishes of Quiet Snowfall',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Glacio DMG or ATK%', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Glacio DMG Bonus': 1.0 }
  },
  {
    id: 'lucy', reference: lucyReference, name: 'Lucy', rarity: 5, element: 'Spectro', weaponType: 'Pistol',
    bestWeapon: 'Spectral Trigger', bestEcho: 'Reminiscence: Nightmare Adam Smasher', recommendedSets: '1-pc Shadow of Shattered Dreams + 2-pc Rite of Gilded Revelation + 2-pc Reel of Spliced Memories',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Spectro DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Spectro DMG Bonus': 1.0 }
  },
  {
    id: 'lupa', reference: lupaReference, name: 'Lupa', rarity: 5, element: 'Fusion', weaponType: 'Broadblade',
    bestWeapon: 'Wildfire Mark', bestEcho: 'Lioness of Glory', recommendedSets: '5-pc Flaming Clawprint',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Fusion DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Fusion DMG Bonus': 1.0 }
  },
  {
    id: 'luuk-herssen', reference: luukHerssenReference, name: 'Luuk Herssen', rarity: 5, element: 'Spectro', weaponType: 'Gauntlet',
    bestWeapon: "Daybreaker's Spine", bestEcho: 'Twin Nova - Nebulous Cannon', recommendedSets: '5-pc Rite of Gilded Revelation',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Spectro DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Spectro DMG Bonus': 1.0 }
  },
  {
    id: 'lynae', reference: lynaeReference, name: 'Lynae', rarity: 5, element: 'Spectro', weaponType: 'Pistol',
    bestWeapon: 'Spectrum Blaster', bestEcho: 'Hyvatia', recommendedSets: '5-pc Pact of Neonlight Leap',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Spectro DMG or Energy Regen', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Spectro DMG Bonus': 1.0 }
  },
  {
    id: 'mornye', reference: mornyeReference, name: 'Mornye', rarity: 5, element: 'Fusion', weaponType: 'Broadblade',
    bestWeapon: 'Starfield Calibrator', bestEcho: 'Reactor Husk', recommendedSets: '5-pc Halo of Starry Radiance',
    mainStat4: 'Healing Bonus', mainStat3: 'Energy Regen', mainStat1: 'DEF%',
    weights: { 'Energy Regen': 1.5, 'DEF%': 1.0, 'Healing Bonus': 1.0 }
  },
  {
    id: 'phoebe', reference: phoebeReference, name: 'Phoebe', rarity: 5, element: 'Spectro', weaponType: 'Rectifier',
    bestWeapon: 'Luminous Hymn', bestEcho: 'Capitaneus', recommendedSets: '5-pc Eternal Radiance',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Spectro DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Spectro DMG Bonus': 1.0 }
  },
  {
    id: 'phrolova', reference: phrolovaReference, name: 'Phrolova', rarity: 5, element: 'Havoc', weaponType: 'Rectifier',
    bestWeapon: 'Lethean Elegy', bestEcho: 'Nightmare: Hecate', recommendedSets: '3-pc Dream of the Lost + 2-pc Havoc Eclipse',
    mainStat4: 'Crit DMG or Crit Rate', mainStat3: 'Havoc DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Havoc DMG Bonus': 1.0 }
  },
  {
    id: 'qingxiao', reference: qingxiaoReference, name: 'Qingxiao', rarity: 5, element: 'Aero', weaponType: 'Sword',
    bestWeapon: 'Glint of Clouds', bestEcho: 'Calamity Effigy', recommendedSets: "5-pc Heart of Evil's Purge",
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Aero DMG and ATK%', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Aero DMG Bonus': 1.0 }
  },
  {
    id: 'qiuyuan', reference: qiuyuanReference, name: 'Qiuyuan', rarity: 5, element: 'Aero', weaponType: 'Sword',
    bestWeapon: 'Emerald Sentence', bestEcho: 'Reminiscence: Fenrico', recommendedSets: '3-pc Law of Harmony + 2-pc Sierra Gale',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Aero DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Aero DMG Bonus': 1.0 }
  },
  {
    id: 'rebecca', reference: rebeccaReference, name: 'Rebecca', rarity: 5, element: 'Electro', weaponType: 'Pistol',
    bestWeapon: 'Skull Thrasher', bestEcho: 'Reminiscence: Nightmare Adam Smasher', recommendedSets: '1-pc Shadow of Shattered Dreams + 2-pc Void Thunder + 2-pc Reel of Spliced Memories',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Electro DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Electro DMG Bonus': 1.0 }
  },
  {
    id: 'roccia', reference: rocciaReference, name: 'Roccia', rarity: 5, element: 'Havoc', weaponType: 'Gauntlet',
    bestWeapon: 'Tragicomedy', bestEcho: 'Nightmare: Impermanence Heron', recommendedSets: '5-pc Midnight Veil',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Havoc DMG or Energy Regen', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Havoc DMG Bonus': 1.0 }
  },
  {
    id: 'rover-m', name: 'Rover (Male)', rarity: 5, element: 'Aero', weaponType: 'Sword',
    bestWeapon: '-', bestEcho: '-', recommendedSets: '-',
    mainStat4: '-', mainStat3: '-', mainStat1: '-', weights: {}
  },
  {
    id: 'rover-f', name: 'Rover (Female)', rarity: 5, element: 'Aero', weaponType: 'Sword',
    bestWeapon: '-', bestEcho: '-', recommendedSets: '-',
    mainStat4: '-', mainStat3: '-', mainStat1: '-', weights: {}
  },
  {
    id: 'shorekeeper', reference: shorekeeperReference, name: 'Shorekeeper', rarity: 5, element: 'Spectro', weaponType: 'Rectifier',
    bestWeapon: 'Stellar Symphony', bestEcho: 'Fallacy of No Return', recommendedSets: '5-pc Rejuvenating Glow',
    mainStat4: 'Healing Bonus or Crit DMG', mainStat3: 'Energy Regen or HP%', mainStat1: 'HP%',
    weights: { 'Energy Regen': 2.0, 'HP%': 1.5, 'Crit DMG': 1.0, 'Resonance Skill DMG Bonus': 0.5 }
  },
  {
    id: 'sigrika', reference: sigrikaReference, name: 'Sigrika', rarity: 5, element: 'Aero', weaponType: 'Gauntlet',
    bestWeapon: 'Solsworn Ciphers', bestEcho: 'Nameless Explorer', recommendedSets: '5-pc Sound of True Name',
    mainStat4: 'Crit DMG or Crit Rate', mainStat3: 'Energy Regen or ATK%', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Aero DMG Bonus': 1.0 }
  },
  {
    id: 'suisui', reference: suisuiReference, name: 'Suisui', rarity: 5, element: 'Glacio', weaponType: 'Rectifier',
    bestWeapon: "Firstlight's Herald", bestEcho: 'Forbidden Bastion', recommendedSets: '5-pc Song of Feathered Trace',
    mainStat4: 'Healing Bonus or HP%', mainStat3: 'Energy Regen or HP%', mainStat1: 'HP%',
    weights: { 'Energy Regen': 1.5, 'HP%': 1.0, 'Healing Bonus': 1.0 }
  },
  {
    id: 'suoming', reference: suomingReference, name: 'Suoming', rarity: 5, element: 'Electro', weaponType: 'Sword',
    bestWeapon: 'Unspoken Rue', bestEcho: 'Reminiscence: Suhsin the Inevitable', recommendedSets: '5-pc Heart of Sworn Vigil',
    mainStat4: 'Crit DMG or Crit Rate', mainStat3: 'Electro DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Electro DMG Bonus': 1.0 }
  },
  {
    id: 'verina', reference: verinaReference, name: 'Verina', rarity: 5, element: 'Spectro', weaponType: 'Rectifier',
    bestWeapon: 'Stellar Symphony', bestEcho: 'Fallacy of No Return', recommendedSets: '5-pc Rejuvenating Glow',
    mainStat4: 'Healing Bonus or ATK%', mainStat3: 'Energy Regen', mainStat1: 'ATK%',
    weights: { 'Energy Regen': 1.5, 'ATK%': 1.0, 'Healing Bonus': 1.0 }
  },
  {
    id: 'xiangli-yao', reference: xiangliYaoReference, name: 'Xiangli Yao', rarity: 5, element: 'Electro', weaponType: 'Gauntlet',
    bestWeapon: "Verity's Handle", bestEcho: 'Nightmare: Thundering Mephis', recommendedSets: '5-pc Void Thunder',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Electro DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Electro DMG Bonus': 1.0 }
  },
  {
    id: 'yangyang-xuanling', reference: yangyangXuanlingReference, name: 'Yangyang Xuanling', rarity: 5, element: 'Havoc', weaponType: 'Sword',
    bestWeapon: 'Azure Oath', bestEcho: 'Thousand-Puppet Pavilion', recommendedSets: '5-pc Song of Feathered Trace',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Havoc DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Havoc DMG Bonus': 1.0 }
  },
  {
    id: 'yinlin', reference: yinlinReference, name: 'Yinlin', rarity: 5, element: 'Electro', weaponType: 'Rectifier',
    bestWeapon: 'Stringmaster', bestEcho: 'Impermanence Heron', recommendedSets: '5-pc Moonlit Clouds',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Electro DMG or Energy Regen', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Electro DMG Bonus': 1.0 }
  },
  {
    id: 'zani', reference: zaniReference, name: 'Zani', rarity: 5, element: 'Spectro', weaponType: 'Gauntlet',
    bestWeapon: 'Blazing Justice', bestEcho: 'Capitaneus', recommendedSets: '5-pc Eternal Radiance',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Spectro DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Spectro DMG Bonus': 1.0 }
  },
  {
    id: 'zhezhi', reference: zhezhiReference, name: 'Zhezhi', rarity: 5, element: 'Glacio', weaponType: 'Rectifier',
    bestWeapon: 'Rime-Draped Sprouts', bestEcho: 'Nightmare: Lampylumen Myriad', recommendedSets: '5-pc Empyrean Anthem',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Glacio DMG or Energy Regen', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Glacio DMG Bonus': 1.0 }
  },

  // ============================================
  // 4-STAR CHARACTERS
  // ============================================
  {
    id: 'aalto', reference: aaltoReference, name: 'Aalto', rarity: 4, element: 'Aero', weaponType: 'Pistol',
    bestWeapon: 'The Last Dance', bestEcho: 'Impermanence Heron', recommendedSets: '5-pc Moonlit Clouds',
    mainStat4: 'Crit DMG or Crit Rate', mainStat3: 'Aero DMG or Energy Regen', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Aero DMG Bonus': 1.0 }
  },
  {
    id: 'baizhi', reference: baizhiReference, name: 'Baizhi', rarity: 4, element: 'Glacio', weaponType: 'Rectifier',
    bestWeapon: 'Stellar Symphony', bestEcho: 'Bell-Borne Geochelone', recommendedSets: '5-pc Rejuvenating Glow',
    mainStat4: 'Healing Bonus or HP%', mainStat3: 'Energy Regen', mainStat1: 'HP%',
    weights: { 'Energy Regen': 1.5, 'HP%': 1.0, 'Healing Bonus': 1.0 }
  },
  {
    id: 'buling', reference: bulingReference, name: 'Buling', rarity: 4, element: 'Electro', weaponType: 'Rectifier',
    bestWeapon: 'Stellar Symphony', bestEcho: 'Fallacy of No Return', recommendedSets: '5-pc Rejuvenating Glow',
    mainStat4: 'Healing Bonus or ATK%', mainStat3: 'Energy Regen', mainStat1: 'ATK%',
    weights: { 'Energy Regen': 1.5, 'ATK%': 1.0, 'Healing Bonus': 1.0 }
  },
  {
    id: 'chixia', reference: chixiaReference, name: 'Chixia', rarity: 4, element: 'Fusion', weaponType: 'Pistol',
    bestWeapon: 'The Last Dance', bestEcho: 'Nightmare: Inferno Rider', recommendedSets: '5-pc Molten Rift',
    mainStat4: 'Crit DMG or Crit Rate', mainStat3: 'Fusion DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Fusion DMG Bonus': 1.0 }
  },
  {
    id: 'danjin', reference: danjinReference, name: 'Danjin', rarity: 4, element: 'Havoc', weaponType: 'Sword',
    bestWeapon: 'Blazing Brilliance', bestEcho: 'Nightmare: Crownless', recommendedSets: '5-pc Havoc Eclipse',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Havoc DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Havoc DMG Bonus': 1.0 }
  },
  {
    id: 'lumi', reference: lumiReference, name: 'Lumi', rarity: 4, element: 'Electro', weaponType: 'Broadblade',
    bestWeapon: 'Lustrous Razor', bestEcho: 'Impermanence Heron', recommendedSets: '5-pc Moonlit Clouds',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Electro DMG or Energy Regen', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Electro DMG Bonus': 1.0 }
  },
  {
    id: 'mortefi', reference: mortefiReference, name: 'Mortefi', rarity: 4, element: 'Fusion', weaponType: 'Pistol',
    bestWeapon: 'Static Mist', bestEcho: 'Hecate', recommendedSets: '5-pc Empyrean Anthem',
    mainStat4: 'Crit Rate', mainStat3: 'Fusion DMG or Energy Regen', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Fusion DMG Bonus': 1.0 }
  },
  {
    id: 'sanhua', reference: sanhuaReference, name: 'Sanhua', rarity: 4, element: 'Glacio', weaponType: 'Sword',
    bestWeapon: 'Emerald of Genesis', bestEcho: 'Impermanence Heron', recommendedSets: '5-pc Moonlit Clouds',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Glacio DMG or Energy Regen', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Glacio DMG Bonus': 1.0 }
  },
  {
    id: 'taoqi', reference: taoqiReference, name: 'Taoqi', rarity: 4, element: 'Havoc', weaponType: 'Broadblade',
    bestWeapon: 'Dauntless Evernight', bestEcho: 'Bell-Borne Geochelone', recommendedSets: '5-pc Moonlit Clouds',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Havoc DMG', mainStat1: 'DEF%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'DEF%': 1.0, 'Havoc DMG Bonus': 1.0 }
  },
  {
    id: 'yangyang', reference: yangyangReference, name: 'Yangyang', rarity: 4, element: 'Aero', weaponType: 'Sword',
    bestWeapon: 'Emerald of Genesis', bestEcho: 'Bell-Borne Geochelone', recommendedSets: '5-pc Moonlit Clouds',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Aero DMG', mainStat1: 'ATK%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'ATK%': 0.8, 'Aero DMG Bonus': 1.0 }
  },
  {
    id: 'youhu', reference: youhuReference, name: 'Youhu', rarity: 4, element: 'Glacio', weaponType: 'Gauntlet',
    bestWeapon: 'Abyss Surges', bestEcho: 'Bell-Borne Geochelone', recommendedSets: '5-pc Rejuvenating Glow',
    mainStat4: 'Healing Bonus or ATK%', mainStat3: 'Energy Regen or ATK%', mainStat1: 'ATK%',
    weights: { 'Energy Regen': 1.5, 'ATK%': 1.0, 'Healing Bonus': 1.0 }
  },
  {
    id: 'yuanwu', reference: yuanwuReference, name: 'Yuanwu', rarity: 4, element: 'Electro', weaponType: 'Gauntlet',
    bestWeapon: 'Abyss Surges', bestEcho: 'Nightmare: Tempest Mephis', recommendedSets: '5-pc Empyrean Anthem',
    mainStat4: 'Crit Rate or Crit DMG', mainStat3: 'Electro DMG', mainStat1: 'DEF%',
    weights: { 'Crit Rate': 1.0, 'Crit DMG': 1.0, 'DEF%': 1.0, 'Electro DMG Bonus': 1.0 }
  }
];
