import type { CharacterReference } from './referenceTypes';

export const lingyangReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Lingyang/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Lingyang, Liondancer of the Liondance Troupe',
  roles: [
    'Main Damage Dealer',
    'Basic Attack DMG',
    'Resonance Skill DMG'
  ],
  recommendedWeaponId: 'abyss-surges',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 831.0, baseAtk: 35.0, baseDef: 99.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2160.6, baseAtk: 91.0, baseDef: 253.44 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2715.71, baseAtk: 116.55, baseDef: 317.79 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4115.53, baseAtk: 175.0, baseDef: 481.14 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4661.91, baseAtk: 202.3, baseDef: 545.49 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5368.26, baseAtk: 231.35, baseDef: 627.66 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5925.03, baseAtk: 258.3, baseDef: 691.02 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6623.07, baseAtk: 287.7, baseDef: 772.2 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7178.18, baseAtk: 312.9, baseDef: 836.85 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7879.38, baseAtk: 344.05, baseDef: 918.84 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8432.99, baseAtk: 361.55, baseDef: 983.04 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9132.69, baseAtk: 390.83, baseDef: 1064.25 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9687.65, baseAtk: 408.33, baseDef: 1128.45 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10387.5, baseAtk: 437.5, baseDef: 1209.98 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Sound-Keeping Tacet Core': 3, Coriolus: 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Sound-Keeping Tacet Core': 6, Coriolus: 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Sound-Keeping Tacet Core': 9, Coriolus: 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Sound-Keeping Tacet Core': 12, Coriolus: 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Sound-Keeping Tacet Core': 16, Coriolus: 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Sound-Keeping Tacet Core': 46,
      Coriolus: 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    "Lion's Spirit (max 100): restored when casting Resonance Skill Furious Punches, Intro Skill Lion Awakens, or Resonance Liberation Strive: Lion's Vigor.",
    "Striding Lion (5s base; up to 10s during Lion's Vigor): entered by casting Heavy Attack Glorious Plunge at full Lion's Spirit, or tapping Basic Attack after Intro Skill / Resonance Liberation when Lion's Spirit is full. Enables mid-air combat, replaces Basic Attack with Feral Gyrate (2 stages) and Resonance Skill with Mountain Roamer, and restores 35 Concerto Energy as Lion's Spirit is consumed.",
    "Stormy Kicks & Tail Strike: when Lion's Spirit drops below 10 during Striding Lion, Basic Attack casts Stormy Kicks, unlocking Mid-air Attack Tail Strike.",
    "Lion's Vigor (14s, from Resonance Liberation): grants 50% Glacio DMG Bonus and slows Lion's Spirit consumption in Striding Lion by 50%."
  ],
  modes: [],
  skills: [
    {
      id: 'majestic-fists',
      category: 'Basic Attack',
      name: 'Majestic Fists',
      actions: [
        { name: 'Stage 1', level1: '30.00%', level10: '59.65%' },
        { name: 'Stage 2', level1: '40.00%', level10: '79.53%' },
        { name: 'Stage 3', level1: '36.65%×2', level10: '72.87%×2' },
        { name: 'Stage 4', level1: '10.27%×5 + 21.99%', level10: '20.41%×5 + 43.72%' },
        { name: 'Stage 5', level1: '76.70%', level10: '152.49%' },
        { name: 'Basic Attack: Feral Roars', level1: '40.00%×2', level10: '79.53%×2' },
        { name: 'Heavy Attack', level1: '73.30%', level10: '145.73%', staminaCost: 25 },
        { name: 'Mid-air Attack', level1: '62.00%', level10: '123.27%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '63.40%×2', level10: '126.05%×2' }
      ],
      descriptions: [
        'Perform up to 5 consecutive attacks, dealing Glacio DMG.',
        'After Resonance Skill Furious Punches is cast, Basic Attack Stage 5 is replaced with Feral Roars.'
      ]
    },
    {
      id: 'ancient-arts',
      category: 'Resonance Skill',
      name: 'Ancient Arts',
      actions: [
        { name: 'Ancient Arts', level1: '66.70%', level10: '132.61%', cooldownSeconds: 0 },
        { name: 'Furious Punches', level1: '38.35%×2', level10: '76.25%×2', cooldownSeconds: 0 }
      ],
      descriptions: [
        'When Basic Attack Stages 3, 4, or 5 or Basic Attack Feral Roars hits a target, Ancient Arts is replaced with Furious Punches.',
        'Does not reset the Basic Attack cycle; casting Feral Roars and Furious Punches in turn starts the Basic Attack cycle from Stage 3.'
      ]
    },
    {
      id: 'strive-lions-vigor',
      category: 'Resonance Liberation',
      name: "Strive: Lion's Vigor",
      actions: [
        { name: 'Skill DMG', level1: '200.00%', level10: '397.62%', cooldownSeconds: 20, energyCost: 125, concertoGain: 20 }
      ],
      descriptions: [
        "Deals Glacio DMG, restores Lion's Spirit, and grants Lion's Vigor for 14s (+50% Glacio DMG Bonus and 50% slower Lion's Spirit consumption in Striding Lion)."
      ]
    },
    {
      id: 'unification-of-spirits',
      category: 'Forte Circuit',
      name: 'Unification of Spirits',
      actions: [
        { name: 'Heavy Attack: Glorious Plunge', level1: '86.70%', level10: '172.37%' },
        { name: 'Feral Gyrate Stage 1', level1: '43.80%×2 + 58.40%', level10: '87.08%×2 + 116.11%' },
        { name: 'Feral Gyrate Stage 2', level1: '15.98%×6', level10: '31.77%×6' },
        { name: 'Mountain Roamer', level1: '41.69%×2', level10: '82.88%×2' },
        { name: 'Stormy Kicks', level1: '18.13%×8 + 96.95%', level10: '36.03%×8 + 192.15%' },
        { name: 'Mid-air Attack: Tail Strike', level1: '88.00%×2', level10: '174.96%×2' }
      ],
      descriptions: [
        "At full Lion's Spirit, Heavy Attack becomes Glorious Plunge and enters Striding Lion (replaces Basic Attack with Feral Gyrate and Resonance Skill with Mountain Roamer).",
        "When Lion's Spirit is below 10 in Striding Lion, Basic Attack casts Stormy Kicks, unlocking Tail Strike. Consuming Lion's Spirit restores 35 Concerto Energy."
      ]
    },
    {
      id: 'lion-awakens',
      category: 'Intro Skill',
      name: 'Lion Awakens',
      actions: [
        { name: 'Skill DMG', level1: '50.00%×2', level10: '99.41%×2', concertoGain: 10 }
      ],
      descriptions: [
        "Enters the battlefield dealing Glacio DMG and restoring Lion's Spirit."
      ]
    },
    {
      id: 'frosty-marks',
      category: 'Outro Skill',
      name: 'Frosty Marks',
      actions: [],
      descriptions: [
        "Releases a shock wave centered on the target, dealing Glacio DMG equal to 587.94% of Lingyang's ATK."
      ]
    },
    {
      id: 'lions-pride',
      category: 'Inherent Skill',
      name: "Lion's Pride",
      actions: [],
      descriptions: [
        'DMG of Intro Skill Lion Awakens is increased by 50%.'
      ]
    },
    {
      id: 'diligent-practice',
      category: 'Inherent Skill',
      name: 'Diligent Practice',
      actions: [],
      descriptions: [
        'During Striding Lion, within 3s after each Basic Attack, the next Mountain Roamer deals additional Glacio DMG equal to 150% of Mountain Roamer DMG (considered Resonance Skill DMG).'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'diligent-practice' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'lions-pride' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "lion-of-light-blessings-abound",
      "name": "Lion of Light, Blessings Abound",
      "descriptions": [
        "During Resonance Liberation Lion's Vigor, Lingyang's Anti-Interruption is enhanced."
      ]
    },
    {
      "sequence": 2,
      "id": "dominant-and-fierce-power-unbound",
      "name": "Dominant and Fierce, Power Unbound",
      "descriptions": [
        "Intro Skill Lion Awakens additionally recovers 10 Resonance Energy for Lingyang, triggered once every 20s."
      ]
    },
    {
      "sequence": 3,
      "id": "jaw-dropping-feats-loud-and-wide",
      "name": "Jaw-Dropping Feats, Loud and Wide",
      "descriptions": [
        "During Resonance Liberation Lion's Vigor, Lingyang's Basic Attack DMG Bonus is increased by 20%, and Resonance Skill DMG Bonus increased by 10%."
      ]
    },
    {
      "sequence": 4,
      "id": "immortals-bow-in-reverence-flawed",
      "name": "Immortals Bow, in Reverence Flawed",
      "descriptions": [
        "Outro Skill Frosty Marks increases the Glacio DMG Bonus of all team members by 20% for 30s."
      ]
    },
    {
      "sequence": 5,
      "id": "seven-stars-shine-stepped-upon-high",
      "name": "Seven Stars Shine, Stepped upon High",
      "descriptions": [
        "Resonance Liberation Strive: Lion's Vigor additionally deals Glacio DMG equal to 200% of Lingyang's ATK."
      ]
    },
    {
      "sequence": 6,
      "id": "demons-tremble-divine-power-nigh",
      "name": "Demons Tremble, Divine Power Nigh",
      "descriptions": [
        "In the Forte Circuit Striding LionStriding LionIn the Striding Lion state: - Attacks can be launched in mid-air. If Lingyang is on the ground, use Heavy Attack Glorious Plunge to get back in the air. - Lion's Spirit is continuously consumed before running out in 5s, and when it runs out, Striding Lion ends; - If Lingyang is in the Resonance Liberation Lion's Vigor state, the consumption speed of Lion's Spirit is reduced by 50%, extending Striding Lion state by up to 10s. - Lingyang's Basic Attack is replaced with Basic Attack Feral Gyrate, which performs up to 2 consecutive attacks, dealing Glacio DMG; - Lingyang's Resonance Skill is replaced with Mountain Roamer, dealing Glacio DMG; - When Lion's Spirit is less than 10, use Basic Attack to perform Stormy Kicks, dealing Glacio DMG; after performing Basic Attack Stormy Kicks, the Mid-air Attack Tail Strike becomes available. - Concerto Energy is restored when Lion's Spirit is consumed. state, during the first 3s after every Resonance Skill Mountain Roamer, the Basic Attack DMG Bonus for Lingyang's next Basic Attack is increased by 100%."
      ]
    }
  ]
} as const satisfies CharacterReference;
