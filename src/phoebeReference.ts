import type { CharacterReference } from './referenceTypes';

export const phoebeReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Phoebe/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Phoebe, Acolyte of the Order of the Deep',
  roles: [
    'Main Damage Dealer',
    'Sub-DPS / Support',
    'Heavy Attack DMG',
    'Spectro Frazzle',
    'Traction'
  ],
  recommendedWeaponId: 'luminous-hymn',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 866.0, baseAtk: 33.0, baseDef: 103.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2251.6, baseAtk: 85.8, baseDef: 263.68 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2830.09, baseAtk: 109.89, baseDef: 330.63 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4288.87, baseAtk: 165.0, baseDef: 500.58 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4858.26, baseAtk: 190.74, baseDef: 567.53 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5594.36, baseAtk: 218.13, baseDef: 653.02 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6174.58, baseAtk: 243.54, baseDef: 718.94 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6902.02, baseAtk: 271.26, baseDef: 803.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7480.51, baseAtk: 295.02, baseDef: 870.66 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 8211.24, baseAtk: 324.39, baseDef: 955.97 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8788.17, baseAtk: 340.89, baseDef: 1022.76 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9517.34, baseAtk: 368.5, baseDef: 1107.25 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 10095.67, baseAtk: 385.0, baseDef: 1174.04 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10825.0, baseAtk: 412.5, baseDef: 1258.87 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Cleansing Conch': 3, 'Firecracker Jewelweed': 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Cleansing Conch': 6, 'Firecracker Jewelweed': 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Cleansing Conch': 9, 'Firecracker Jewelweed': 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Cleansing Conch': 12, 'Firecracker Jewelweed': 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Cleansing Conch': 16, 'Firecracker Jewelweed': 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Cleansing Conch': 46,
      'Firecracker Jewelweed': 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Prayer (max 120, +5/s passive) & Dual Stances (Absolution / Confession): at 120 Prayer (and 0 Divine Voice), hold Basic Attack to cast Heavy Attack Absolution Litany (+1 Spectro Frazzle, enters Absolution DPS stance, restores 60 Divine Voice) or hold Resonance Skill to cast Utter Confession (+1 Spectro Frazzle, enters Confession Spectro Frazzle support stance, +40 Concerto, restores 60 Divine Voice).',
    'Divine Voice (max 60) & Heavy Attack: Starflash: after Basic Attack Stage 3 or Dodge Counter, Heavy Attack becomes Starflash (costs 30 Divine Voice; 15 in Absolution). Absolution grants +256% DMG Amplification against targets with Spectro Frazzle; Confession applies 5 stacks of Spectro Frazzle.',
    'Ring of Mirrors (30s, from Resonance Skill): Stagnates up to 12 targets for 2s; recasting teleports Phoebe to the ring. Outside the ring, Basic Attack / Dodge Counter hitting the ring refracts Holy Light (Basic Attack DMG + pull-in, 0.5s CD); inside the ring, Basic Attack becomes Chamuel\'s Star (3-stage combo, Basic Attack DMG) and Dodge Counter becomes Chamuel\'s Star: Dodge Counter.'
  ],
  modes: [
    {
      id: 'absolution',
      label: 'Absolution',
      summary: 'Main DPS stance: Starflash costs 15 Divine Voice and gains +256% DMG Amplification vs. Spectro Frazzle; Resonance Liberation and Outro gain +255% DMG Multiplier.'
    },
    {
      id: 'confession',
      label: 'Confession',
      summary: 'Spectro Frazzle support stance: Starflash applies 5 stacks, Resonance Liberation applies 8 stacks, and Outro grants Silent Prayer (-10% Spectro RES, +100% Spectro Frazzle DMG Amplification, +50% damage interval for 30s).'
    }
  ],
  skills: [
    {
      id: 'o-come-divine-light',
      category: 'Basic Attack',
      name: 'O Come Divine Light',
      actions: [
        { name: 'Stage 1', level1: '14.85%', level10: '29.53%' },
        { name: 'Stage 2', level1: '11.25% + 13.75%', level10: '22.37% + 27.34%' },
        { name: 'Stage 3', level1: '7.17%×8', level10: '14.24%×8' },
        { name: 'Heavy Attack', level1: '20.80%×4', level10: '41.35%×4', staminaCost: 25 },
        { name: 'Mid-air Attack', level1: '23.25%×2', level10: '46.23%×2', staminaCost: 30 },
        { name: 'Mid-air Heavy Attack', staminaCost: 20 },
        { name: 'Dodge Counter', level1: '10.86%×8', level10: '21.58%×8' },
        { name: "Chamuel's Star: Dodge Counter", level1: '22.05%×6', level10: '43.84%×6' }
      ],
      descriptions: [
        'Perform up to 3 consecutive attacks of Holy Light dealing Spectro DMG. Mid-air Heavy Attack rides the staff for a distance (re-castable after Mid-air Dodge or Grapple).',
        "Inside Ring of Mirrors, Dodge Counter becomes Chamuel's Star: Dodge Counter."
      ]
    },
    {
      id: 'to-where-light-shines',
      category: 'Resonance Skill',
      name: 'To Where Light Shines',
      actions: [
        { name: 'Skill DMG', level1: '31.50%×2', level10: '62.63%×2', cooldownSeconds: 12 },
        { name: 'Ring of Mirrors: Refracted Holy Light', level1: '7.50%×2', level10: '14.92%×2', damageClassification: 'Basic Attack DMG' },
        { name: "Chamuel's Star: Stage 1", level1: '29.85%', level10: '59.35%', damageClassification: 'Basic Attack DMG' },
        { name: "Chamuel's Star: Stage 2", level1: '20.00%×2', level10: '39.77%×2', damageClassification: 'Basic Attack DMG' },
        { name: "Chamuel's Star: Stage 3", level1: '14.55%×6', level10: '28.93%×6', damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Summons a Ring of Mirrors (30s) at the target location, Stagnating up to 12 targets for 2s and dealing Spectro DMG. Recasting shortly after teleports Phoebe to the ring.',
        "Outside the ring, Basic Attack or Dodge Counter hitting it refracts Holy Light (Basic Attack DMG + pull-in, 0.5s CD); inside the ring, Basic Attack becomes Chamuel's Star (Basic Attack DMG)."
      ]
    },
    {
      id: 'dawn-of-enlightenment',
      category: 'Resonance Liberation',
      name: 'Dawn of Enlightenment',
      actions: [
        { name: 'Skill DMG', level1: '202.00%', level10: '401.60%', cooldownSeconds: 25, energyCost: 125, concertoGain: 20 }
      ],
      descriptions: [
        'Concentrates light into the Mirror of Enlightenment and smashes it, dealing Spectro DMG.',
        'Absolution Enhancement: increases DMG Multiplier by 255%. Confession Enhancement: applies 8 stacks of Spectro Frazzle to targets hit.'
      ]
    },
    {
      id: 'radiant-invocation',
      category: 'Forte Circuit',
      name: 'Radiant Invocation',
      actions: [
        { name: 'Heavy Attack: Absolution Litany', level1: '321.00%', level10: '638.19%', concertoGain: 10 },
        { name: 'Resonance Skill: Utter Confession', level1: '94.50%', level10: '187.88%', concertoGain: 40 },
        { name: 'Heavy Attack: Starflash', level1: '41.59%×3', level10: '82.69%×3', staminaCost: 25 }
      ],
      descriptions: [
        'At 120 Prayer (and 0 Divine Voice), hold Basic Attack for Absolution Litany (+1 Spectro Frazzle, enters Absolution, restores 60 Divine Voice) or hold Resonance Skill for Utter Confession (+1 Spectro Frazzle, enters Confession, restores 60 Divine Voice).',
        'Heavy Attack: Starflash replaces Heavy Attack after Basic Attack Stage 3 or Dodge Counter, consuming 30 Divine Voice (15 in Absolution; +256% DMG Amplification vs. Spectro Frazzle in Absolution; applies 5 stacks of Spectro Frazzle in Confession).'
      ]
    },
    {
      id: 'golden-grace',
      category: 'Intro Skill',
      name: 'Golden Grace',
      actions: [
        { name: 'Skill DMG', level1: '100.00%', level10: '198.81%', concertoGain: 10 }
      ],
      descriptions: [
        'Knocks back nearby targets and deals Spectro DMG.'
      ]
    },
    {
      id: 'attentive-heart',
      category: 'Outro Skill',
      name: 'Attentive Heart',
      actions: [],
      descriptions: [
        "Deals Spectro DMG equal to 528.41% of Phoebe's ATK to nearby targets.",
        'Absolution Enhancement: increases DMG Multiplier by 255%. Confession Enhancement: grants Silent Prayer to the active Resonator for 30s (or until switching to Absolution), reducing nearby targets\' Spectro RES by 10%, granting 100% Spectro Frazzle DMG Amplification, and extending Spectro Frazzle\'s damage interval by 50%.'
      ]
    },
    {
      id: 'presence',
      category: 'Inherent Skill',
      name: 'Presence',
      actions: [],
      descriptions: [
        'Mid-air Heavy Attack can be cast 1 more time.'
      ]
    },
    {
      id: 'revelation',
      category: 'Inherent Skill',
      name: 'Revelation',
      actions: [],
      descriptions: [
        'When in Absolution status or Confession status, Spectro DMG Bonus is increased by 12%.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'revelation' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'presence' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "warm-light-and-bedside-wishes",
      "name": "Warm Light and Bedside Wishes",
      "descriptions": [
        "When in Absolution, Resonance Liberation Dawn of Enlightenment now increases DMG Multiplier by 480% instead of 255%. When in Confession, Resonance Liberation Dawn of Enlightenment increases DMG Multiplier by 90% and applies Spectro Frazzle to the targets with the maximum stack the targets can receive."
      ]
    },
    {
      "sequence": 2,
      "id": "a-boat-adrift-in-tears",
      "name": "A Boat Adrift in Tears",
      "descriptions": [
        "When in Absolution, DMG dealt by Outro Skills to targets with Spectro FrazzleSpectro Frazzle- While Spectro Frazzle lasts, it deals periodic Spectro DMG to the target. The target loses 1 stack of the effect with each instance of damage. - The DMG of Spectro Frazzle scales with its stacks. is Amplified by 120%. When in Confession, Silent Prayer grants 120% more DMG Amplification for Spectro Frazzle."
      ]
    },
    {
      "sequence": 3,
      "id": "daisy-wreaths-and-dreams",
      "name": "Daisy Wreaths and Dreams",
      "descriptions": [
        "When in Absolution, the DMG Multiplier of Heavy Attack Starflash is increased by 91%. When in Confession, the DMG Multiplier of Heavy Attack Starflash is increased by 249%."
      ]
    },
    {
      "sequence": 4,
      "id": "ringing-bells-on-wings-aloft",
      "name": "Ringing Bells on Wings Aloft",
      "descriptions": [
        "When Basic Attack, Basic Attack Chamuel's Star, Dodge Counter, or Chamuel‘s Star: Dodge Counter hits, the target's Spectro RES is reduced by 10% for 30s."
      ]
    },
    {
      "sequence": 5,
      "id": "prayer-to-the-distant-light",
      "name": "Prayer to the Distant Light",
      "descriptions": [
        "Casting Intro Skill Golden Grace increases Phoebe's Spectro DMG Bonus by 12% for 15s."
      ]
    },
    {
      "sequence": 6,
      "id": "whispering-chirps-in-silence",
      "name": "Whispering Chirps in Silence",
      "descriptions": [
        "Targets entering the Ring of Mirrors are stagnated for an additional 2s. The stagnation effect affects all targets entering the Ring of Mirrors and can be applied to 12 targets max for each Ring of Mirrors. Each target will only be affected by this effect once. When in Absolution or Confession, summoning a Ring of Mirrors with Resonance Skill increases Phoebe's ATK by 10% for 20s, and triggers an extra Heavy Attack Starflash at the Ring of Mirrors' location. This Heavy Attack Starflash does not consume Divine Voice and is not considered as casting a Heavy Attack."
      ]
    }
  ]
} as const satisfies CharacterReference;
