import type { CharacterReference } from './referenceTypes';

export const baizhiReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Baizhi/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Baizhi, Researcher of the Huaxu Academy',
  roles: [
    'Support and Healer',
    'Coordinated Attack',
    'DMG Amplification'
  ],
  recommendedWeaponId: 'variation',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 1025.0, baseAtk: 17.0, baseDef: 82.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2665.0, baseAtk: 44.2, baseDef: 209.92 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 3349.7, baseAtk: 56.61, baseDef: 263.22 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 5076.31, baseAtk: 85.0, baseDef: 398.52 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 5750.25, baseAtk: 98.26, baseDef: 451.82 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 6621.5, baseAtk: 112.37, baseDef: 519.88 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 7308.25, baseAtk: 125.46, baseDef: 572.36 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 8169.25, baseAtk: 139.74, baseDef: 639.6 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 8853.95, baseAtk: 151.98, baseDef: 693.15 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 9718.84, baseAtk: 167.11, baseDef: 761.06 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 10401.7, baseAtk: 175.61, baseDef: 814.23 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 11264.75, baseAtk: 189.83, baseDef: 881.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 11949.27, baseAtk: 198.33, baseDef: 934.67 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 12812.5, baseAtk: 212.5, baseDef: 1002.2 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Howler Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Sound-Keeping Tacet Core': 3, Lanternberry: 4, 'MF Howler Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Sound-Keeping Tacet Core': 6, Lanternberry: 8, 'MF Howler Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Sound-Keeping Tacet Core': 9, Lanternberry: 12, 'HF Howler Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Sound-Keeping Tacet Core': 12, Lanternberry: 16, 'HF Howler Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Sound-Keeping Tacet Core': 16, Lanternberry: 20, 'FF Howler Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Sound-Keeping Tacet Core': 46,
      Lanternberry: 60,
      'LF Howler Core': 4,
      'MF Howler Core': 12,
      'HF Howler Core': 12,
      'FF Howler Core': 4
    }
  },
  mechanics: [
    "You'tan: a Remnant Creature that shares all of Baizhi's stats and returns to Baizhi when she dodges.",
    'Concentration (max 4): gained (+1) on every Basic Attack hit. Casting Heavy Attack or Resonance Skill Emergency Plan consumes all Concentration to heal all nearby team members once every 2s per stack consumed (Heavy Attack also restores Concerto and Resonance Energy; Emergency Plan also restores Concerto Energy).',
    'Remnant Entities (4 stacks, from Resonance Liberation): follow active team members and automatically consume 1 stack every 2.5s to perform a Coordinated Attack dealing Glacio DMG and healing all team members when the active character is in range.'
  ],
  modes: [],
  skills: [
    {
      id: 'destined-promise',
      category: 'Basic Attack',
      name: 'Destined Promise',
      actions: [
        { name: 'Stage 1', level1: '32.94%', level10: '65.48%' },
        { name: 'Stage 2', level1: '39.52%', level10: '78.57%' },
        { name: 'Stage 3', level1: '6.59%×7', level10: '13.10%×7' },
        { name: 'Stage 4', level1: '39.52%', level10: '78.57%' },
        { name: 'Heavy Attack', level1: '24.58%', level10: '48.86%', staminaCost: 12.5 },
        { name: 'Mid-air Attack', level1: '39.68%', level10: '78.89%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '89.86%', level10: '178.65%' }
      ],
      descriptions: [
        "Instructs You'tan to perform up to 4 consecutive attacks dealing Glacio DMG and restoring 1 Concentration per hit.",
        "Heavy Attack continuously consumes 12.5 STA/s to command You'tan to move and attack enemies."
      ]
    },
    {
      id: 'emergency-plan',
      category: 'Resonance Skill',
      name: 'Emergency Plan',
      actions: [
        { name: 'Skill DMG', level1: '8.02%', level10: '15.94%', cooldownSeconds: 16, concertoGain: 10 },
        { name: 'Healing', level1: '575 + 2.90% HP', level10: '1144 + 5.76% HP' }
      ],
      descriptions: [
        "Calls You'tan to deal Glacio DMG while immediately healing all characters on nearby teams."
      ]
    },
    {
      id: 'momentary-union',
      category: 'Resonance Liberation',
      name: 'Momentary Union',
      actions: [
        { name: 'Momentary Union Healing', level1: '310 + 1.26% HP', level10: '617 + 2.51% HP', cooldownSeconds: 25, energyCost: 175, concertoGain: 20 },
        { name: 'Remnant Entities DMG', level1: '2.05%', level10: '4.07%' },
        { name: 'Remnant Entities Healing', level1: '349 + 1.42% HP', level10: '694 + 2.82% HP' }
      ],
      descriptions: [
        "Summons You'tan to heal all characters on nearby teams and generate 4 stacks of Remnant Entities.",
        'Remnant Entities consume 1 stack every 2.5s to perform Coordinated Attacks dealing Glacio DMG and healing all team members when the active character is within range.'
      ]
    },
    {
      id: 'cycle-of-life',
      category: 'Forte Circuit',
      name: 'Cycle of Life',
      actions: [
        { name: 'Concentration Healing', level1: '32 + 0.16% HP', level10: '63 + 0.31% HP' }
      ],
      descriptions: [
        'Consumes all Concentration (max 4) when casting Heavy Attack (+4 Concerto Energy and +2.5 Resonance Energy per trigger) or Resonance Skill Emergency Plan (+8 Concerto Energy) to heal all nearby team members every 2s per stack consumed.'
      ]
    },
    {
      id: 'overflowing-frost',
      category: 'Intro Skill',
      name: 'Overflowing Frost',
      actions: [
        { name: 'Skill DMG', level1: '40.00%', level10: '79.53%', concertoGain: 10 },
        { name: 'Overflowing Frost Healing', level1: '75 + 0.38% HP', level10: '150 + 0.75% HP' }
      ],
      descriptions: [
        "Calls You'tan to perform a plunging attack, dealing Glacio DMG while healing all characters on a nearby team."
      ]
    },
    {
      id: 'rejuvinating-flow',
      category: 'Outro Skill',
      name: 'Rejuvinating Flow',
      actions: [],
      descriptions: [
        "Heals the incoming Resonator by 1.54% of Baizhi's Max HP every 3s for 30s. The healed Resonator has their DMG Amplified by 15% for 6s."
      ]
    },
    {
      id: 'harmonic-range',
      category: 'Inherent Skill',
      name: 'Harmonic Range',
      actions: [],
      descriptions: [
        "When Baizhi casts Resonance Skill Emergency Plan, You'tan generates a field of Euphonia lasting 15s. Picking up Euphonia increases the Resonator's ATK by 15% for 20s."
      ]
    },
    {
      id: 'stimulus-feedback',
      category: 'Inherent Skill',
      name: 'Stimulus Feedback',
      actions: [],
      descriptions: [
        "Baizhi's Heavy Attack on hit heals the character with the lowest HP on a nearby team by 0.25% of her Max HP."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'stimulus-feedback' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'harmonic-range' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "complex-simplicity",
      "name": "Complex Simplicity",
      "descriptions": [
        "Resonance Skill Emergency Plan additionally restores 2.5 Resonance Energy for every 1 ConcentrationConcentrationBaizhi can hold up to 4 Concentration. Baizhi obtains 1 Concentration for every Basic Attack on hit. consumed."
      ]
    },
    {
      "sequence": 2,
      "id": "silent-tundra",
      "name": "Silent Tundra",
      "descriptions": [
        "Resonance Skill Emergency Plan increases Baizhi's Glacio DMG Bonus by 15% and her Healing by 15% if she has 4 ConcentrationConcentrationBaizhi can hold up to 4 Concentration. Baizhi obtains 1 Concentration for every Basic Attack on hit.. These effects last for 12s."
      ]
    },
    {
      "sequence": 3,
      "id": "veritas-lux-mea",
      "name": "Veritas Lux Mea",
      "descriptions": [
        "Intro Skill Overflowing Frost increases Baizhi's Max HP by 12% for 10s."
      ]
    },
    {
      "sequence": 4,
      "id": "eternal-verity",
      "name": "Eternal Verity",
      "descriptions": [
        "Upon casting Resonance Liberation Momentary Union, Resonance Liberation Remnant Entities gains the following enhancements: - Remnant Entities can be performed 2 more time(s); - Healing multiplier of Remnant Entities is increased by 20%; - Remnant Entities deals additional Glacio DMG equal to 1.20% of Baizhi's Max HP."
      ]
    },
    {
      "sequence": 5,
      "id": "a-wish-answered",
      "name": "A Wish Answered",
      "descriptions": [
        "If a team member is knocked out when Baizhi is alive on the team, immediately revive them and restore 100% of their Max HP. This effect can be triggered once every 10 minute(s)."
      ]
    },
    {
      "sequence": 6,
      "id": "seekers-devotion",
      "name": "Seeker's Devotion",
      "descriptions": [
        "When Euphonia is picked up, increase the Glacio DMG Bonus of all characters nearby by 12% for 20s."
      ]
    }
  ]
} as const satisfies CharacterReference;
