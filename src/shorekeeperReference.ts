import type { CharacterReference } from './referenceTypes';

export const shorekeeperReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Shorekeeper/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Intro Skill (Proof of Existence: Enlightenment / Discernment) Lv. 1/10 multipliers and healing scaling, Outro Skill, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Shorekeeper, Guardian of the Black Shores',
  roles: [
    'Support and Healer',
    'DMG Amplification',
    'Crit. Rate & Crit. DMG Buff'
  ],
  recommendedWeaponId: 'stellar-symphony',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 1337.0, baseAtk: 23.0, baseDef: 90.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 3476.2, baseAtk: 59.8, baseDef: 230.4 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 4369.32, baseAtk: 76.59, baseDef: 288.9 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 6621.49, baseAtk: 115.0, baseDef: 437.4 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 7500.57, baseAtk: 132.94, baseDef: 495.9 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 8637.02, baseAtk: 152.03, baseDef: 570.6 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 9532.81, baseAtk: 169.74, baseDef: 628.2 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 10655.89, baseAtk: 189.06, baseDef: 702.0 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 11549.01, baseAtk: 205.62, baseDef: 760.77 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 12677.17, baseAtk: 226.09, baseDef: 835.31 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 13567.88, baseAtk: 237.59, baseDef: 893.67 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 14693.63, baseAtk: 256.83, baseDef: 967.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 15586.51, baseAtk: 268.33, baseDef: 1025.86 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 16712.5, baseAtk: 287.5, baseDef: 1099.98 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Topological Confinement': 3, Nova: 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Topological Confinement': 6, Nova: 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Topological Confinement': 9, Nova: 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Topological Confinement': 12, Nova: 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Topological Confinement': 16, Nova: 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Topological Confinement': 46,
      Nova: 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Empirical Data (max 5 segments) & Collapsed Cores (max 5): Normal Attack hits generate Collapsed Cores (which turn into tracking Flare Star Butterflies after 6s) and Empirical Data (+1 on Stage 1/2/4, Mid-air Attack, or Dodge Counter; +2 on Stage 3). At 5 Empirical Data, Heavy Attack becomes Illation (pulls enemies) and Mid-air Attack becomes Transmutation, instantly converting all Collapsed Cores into Flare Star Butterflies.',
    'Stellarealm Evolution (30s, from Resonance Liberation): starts as Outer Stellarealm (heals party every 3s). A teammate Intro Skill evolves it to Inner Stellarealm (+0.01% Crit. Rate per 0.2% ER, up to 12.5% at 250% ER); a second Intro Skill evolves it to Supernal Stellarealm (+0.01% Crit. DMG per 0.1% ER, up to 25% at 250% ER).',
    'Discernment (Enhanced Intro): Shorekeeper\'s first Intro Skill during Supernal Stellarealm ends the Stellarealm, heals all nearby party members, and deals guaranteed Crit. Hit Spectro DMG (considered Resonance Liberation DMG).'
  ],
  modes: [],
  skills: [
    {
      id: 'origin-calculus',
      category: 'Basic Attack',
      name: 'Origin Calculus',
      actions: [
        { name: 'Stage 1', level1: '15.99%', level10: '31.78%' },
        { name: 'Stage 2', level1: '12.00%×2', level10: '23.86%×2' },
        { name: 'Stage 3', level1: '11.73%×3', level10: '23.32%×3' },
        { name: 'Stage 4', level1: '36.58%', level10: '72.72%' },
        { name: 'Heavy Attack', level1: '23.04%', level10: '45.81%', staminaCost: 25 },
        { name: 'Mid-air Attack', level1: '37.20%', level10: '73.96%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '44.00%×2', level10: '87.48%×2' }
      ],
      descriptions: [
        'Perform up to 4 consecutive attacks, dealing Spectro DMG and generating 1 Collapsed Core per hit.',
        'Hold Normal Attack to enter Unbound Form (consumes STA to fly as a butterfly, auto-collect nearby plants, and generate 1 Deductive Data per second; ending Unbound Form converts each segment into Empirical Data and a Collapsed Core).'
      ]
    },
    {
      id: 'chaos-theory',
      category: 'Resonance Skill',
      name: 'Chaos Theory',
      actions: [
        { name: 'Dim Star Butterfly DMG', level1: '15.75%', level10: '31.31%', cooldownSeconds: 16, concertoGain: 20 },
        { name: 'Healing', level1: '660 + 3.00% HP', level10: '1313 + 5.97% HP' }
      ],
      descriptions: [
        'Restores HP for all nearby party members and summons 5 Dim Star Butterflies that track and deal Spectro DMG. Can be cast in mid-air; follow up with Basic Attack to start at Stage 2.'
      ]
    },
    {
      id: 'end-loop',
      category: 'Resonance Liberation',
      name: 'End Loop',
      actions: [
        { name: 'Stellarealm Healing (every 3s)', level1: '220 + 1.20% HP', level10: '438 + 2.39% HP', cooldownSeconds: 25, energyCost: 175, concertoGain: 20 }
      ],
      descriptions: [
        'Generates Outer Stellarealm for 30s, healing all party members in range every 3s.',
        'Evolves via teammate Intro Skills into Inner Stellarealm (up to +12.5% team Crit. Rate based on ER) and Supernal Stellarealm (up to +25% team Crit. DMG based on ER).'
      ]
    },
    {
      id: 'astral-chord',
      category: 'Forte Circuit',
      name: 'Astral Chord',
      actions: [
        { name: 'Flare Star Butterfly', level1: '18.76%', level10: '37.29%' },
        { name: 'Illation', level1: '9.54%×5', level10: '18.97%×5', staminaCost: 25, concertoGain: 6 },
        { name: 'Transmutation', level1: '37.20%', level10: '73.96%', staminaCost: 30, concertoGain: 6 }
      ],
      descriptions: [
        'Collapsed Cores transform into tracking Flare Star Butterflies after 6s (or immediately when exceeding 5 cores).',
        'At 5 Empirical Data, Heavy Attack casts Illation (pulls nearby targets) and Mid-air Attack casts Transmutation, converting all Collapsed Cores into Flare Star Butterflies.'
      ]
    },
    {
      id: 'proof-of-existence',
      category: 'Intro Skill',
      name: 'Proof of Existence',
      actions: [
        { name: 'Enlightenment', damageClassification: 'Resonance Skill DMG' },
        { name: 'Discernment', damageClassification: 'Resonance Liberation DMG' }
      ],
      descriptions: [
        'Enlightenment: restores HP for all nearby party members and summons 5 Dim Star Butterflies (Resonance Skill DMG).',
        'Discernment: replaces Shorekeeper\'s first Intro Skill during Supernal Stellarealm, ending the Stellarealm, healing all nearby party members, and dealing guaranteed Crit. Hit Spectro DMG (Resonance Liberation DMG).',
        'Multipliers and healing scaling truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'binary-butterfly',
      category: 'Outro Skill',
      name: 'Binary Butterfly',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'life-entwined',
      category: 'Inherent Skill',
      name: 'Life Entwined',
      actions: [],
      descriptions: [
        "When a Resonator other than Shorekeeper takes a fatal blow, they are not knocked out and are healed for 50% of Shorekeeper's HP while Shorekeeper loses the same amount (min 1 HP). Can trigger once every 10 minutes."
      ]
    },
    {
      id: 'self-gravitation',
      category: 'Inherent Skill',
      name: 'Self Gravitation',
      actions: [],
      descriptions: [
        "When the on-field Resonator is within a Stellarealm, Shorekeeper's Energy Regen increases by 10%, and Rover's Energy Regen also increases by 10% if Rover is on the team."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'self-gravitation' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'life-entwined' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "unspoken-conjecture",
      "name": "Unspoken Conjecture",
      "descriptions": [
        "The Stellarealms generated by Resonance Liberation End Loop gain the following enhancements: - The effective range of the healing and buffs is extended by 150% - The duration is extended by 10s. - Casting Intro Skill Discernment no longer ends the existing Stellarealm."
      ]
    },
    {
      "sequence": 2,
      "id": "nights-gift-and-refusal",
      "name": "Night's Gift and Refusal",
      "descriptions": [
        "The Outer StellarealmOuter StellarealmGenerate a Stellarealm to restore HP for all party members within its effective range continuously. This effect can be triggered once every 3s. now increases the ATK of all nearby party members by 40%."
      ]
    },
    {
      "sequence": 3,
      "id": "infinity-awaits-me",
      "name": "Infinity Awaits Me",
      "descriptions": [
        "Casting Resonance Liberation End Loop grants Shorekeeper 20 Concerto Energy. This effect can be triggered once every 25s."
      ]
    },
    {
      "sequence": 4,
      "id": "overflowing-quietude",
      "name": "Overflowing Quietude",
      "descriptions": [
        "Gain 70% additional Healing Bonus when casting Resonance Skill Chaos Theory."
      ]
    },
    {
      "sequence": 5,
      "id": "echoes-in-silence",
      "name": "Echoes in Silence",
      "descriptions": [
        "Extend the ranges of the pulling effect of Basic Attack Stage 3 by 50% and Illation by 30%."
      ]
    },
    {
      "sequence": 6,
      "id": "to-the-new-world",
      "name": "To the New World",
      "descriptions": [
        "Increase the DMG Multiplier of Intro Skill Discernment by 42%. Casting Intro Skill Discernment increases Shorekeeper's Crit. DMG by 500%."
      ]
    }
  ]
} as const satisfies CharacterReference;
