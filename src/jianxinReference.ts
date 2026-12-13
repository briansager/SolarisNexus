import type { CharacterReference } from './referenceTypes';

export const jianxinReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Jianxin/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Jianxin, Taoist Monk of Fengyiquan',
  roles: [
    'Support and Healer',
    'Shield',
    'Traction',
    'Resonance Liberation DMG Amplification'
  ],
  recommendedWeaponId: 'abyss-surges',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 1129.0, baseAtk: 27.0, baseDef: 92.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2935.4, baseAtk: 70.2, baseDef: 235.52 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 3689.57, baseAtk: 89.91, baseDef: 295.32 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 5591.37, baseAtk: 135.0, baseDef: 447.12 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 6333.69, baseAtk: 156.06, baseDef: 506.92 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 7293.34, baseAtk: 178.47, baseDef: 583.28 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 8049.77, baseAtk: 199.26, baseDef: 642.16 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 8998.13, baseAtk: 221.94, baseDef: 717.6 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 9752.3, baseAtk: 241.38, baseDef: 777.68 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 10704.95, baseAtk: 265.41, baseDef: 853.88 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 11457.09, baseAtk: 278.91, baseDef: 913.53 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 12407.71, baseAtk: 301.5, baseDef: 989.0 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 13161.68, baseAtk: 315.0, baseDef: 1048.66 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 14112.5, baseAtk: 337.5, baseDef: 1124.42 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Roaring Rock Fist': 3, Lanternberry: 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Roaring Rock Fist': 6, Lanternberry: 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Roaring Rock Fist': 9, Lanternberry: 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Roaring Rock Fist': 12, Lanternberry: 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Roaring Rock Fist': 16, Lanternberry: 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Roaring Rock Fist': 46,
      Lanternberry: 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Chi (max 120): gained when Normal Attack Fengyiquan, Resonance Skill Chi Counter / Chi Parry, or Intro Skill Essence of Tao hits a target, or when Calming Air is cast.',
    'Heavy Attack: Primordial Chi Spiral (Zhoutian Progress): at max Chi, hold Basic Attack to continuously consume Chi, deal Aero DMG, increase interruption resistance, and reduce damage taken by 50%. Progresses through Before Minor Zhoutian, Minor Zhoutian, Major Zhoutian - Inner, and Major Zhoutian - Outer, granting stronger shields (30s duration) and Shock/Yielding Pull attacks.',
    'Shield Healing: while the shield from Primordial Chi Spiral persists, the active character is healed once every 6s.',
    'Parry Stance (Calming Air): hold Resonance Skill to negate an incoming hit and immediately counter with Chi Counter; release early to cast Chi Parry.'
  ],
  modes: [],
  skills: [
    {
      id: 'fengyiquan',
      category: 'Basic Attack',
      name: 'Fengyiquan',
      actions: [
        { name: 'Part 1', level1: '34.94%', level10: '69.46%' },
        { name: 'Part 2', level1: '13.40%×2 + 40.19%', level10: '26.64%×2 + 79.90%' },
        { name: 'Part 3', level1: '21.00%×4', level10: '41.75%×4' },
        { name: 'Part 4', level1: '57.04%', level10: '113.40%' },
        { name: 'Heavy Attack', level1: '63.41%', level10: '126.07%', staminaCost: 20 },
        { name: 'Mid-air Attack', level1: '62.00%', level10: '123.27%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '20.54%×2 + 82.14%', level10: '40.83%×2 + 163.29%' }
      ],
      descriptions: [
        'Perform up to 4 consecutive attacks, dealing Aero DMG.'
      ]
    },
    {
      id: 'calming-air',
      category: 'Resonance Skill',
      name: 'Calming Air',
      actions: [
        { name: 'Chi Counter', level1: '168.30%', level10: '334.60%', cooldownSeconds: 12, concertoGain: 14 },
        { name: 'Chi Parry', level1: '130.14%', level10: '258.73%', cooldownSeconds: 12, concertoGain: 14 }
      ],
      descriptions: [
        'Hold Resonance Skill to enter Parry Stance (grants 8 Concerto Energy on cast).',
        'Chi Counter: when attacked in Parry Stance, negates the damage and immediately counters for Aero DMG.',
        'Chi Parry: releasing Resonance Skill early interrupts Parry Stance and deals Aero DMG.'
      ]
    },
    {
      id: 'purification-force-field',
      category: 'Resonance Liberation',
      name: 'Purification Force Field',
      actions: [
        { name: 'Continuous DMG', level1: '15.00%', level10: '29.83%', cooldownSeconds: 20, energyCost: 150, concertoGain: 20 },
        { name: 'Explosion DMG', level1: '320.00%', level10: '636.20%' }
      ],
      descriptions: [
        'Creates a strong wind field for 3.12s that continuously pulls targets to the center and deals Aero DMG, then explodes for Aero DMG when the field disappears.'
      ]
    },
    {
      id: 'primordial-chi-spiral',
      category: 'Forte Circuit',
      name: 'Primordial Chi Spiral',
      actions: [
        { name: 'Pushing Punch', level1: '125.00%', level10: '248.52%', concertoGain: 10, damageClassification: 'Heavy Attack DMG' },
        { name: 'Zhoutian Progress Continuous DMG', level1: '12.50%', level10: '24.86%', damageClassification: 'Heavy Attack DMG' },
        { name: 'Minor Zhoutian Shock', level1: '70.00%', level10: '139.17%', concertoGain: 5, damageClassification: 'Heavy Attack DMG' },
        { name: 'Major Zhoutian: Inner Shock', level1: '190.00%', level10: '377.74%', concertoGain: 18, damageClassification: 'Heavy Attack DMG' },
        { name: 'Major Zhoutian: Outer Shock', level1: '260.00%', level10: '516.91%', concertoGain: 23, damageClassification: 'Heavy Attack DMG' },
        { name: 'Yielding Pull', level1: '110.00%', level10: '218.70%', concertoGain: 7, damageClassification: 'Heavy Attack DMG' },
        { name: 'Incomplete Minor Zhoutian Final Shield', level1: '437 + 17.06%', level10: '831 + 35.83%' },
        { name: 'Minor Zhoutian Final Shield', level1: '875 + 34.13%', level10: '1662 + 71.66%' },
        { name: 'Major Zhoutian: Inner Final Shield', level1: '1750 + 68.25%', level10: '3325 + 143.33%' },
        { name: 'Major Zhoutian: Outer Final Shield', level1: '2915 + 113.70%', level10: '5539 + 238.78%' },
        { name: 'Shield Healing (every 6s)', level1: '700 + 27.30%', level10: '1330 + 57.33%' }
      ],
      descriptions: [
        'At 120 Chi, hold Basic Attack to start Zhoutian Progress (+interruption resistance, 50% DMG taken reduction), continuously consuming Chi to deal Aero DMG and build a 30s Shield.',
        'Releasing Basic Attack early interrupts Zhoutian Progress and loses remaining Chi, casting Pushing Punch (before Minor Zhoutian) or Yielding Pull (Minor / Major Inner).',
        'While the Primordial Chi Spiral shield persists, the active character is healed once every 6s.'
      ]
    },
    {
      id: 'essence-of-tao',
      category: 'Intro Skill',
      name: 'Essence of Tao',
      actions: [
        { name: 'Skill DMG', level1: '17.00%×3 + 34.00%', level10: '33.80%×3 + 67.60%', concertoGain: 10 }
      ],
      descriptions: [
        'Pulls in targets within range, dealing Aero DMG and restoring Chi on hit.'
      ]
    },
    {
      id: 'transcendence',
      category: 'Outro Skill',
      name: 'Transcendence',
      actions: [],
      descriptions: [
        'The incoming Resonator has their Resonance Liberation DMG Amplified by 38% for 14s or until they are switched out.'
      ]
    },
    {
      id: 'formless-release',
      category: 'Inherent Skill',
      name: 'Formless Release',
      actions: [],
      descriptions: [
        'Damage of Resonance Liberation Purification Force Field is increased by 20%.'
      ]
    },
    {
      id: 'reflection',
      category: 'Inherent Skill',
      name: 'Reflection',
      actions: [],
      descriptions: [
        'The Shield obtained with Heavy Attack Primordial Chi Spiral is increased by 20%.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'reflection' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'formless-release' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "verdant-branchlet",
      "name": "Verdant Branchlet",
      "descriptions": [
        "After casting Intro Skill Essence of Tao, Jianxin gains 100% extra ChiChiJianxin can hold up to 120 Chi. Chi is obtained when Normal Attack Fengyiquan hits the target. Chi is obtained when the Resonance Skill Calming Air is cast. Chi is obtained when the Resonance Skills Chi Counter or Chi Parry hits the target. Chi is obtained when the Intro Skill Essence of Tao hits the target. from Basic Attacks for 10s."
      ]
    },
    {
      "sequence": 2,
      "id": "tao-seekers-journey",
      "name": "Tao Seeker's Journey",
      "descriptions": [
        "Resonance Skill Calming Air can be used 1 more time."
      ]
    },
    {
      "sequence": 3,
      "id": "principles-of-wuwei",
      "name": "Principles of Wuwei",
      "descriptions": [
        "After staying in the Parry Stance of Resonance Skill Calming Air for 2.5s, Resonance Skill Chi Counter becomes immediately available."
      ]
    },
    {
      "sequence": 4,
      "id": "multitide-reflection",
      "name": "Multitide Reflection",
      "descriptions": [
        "When performing Forte Circuit Heavy Attack: Primordial Chi Spiral, Jianxin's Resonance Liberation Purification Force Field DMG is increased by 80% for 14s."
      ]
    },
    {
      "sequence": 5,
      "id": "mirroring-introspection",
      "name": "Mirroring Introspection",
      "descriptions": [
        "The range of Resonance Liberation Purification Force Field is increased by 33%."
      ]
    },
    {
      "sequence": 6,
      "id": "truth-from-within",
      "name": "Truth from Within",
      "descriptions": [
        "During Forte Circuit Heavy Attack: Primordial Qi Spiral, if Jianxin performs Pushing Punch, enhanced Resonance Skill Special Chi Counter can be used 1 time(s) in 5s. Special Chi Counter: Deals Aero DMG equal to 556.67% of Jianxin's ATK, considered as Heavy Attack DMG. Obtain a Zhoutian Progress 4 Shield (Benefits from Inherent Skill Reflection 's bonus effect.)"
      ]
    }
  ]
} as const satisfies CharacterReference;
