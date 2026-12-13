import type { CharacterReference } from './referenceTypes';

export const lumiReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Lumi/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Outro Skill (Escorting) exact DMG Amplification percentage and duration were truncated on wiki fetch; no values inferred.',
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Lumi, Navigator of Lollo Logistics',
  roles: [
    'Sub-DPS / Support',
    'Basic Attack DMG',
    'Resonance Skill DMG Amplification'
  ],
  recommendedWeaponId: 'lustrous-razor',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 680.0, baseAtk: 27.0, baseDef: 72.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 1768.0, baseAtk: 70.2, baseDef: 184.32 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2222.24, baseAtk: 89.91, baseDef: 231.12 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 3367.7, baseAtk: 135.0, baseDef: 349.92 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 3814.8, baseAtk: 156.06, baseDef: 396.72 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 4392.8, baseAtk: 178.47, baseDef: 456.48 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 4848.4, baseAtk: 199.26, baseDef: 502.56 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 5419.6, baseAtk: 221.94, baseDef: 561.6 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 5873.84, baseAtk: 241.38, baseDef: 608.62 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 6447.62, baseAtk: 265.41, baseDef: 668.25 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 6900.64, baseAtk: 278.91, baseDef: 714.94 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 7473.2, baseAtk: 301.5, baseDef: 774.0 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 7927.32, baseAtk: 315.0, baseDef: 820.69 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 8500.0, baseAtk: 337.5, baseDef: 879.98 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Howler Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Thundering Tacet Core': 3, 'Terraspawn Fungus': 4, 'MF Howler Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Thundering Tacet Core': 6, 'Terraspawn Fungus': 8, 'MF Howler Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Thundering Tacet Core': 9, 'Terraspawn Fungus': 12, 'HF Howler Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Thundering Tacet Core': 12, 'Terraspawn Fungus': 16, 'HF Howler Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Thundering Tacet Core': 16, 'Terraspawn Fungus': 20, 'FF Howler Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Thundering Tacet Core': 46,
      'Terraspawn Fungus': 60,
      'LF Howler Core': 4,
      'MF Howler Core': 12,
      'HF Howler Core': 12,
      'FF Howler Core': 4
    }
  },
  mechanics: [
    'Yellow Light Mode (ranged) & Red Light Mode (melee): switched via Resonance Skill Pounce (Yellow → Red) and Rebound (Red → Yellow). In Yellow Light Mode, dodging enters Zoom Mode to auto-fire Glitters (Basic Attack DMG).',
    'Yellow Light Spark & Red Light Spark (max 100 each): restored by hitting targets in the active mode (Intro Skill Special Delivery also restores Yellow Light Spark).',
    'Energized Pounce / Energized Rebound & Spotlight Modes: at 100 Yellow Light Spark, Resonance Skill becomes Energized Pounce (Basic Attack DMG) and enters Red Spotlight Mode (boosts 4 Red Light Basic/Heavy Attacks); at 100 Red Light Spark, Resonance Skill becomes Energized Rebound (Basic Attack DMG) and enters Yellow Spotlight Mode (replaces 6 Glitters with Glares).',
    'Laser (Outro consumption): casting Outro Skill consumes all Sparks in the current mode; at 25+ Sparks consumed, fires 1 Laser beam per 25 Sparks (up to 4 beams, considered Basic Attack DMG).'
  ],
  modes: [],
  skills: [
    {
      id: 'navigation-support',
      category: 'Basic Attack',
      name: 'Navigation Support',
      actions: [
        { name: 'Yellow Light: Basic Attack', level1: '16.00%×3', level10: '31.81%×3' },
        { name: 'Yellow Light: Glitter (Zoom)', level1: '32.00%', level10: '63.62%', damageClassification: 'Basic Attack DMG' },
        { name: 'Yellow Light: Plunging Attack', level1: '48.00%', level10: '95.43%', staminaCost: 30 },
        { name: 'Red Light: Basic Attack 1', level1: '45.60%', level10: '90.66%' },
        { name: 'Red Light: Basic Attack 2', level1: '54.15% + 10.83%×5', level10: '107.66% + 21.54%×5' },
        { name: 'Red Light: Basic Attack 3', level1: '32.49% + 75.81%', level10: '64.60% + 150.72%' },
        { name: 'Red Light: Heavy Attack', level1: '33.25%×2', level10: '66.11%×2', staminaCost: 25, damageClassification: 'Basic Attack DMG' },
        { name: 'Red Light: Plunging Attack', level1: '57.00%', level10: '113.33%', staminaCost: 30 },
        { name: 'Red Light: Dodge Counter', level1: '84.15% + 16.83%×5', level10: '167.30% + 33.46%×5' }
      ],
      descriptions: [
        'Yellow Light Mode: Squeakie fires 3 ranged Electro shots; dodging enters Zoom Mode to auto-fire Glitters (Basic Attack DMG).',
        'Red Light Mode: 3-stage melee Electro combo, Heavy Attack (considered Basic Attack DMG), Plunging Attack, and Dodge Counter.'
      ]
    },
    {
      id: 'searchlight-service',
      category: 'Resonance Skill',
      name: 'Searchlight Service',
      actions: [
        { name: 'Pounce', level1: '91.20%', level10: '181.32%', staminaCost: 30 },
        { name: 'Rebound', level1: '87.40%', level10: '173.76%', staminaCost: 30 }
      ],
      descriptions: [
        'Pounce (Yellow Light Mode): consumes 30 STA to pounce on the target and switch to Red Light Mode (free STA cost when switching onto the field).',
        'Rebound (Red Light Mode): consumes 30 STA to leap backward, attack, and switch to Yellow Light Mode.'
      ]
    },
    {
      id: 'squeakie-express',
      category: 'Resonance Liberation',
      name: 'Squeakie Express',
      actions: [
        { name: 'Skill DMG', level1: '480.00%', level10: '954.29%', cooldownSeconds: 20, energyCost: 125, concertoGain: 20 }
      ],
      descriptions: [
        'Throws giant Squeakie at the target, dealing Electro DMG.'
      ]
    },
    {
      id: 'signal-light',
      category: 'Forte Circuit',
      name: 'Signal Light',
      actions: [
        { name: 'Energized Pounce', level1: '92.20%×2', level10: '183.31%×2', concertoGain: 12, damageClassification: 'Basic Attack DMG' },
        { name: 'Energized Rebound', level1: '126.60%', level10: '251.70%', concertoGain: 12, damageClassification: 'Basic Attack DMG' },
        { name: 'Glare (Yellow Spotlight)', level1: '41.00%', level10: '81.52%', damageClassification: 'Basic Attack DMG' },
        { name: 'Red Spotlight: Basic Attack 1', level1: '60.48%', level10: '120.25%' },
        { name: 'Red Spotlight: Basic Attack 2', level1: '69.57% + 13.92%×5', level10: '138.32% + 27.67%×5' },
        { name: 'Red Spotlight: Basic Attack 3', level1: '47.15% + 110.00%', level10: '93.73% + 218.69%' },
        { name: 'Red Spotlight: Heavy Attack', level1: '44.35%×2', level10: '88.18%×2', damageClassification: 'Basic Attack DMG' },
        { name: 'Single Laser Beam', level1: '37.50%', level10: '74.56%', damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'At 100 Yellow Light Spark, casts Energized Pounce (Basic Attack DMG) and enters Red Spotlight Mode (4 boosted Red Light Basic/Heavy Attacks with extra Spark regen).',
        'At 100 Red Light Spark, casts Energized Rebound (Basic Attack DMG) and enters Yellow Spotlight Mode (6 Glares replacing Glitters with extra Spark regen).',
        'Casting Outro Skill consumes all current Sparks to fire 1 Laser beam per 25 Sparks consumed (up to 4 beams, Basic Attack DMG).'
      ]
    },
    {
      id: 'special-delivery',
      category: 'Intro Skill',
      name: 'Special Delivery',
      actions: [
        { name: 'Skill DMG', level1: '28.34%×3', level10: '56.33%×3', concertoGain: 10 }
      ],
      descriptions: [
        'Enters Yellow Light Mode, attacks the target dealing Electro DMG, and restores Yellow Light Spark.'
      ]
    },
    {
      id: 'escorting',
      category: 'Outro Skill',
      name: 'Escorting',
      actions: [],
      descriptions: [
        'Exact DMG Amplification percentage and duration truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'pathfinding',
      category: 'Inherent Skill',
      name: 'Pathfinding',
      actions: [],
      descriptions: [
        'Gain 10% Electro DMG Bonus when in Red Light Mode.'
      ]
    },
    {
      id: 'expediting',
      category: 'Inherent Skill',
      name: 'Expediting',
      actions: [],
      descriptions: [
        'Casting Energized Pounce or Energized Rebound increases ATK by 10% for 5s.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'expediting' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'pathfinding' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "parcel-to-be-delivered",
      "name": "Parcel To Be Delivered",
      "descriptions": [
        "After casting Energized Rebound, additionally recovers 60 STA within 3s."
      ]
    },
    {
      "sequence": 2,
      "id": "lollo-logistics-ready-to-help",
      "name": "Lollo Logistics, Ready to Help",
      "descriptions": [
        "Energized Pounce and Energized Rebound ignore 20% of the target's DEF."
      ]
    },
    {
      "sequence": 3,
      "id": "priority-parcel-in-transit",
      "name": "Priority Parcel In Transit",
      "descriptions": [
        "The DMG of Resonance Liberation Squeakie Express is increased by 30%."
      ]
    },
    {
      "sequence": 4,
      "id": "captain-lumi-at-your-service",
      "name": "Captain Lumi, At Your Service",
      "descriptions": [
        "Gain 30% Basic Attack DMG Bonus."
      ]
    },
    {
      "sequence": 5,
      "id": "parcel-collected-on-time",
      "name": "Parcel Collected On Time",
      "descriptions": [
        "When Spark is fully recovered, Laser DMG Multiplier is increased by 100%."
      ]
    },
    {
      "sequence": 6,
      "id": "give-me-a-five-star-rating",
      "name": "Give Me A Five-star Rating",
      "descriptions": [
        "Casting Resonance Liberation Squeakie Express increases all team members' ATK by 20% for 20s."
      ]
    }
  ]
} as const satisfies CharacterReference;
