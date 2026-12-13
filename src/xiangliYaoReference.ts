import type { CharacterReference } from './referenceTypes';

export const xiangliYaoReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Xiangli Yao/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Pivot - Impale Stage 3 Lv. 1 is listed as "7.03%×2" on the wiki table (vs. Lv. 2 "72.52%×2", likely missing leading "6"); preserved verbatim for user verification.',
      'Intro Skill (Principle) wiki scaling table only lists a single cell ("79.32%×2") instead of Lv. 1–10; no values inferred.',
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Xiangli Yao, Principal Investigator of the Huaxu Academy',
  roles: [
    'Main Damage Dealer',
    'Resonance Liberation DMG'
  ],
  recommendedWeaponId: 'veritys-handle',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 850.0, baseAtk: 34.0, baseDef: 100.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2210.0, baseAtk: 88.4, baseDef: 256.0 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2777.8, baseAtk: 113.22, baseDef: 321.0 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4209.63, baseAtk: 170.0, baseDef: 486.0 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4768.5, baseAtk: 196.52, baseDef: 551.0 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5491.0, baseAtk: 224.74, baseDef: 634.0 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6060.5, baseAtk: 250.92, baseDef: 698.0 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6774.5, baseAtk: 279.48, baseDef: 780.0 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7342.3, baseAtk: 303.96, baseDef: 845.3 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 8059.53, baseAtk: 334.22, baseDef: 928.13 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8625.8, baseAtk: 351.22, baseDef: 992.97 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9341.5, baseAtk: 379.67, baseDef: 1075.0 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9909.15, baseAtk: 396.67, baseDef: 1139.84 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10625.0, baseAtk: 425.0, baseDef: 1222.2 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Hidden Thunder Tacet Core': 3, 'Violet Coral': 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Hidden Thunder Tacet Core': 6, 'Violet Coral': 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Hidden Thunder Tacet Core': 9, 'Violet Coral': 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Hidden Thunder Tacet Core': 12, 'Violet Coral': 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Hidden Thunder Tacet Core': 16, 'Violet Coral': 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Hidden Thunder Tacet Core': 46,
      'Violet Coral': 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Capacity (Normal State, max 100): gained from Normal Attack Probe and Resonance Skill Deduction on hit. At 100 Capacity, Deduction becomes Resonance Skill - Decipher (considered Resonance Liberation DMG).',
    'Intuition (24s, from Resonance Liberation): grants 3 Hypercubes and replaces Basic/Heavy Attack with Pivot - Impale (3 stages), Resonance Skill with Divergence (7s CD), and Dodge Counter with Unfathomed (Resonance Liberation DMG). Ends once all 3 Hypercubes are consumed.',
    'Performance Capacity (Intuition, max 5): gained from Pivot - Impale Stage 1 (+1), Stage 2/3 (+2), Divergence (+2), Mid-air Attack Revamp (+3), and Dodge Counter Unfathomed (+2). At 5 Performance Capacity, Divergence becomes Law of Reigns (consumes 5 Performance Capacity and 1 Hypercube, considered Resonance Liberation DMG).',
    'Mid-air Attack - Revamp: cast by pressing Basic Attack shortly after Decipher or Divergence (considered Resonance Liberation DMG).'
  ],
  modes: [],
  skills: [
    {
      id: 'probe',
      category: 'Basic Attack',
      name: 'Probe',
      actions: [
        { name: 'Stage 1', level1: '16.65%×2', level10: '33.11%×2' },
        { name: 'Stage 2', level1: '50.10%', level10: '99.61%' },
        { name: 'Stage 3', level1: '20.00%×3', level10: '39.76%×3' },
        { name: 'Stage 4', level1: '26.68%×2 + 13.34%', level10: '53.05%×2 + 26.53%' },
        { name: 'Stage 5', level1: '100.00%', level10: '198.81%' },
        { name: 'Heavy Attack', level1: '41.65%×2', level10: '82.81%×2', staminaCost: 25 },
        { name: 'Mid-air Attack', level1: '62.00%', level10: '123.27%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '120.00%', level10: '238.58%' }
      ],
      descriptions: [
        'Perform up to 5 consecutive attacks, dealing Electro DMG and restoring Capacity on hit.'
      ]
    },
    {
      id: 'deduction',
      category: 'Resonance Skill',
      name: 'Deduction',
      actions: [
        { name: 'Skill DMG', level1: '100.00%', level10: '198.81%', cooldownSeconds: 5, concertoGain: 7 }
      ],
      descriptions: [
        'Attacks the target dealing Electro DMG and restoring Capacity on hit.'
      ]
    },
    {
      id: 'cogitation-model',
      category: 'Resonance Liberation',
      name: 'Cogitation Model',
      actions: [
        { name: 'Cogitation Model', level1: '737.42%', level10: '1466.06%', cooldownSeconds: 25, energyCost: 125, concertoGain: 20 },
        { name: 'Pivot - Impale Stage 1', level1: '60.19%', level10: '119.67%' },
        { name: 'Pivot - Impale Stage 2', level1: '30.65%×4', level10: '60.92%×4' },
        {
          name: 'Pivot - Impale Stage 3',
          level1: '7.03%×2',
          level10: '133.25%×2',
          sourceNotes: ['Wiki table lists Lv. 1 as 7.03%×2 while Lv. 2 is 72.52%×2 (likely typo for 67.03%×2); verify against in-game table.']
        },
        { name: 'Divergence', level1: '24.94%×3 + 87.29%×2', level10: '49.59%×3 + 173.55%×2', cooldownSeconds: 7, concertoGain: 10 },
        { name: 'Dodge Counter: Unfathomed', level1: '19.53%×2 + 156.22%', level10: '38.83%×2 + 310.58%', damageClassification: 'Resonance Liberation DMG' }
      ],
      descriptions: [
        'Deals Electro DMG and enters Intuition for 24s with 3 Hypercubes (ends early once all 3 Hypercubes are consumed by Law of Reigns).',
        'Replaces Basic/Heavy Attack with Pivot - Impale (3 stages), Resonance Skill with Divergence, and Dodge Counter with Unfathomed (Resonance Liberation DMG).'
      ]
    },
    {
      id: 'forever-seeking',
      category: 'Forte Circuit',
      name: 'Forever Seeking',
      actions: [
        { name: 'Resonance Skill - Decipher', level1: '200.10%', level10: '397.82%', concertoGain: 7, damageClassification: 'Resonance Liberation DMG' },
        { name: 'Resonance Skill - Law of Reigns', level1: '48.15%×4 + 128.40%', level10: '95.73%×4 + 255.28%', concertoGain: 10, damageClassification: 'Resonance Liberation DMG' },
        { name: 'Mid-air Attack - Revamp', level1: '11.00%×4 + 33.00%×2', level10: '21.87%×4 + 65.61%×2', staminaCost: 30, concertoGain: 5, damageClassification: 'Resonance Liberation DMG' }
      ],
      descriptions: [
        'Decipher: at 100 Capacity, replaces Deduction to consume 100 Capacity and deal Electro DMG (Resonance Liberation DMG).',
        'Law of Reigns: during Intuition at 5 Performance Capacity, replaces Divergence to consume 5 Performance Capacity and 1 Hypercube, dealing Electro DMG (Resonance Liberation DMG).',
        'Revamp: pressing Basic Attack shortly after Decipher or Divergence performs a mid-air plunging attack (Resonance Liberation DMG, restores 3 Performance Capacity in Intuition).'
      ]
    },
    {
      id: 'principle',
      category: 'Intro Skill',
      name: 'Principle',
      actions: [
        {
          name: 'Skill DMG',
          concertoGain: 10,
          sourceNotes: ['Wiki table only displays a single value (79.32%×2); Lv. 1 and Lv. 10 omitted until verified.']
        }
      ],
      descriptions: [
        'Attacks the target, dealing Electro DMG.'
      ]
    },
    {
      id: 'chain-rule',
      category: 'Outro Skill',
      name: 'Chain Rule',
      actions: [],
      descriptions: [
        "Calls down a laser beam upon the first target the incoming Resonator's Basic Attack hits, dealing Electro DMG equal to 237.63% of Xiangli Yao's ATK to an area. Lasts 8s, triggering once every 2s up to 3 times."
      ]
    },
    {
      id: 'knowing',
      category: 'Inherent Skill',
      name: 'Knowing',
      actions: [],
      descriptions: [
        'Gain 5% Electro DMG Bonus after casting Resonance Skill for 8s, stackable up to 4 times.'
      ]
    },
    {
      id: 'focus',
      category: 'Inherent Skill',
      name: 'Focus',
      actions: [],
      descriptions: [
        "When in Intuition triggered by Resonance Liberation, Xiangli Yao's resistance to interruption is enhanced."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'focus' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'knowing' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "prodigy-of-proteges",
      "name": "Prodigy of Protégés",
      "descriptions": [
        "Resonance Skill Law of Reigns additionally launches 6 Convolution Matrices at enemies, each dealing Resonance Liberation DMG equal to 8% of the skill's DMG Multiplier."
      ]
    },
    {
      "sequence": 2,
      "id": "traces-of-predecessors",
      "name": "Traces of Predecessors",
      "descriptions": [
        "Casting Resonance Skill or Resonance Liberation Cogitation Model increases Crit. DMG by 30% for 8s."
      ]
    },
    {
      "sequence": 3,
      "id": "ruins-of-ancient",
      "name": "Ruins of Ancient",
      "descriptions": [
        "Casting Resonance Liberation Cogitation Model increases the DMG of the following Resonance Skill moves by 63% for 24s: Decipher, Deduction, Divergence, and Law of Reigns. This effect can be triggered up to 5 times."
      ]
    },
    {
      "sequence": 4,
      "id": "vessel-of-rebirth",
      "name": "Vessel of Rebirth",
      "descriptions": [
        "Casting Resonance Liberation Cogitation Model grants a 25% DMG Bonus to all team members' Resonance Liberation for 30s."
      ]
    },
    {
      "sequence": 5,
      "id": "end-of-stars",
      "name": "End of Stars",
      "descriptions": [
        "The DMG Multiplier of Outro Skill Chain Rule is increased by 222%. The DMG Multiplier of Resonance Liberation Cogitation Model is increased by 100%."
      ]
    },
    {
      "sequence": 6,
      "id": "solace-of-the-ordinary",
      "name": "Solace of the Ordinary",
      "descriptions": [
        "The Hypercubes obtained from Resonance Liberation Cogitation Model are enhanced, increasing the DMG Multiplier of Resonance Skill Law of Reigns by 76%."
      ]
    }
  ]
} as const satisfies CharacterReference;
