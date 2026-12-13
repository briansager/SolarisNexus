import type { CharacterReference } from './referenceTypes';

export const yinlinReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Yinlin/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Skill Electromagnetic Blast Lv. 1/10 multipliers and Concerto Regen values were not listed in the retrieved wiki table; no values inferred.',
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Yinlin, Former Jinzhou Patroller',
  roles: [
    'Sub-DPS / Support',
    'Coordinated Attack',
    'Electro DMG Amplification',
    'Resonance Liberation DMG Amplification'
  ],
  recommendedWeaponId: 'stringmaster',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 880.0, baseAtk: 32.0, baseDef: 105.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2288.0, baseAtk: 83.2, baseDef: 268.8 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2875.84, baseAtk: 106.56, baseDef: 337.05 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4358.2, baseAtk: 160.0, baseDef: 510.3 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4936.8, baseAtk: 184.96, baseDef: 578.55 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5684.8, baseAtk: 211.52, baseDef: 665.7 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6274.4, baseAtk: 236.16, baseDef: 732.9 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 7013.6, baseAtk: 263.04, baseDef: 819.0 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7601.44, baseAtk: 286.08, baseDef: 887.57 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 8343.98, baseAtk: 314.56, baseDef: 974.53 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8930.24, baseAtk: 330.56, baseDef: 1042.62 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9671.2, baseAtk: 357.33, baseDef: 1128.75 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 10258.88, baseAtk: 373.33, baseDef: 1196.84 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 11000.0, baseAtk: 400.0, baseDef: 1283.31 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Group Abomination Tacet Core': 3, Coriolus: 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Group Abomination Tacet Core': 6, Coriolus: 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Group Abomination Tacet Core': 9, Coriolus: 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Group Abomination Tacet Core': 12, Coriolus: 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Group Abomination Tacet Core': 16, Coriolus: 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Group Abomination Tacet Core': 46,
      Coriolus: 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    "Judgment Points (max 100): restored on hit by Normal Attack Zapstring's Dance, Resonance Skill Magnetic Roar / Electromagnetic Blast / Lightning Execution, and Resonance Liberation Thundering Wrath.",
    "Sinner's Mark & Punishment Mark (18s): Normal Attack, Resonance Liberation, and Intro Skill apply Sinner's Mark (removed if Yinlin exits). At 100 Judgment Points, Heavy Attack becomes Chameleon Cipher, converting Sinner's Mark into Punishment Mark.",
    'Judgement Strike: whenever a target with Punishment Mark is damaged, Judgement Strike falls on all marked targets, dealing Electro DMG (triggers up to once per second, persisting off-field).',
    'Execution Mode (from Magnetic Roar): Basic Attack and Dodge Counter hits trigger Electromagnetic Blast on all targets with Sinner\'s Mark (up to 4 times). Recasting Resonance Skill casts Lightning Execution.'
  ],
  modes: [],
  skills: [
    {
      id: 'zapstrings-dance',
      category: 'Basic Attack',
      name: "Zapstring's Dance",
      actions: [
        { name: 'Stage 1', level1: '14.49%', level10: '28.81%' },
        { name: 'Stage 2', level1: '17.01%×2', level10: '33.82%×2' },
        { name: 'Stage 3', level1: '7.04%×7', level10: '13.99%×7' },
        { name: 'Stage 4', level1: '37.80%', level10: '75.16%' },
        { name: 'Heavy Attack', level1: '15.00%×2', level10: '29.83%×2', staminaCost: 25 },
        { name: 'Mid-air Attack', level1: '62.00%', level10: '123.27%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '12.18%×7', level10: '24.22%×7' }
      ],
      descriptions: [
        'Controls the puppet "Zapstring" to perform up to 4 consecutive attacks, dealing Electro DMG, applying Sinner\'s Mark, and restoring Judgment Points on hit.'
      ]
    },
    {
      id: 'magnetic-roar',
      category: 'Resonance Skill',
      name: 'Magnetic Roar',
      actions: [
        { name: 'Magnetic Roar', level1: '30.00%×3', level10: '59.65%×3', cooldownSeconds: 12 },
        { name: 'Lightning Execution', level1: '45.00%×4', level10: '89.47%×4' }
      ],
      descriptions: [
        'Magnetic Roar deals Electro DMG and puts Yinlin into Execution Mode (Basic Attack and Dodge Counter hits trigger Electromagnetic Blast on all Sinner\'s Mark targets, up to 4 times).',
        'Recasting Resonance Skill casts Lightning Execution, dealing Electro DMG. Enters cooldown if not cast in time or if Yinlin switches out.'
      ]
    },
    {
      id: 'thundering-wrath',
      category: 'Resonance Liberation',
      name: 'Thundering Wrath',
      actions: [
        { name: 'Skill DMG', level1: '58.63%×7', level10: '116.56%×7', cooldownSeconds: 16, energyCost: 125, concertoGain: 20 }
      ],
      descriptions: [
        'Commands "Zapstring" to call down thunder over a large area, dealing Electro DMG, applying Sinner\'s Mark, and restoring Judgment Points on hit.'
      ]
    },
    {
      id: 'chameleon-cipher',
      category: 'Forte Circuit',
      name: 'Chameleon Cipher',
      actions: [
        { name: 'Chameleon Cipher', level1: '90.00%×2', level10: '178.93%×2', damageClassification: 'Heavy Attack DMG' },
        { name: 'Judgement Strike', level1: '39.56%', level10: '78.64%' }
      ],
      descriptions: [
        'At 100 Judgment Points, Heavy Attack becomes Chameleon Cipher, consuming all Judgment Points to deal Electro DMG and replace Sinner\'s Mark with Punishment Mark (18s).',
        'When a target with Punishment Mark is damaged, Judgement Strike deals Electro DMG to all targets with Punishment Mark (up to once per second).'
      ]
    },
    {
      id: 'raging-storm',
      category: 'Intro Skill',
      name: 'Raging Storm',
      actions: [
        { name: 'Skill DMG', level1: '7.20%×10', level10: '14.32%×10', concertoGain: 10 }
      ],
      descriptions: [
        'Commands "Zapstring" to attack in a large range, dealing Electro DMG and applying Sinner\'s Mark on hit.'
      ]
    },
    {
      id: 'strategist',
      category: 'Outro Skill',
      name: 'Strategist',
      actions: [],
      descriptions: [
        'The incoming Resonator has their Electro DMG Amplified by 20% and Resonance Liberation DMG Amplified by 25% for 14s or until they are switched out.'
      ]
    },
    {
      id: 'pain-immersion',
      category: 'Inherent Skill',
      name: 'Pain Immersion',
      actions: [],
      descriptions: [
        "After using Resonance Skill Magnetic Roar, Yinlin's Crit. Rate is increased by 15% for 5s."
      ]
    },
    {
      id: 'deadly-focus',
      category: 'Inherent Skill',
      name: 'Deadly Focus',
      actions: [],
      descriptions: [
        'Damage of Resonance Skill Lightning Execution is increased by 10% when hitting targets marked with Sinner\'s Mark, and Yinlin\'s ATK is increased by 10% for 4s when triggered.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'deadly-focus' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'pain-immersion' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "moralitys-crossroad",
      "name": "Morality's Crossroad",
      "descriptions": [
        "Resonance Skill Magnetic Roar and Lightning Execution deal 70% more damage."
      ]
    },
    {
      "sequence": 2,
      "id": "ensnarled-by-rapport",
      "name": "Ensnarled By Rapport",
      "descriptions": [
        "Resonance Skill Electromagnetic Blast recovers an additional 5 \"Judgement Point(s)\" and 5 Resonance Energy on hit."
      ]
    },
    {
      "sequence": 3,
      "id": "unyielding-verdict",
      "name": "Unyielding Verdict",
      "descriptions": [
        "Forte Circuit Judgment Strike's DMG multiplier is increased by 55%."
      ]
    },
    {
      "sequence": 4,
      "id": "steadfast-conviction",
      "name": "Steadfast Conviction",
      "descriptions": [
        "When Forte Circuit Judgment Strike hits a target, the ATK of all team members is increased by 20% for 12s."
      ]
    },
    {
      "sequence": 5,
      "id": "resounding-will",
      "name": "Resounding Will",
      "descriptions": [
        "Resonance Liberation Thundering Wrath deals 100% extra damage to targets with Forte Circuit's Sinner's Mark or Punishment Mark."
      ]
    },
    {
      "sequence": 6,
      "id": "pursuit-of-justice",
      "name": "Pursuit of Justice",
      "descriptions": [
        "In the first 30s after casting Resonance Liberation Thundering Wrath, when Yinlin's Basic Attack hits a target, Furious Thunder will be triggered, dealing Electro DMG equal to 419.59% of Yinlin's ATK. Every Basic Attack hit can trigger Furious Thunder 1 time, up to 4 times. This is considered Resonance Skill DMG."
      ]
    }
  ]
} as const satisfies CharacterReference;
