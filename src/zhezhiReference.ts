import type { CharacterReference } from './referenceTypes';

export const zhezhiReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Zhezhi/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Zhezhi, Commissioned Painter of Jinzhou',
  roles: [
    'Sub-DPS / Support',
    'Coordinated Attack',
    'Basic Attack DMG',
    'Glacio DMG Amplification',
    'Resonance Skill DMG Amplification'
  ],
  recommendedWeaponId: 'rime-draped-sprouts',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 980.0, baseAtk: 30.0, baseDef: 98.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2548.0, baseAtk: 78.0, baseDef: 250.88 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 3202.64, baseAtk: 99.9, baseDef: 314.58 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4853.45, baseAtk: 150.0, baseDef: 476.28 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 5497.8, baseAtk: 173.4, baseDef: 539.98 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 6330.8, baseAtk: 198.3, baseDef: 621.32 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6987.4, baseAtk: 221.4, baseDef: 684.04 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 7810.6, baseAtk: 246.6, baseDef: 764.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 8465.24, baseAtk: 268.2, baseDef: 828.39 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 9292.16, baseAtk: 294.9, baseDef: 909.56 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 9945.04, baseAtk: 309.9, baseDef: 973.11 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 10770.2, baseAtk: 335.0, baseDef: 1053.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 11424.66, baseAtk: 350.0, baseDef: 1117.05 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 12250.0, baseAtk: 375.0, baseDef: 1197.76 }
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
    'Afflatus (max 90): restored by Normal Attack hits and Intro Skill Radiant Ruin. Consumed to summon Phantasmic Imprints (Left/Right via Resonance Skill Manifestation for 60 Afflatus; Middle via Heavy Attack Conjuration for 30 Afflatus; each lasts 15s).',
    "Phantasmic Imprints & Painter's Delight: when a Phantasmic Imprint is nearby, Resonance Skill becomes Stroke of Genius (blinks to and removes the imprint, deals Glacio DMG considered Basic Attack DMG, and grants 1 stack of Painter's Delight for 8s, max 2 stacks).",
    "Creation's Zenith: at 2 stacks of Painter's Delight with a nearby Phantasmic Imprint, Stroke of Genius becomes Creation's Zenith, consuming all stacks to deal greater Glacio DMG (Basic Attack DMG) and grant +18% Basic Attack DMG Bonus for 27s.",
    'Inklit Spirits (30s, from Resonance Liberation): whenever the active Resonator deals DMG, summons 1 Inklit Spirit per second for 3s to perform a Coordinated Attack (Glacio DMG, considered Basic Attack DMG), up to 1 per second and 21 total.'
  ],
  modes: [],
  skills: [
    {
      id: 'dimming-brush',
      category: 'Basic Attack',
      name: 'Dimming Brush',
      actions: [
        { name: 'Part 1', level1: '21.00%×2', level10: '41.76%×2' },
        { name: 'Part 2', level1: '10.34%×5', level10: '20.55%×5' },
        { name: 'Part 3', level1: '67.20%', level10: '133.61%' },
        { name: 'Heavy Attack', level1: '56.70%', level10: '112.72%', staminaCost: 20 },
        { name: 'Mid-air Attack', level1: '12.55%×5 + 52.70%', level10: '24.95%×5 + 104.78%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '14.62%×5', level10: '29.07%×5' }
      ],
      descriptions: [
        'Perform up to 3 consecutive attacks dealing Glacio DMG and restoring Afflatus on hit.',
        'Heavy Attack does not reset the Basic Attack cycle. Mid-air Attack performs up to 2 consecutive attacks (5 + 25 STA).'
      ]
    },
    {
      id: 'manifestation',
      category: 'Resonance Skill',
      name: 'Manifestation',
      actions: [
        { name: 'Press / Hold / Mid-Air Press', level1: '49.50%×3', level10: '98.42%×3', cooldownSeconds: 6, concertoGain: 8 }
      ],
      descriptions: [
        'Deals Glacio DMG. With at least 60 Afflatus, consumes 60 Afflatus to summon Phantasmic Imprint - Left and Phantasmic Imprint - Right.',
        'Tap on the ground to summon on the ground; hold on the ground or tap in mid-air to summon in mid-air.'
      ]
    },
    {
      id: 'living-canvas',
      category: 'Resonance Liberation',
      name: 'Living Canvas',
      actions: [
        { name: 'Inklit Spirit DMG', level1: '32.80%', level10: '65.21%', cooldownSeconds: 25, energyCost: 125, concertoGain: 20, damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Summons Inklit Spirits for 30s (can be cast in mid-air).',
        'When the active Resonator deals DMG, 1 Inklit Spirit is summoned per second for 3s to perform a Coordinated Attack dealing Glacio DMG (considered Basic Attack DMG), up to 21 Inklit Spirits total.'
      ]
    },
    {
      id: 'ink-and-wash',
      category: 'Forte Circuit',
      name: 'Ink and Wash',
      actions: [
        { name: 'Heavy Attack - Conjuration', level1: '41.75%×3', level10: '83.01%×3', staminaCost: 15, damageClassification: 'Heavy Attack DMG' },
        { name: 'Resonance Skill - Stroke of Genius', level1: '150.00%', level10: '298.22%', concertoGain: 13, damageClassification: 'Basic Attack DMG' },
        { name: "Resonance Skill - Creation's Zenith", level1: '60.00%×3', level10: '119.29%×3', concertoGain: 13, damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Heavy Attack - Conjuration: consumes 30 Afflatus (if available) to summon Phantasmic Imprint - Middle.',
        "Stroke of Genius: blinks to a nearby Phantasmic Imprint, removes it, summons an Ivory Herald (Basic Attack DMG; refreshes mid-air Dodge if the imprint is airborne), and grants 1 stack of Painter's Delight (8s, max 2).",
        "Creation's Zenith: at 2 stacks of Painter's Delight, consumes all stacks to deal greater Glacio DMG (Basic Attack DMG) and grant +18% Basic Attack DMG Bonus for 27s."
      ]
    },
    {
      id: 'radiant-ruin',
      category: 'Intro Skill',
      name: 'Radiant Ruin',
      actions: [
        { name: 'Skill DMG', level1: '43.34%×3', level10: '86.16%×3', concertoGain: 10 }
      ],
      descriptions: [
        'Attacks the target dealing Glacio DMG and restoring Afflatus.'
      ]
    },
    {
      id: 'carve-and-draw',
      category: 'Outro Skill',
      name: 'Carve and Draw',
      actions: [],
      descriptions: [
        'The incoming Resonator has their Glacio DMG Amplified by 20% and Resonance Skill DMG Amplified by 25% for 14s or until they are switched out.'
      ]
    },
    {
      id: 'calligraphers-touch',
      category: 'Inherent Skill',
      name: "Calligrapher's Touch",
      actions: [],
      descriptions: [
        "When casting Resonance Skill Stroke of Genius or Creation's Zenith, ATK is increased by 6% for 27s, stacking up to 3 times."
      ]
    },
    {
      id: 'flourish',
      category: 'Inherent Skill',
      name: 'Flourish',
      actions: [],
      descriptions: [
        'After Outro Skill is cast, restores 15 Resonance Energy to the incoming Resonator.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'flourish' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'calligraphers-touch' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "brushworks-finish",
      "name": "Brushwork's Finish",
      "descriptions": [
        "When casting Resonance Skill Creation's Zenith, Resonance Energy is restored by 15 and Crit. Rate is increased by 10% for 27s."
      ]
    },
    {
      "sequence": 2,
      "id": "vivid-strokes",
      "name": "Vivid Strokes",
      "descriptions": [
        "Max Inklit Spirits summoned by Resonance Liberation Living Canvas increases by 6"
      ]
    },
    {
      "sequence": 3,
      "id": "reflections-grace",
      "name": "Reflection's Grace",
      "descriptions": [
        "When Resonance Skill Manifestation, Resonance Skill Stroke of Genius, or Resonance Skill Creation's Zenith is cast, ATK increases by 15%, stacking up to 3 time(s) for 27s."
      ]
    },
    {
      "sequence": 4,
      "id": "hues-spectrum",
      "name": "Hue's Spectrum",
      "descriptions": [
        "When Resonance Liberation Living Canvas is cast, ATK of Resonators on the team increases by 20% for 30s."
      ]
    },
    {
      "sequence": 5,
      "id": "compositions-clue",
      "name": "Composition's Clue",
      "descriptions": [
        "For every 3 Inklit Spirits summoned by Resonance Liberation Living Canvas, 1 extra Inklit Apparition is summoned to perform a Coordinated Attack, dealing DMG equal to 140% of Inklit Spirit's DMG, considered as Basic Attack DMG. This damage dealt will not further summon Inklit Apparition."
      ]
    },
    {
      "sequence": 6,
      "id": "infinite-legacy",
      "name": "Infinite Legacy",
      "descriptions": [
        "When Resonance Skill Stroke of Genius or Resonance Skill Creation's Zenith is cast, an extra Ivory Herald will be summoned to deal DMG equal to 120% of Resonance Skill Stroke of Genius' DMG, considered as Basic Attack DMG."
      ]
    }
  ]
} as const satisfies CharacterReference;
