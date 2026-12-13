import type { CharacterReference } from './referenceTypes';

export const danjinReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Danjin/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Forte Circuit table lists "Chaoscleave Healing" as "72.00%×7" (Lv. 1) to "143.15%×7" (Lv. 10), which may reflect full-gauge Chaoscleave DMG rather than healing; preserved verbatim for user verification.',
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Danjin, Ranger of Huanglong',
  roles: [
    'Main Damage Dealer',
    'Sub-DPS / Support',
    'Heavy Attack DMG',
    'Havoc DMG Amplification'
  ],
  recommendedWeaponId: 'emerald-of-genesis',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 755.0, baseAtk: 21.0, baseDef: 94.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 1963.0, baseAtk: 54.6, baseDef: 240.64 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2467.34, baseAtk: 69.93, baseDef: 301.74 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 3739.14, baseAtk: 105.0, baseDef: 456.84 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4235.55, baseAtk: 121.38, baseDef: 517.94 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 4877.3, baseAtk: 138.81, baseDef: 595.96 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5383.15, baseAtk: 154.98, baseDef: 656.12 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6017.35, baseAtk: 172.62, baseDef: 733.2 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 6521.69, baseAtk: 187.74, baseDef: 794.58 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7158.76, baseAtk: 206.43, baseDef: 872.44 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 7661.74, baseAtk: 216.93, baseDef: 933.39 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 8297.45, baseAtk: 234.5, baseDef: 1010.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 8801.66, baseAtk: 245.0, baseDef: 1071.45 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 9437.5, baseAtk: 262.5, baseDef: 1148.87 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'Crude Ring': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Strife Tacet Core': 3, 'Belle Poppy': 4, 'Basic Ring': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Strife Tacet Core': 6, 'Belle Poppy': 8, 'Basic Ring': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Strife Tacet Core': 9, 'Belle Poppy': 12, 'Improved Ring': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Strife Tacet Core': 12, 'Belle Poppy': 16, 'Improved Ring': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Strife Tacet Core': 16, 'Belle Poppy': 20, 'Tailored Ring': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Strife Tacet Core': 46,
      'Belle Poppy': 60,
      'Crude Ring': 4,
      'Basic Ring': 12,
      'Improved Ring': 12,
      'Tailored Ring': 4
    }
  },
  mechanics: [
    "HP Consumption & Incinerating Will (12s): each Resonance Skill Crimson Fragment attack consumes 3% of Danjin's Max HP (stops consuming below 1% HP). Crimson Erosion Stage 2 applies Incinerating Will, increasing Danjin's DMG dealt to the marked target by 20%.",
    'Ruby Blossom (max 120): gained when using Resonance Skill Crimson Fragment. At 60+ Ruby Blossom, hold Basic Attack to consume all Ruby Blossom and cast Heavy Attack: Chaoscleave (Heavy Attack DMG + self-heal), followed by Basic Attack for Heavy Attack: Scatterbloom.',
    'Full-Gauge Chaoscleave (120 Ruby Blossom): consuming 120 Ruby Blossom increases the DMG multiplier of Chaoscleave and Scatterbloom.'
  ],
  modes: [],
  skills: [
    {
      id: 'execution',
      category: 'Basic Attack',
      name: 'Execution',
      actions: [
        { name: 'Stage 1', level1: '28.80%', level10: '57.26%' },
        { name: 'Stage 2', level1: '29.60%', level10: '58.85%' },
        { name: 'Stage 3', level1: '40.00%', level10: '79.53%' },
        { name: 'Heavy Attack', level1: '18.67%×3', level10: '37.12%×3', staminaCost: 20 },
        { name: 'Mid-air Attack', level1: '49.60%', level10: '98.61%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '32.00%×3', level10: '63.62%×3' }
      ],
      descriptions: [
        'Perform up to 3 consecutive attacks dealing Havoc DMG.',
        'Dodge Counter: Ruby Shades — after a successful Dodge Counter, Danjin can use Resonance Skill Crimson Fragment to perform Crimson Erosion.'
      ]
    },
    {
      id: 'crimson-fragment',
      category: 'Resonance Skill',
      name: 'Crimson Fragment',
      actions: [
        { name: 'Carmine Gleam', level1: '19.20%×2', level10: '38.18%×2' },
        { name: 'Crimson Erosion Stage 1', level1: '32.40%×2', level10: '64.42%×2' },
        { name: 'Crimson Erosion Stage 2', level1: '30.00%×2', level10: '59.65%×2' },
        { name: 'Sanguine Pulse Stage 1', level1: '28.20%×2', level10: '56.07%×2' },
        { name: 'Sanguine Pulse Stage 2', level1: '21.60%×3', level10: '42.95%×3' },
        { name: 'Sanguine Pulse Stage 3', level1: '32.40%×3', level10: '64.42%×3' }
      ],
      descriptions: [
        "Each attack consumes 3% of Danjin's Max HP (stops below 1% HP) and restores Ruby Blossom.",
        'Carmine Gleam: standalone cast. Crimson Erosion (2 strikes): cast after Basic Attack 2, Dodge Counter, or Intro Skill Vindication; Stage 2 applies Incinerating Will (12s, +20% DMG taken from Danjin). Sanguine Pulse (3 strikes): cast after Basic Attack 3.'
      ]
    },
    {
      id: 'crimson-bloom',
      category: 'Resonance Liberation',
      name: 'Crimson Bloom',
      actions: [
        { name: 'Continuous Attack', level1: '24.69%×8', level10: '49.09%×8', cooldownSeconds: 16, energyCost: 100, concertoGain: 20 },
        { name: 'Scarlet Burst', level1: '197.50%', level10: '392.65%' }
      ],
      descriptions: [
        'Swings dual blades for 8 rapid consecutive attacks followed by 1 Scarlet Burst, dealing Havoc DMG.'
      ]
    },
    {
      id: 'serene-vigil',
      category: 'Forte Circuit',
      name: 'Serene Vigil',
      actions: [
        { name: 'Heavy Attack: Chaoscleave', level1: '30.00%×7', level10: '59.65%×7', damageClassification: 'Heavy Attack DMG' },
        { name: 'Heavy Attack: Scatterbloom', level1: '90.00%', level10: '178.93%', damageClassification: 'Heavy Attack DMG' },
        {
          name: 'Chaoscleave Healing (Wiki Label)',
          level1: '72.00%×7',
          level10: '143.15%×7',
          sourceNotes: ['Wiki table labels this row "Chaoscleave Healing" with ×7 scaling; verify against in-game table (likely full-gauge Chaoscleave DMG).']
        }
      ],
      descriptions: [
        'At 60+ Ruby Blossom, hold Basic Attack to consume all Ruby Blossom and cast Heavy Attack: Chaoscleave (Heavy Attack DMG + self-heal); consuming 120 Ruby Blossom increases the DMG multiplier of Chaoscleave and Scatterbloom.',
        'Press Basic Attack after Chaoscleave to cast Heavy Attack: Scatterbloom (Heavy Attack DMG).'
      ]
    },
    {
      id: 'vindication',
      category: 'Intro Skill',
      name: 'Vindication',
      actions: [
        { name: 'Skill DMG', level1: '25.00%×4', level10: '49.71%×4', concertoGain: 10 }
      ],
      descriptions: [
        'Unleashes a strike dealing Havoc DMG. Chains directly into Resonance Skill Crimson Erosion.'
      ]
    },
    {
      id: 'duality',
      category: 'Outro Skill',
      name: 'Duality',
      actions: [],
      descriptions: [
        'The incoming Resonator has their Havoc DMG Amplified by 23% for 14s or until they are switched out.'
      ]
    },
    {
      id: 'crimson-light',
      category: 'Inherent Skill',
      name: 'Crimson Light',
      actions: [],
      descriptions: [
        'Damage of Resonance Skill Crimson Erosion triggered by Dodge Counter: Ruby Shades is increased by 20%. The HP cost and stacks of Ruby Blossom recovered are doubled.'
      ]
    },
    {
      id: 'overflow',
      category: 'Inherent Skill',
      name: 'Overflow',
      actions: [],
      descriptions: [
        "After casting Resonance Skill Sanguine Pulse, Danjin's Heavy Attack DMG is increased by 30% for 5s."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'overflow' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'crimson-light' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "crimson-heart-of-justice",
      "name": "Crimson Heart of Justice",
      "descriptions": [
        "When Danjin attacks a target with Resonance Skill's Incinerating WillIncinerating WillWhen Danjin attacks a target with Resonance Skill's Incinerating Will, her damage dealt is increased by 20%., her ATK is increased by 5% for 6s, stacking up to 6 times. Danjin loses 1 stacks of this effect each time she takes damage."
      ]
    },
    {
      "sequence": 2,
      "id": "dusted-mirror",
      "name": "Dusted Mirror",
      "descriptions": [
        "When Danjin attacks a target with Resonance Skill's Incinerating WillIncinerating WillWhen Danjin attacks a target with Resonance Skill's Incinerating Will, her damage dealt is increased by 20%. her damage dealt is increased by 20%."
      ]
    },
    {
      "sequence": 3,
      "id": "fleeting-blossom",
      "name": "Fleeting Blossom",
      "descriptions": [
        "Resonance Liberation DMG Bonus is increased by 30%."
      ]
    },
    {
      "sequence": 4,
      "id": "solitary-carnation",
      "name": "Solitary Carnation",
      "descriptions": [
        "When Danjin has more than 60 \"Ruby Blossom\", her Crit. Rate is increased by 15%. This effect lasts until the end of Heavy Attack: Scatterbloom even after all \"Ruby Blossom\" is consumed when casting Heavy Attack: Chaoscleave."
      ]
    },
    {
      "sequence": 5,
      "id": "reigning-blade",
      "name": "Reigning Blade",
      "descriptions": [
        "Danjin's Havoc DMG Bonus is increased by 15%, and further increased by another 15% when her HP is lower than 60%."
      ]
    },
    {
      "sequence": 6,
      "id": "bloodied-jade",
      "name": "Bloodied Jade",
      "descriptions": [
        "Heavy Attack Chaoscleave increases the ATK of all team members by 20% for 20s."
      ]
    }
  ]
} as const satisfies CharacterReference;
