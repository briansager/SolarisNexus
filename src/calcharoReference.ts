import type { CharacterReference } from './referenceTypes';

export const calcharoReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Calcharo/Combat, Hunting Mission)',
    verification: 'user-supplied',
    unresolved: [
      'Basic Attack (Gnawing Fangs), Forte Circuit (Hunting Mission: Mercy and Death Messenger), Intro Skill (Wanted Outlaw), Outro Skill (Shadowy Raid), and Inherent Skills (Bloodshed Awaken / Revenant Rush) Lv. 1/10 multipliers and exact energy/concerto values were truncated on wiki fetch; no values inferred.',
      'Resonance Chain S1–S6 exact descriptions were truncated on wiki fetch; node names verified.'
    ]
  },
  title: 'Calcharo, Leader of the Ghost Hounds',
  roles: [
    'Main Damage Dealer',
    'Resonance Liberation DMG'
  ],
  recommendedWeaponId: 'lustrous-razor',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 840.0, baseAtk: 35.0, baseDef: 97.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2184.0, baseAtk: 91.0, baseDef: 248.32 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2745.12, baseAtk: 116.55, baseDef: 311.37 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4160.1, baseAtk: 175.0, baseDef: 471.42 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4712.4, baseAtk: 202.3, baseDef: 534.47 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5426.4, baseAtk: 231.35, baseDef: 614.98 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5989.2, baseAtk: 258.3, baseDef: 677.06 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6694.8, baseAtk: 287.7, baseDef: 756.6 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7255.92, baseAtk: 312.9, baseDef: 819.94 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7964.71, baseAtk: 344.05, baseDef: 900.28 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8524.32, baseAtk: 361.55, baseDef: 963.18 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9231.6, baseAtk: 390.83, baseDef: 1042.75 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9792.57, baseAtk: 408.33, baseDef: 1105.65 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10500.0, baseAtk: 437.5, baseDef: 1185.53 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'Crude Ring': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Thundering Tacet Core': 3, Iris: 4, 'Basic Ring': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Thundering Tacet Core': 6, Iris: 8, 'Basic Ring': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Thundering Tacet Core': 9, Iris: 12, 'Improved Ring': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Thundering Tacet Core': 12, Iris: 16, 'Improved Ring': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Thundering Tacet Core': 16, Iris: 20, 'Tailored Ring': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Thundering Tacet Core': 46,
      Iris: 60,
      'Crude Ring': 4,
      'Basic Ring': 12,
      'Improved Ring': 12,
      'Tailored Ring': 4
    }
  },
  mechanics: [
    'Cruelty (Normal State, max 3): gained (+1) when Resonance Skill Extermination Order hits a target. Cannot be acquired in Deathblade Gear. At 3 Cruelty, Heavy Attack becomes Mercy (Heavy Attack DMG), consuming all 3 Cruelty to recover Resonance Energy and Concerto Energy.',
    'Killing Intent (Deathblade Gear, max 5): replaces the Forte Gauge during Deathblade Gear. Gained (+1) when Basic Attack Hounds Roar hits a target. At 5 Killing Intent, Basic Attack becomes Heavy Attack: Death Messenger (Resonance Liberation DMG), consuming all 5 Killing Intent to recover Resonance Energy and Concerto Energy.',
    "Resonance Skill Extermination Order does not interrupt Calcharo's Basic Attack combo."
  ],
  modes: [],
  skills: [
    {
      id: 'gnawing-fangs',
      category: 'Basic Attack',
      name: 'Gnawing Fangs',
      actions: [],
      descriptions: [
        'Basic Attack, Heavy Attack, Mid-air Attack, and Dodge Counter multipliers not yet retrieved; see provenance.unresolved.'
      ]
    },
    {
      id: 'extermination-order',
      category: 'Resonance Skill',
      name: 'Extermination Order',
      actions: [
        { name: 'Extermination Order Part 1', level1: '25.94%×2 + 34.59%', level10: '51.57%×2 + 68.76%', cooldownSeconds: 10, concertoGain: 4 },
        { name: 'Extermination Order Part 2', level1: '38.91%×2 + 51.88%', level10: '77.36%×2 + 103.14%', concertoGain: 4 },
        { name: 'Extermination Order Part 3', level1: '108.08%×2', level10: '214.87%×2', concertoGain: 4 }
      ],
      descriptions: [
        'Performs up to 3 consecutive Electro DMG attacks without interrupting Basic Attack combos.',
        'Switching off-field or not casting the next stage in time puts the skill on cooldown.'
      ]
    },
    {
      id: 'phantom-etching',
      category: 'Resonance Liberation',
      name: 'Phantom Etching',
      actions: [
        { name: 'Skill DMG', level1: '300.00%', level10: '596.43%', cooldownSeconds: 20, energyCost: 125, concertoGain: 20 },
        { name: 'Hounds Roar Stage 1', level1: '44.30%', level10: '88.07%', damageClassification: 'Basic Attack DMG' },
        { name: 'Hounds Roar Stage 2', level1: '17.72%×2 + 26.58%×2', level10: '35.23%×2 + 52.84%×2', damageClassification: 'Basic Attack DMG' },
        { name: 'Hounds Roar Stage 3', level1: '82.41%', level10: '163.84%', damageClassification: 'Basic Attack DMG' },
        { name: 'Hounds Roar Stage 4', level1: '17.52%×6', level10: '34.82%×6', damageClassification: 'Basic Attack DMG' },
        { name: 'Hounds Roar Stage 5', level1: '75.54%×2', level10: '150.19%×2', damageClassification: 'Basic Attack DMG' },
        { name: 'Deathblade Gear Heavy Attack', level1: '31.20%×5', level10: '62.03%×5', staminaCost: 30, damageClassification: 'Resonance Liberation DMG' },
        { name: 'Deathblade Gear Dodge Counter', level1: '28.67%×6', level10: '56.99%×6', damageClassification: 'Resonance Liberation DMG' },
        { name: '"Necessary Means" (Enhanced Intro)', level1: '100.00%×2', level10: '198.81%×2' }
      ],
      descriptions: [
        'Deals Electro DMG and enters Deathblade Gear for 11s.',
        'In Deathblade Gear, Basic Attack is replaced with Hounds Roar (5 consecutive attacks, considered Basic Attack DMG), while Heavy Attack and Dodge Counter deal increased DMG (considered Resonance Liberation DMG).',
        'After Deathblade Gear ends, Calcharo\'s next Intro Skill is replaced with "Necessary Means" (considered Intro Skill DMG).'
      ]
    },
    {
      id: 'hunting-mission',
      category: 'Forte Circuit',
      name: 'Hunting Mission',
      actions: [
        { name: 'Heavy Attack: Mercy', damageClassification: 'Heavy Attack DMG' },
        { name: 'Heavy Attack: Death Messenger', damageClassification: 'Resonance Liberation DMG' }
      ],
      descriptions: [
        'Heavy Attack: Mercy — at 3 Cruelty, replaces Heavy Attack. Consumes 3 Cruelty to deal Electro DMG (Heavy Attack DMG) and recover Resonance Energy and Concerto Energy.',
        'Heavy Attack: Death Messenger — at 5 Killing Intent during Deathblade Gear, replaces Basic Attack. Consumes 5 Killing Intent to deal Electro DMG (Resonance Liberation DMG) and recover Resonance Energy and Concerto Energy.',
        'Multipliers and energy/concerto recovery values not yet retrieved; see provenance.unresolved.'
      ]
    },
    {
      id: 'wanted-outlaw',
      category: 'Intro Skill',
      name: 'Wanted Outlaw',
      actions: [],
      descriptions: [
        'Intro Skill multipliers not yet retrieved; see provenance.unresolved.'
      ]
    },
    {
      id: 'shadowy-raid',
      category: 'Outro Skill',
      name: 'Shadowy Raid',
      actions: [],
      descriptions: [
        'Outro Skill exact description not yet retrieved; see provenance.unresolved.'
      ]
    },
    {
      id: 'bloodshed-awaken',
      category: 'Inherent Skill',
      name: 'Bloodshed Awaken',
      actions: [],
      descriptions: [
        'Inherent Skill description not yet retrieved; see provenance.unresolved.'
      ]
    },
    {
      id: 'revenant-rush',
      category: 'Inherent Skill',
      name: 'Revenant Rush',
      actions: [],
      descriptions: [
        'Inherent Skill description not yet retrieved; see provenance.unresolved.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'revenant-rush' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'bloodshed-awaken' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    { sequence: 1, id: 'covert-negotiation', name: 'Covert Negotiation', descriptions: ['Description unresolved from truncated wiki fetch.'], unresolved: ['Verify S1 text on Calcharo/Combat.'] },
    { sequence: 2, id: 'zero-sum-game', name: 'Zero-Sum Game', descriptions: ['Description unresolved from truncated wiki fetch.'], unresolved: ['Verify S2 text on Calcharo/Combat.'] },
    { sequence: 3, id: 'iron-fist-diplomacy', name: 'Iron Fist Diplomacy', descriptions: ['Description unresolved from truncated wiki fetch.'], unresolved: ['Verify S3 text on Calcharo/Combat.'] },
    { sequence: 4, id: 'dark-alliance', name: 'Dark Alliance', descriptions: ['Description unresolved from truncated wiki fetch.'], unresolved: ['Verify S4 text on Calcharo/Combat.'] },
    { sequence: 5, id: 'unconventional-compact', name: 'Unconventional Compact', descriptions: ['Description unresolved from truncated wiki fetch.'], unresolved: ['Verify S5 text on Calcharo/Combat.'] },
    { sequence: 6, id: 'the-ultimatum', name: 'The Ultimatum', descriptions: ['Description unresolved from truncated wiki fetch.'], unresolved: ['Verify S6 text on Calcharo/Combat.'] }
  ]
} as const satisfies CharacterReference;
