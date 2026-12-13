import type { CharacterReference } from './referenceTypes';

export const roverHavocReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Rover/Combat & Umbra Eclipse) & WuWa Wiki',
    verification: 'user-supplied',
    unresolved: [
      'Base HP/ATK/DEF checkpoints (Lv. 1–90) for Rover (Havoc) were truncated behind the Spectro tab on wiki fetch; checkpoints array left empty.',
      'Basic Attack (Tuneslayer), Resonance Skill (Wingblade), Resonance Liberation (Deadening Abyss), and Intro Skill (Instant of Annihilation) Lv. 1/10 multipliers, cooldowns, and Resonance Cost were not included in the retrieved snippets; no values inferred.',
      'Resonance Chain S1–S6 node names and exact descriptions were not fully retrieved; no values inferred.'
    ]
  },
  title: 'Rover (Havoc)',
  roles: [
    'Main Damage Dealer',
    'Basic Attack DMG',
    'Resonance Liberation DMG'
  ],
  recommendedWeaponId: 'emerald-of-genesis',
  checkpoints: [
    {
      "ascension": 0,
      "level": 1,
      "levelCap": 20,
      "baseHp": 912,
      "baseAtk": 30,
      "baseDef": 112
    },
    {
      "ascension": 0,
      "level": 20,
      "levelCap": 20,
      "baseHp": 2371.2,
      "baseAtk": 78,
      "baseDef": 286.72
    },
    {
      "ascension": 1,
      "level": 20,
      "levelCap": 40,
      "baseHp": 2980.42,
      "baseAtk": 99.9,
      "baseDef": 359.52
    },
    {
      "ascension": 1,
      "level": 40,
      "levelCap": 40,
      "baseHp": 4516.68,
      "baseAtk": 150,
      "baseDef": 544.32
    },
    {
      "ascension": 2,
      "level": 40,
      "levelCap": 50,
      "baseHp": 5116.32,
      "baseAtk": 173.4,
      "baseDef": 617.12
    },
    {
      "ascension": 2,
      "level": 50,
      "levelCap": 50,
      "baseHp": 5891.52,
      "baseAtk": 198.3,
      "baseDef": 710.08
    },
    {
      "ascension": 3,
      "level": 50,
      "levelCap": 60,
      "baseHp": 6502.56,
      "baseAtk": 221.4,
      "baseDef": 781.76
    },
    {
      "ascension": 3,
      "level": 60,
      "levelCap": 60,
      "baseHp": 7268.64,
      "baseAtk": 246.6,
      "baseDef": 873.6
    },
    {
      "ascension": 4,
      "level": 60,
      "levelCap": 70,
      "baseHp": 7877.86,
      "baseAtk": 268.2,
      "baseDef": 946.74
    },
    {
      "ascension": 4,
      "level": 70,
      "levelCap": 70,
      "baseHp": 8647.4,
      "baseAtk": 294.9,
      "baseDef": 1039.5
    },
    {
      "ascension": 5,
      "level": 70,
      "levelCap": 80,
      "baseHp": 9254.98,
      "baseAtk": 309.9,
      "baseDef": 1112.13
    },
    {
      "ascension": 5,
      "level": 80,
      "levelCap": 80,
      "baseHp": 10022.88,
      "baseAtk": 335,
      "baseDef": 1204
    },
    {
      "ascension": 6,
      "level": 80,
      "levelCap": 90,
      "baseHp": 10631.93,
      "baseAtk": 350,
      "baseDef": 1276.63
    },
    {
      "ascension": 6,
      "level": 90,
      "levelCap": 90,
      "baseHp": 11400,
      "baseAtk": 375,
      "baseDef": 1368.86
    }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Mysterious Code': 1, 'Pecok Flower': 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Mysterious Code': 1, 'Pecok Flower': 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Mysterious Code': 1, 'Pecok Flower': 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Mysterious Code': 1, 'Pecok Flower': 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Mysterious Code': 1, 'Pecok Flower': 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Mysterious Code': 5,
      'Pecok Flower': 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Umbra (max 100): recovered on hit by Normal Attack Tuneslayer, and on cast by Resonance Skill Wingblade, Resonance Skill Lifetaker, and Intro Skill Instant of Annihilation.',
    'Devastation & Dark Surge: at 100 Umbra, hold Basic Attack to cast Devastation (Heavy Attack DMG) and enter Dark Surge. In Dark Surge, Basic Attack becomes a 5-stage Enhanced Basic Attack, Heavy Attack becomes Enhanced Heavy Attack (chains into Heavy Attack: Thwackblade → Enhanced Basic Attack Stage 3), and Resonance Skill Wingblade becomes Lifetaker (12s CD, +15 Concerto).'
  ],
  modes: [
    {
      id: 'dark-surge',
      label: 'Dark Surge',
      summary: 'Entered after casting Devastation at 100 Umbra. Replaces Basic Attack, Heavy Attack, Plunging Attack, Dodge Counter, and Resonance Skill (Lifetaker), gains +20% Havoc DMG Bonus (Metamorph), and restores +1 Resonance Energy on Basic Attack hit once per second (Bleak Crescendo).'
    }
  ],
  skills: [
    {
      id: 'tuneslayer',
      category: 'Basic Attack',
      name: 'Tuneslayer',
      actions: [
        { name: 'Stage 1' },
        { name: 'Stage 2' },
        { name: 'Stage 3' },
        { name: 'Stage 4' },
        { name: 'Stage 5' },
        { name: 'Heavy Attack' },
        { name: 'Mid-air Attack' },
        { name: 'Dodge Counter' }
      ],
      descriptions: [
        'Perform up to 5 consecutive attacks dealing Havoc DMG and recovering Umbra on hit. Pressing Basic Attack after Heavy Attack chains directly into Basic Attack Stage 4.',
        'Lv. 1/10 multipliers omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'wingblade',
      category: 'Resonance Skill',
      name: 'Wingblade',
      actions: [
        { name: 'Wingblade' }
      ],
      descriptions: [
        'Transforms sound into feathers, dealing Havoc DMG and recovering Umbra on cast. Replaced by Lifetaker during Dark Surge.',
        'Lv. 1/10 multipliers, cooldown, and Concerto Regen omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'deadening-abyss',
      category: 'Resonance Liberation',
      name: 'Deadening Abyss',
      actions: [
        { name: 'Deadening Abyss' }
      ],
      descriptions: [
        'Gathers resonating sounds to attack targets, dealing Havoc DMG.',
        'Lv. 1/10 multipliers, cooldown, Resonance Cost, and Concerto Regen omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'umbra-eclipse',
      category: 'Forte Circuit',
      name: 'Umbra Eclipse',
      actions: [
        { name: 'Devastation', level1: '114.75%', level10: '228.14%', damageClassification: 'Heavy Attack DMG' },
        { name: 'Umbra: Basic Attack Stage 1', level1: '28.35%', level10: '56.37%' },
        { name: 'Umbra: Basic Attack Stage 2', level1: '47.25%', level10: '93.94%' },
        { name: 'Umbra: Basic Attack Stage 3', level1: '78.30%', level10: '155.67%' },
        { name: 'Umbra: Basic Attack Stage 4', level1: '18.68%×3 + 56.03%', level10: '37.13%×3 + 111.39%' },
        { name: 'Umbra: Basic Attack Stage 5', level1: '14.35%×4 + 57.38%', level10: '28.52%×4 + 114.07%' },
        { name: 'Umbra: Heavy Attack', level1: '64.80%', level10: '128.83%', staminaCost: 25 },
        { name: 'Umbra: Thwackblade', level1: '63.70% + 5.00%×4', level10: '126.65% + 9.95%×4', damageClassification: 'Heavy Attack DMG' },
        { name: 'Umbra: Plunging Attack', level1: '62.00%', level10: '123.27%', staminaCost: 30 },
        { name: 'Umbra: Dodge Counter', level1: '159.30%', level10: '316.71%' },
        { name: 'Umbra: Lifetaker', level1: '139.00%×2 + 5.00%×4', level10: '276.35%×2 + 9.95%×4', cooldownSeconds: 12, concertoGain: 15 }
      ],
      descriptions: [
        'At 100 Umbra, hold Basic Attack to cast Devastation (Heavy Attack DMG) and enter Dark Surge.',
        'In Dark Surge, Basic Attack becomes Enhanced Basic Attack (5 stages), Heavy Attack chains into Heavy Attack: Thwackblade → Enhanced Basic Attack Stage 3, and Resonance Skill becomes Lifetaker.'
      ]
    },
    {
      id: 'instant-of-annihilation',
      category: 'Intro Skill',
      name: 'Instant of Annihilation',
      actions: [
        { name: 'Skill DMG' }
      ],
      descriptions: [
        'Attacks the target dealing Havoc DMG and recovers Umbra when cast. Lv. 1/10 multipliers omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'soundweaver',
      category: 'Outro Skill',
      name: 'Soundweaver',
      actions: [],
      descriptions: [
        "Summons a Havoc Field that deals Havoc DMG equal to 143.3% of Rover's ATK to all targets within range every 2s for 6s."
      ]
    },
    {
      id: 'metamorph',
      category: 'Inherent Skill',
      name: 'Metamorph',
      actions: [],
      descriptions: [
        'In the Dark Surge state, gain 20% Havoc DMG Bonus.'
      ]
    },
    {
      id: 'bleak-crescendo',
      category: 'Inherent Skill',
      name: 'Bleak Crescendo',
      actions: [],
      descriptions: [
        'While in the Dark Surge state, Basic Attack recovers 1 extra Resonance Energy when it hits a target (triggers once per second).'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'bleak-crescendo' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'metamorph' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "cryptic-insight",
      "name": "Cryptic Insight",
      "descriptions": [
        "Resonance Skill DMG Bonus is increased by 30%."
      ]
    },
    {
      "sequence": 2,
      "id": "waning-crescent",
      "name": "Waning Crescent",
      "descriptions": [
        "Reset Resonance Skill's Cooldown when Rover enters the Dark Surge state by casting Heavy Attack Devastation."
      ]
    },
    {
      "sequence": 3,
      "id": "surging-resonance",
      "name": "Surging Resonance",
      "descriptions": [
        "In the Dark Surge state, Basic Attack 5 restores HP equal to 10% of total HP lost on hit."
      ]
    },
    {
      "sequence": 4,
      "id": "annihilated-silence",
      "name": "Annihilated Silence",
      "descriptions": [
        "Heavy Attack Devastation and Resonance Liberation Deadening Abyss reduces enemy Havoc RES by 10% for 20s on hit."
      ]
    },
    {
      "sequence": 5,
      "id": "aeon-symphony",
      "name": "Aeon Symphony",
      "descriptions": [
        "In the Dark Surge state, Basic Attack 5 deals an additional Havoc DMG equal to 50% of Basic Attack 5 DMG."
      ]
    },
    {
      "sequence": 6,
      "id": "ebbing-undercurrent",
      "name": "Ebbing Undercurrent",
      "descriptions": [
        "In the Dark Surge state, Rover's Crit. Rate is increased by 25%."
      ]
    }
  ]
} as const satisfies CharacterReference;
