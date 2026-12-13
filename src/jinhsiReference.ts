import type { CharacterReference } from './referenceTypes';

export const jinhsiReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Jinhsi/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Skill (Trailing Lights of Eons) and Overflowing Radiance Lv. 10 multipliers were not listed in the wiki table (only Lv. 1–7 present); no values inferred.',
      'Forte Circuit (Luminal Synthesis) scaling table threw a Lua error on the wiki page (Incarnation - Basic Attack, Crescent Divinity, Incarnation - Heavy Attack, Incarnation - Dodge Counter, and Illuminous Epiphany / Stella Glamor multipliers missing); no values inferred.',
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Jinhsi, Magistrate of Jinzhou',
  roles: [
    'Main Damage Dealer',
    'Resonance Skill DMG'
  ],
  recommendedWeaponId: 'ages-of-harvest',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 866.0, baseAtk: 33.0, baseDef: 103.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2251.6, baseAtk: 85.8, baseDef: 263.68 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2830.09, baseAtk: 109.89, baseDef: 330.63 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4288.87, baseAtk: 165.0, baseDef: 500.58 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4858.26, baseAtk: 190.74, baseDef: 567.53 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5594.36, baseAtk: 218.13, baseDef: 653.02 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6174.58, baseAtk: 243.54, baseDef: 718.94 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6902.02, baseAtk: 271.26, baseDef: 803.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7480.51, baseAtk: 295.02, baseDef: 870.66 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 8211.24, baseAtk: 324.39, baseDef: 955.97 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8788.17, baseAtk: 340.89, baseDef: 1022.76 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9517.34, baseAtk: 368.5, baseDef: 1107.25 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 10095.67, baseAtk: 385.0, baseDef: 1174.04 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10825.0, baseAtk: 412.5, baseDef: 1258.87 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Howler Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Elegy Tacet Core': 3, "Loong's Pearl": 4, 'MF Howler Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Elegy Tacet Core': 6, "Loong's Pearl": 8, 'MF Howler Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Elegy Tacet Core': 9, "Loong's Pearl": 12, 'HF Howler Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Elegy Tacet Core': 12, "Loong's Pearl": 16, 'HF Howler Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Elegy Tacet Core': 16, "Loong's Pearl": 20, 'FF Howler Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Elegy Tacet Core': 46,
      "Loong's Pearl": 60,
      'LF Howler Core': 4,
      'MF Howler Core': 12,
      'HF Howler Core': 12,
      'FF Howler Core': 4
    }
  },
  mechanics: [
    'Incandescence (max 50): via Eras in Unity, Jinhsi gains 1 Incandescence when party Resonators deal Attribute DMG (once per Attribute every 3s) and 2 Incandescence when party Resonators deal Coordinated Attack DMG (once per Attribute every 3s).',
    'Incarnation (10s): entered via Resonance Skill Overflowing Radiance (available for 5s after Basic Attack Stage 4 or Intro Skill Loong\'s Halo). Grants 4-stage Incarnation - Basic Attack (considered Resonance Skill DMG) and Crescent Divinity.',
    'Ordination Glow & Illuminous Epiphany: after Incarnation - Basic Attack Stage 4, Incarnation ends and Jinhsi gains Ordination Glow, replacing Resonance Skill with Illuminous Epiphany (consumes up to 50 Incandescence to boost Stella Glamor DMG Multiplier).',
    'Unison (25s CD): gained after casting Illuminous Epiphany. Switching out consumes Unison (prioritized over full Concerto Energy) to trigger Jinhsi\'s Outro Skill and the incoming Resonator\'s Intro Skill.'
  ],
  modes: [],
  skills: [
    {
      id: 'slash-of-breaking-dawn',
      category: 'Basic Attack',
      name: 'Slash of Breaking Dawn',
      actions: [
        { name: 'Stage 1', level1: '33.43%', level10: '66.47%' },
        { name: 'Stage 2', level1: '19.61% + 9.81%×3', level10: '38.99% + 19.50%×3' },
        { name: 'Stage 3', level1: '5.36%×7 + 16.07%', level10: '10.65%×7 + 31.94%' },
        { name: 'Stage 4', level1: '31.74% + 47.60%', level10: '63.09% + 94.63%' },
        { name: 'Heavy Attack', level1: '12.00%×5 + 18.00% + 42.00%', level10: '23.86%×5 + 35.79% + 83.51%', staminaCost: 25 },
        { name: 'Mid-air Attack', level1: '6.20% + 12.40% + 43.40%', level10: '12.33% + 24.66% + 86.29%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '7.38%×7 + 22.14%', level10: '14.68%×7 + 44.02%' }
      ],
      descriptions: [
        'Perform up to 4 consecutive strikes, dealing Spectro DMG.'
      ]
    },
    {
      id: 'trailing-lights-of-eons',
      category: 'Resonance Skill',
      name: 'Trailing Lights of Eons',
      actions: [
        {
          name: 'Skill DMG',
          level1: '9.79%×4 + 39.15%',
          cooldownSeconds: 3,
          sourceNotes: ['Wiki table only lists up to Lv. 7 (15.53%×4 + 62.11%); Lv. 10 omitted until verified.']
        },
        {
          name: 'Overflowing Radiance',
          level1: '4.96%×4 + 14.88%×4 + 19.84%',
          cooldownSeconds: 12,
          concertoGain: 4,
          sourceNotes: ['Wiki table only lists up to Lv. 7 (7.87%×4 + 23.61%×4 + 31.48%); Lv. 10 omitted until verified.']
        }
      ],
      descriptions: [
        'Dashes forward and performs consecutive Spectro DMG strikes.',
        "Overflowing Radiance: available for 5s after Basic Attack Stage 4 or Intro Skill Loong's Halo (while not in Incarnation). Deals Spectro DMG and enters Incarnation for 10s. Can be cast in mid-air."
      ]
    },
    {
      id: 'purge-of-light',
      category: 'Resonance Liberation',
      name: 'Purge of Light',
      actions: [
        { name: 'Skill DMG', level1: '251.40% + 586.60%', level10: '499.81% + 1166.22%', cooldownSeconds: 24, energyCost: 150, concertoGain: 20 }
      ],
      descriptions: [
        'Unleashes the power of invocation to deal Spectro DMG. Can be cast in mid-air.'
      ]
    },
    {
      id: 'luminal-synthesis',
      category: 'Forte Circuit',
      name: 'Luminal Synthesis',
      actions: [
        { name: 'Incarnation - Basic Attack', damageClassification: 'Resonance Skill DMG' },
        { name: 'Crescent Divinity', damageClassification: 'Resonance Skill DMG' },
        { name: 'Illuminous Epiphany / Stella Glamor', damageClassification: 'Resonance Skill DMG' }
      ],
      descriptions: [
        'Incarnation (10s): unlocks 4-stage Incarnation - Basic Attack (Resonance Skill DMG, combo does not reset, usable in mid-air), Crescent Divinity, Incarnation - Heavy Attack, mid-air Incarnation - Dodge, and Incarnation - Dodge Counter.',
        'Illuminous Epiphany: unlocked via Ordination Glow after Incarnation - Basic Attack Stage 4. Consumes up to 50 Incandescence to boost Stella Glamor DMG Multiplier, then grants Unison (25s CD).',
        'Multipliers missing due to wiki Lua error; see provenance.unresolved.'
      ]
    },
    {
      id: 'loongs-halo',
      category: 'Intro Skill',
      name: "Loong's Halo",
      actions: [
        { name: 'Skill DMG', level1: '80.00%', level10: '159.05%', concertoGain: 10 }
      ],
      descriptions: [
        'Attacks the target, dealing Spectro DMG.'
      ]
    },
    {
      id: 'temporal-bender',
      category: 'Outro Skill',
      name: 'Temporal Bender',
      actions: [],
      descriptions: [
        'Jinhsi may now gain Incandescence via Eras in Unity from damage of the same Attribute more effectively, at 1 time every 1s for 20s.'
      ]
    },
    {
      id: 'radiant-surge',
      category: 'Inherent Skill',
      name: 'Radiant Surge',
      actions: [],
      descriptions: [
        "Jinhsi's Spectro DMG Bonus is increased by 20%."
      ]
    },
    {
      id: 'converged-flash',
      category: 'Inherent Skill',
      name: 'Converged Flash',
      actions: [],
      descriptions: [
        "DMG Multiplier of Intro Skill Loong's Halo is increased by 50%."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'converged-flash' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'radiant-surge' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "abyssal-ascension",
      "name": "Abyssal Ascension",
      "descriptions": [
        "When casting Basic Attack \"Incarnation - Basic Attack\" or Resonance Skill Crescent Divinity, Jinhsi gains one stack of Herald of Revival, stacking up to 4 times and lasting for 6s. When casting Resonance Skill Illuminous Epiphany, Jinhsi consumes all stacks of Herald of Revival. Each stack increases the damage of Resonance Skill Illuminous Epiphany by 20%."
      ]
    },
    {
      "sequence": 2,
      "id": "chronofrost-repose",
      "name": "Chronofrost Repose",
      "descriptions": [
        "Jinhsi restores 50 Incandescence while staying out of combat for more than 4s. This effect can only be triggered 1 time(s) every 4s."
      ]
    },
    {
      "sequence": 3,
      "id": "celestial-incarnate",
      "name": "Celestial Incarnate",
      "descriptions": [
        "Jinhsi gains one stack of Immortal's Descendancy after casting Intro Skill Loong's Halo. Each stack of Immortal's Descendancy increases Jinhsi's ATK by 25%, stacking up to 2 time(s) and lasting for 20s."
      ]
    },
    {
      "sequence": 4,
      "id": "benevolent-grace",
      "name": "Benevolent Grace",
      "descriptions": [
        "When Jinhsi casts Resonance Liberation Purge of Light or Resonance Skill Illuminous Epiphany, all nearby Resonators on the team gain 20% Attribute DMG Bonus for 20s."
      ]
    },
    {
      "sequence": 5,
      "id": "frostfire-illumination",
      "name": "Frostfire Illumination",
      "descriptions": [
        "The DMG Multiplier of Resonance Liberation Purge of Light is increased by 120%."
      ]
    },
    {
      "sequence": 6,
      "id": "thawing-triumph",
      "name": "Thawing Triumph",
      "descriptions": [
        "The DMG Multiplier of Resonance Skill Illuminous Epiphany is increased by 45% and the additional DMG Multiplier gained by consuming Incandescence is increased by 45%."
      ]
    }
  ]
} as const satisfies CharacterReference;
