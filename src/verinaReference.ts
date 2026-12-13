import type { CharacterReference } from './referenceTypes';

export const verinaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Verina/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Outro Skill (Blossom) exact healing and DMG Amplification percentages were truncated on wiki fetch; no values inferred.',
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Verina, Botanist of the Pioneer Association',
  roles: [
    'Support and Healer',
    'Coordinated Attack',
    'DMG Amplification'
  ],
  recommendedWeaponId: 'variation',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 1139.0, baseAtk: 27.0, baseDef: 90.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2961.4, baseAtk: 70.2, baseDef: 230.4 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 3722.25, baseAtk: 89.91, baseDef: 288.9 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 5640.9, baseAtk: 135.0, baseDef: 437.4 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 6389.79, baseAtk: 156.06, baseDef: 495.9 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 7357.94, baseAtk: 178.47, baseDef: 570.6 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 8121.07, baseAtk: 199.26, baseDef: 628.2 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 9077.83, baseAtk: 221.94, baseDef: 702.0 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 9838.68, baseAtk: 241.38, baseDef: 760.77 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 10799.77, baseAtk: 265.41, baseDef: 835.31 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 11558.57, baseAtk: 278.91, baseDef: 893.67 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 12517.61, baseAtk: 301.5, baseDef: 967.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 13278.26, baseAtk: 315.0, baseDef: 1025.86 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 14237.5, baseAtk: 337.5, baseDef: 1099.98 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Howler Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Elegy Tacet Core': 3, 'Belle Poppy': 4, 'MF Howler Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Elegy Tacet Core': 6, 'Belle Poppy': 8, 'MF Howler Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Elegy Tacet Core': 9, 'Belle Poppy': 12, 'HF Howler Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Elegy Tacet Core': 12, 'Belle Poppy': 16, 'HF Howler Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Elegy Tacet Core': 16, 'Belle Poppy': 20, 'FF Howler Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Elegy Tacet Core': 46,
      'Belle Poppy': 60,
      'LF Howler Core': 4,
      'MF Howler Core': 12,
      'HF Howler Core': 12,
      'FF Howler Core': 4
    }
  },
  mechanics: [
    'Photosynthesis Energy (max 4 stacks): gained (+1) from Basic Attack Stage 5 on hit, Resonance Skill Botany Experiment, or Intro Skill Verdant Growth.',
    'Starflower Blooms: casting Heavy Attack or Mid-air Attack with Photosynthesis Energy consumes 1 stack to deal Spectro DMG, recover 12 Concerto Energy, and heal all nearby team members.',
    'Photosynthesis Mark (12s, from Resonance Liberation): whenever a nearby teammate attacks a marked target, Verina triggers a Coordinated Attack dealing Spectro DMG and healing the active attacker (once per second).'
  ],
  modes: [],
  skills: [
    {
      id: 'cultivation',
      category: 'Basic Attack',
      name: 'Cultivation',
      actions: [
        { name: 'Stage 1', level1: '19.04%', level10: '37.86%' },
        { name: 'Stage 2', level1: '25.73%', level10: '51.16%' },
        { name: 'Stage 3', level1: '12.87%×2', level10: '25.58%×2' },
        { name: 'Stage 4', level1: '33.86%', level10: '67.32%' },
        { name: 'Stage 5', level1: '36.03%', level10: '71.62%' },
        { name: 'Heavy Attack', level1: '50.00%', level10: '99.41%', staminaCost: 30 },
        { name: 'Mid-air Attack Stage 1', level1: '28.35%', level10: '56.37%', staminaCost: 5 },
        { name: 'Mid-air Attack Stage 2', level1: '26.75%', level10: '53.19%', staminaCost: 5 },
        { name: 'Mid-air Attack Stage 3', level1: '12.79%×3', level10: '25.42%×3', staminaCost: 5 },
        { name: 'Mid-air Heavy Attack', level1: '31.00%', level10: '61.64%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '65.00%', level10: '129.23%' }
      ],
      descriptions: [
        'Perform up to 5 consecutive attacks with vines (Stage 5 restores 1 Photosynthesis Energy) or up to 3 consecutive mid-air attacks, dealing Spectro DMG.'
      ]
    },
    {
      id: 'botany-experiment',
      category: 'Resonance Skill',
      name: 'Botany Experiment',
      actions: [
        { name: 'Skill DMG', level1: '18.00%×3 + 36.00%', level10: '35.79%×3 + 71.58%', cooldownSeconds: 12, concertoGain: 30 }
      ],
      descriptions: [
        'Converges an energy field to grow foliage, dealing Spectro DMG and granting 1 stack of Photosynthesis Energy.'
      ]
    },
    {
      id: 'arboreal-flourish',
      category: 'Resonance Liberation',
      name: 'Arboreal Flourish',
      actions: [
        { name: 'Skill DMG', level1: '100.00%', level10: '198.81%', cooldownSeconds: 25, energyCost: 175, concertoGain: 20 },
        { name: 'Arboreal Flourish Healing', level1: '500 + 11.33%', level10: '950 + 23.80%' },
        { name: 'Coordinated Attack DMG', level1: '5.00%', level10: '9.95%' },
        { name: 'Coordinated Attack Healing', level1: '225 + 5.10%', level10: '428 + 10.71%' }
      ],
      descriptions: [
        'Deals Spectro DMG, heals all nearby team members, and applies Photosynthesis Mark to targets hit for 12s.',
        'Photosynthesis Mark: when a nearby teammate attacks a marked target, Verina performs a Coordinated Attack (1/s) dealing Spectro DMG and healing the active attacker.'
      ]
    },
    {
      id: 'starflower-blooms',
      category: 'Forte Circuit',
      name: 'Starflower Blooms',
      actions: [
        { name: 'Heavy Attack: Starflower Blooms', level1: '32.67% + 49.00%', level10: '64.95% + 97.42%', concertoGain: 12, damageClassification: 'Heavy Attack DMG' },
        { name: 'Mid-air Attack: Starflower Blooms Part 1', level1: '34.02%', level10: '67.64%', concertoGain: 12, damageClassification: 'Basic Attack DMG' },
        { name: 'Mid-air Attack: Starflower Blooms Part 2', level1: '32.10%', level10: '63.82%', concertoGain: 12, damageClassification: 'Basic Attack DMG' },
        { name: 'Mid-air Attack: Starflower Blooms Part 3', level1: '15.34%×3', level10: '30.50%×3', concertoGain: 12, damageClassification: 'Basic Attack DMG' },
        { name: 'Starflower Blooms Healing', level1: '625 + 14.17%', level10: '1188 + 29.75%' }
      ],
      descriptions: [
        'Consumes 1 stack of Photosynthesis Energy when casting Heavy Attack or Mid-air Attack to recover 12 Concerto Energy and heal all nearby team members.',
        'Using Basic Attack after Heavy Attack: Starflower Blooms chains directly into Mid-air Attack: Starflower Blooms.'
      ]
    },
    {
      id: 'verdant-growth',
      category: 'Intro Skill',
      name: 'Verdant Growth',
      actions: [
        { name: 'Skill DMG', level1: '50.00%', level10: '99.41%', concertoGain: 10 }
      ],
      descriptions: [
        'Attacks the target dealing Spectro DMG and grants 1 stack of Photosynthesis Energy.'
      ]
    },
    {
      id: 'blossom',
      category: 'Outro Skill',
      name: 'Blossom',
      actions: [],
      descriptions: [
        'Exact healing and DMG Amplification values truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'grace-of-life',
      category: 'Inherent Skill',
      name: 'Grace of Life',
      actions: [],
      descriptions: [
        "Protects a team member from fatal damage and grants a shield equal to 120% of Verina's ATK for 10s. Can trigger once every 10 minutes."
      ]
    },
    {
      id: 'gift-of-nature',
      category: 'Inherent Skill',
      name: 'Gift of Nature',
      actions: [],
      descriptions: [
        "When Verina casts Heavy Attack Starflower Blooms, Mid-air Attack Starflower Blooms, Resonance Liberation Arboreal Flourish, or Outro Skill Blossom, all team members' ATK increases by 20% for 20s."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'gift-of-nature' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'grace-of-life' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "moment-of-emergence",
      "name": "Moment of Emergence",
      "descriptions": [
        "Outro Skill Blossom grants the next character a continuous Healing effect, recovering HP by 20% of Verina's ATK every 5s for 30s."
      ]
    },
    {
      "sequence": 2,
      "id": "sprouting-reflections",
      "name": "Sprouting Reflections",
      "descriptions": [
        "Resonance Skill Botany Experiment additionally grants 1 Photosynthesis Energy and 10 Concerto Energy."
      ]
    },
    {
      "sequence": 3,
      "id": "the-choice-to-flourish",
      "name": "The Choice to Flourish",
      "descriptions": [
        "Healing of Resonance Liberation's Photosynthesis Mark is increased by 12%."
      ]
    },
    {
      "sequence": 4,
      "id": "blossoming-embrace",
      "name": "Blossoming Embrace",
      "descriptions": [
        "Heavy Attack Starflower Blooms, Mid-Air Attack Starflower Blooms, Resonance Liberation Arboreal Flourish and Outro Skill Blossom increases the Spectro DMG Bonus of all team members by 15% for 24s."
      ]
    },
    {
      "sequence": 5,
      "id": "miraculous-blooms",
      "name": "Miraculous Blooms",
      "descriptions": [
        "When Verina heals a team member with HP less than 50%, her Healing is increased by 20%."
      ]
    },
    {
      "sequence": 6,
      "id": "joyous-harvest",
      "name": "Joyous Harvest",
      "descriptions": [
        "Heavy Attack Starflower Blooms and Mid-air Attack Starflower Blooms deal 20% more DMG. They will trigger Coordinated Attack 1 time and heal all characters nearby. The damage of this Coordinated Attack and the Healing are equal to those of the Resonance Liberation's Photosynthesis Mark."
      ]
    }
  ]
} as const satisfies CharacterReference;
