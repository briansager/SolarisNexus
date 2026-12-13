import type { CharacterReference } from './referenceTypes';

export const encoreReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Encore/Combat) & Wuthering Waves DB',
    verification: 'user-supplied',
    unresolved: [
      'Basic Attack (Wooly Attack), Resonance Skill (Flaming Woolies / Energetic Welcome), Resonance Liberation (Cosmos Rave), Forte Circuit (Black & White Woolies: Cloudy Frenzy / Cosmos Rupture), and Intro Skill (Woolies Helpers) full Lv. 1/10 multiplier tables were not present on the Encore/Combat wiki snippet; only verified Lv. 1 values and mechanics are included, with missing Lv. 10 values omitted.',
      'Resonance Chain S1–S6 exact numerical details for S3–S5 were not fully retrieved; no values inferred.'
    ]
  },
  title: 'Encore, Consultant of the Black Shores',
  roles: [
    'Main Damage Dealer',
    'Basic Attack DMG',
    'Resonance Liberation DMG'
  ],
  recommendedWeaponId: 'stringmaster',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 841.0, baseAtk: 34.0, baseDef: 102.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2186.6, baseAtk: 88.4, baseDef: 261.12 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2748.39, baseAtk: 113.22, baseDef: 327.42 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4165.05, baseAtk: 170.0, baseDef: 495.72 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4718.01, baseAtk: 196.52, baseDef: 562.02 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5432.86, baseAtk: 224.74, baseDef: 646.68 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5996.33, baseAtk: 250.92, baseDef: 711.96 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6702.77, baseAtk: 279.48, baseDef: 795.6 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7264.56, baseAtk: 303.96, baseDef: 862.21 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7974.19, baseAtk: 334.22, baseDef: 946.69 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8534.47, baseAtk: 351.22, baseDef: 1012.83 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9242.59, baseAtk: 379.67, baseDef: 1096.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9804.23, baseAtk: 396.67, baseDef: 1162.64 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10512.5, baseAtk: 425.0, baseDef: 1246.64 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Rage Tacet Core': 3, 'Pecok Flower': 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Rage Tacet Core': 6, 'Pecok Flower': 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Rage Tacet Core': 9, 'Pecok Flower': 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Rage Tacet Core': 12, 'Pecok Flower': 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Rage Tacet Core': 16, 'Pecok Flower': 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Rage Tacet Core': 46,
      'Pecok Flower': 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Mayhem (max 100): restored on hit by Normal Attack Wooly Attack, Resonance Skill Flaming Woolies, Energetic Welcome, Intro Skill Woolies Helpers, and any hit during Resonance Liberation Cosmos Rave.',
    'Cloudy Frenzy & Cosmos Rupture: at 100 Mayhem, casting Heavy Attack consumes all Mayhem to enter Mayhem state (70% DMG reduction; switching characters does not interrupt it). When the state ends, Encore casts Cloudy Frenzy (normal state) or Cosmos Rupture (during Cosmos Rave), both dealing Fusion DMG considered Resonance Liberation DMG.',
    'Cosmos Rave (Resonance Liberation): replaces Basic Attack with Cosmos - Frolicking (4-stage melee combo, Basic Attack DMG), Heavy Attack with Cosmos - Heavy Attack (Heavy Attack DMG), Resonance Skill with Cosmos - Rampage (Resonance Skill DMG), and Dodge Counter with Cosmos - Dodge Counter (Basic Attack DMG).'
  ],
  modes: [],
  skills: [
    {
      id: 'wooly-attack',
      category: 'Basic Attack',
      name: 'Wooly Attack',
      actions: [
        { name: 'Stage 1', level1: '28.00%' },
        { name: 'Stage 2', level1: '33.30%' },
        { name: 'Stage 3', level1: '33.35%×2' },
        { name: 'Stage 4' },
        { name: 'Basic Attack: Wooly Strike' },
        { name: 'Heavy Attack' },
        { name: 'Mid-air Attack' },
        { name: 'Dodge Counter' }
      ],
      descriptions: [
        'Perform up to 4 consecutive attacks dealing Fusion DMG. Pressing Normal Attack after Basic Attack Stage 4 casts Basic Attack: Wooly Strike.',
        'Full Lv. 1/10 scaling table omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'flaming-woolies',
      category: 'Resonance Skill',
      name: 'Flaming Woolies',
      actions: [
        { name: 'Flaming Woolies', level1: '38.53%×8', cooldownSeconds: 10, concertoGain: 15 },
        { name: 'Energetic Welcome', level1: '170.60%', concertoGain: 5 }
      ],
      descriptions: [
        'Summons Cloudy and Cosmos to attack with burning rays dealing Fusion DMG. Casting Resonance Skill again immediately afterward performs Energetic Welcome dealing Fusion DMG.',
        'Lv. 10 values omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'cosmos-rave',
      category: 'Resonance Liberation',
      name: 'Cosmos Rave',
      actions: [
        { name: 'Cosmos - Frolicking Stage 1', level1: '45.36%×2', energyCost: 125, damageClassification: 'Basic Attack DMG' },
        { name: 'Cosmos - Frolicking Stage 2', damageClassification: 'Basic Attack DMG' },
        { name: 'Cosmos - Frolicking Stage 3', damageClassification: 'Basic Attack DMG' },
        { name: 'Cosmos - Frolicking Stage 4', level1: '97.59%×3', damageClassification: 'Basic Attack DMG' },
        { name: 'Cosmos - Heavy Attack', level1: '109.44%', damageClassification: 'Heavy Attack DMG' },
        { name: 'Cosmos - Rampage', damageClassification: 'Resonance Skill DMG' },
        { name: 'Cosmos - Dodge Counter', damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Cosmos breaks free, replacing Basic Attack, Heavy Attack, Resonance Skill, and Dodge Counter with enhanced Cosmos movesets.',
        'Full Lv. 1/10 scaling table, cooldown, and Concerto Regen omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'black-and-white-woolies',
      category: 'Forte Circuit',
      name: 'Black & White Woolies',
      actions: [
        { name: 'Heavy Attack: Cloudy Frenzy', level1: '168.00%', concertoGain: 10, damageClassification: 'Resonance Liberation DMG' },
        { name: 'Heavy Attack: Cosmos Rupture', level1: '23.35%×6 + 249.08%', concertoGain: 10, damageClassification: 'Resonance Liberation DMG' }
      ],
      descriptions: [
        'At 100 Mayhem, Heavy Attack consumes all Mayhem to enter Mayhem state (70% DMG reduction; persists on swap) and casts Cloudy Frenzy (or Cosmos Rupture during Cosmos Rave) when the state ends, dealing Fusion DMG considered Resonance Liberation DMG.',
        'Lv. 10 values omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'woolies-helpers',
      category: 'Intro Skill',
      name: 'Woolies Helpers',
      actions: [
        { name: 'Skill DMG', level1: '100.00%', concertoGain: 10 }
      ],
      descriptions: [
        'Encore pounces at enemies with Cosmos, dealing Fusion DMG and restoring Mayhem on hit. Lv. 10 value omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'thermal-field',
      category: 'Outro Skill',
      name: 'Thermal Field',
      actions: [],
      descriptions: [
        "Generates a Thermal Field (3m radius) centered around the skill target. Targets inside are continuously burned, suffering Fusion DMG equal to 176.76% of Encore's ATK every 1.5s for 6s."
      ]
    },
    {
      id: 'angry-cosmos',
      category: 'Inherent Skill',
      name: 'Angry Cosmos',
      actions: [],
      descriptions: [
        "During Resonance Liberation Cosmos Rave, when Encore's HP is above 70%, DMG dealt is increased by 10%."
      ]
    },
    {
      id: 'woolies-cheer-dance',
      category: 'Inherent Skill',
      name: 'Woolies Cheer Dance',
      actions: [],
      descriptions: [
        "When Resonance Skill Flaming Woolies or Resonance Skill Cosmos - Rampage is cast, Encore's Fusion DMG Bonus is increased by 10% for 10s."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'woolies-cheer-dance' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'angry-cosmos' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "woolys-fairy-tale",
      "name": "Wooly's Fairy Tale",
      "descriptions": [
        "When Basic Attack hits a target, Encore's Fusion DMG Bonus is increased by 3%, stacking up to 4 times for 6s."
      ]
    },
    {
      "sequence": 2,
      "id": "sheep-counting-lullaby",
      "name": "Sheep-counting Lullaby",
      "descriptions": [
        "Encore additionally restores 10 Resonance Energy when casting Basic Attack Woolies Attack or Resonance Skill Energetic Welcome. This can be triggered once every 10s."
      ]
    },
    {
      "sequence": 3,
      "id": "fog-the-black-shores",
      "name": "Fog? The Black Shores!",
      "descriptions": [
        "The DMG multiplier[Notes 1] of Heavy Attack Cloudy Frenzy and Heavy Attack Cosmos Rupture is increased by 40%."
      ]
    },
    {
      "sequence": 4,
      "id": "adventure-lets-go",
      "name": "Adventure? Let's go!",
      "descriptions": [
        "Heavy Attack Cosmos Rupture increases the Fusion DMG Bonus of all team members by 20% for 30s."
      ]
    },
    {
      "sequence": 5,
      "id": "hero-takes-the-stage",
      "name": "Hero Takes the Stage!",
      "descriptions": [
        "Resonance Skill DMG Bonus is increased by 35%."
      ]
    },
    {
      "sequence": 6,
      "id": "woolies-save-the-world",
      "name": "Woolies Save the World!",
      "descriptions": [
        "During Resonance Liberation Cosmos Rave, Encore gains 1 stack(s) of \"Lost Lamb\" every time she deals damage, each stack increasing her ATK by 5% for 10s, stacking up to 5 time(s)."
      ]
    }
  ]
} as const satisfies CharacterReference;
