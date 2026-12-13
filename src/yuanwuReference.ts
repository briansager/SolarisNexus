import type { CharacterReference } from './referenceTypes';

export const yuanwuReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Yuanwu/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Yuanwu, Owner of the Boxing Gym',
  roles: [
    'Sub-DPS / Support',
    'Coordinated Attack',
    'Vibration Strength Reduction',
    'DEF-Scaling Damage'
  ],
  recommendedWeaponId: 'amity-accord',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 682.0, baseAtk: 18.0, baseDef: 134.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 1773.2, baseAtk: 46.8, baseDef: 343.04 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2228.78, baseAtk: 59.94, baseDef: 430.14 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 3377.6, baseAtk: 90.0, baseDef: 651.24 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 3826.02, baseAtk: 104.04, baseDef: 738.34 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 4405.72, baseAtk: 118.98, baseDef: 849.56 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 4862.66, baseAtk: 132.84, baseDef: 935.32 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 5435.54, baseAtk: 147.96, baseDef: 1045.2 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 5891.12, baseAtk: 160.92, baseDef: 1132.7 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 6466.59, baseAtk: 176.94, baseDef: 1243.69 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 6920.94, baseAtk: 185.94, baseDef: 1330.58 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 7495.18, baseAtk: 201.0, baseDef: 1440.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 7950.63, baseAtk: 210.0, baseDef: 1527.39 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 8525.0, baseAtk: 225.0, baseDef: 1637.75 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'Crude Ring': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Hidden Thunder Tacet Core': 3, 'Terraspawn Fungus': 4, 'Basic Ring': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Hidden Thunder Tacet Core': 6, 'Terraspawn Fungus': 8, 'Basic Ring': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Hidden Thunder Tacet Core': 9, 'Terraspawn Fungus': 12, 'Improved Ring': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Hidden Thunder Tacet Core': 12, 'Terraspawn Fungus': 16, 'Improved Ring': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Hidden Thunder Tacet Core': 16, 'Terraspawn Fungus': 20, 'Tailored Ring': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Hidden Thunder Tacet Core': 46,
      'Terraspawn Fungus': 60,
      'Crude Ring': 4,
      'Basic Ring': 12,
      'Improved Ring': 12,
      'Tailored Ring': 4
    }
  },
  mechanics: [
    'Thunder Wedge (12s) & Thunder Field: Resonance Skill summons a Thunder Wedge that creates a Thunder Field. While inside, the active character triggers a Coordinated Attack from Thunder Wedge on hit (once every 1.2s, effect lasts 1.5s). Rumbling Spark and Resonance Liberation Blazing Might immediately detonate Thunder Wedge for Resonance Skill DMG.',
    'Readiness (max 100): while Thunder Wedge is on the field, Yuanwu gains 6 Readiness per second (even off-field) and 5 Readiness per Thunder Wedge Coordinated Attack hit.',
    'Rumbling Spark & Lightning Infused (10s): at 100 Readiness, Resonance Skill becomes Thunder Uprising; holding Resonance Skill consumes all Readiness to cast Rumbling Spark (+25 Concerto) and enter Lightning Infused (greatly increased interruption resistance, larger Basic Attack range, faster Heavy/Dodge Counter, enhanced Vibration Strength reduction, and unlocks Thunderweaver after Heavy Attack or Counterattack). Does not recover Readiness while active.'
  ],
  modes: [],
  skills: [
    {
      id: 'leihuangquan',
      category: 'Basic Attack',
      name: 'Leihuangquan',
      actions: [
        { name: 'Stage 1', level1: '24.70%', level10: '49.11%' },
        { name: 'Stage 2', level1: '26.06%×2', level10: '51.81%×2' },
        { name: 'Stage 3', level1: '10.99%×2 + 16.48%×2', level10: '21.84%×2 + 32.76%×2' },
        { name: 'Stage 4', level1: '26.06%×2', level10: '51.81%×2' },
        { name: 'Stage 5', level1: '24.70%×2 + 32.94%', level10: '49.11%×2 + 65.48%' },
        { name: 'Heavy Attack', level1: '80.00%', level10: '159.05%', staminaCost: 20 },
        { name: 'Mid-air Attack', level1: '49.60%', level10: '98.61%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '57.60%×2', level10: '114.52%×2' }
      ],
      descriptions: [
        'Perform up to 5 consecutive attacks dealing Electro DMG.'
      ]
    },
    {
      id: 'leihuang-master',
      category: 'Resonance Skill',
      name: 'Leihuang Master',
      actions: [
        { name: 'Thunder Wedge Skill DMG (DEF)', level1: '12.00%', level10: '23.86%', cooldownSeconds: 3, concertoGain: 3 },
        { name: 'Thunder Wedge Coordinated Attack DMG (DEF)', level1: '4.00%', level10: '7.96%' },
        { name: 'Thunder Wedge Detonation DMG (DEF)', level1: '30.00%', level10: '59.65%', damageClassification: 'Resonance Skill DMG' },
        { name: 'Rumbling Spark DMG (DEF)', level1: '54.60%', level10: '108.54%', concertoGain: 25 }
      ],
      descriptions: [
        'Summons Thunder Wedge for 12s, dealing Electro DMG and forming a Thunder Field that triggers a Coordinated Attack on active-character hits every 1.2s.',
        'Forte Circuit Rumbling Spark and Resonance Liberation Blazing Might immediately detonate Thunder Wedge for Electro DMG (considered Resonance Skill DMG).'
      ]
    },
    {
      id: 'blazing-might',
      category: 'Resonance Liberation',
      name: 'Blazing Might',
      actions: [
        { name: 'Skill DMG (DEF)', level1: '88.00%×2', level10: '174.96%×2', cooldownSeconds: 20, energyCost: 125, concertoGain: 20 }
      ],
      descriptions: [
        'Grants Forte Circuit Lightning Infused status to all nearby team members for 10s, then delivers a powerful blow dealing Electro DMG.'
      ]
    },
    {
      id: 'unassuming-blade',
      category: 'Forte Circuit',
      name: 'Unassuming Blade',
      actions: [
        { name: 'Thunder Uprising (DEF)', level1: '20.00%', level10: '39.77%' },
        { name: 'Lightning Infused Basic Attack Stage 1 (DEF)', level1: '12.35%', level10: '24.56%' },
        { name: 'Lightning Infused Basic Attack Stage 2 (DEF)', level1: '13.03%×2', level10: '25.91%×2' },
        { name: 'Lightning Infused Basic Attack Stage 3 (DEF)', level1: '5.50%×2 + 8.24%×2', level10: '10.92%×2 + 16.38%×2' },
        { name: 'Lightning Infused Basic Attack Stage 4 (DEF)', level1: '5.77%×5', level10: '11.46%×5' },
        { name: 'Lightning Infused Basic Attack Stage 5 (DEF)', level1: '8.24%×3 + 16.47%', level10: '16.37%×3 + 32.74%' },
        { name: 'Lightning Infused Heavy Attack (DEF)', level1: '15.60%', level10: '31.02%', staminaCost: 20 },
        { name: 'Thunderweaver (DEF)', level1: '15.60% + 10.40%×2', level10: '31.02% + 20.68%×2', damageClassification: 'Basic Attack DMG' },
        { name: 'Lightning Infused Dodge Counter (DEF)', level1: '21.76% + 16.32%×2', level10: '43.27% + 32.45%×2' }
      ],
      descriptions: [
        'At 100 Readiness, Resonance Skill becomes Thunder Uprising; holding Resonance Skill consumes all Readiness to cast Rumbling Spark and enter Lightning Infused for 10s.',
        'In Lightning Infused, Yuanwu gains enhanced interruption resistance, improved Vibration Strength reduction, and can cast Thunderweaver (considered Basic Attack DMG) within 3s after a Heavy Attack or successful Counterattack.'
      ]
    },
    {
      id: 'thunder-bombardment',
      category: 'Intro Skill',
      name: 'Thunder Bombardment',
      actions: [
        { name: 'Skill DMG (DEF)', level1: '32.00%', level10: '63.62%', concertoGain: 10 }
      ],
      descriptions: [
        'Attacks the target dealing Electro DMG.'
      ]
    },
    {
      id: 'lightning-manipulation',
      category: 'Outro Skill',
      name: 'Lightning Manipulation',
      actions: [],
      descriptions: [
        'Unleashes thunderbolts in an area centered around the skill target, greatly reducing the Vibration Strength of enemies upon impact.'
      ]
    },
    {
      id: 'thunderous-determination',
      category: 'Inherent Skill',
      name: 'Thunderous Determination',
      actions: [],
      descriptions: [
        'The DMG multiplier of Resonance Skill Thunder Uprising is increased by 40%, and its reduction efficiency of enemy Vibration Strength is enhanced.'
      ]
    },
    {
      id: 'reserved-confidence',
      category: 'Inherent Skill',
      name: 'Reserved Confidence',
      actions: [],
      descriptions: [
        'The ranges of Resonance Skills Thunder Field and Thunder Uprising are greatly expanded. When switched off the field during combat, if Readiness is not full, Yuanwu automatically leaves 1 Resonance Skill Thunder Wedge in place.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'reserved-confidence' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'thunderous-determination' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "steaming-cup-of-justice",
      "name": "Steaming Cup of Justice",
      "descriptions": [
        "When Yuanwu is in Forte Circuit's Lightning Infused state, his Basic Attack Speed is increased by 20%, and his Heavy Attack Speed is increased by 20%."
      ]
    },
    {
      "sequence": 2,
      "id": "fierce-heart-serene-mind",
      "name": "Fierce Heart, Serene Mind",
      "descriptions": [
        "Intro Skill Thunder Bombardment additionally recovers 15 Resonance Energy for Yuanwu."
      ]
    },
    {
      "sequence": 3,
      "id": "upholder-of-integrity",
      "name": "Upholder of Integrity",
      "descriptions": [
        "When the Coordinated Attacks of Resonance Skill's Thunder Wedge hits a target, the damage is additionally increased by 20% of Yuanwu's DEF."
      ]
    },
    {
      "sequence": 4,
      "id": "retributive-knuckles",
      "name": "Retributive Knuckles",
      "descriptions": [
        "When casting Resonance Liberation Blazing Might, the on-field character will gain a Shield equal to 200% of Yuanwu's DEF for 10s."
      ]
    },
    {
      "sequence": 5,
      "id": "neighborhood-protector",
      "name": "Neighborhood Protector",
      "descriptions": [
        "When Resonance Skill Thunder Wedge is on the field, Yuanwu's Resonance Liberation DMG Bonus is increased by 50%."
      ]
    },
    {
      "sequence": 6,
      "id": "defender-of-all-realms",
      "name": "Defender of All Realms",
      "descriptions": [
        "All team members nearby within the range of Resonance Skill Thunder Wedge will gain a 32% DEF increase, lasting 3s."
      ]
    }
  ]
} as const satisfies CharacterReference;
