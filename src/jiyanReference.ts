import type { CharacterReference } from './referenceTypes';

export const jiyanReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Jiyan/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Jiyan, General of the Midnight Rangers',
  roles: [
    'Main Damage Dealer',
    'Heavy Attack DMG',
    'Traction'
  ],
  recommendedWeaponId: 'verdant-summit',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 839.0, baseAtk: 35.0, baseDef: 97.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2181.4, baseAtk: 91.0, baseDef: 248.32 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2741.85, baseAtk: 116.55, baseDef: 311.37 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4155.15, baseAtk: 175.0, baseDef: 471.42 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4706.79, baseAtk: 202.3, baseDef: 534.47 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5419.94, baseAtk: 231.35, baseDef: 614.98 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5982.07, baseAtk: 258.3, baseDef: 677.06 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6686.83, baseAtk: 287.7, baseDef: 756.6 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7247.28, baseAtk: 312.9, baseDef: 819.94 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7955.23, baseAtk: 344.05, baseDef: 900.28 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8514.17, baseAtk: 361.55, baseDef: 963.18 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9220.61, baseAtk: 390.83, baseDef: 1042.75 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9780.91, baseAtk: 408.33, baseDef: 1105.65 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10487.5, baseAtk: 437.5, baseDef: 1185.53 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Howler Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Roaring Rock Fist': 3, 'Pecok Flower': 4, 'MF Howler Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Roaring Rock Fist': 6, 'Pecok Flower': 8, 'MF Howler Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Roaring Rock Fist': 9, 'Pecok Flower': 12, 'HF Howler Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Roaring Rock Fist': 12, 'Pecok Flower': 16, 'HF Howler Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Roaring Rock Fist': 16, 'Pecok Flower': 20, 'FF Howler Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Roaring Rock Fist': 46,
      'Pecok Flower': 60,
      'LF Howler Core': 4,
      'MF Howler Core': 12,
      'HF Howler Core': 12,
      'FF Howler Core': 4
    }
  },
  mechanics: [
    'Resolve (max 60): gained when Normal Attack Lone Lance or Intro Skill Tactical Strike hits a target. Gradually decreases if Jiyan does not hit a target within 15s.',
    'Qingloong Mode (10s, from Resonance Liberation): grants increased anti-interruption and replaces Basic Attack, Heavy Attack, and Dodge Counter with Heavy Attack: Lance of Qingloong (3 continuous attacks, considered Heavy Attack DMG).',
    'Resolve Consumption: casting Resonance Skill Windqueller with 30+ Resolve consumes 30 Resolve for +20% DMG (in Qingloong Mode, Windqueller gets +20% DMG without consuming Resolve). Casting Resonance Liberation with 30+ Resolve consumes 30 Resolve to cast Emerald Storm: Finale (considered Heavy Attack DMG).'
  ],
  modes: [],
  skills: [
    {
      id: 'lone-lance',
      category: 'Basic Attack',
      name: 'Lone Lance',
      actions: [
        { name: 'Part 1', level1: '36.80%', level10: '73.16%' },
        { name: 'Part 2', level1: '22.00%', level10: '43.73%' },
        { name: 'Part 3', level1: '18.30%×5', level10: '36.38%×5' },
        { name: 'Part 4', level1: '33.30%×2', level10: '66.20%×2' },
        { name: 'Part 5', level1: '11.87%×7 + 77.18%×2', level10: '23.60%×7 + 153.45%×2' },
        { name: 'Heavy Attack', level1: '11.16%×6', level10: '22.20%×6', staminaCost: 25 },
        { name: 'Heavy Attack: Windborne Strike', level1: '41.10%', level10: '81.71%' },
        { name: 'Heavy Attack: Abyssal Slash', level1: '53.30%', level10: '105.96%' },
        { name: 'Mid-air Attack', level1: '62.00%', level10: '123.26%', staminaCost: 30 },
        { name: 'Mid-air Attack Follow-up', level1: '78.30%', level10: '155.66%' },
        { name: 'Mid-air Attack: Banner of Triumph', level1: '40.00%', level10: '79.52%' },
        { name: 'Dodge Counter', level1: '63.30%×2', level10: '125.84%×2' }
      ],
      descriptions: [
        'Perform up to 5 consecutive attacks, dealing Aero DMG.',
        'During Heavy Attack, hold Basic Attack to follow up with Windborne Strike, or release Basic Attack to follow up with Abyssal Slash.',
        'After Windborne Strike or mid-air Resonance Skill Windqueller, cast Mid-air Attack: Banner of Triumph.'
      ]
    },
    {
      id: 'windqueller',
      category: 'Resonance Skill',
      name: 'Windqueller',
      actions: [
        { name: 'Skill DMG', level1: '53.50%×4', level10: '106.36%×4', cooldownSeconds: 7, concertoGain: 16 }
      ],
      descriptions: [
        'Dashes forward a distance, dealing Aero DMG. Can be cast in mid-air.'
      ]
    },
    {
      id: 'emerald-storm-prelude',
      category: 'Resonance Liberation',
      name: 'Emerald Storm: Prelude',
      actions: [
        { name: 'Lance of Qingloong Part 1', level1: '32.95%×8', level10: '65.52%×8', cooldownSeconds: 16, energyCost: 125, concertoGain: 20, damageClassification: 'Heavy Attack DMG' },
        { name: 'Lance of Qingloong Part 2', level1: '30.96%×8', level10: '61.55%×8', damageClassification: 'Heavy Attack DMG' },
        { name: 'Lance of Qingloong Part 3', level1: '33.58%×8', level10: '66.76%×8', damageClassification: 'Heavy Attack DMG' }
      ],
      descriptions: [
        'Enters Qingloong Mode for 10s, increasing anti-interruption and replacing Basic Attack, Heavy Attack, and Dodge Counter with Heavy Attack: Lance of Qingloong (3 continuous attacks, considered Heavy Attack DMG).'
      ]
    },
    {
      id: 'qingloong-at-war',
      category: 'Forte Circuit',
      name: 'Qingloong at War',
      actions: [
        { name: 'Emerald Storm: Finale', level1: '71.88%×2 + 215.64%', level10: '142.91%×2 + 428.73%', damageClassification: 'Heavy Attack DMG' }
      ],
      descriptions: [
        'Casting Windqueller with 30+ Resolve consumes 30 Resolve to increase its DMG by 20% (in Qingloong Mode, Windqueller gets +20% DMG without consuming Resolve).',
        'Casting Emerald Storm: Prelude with 30+ Resolve consumes 30 Resolve to cast Emerald Storm: Finale (considered Heavy Attack DMG; usable in mid-air at low altitude).'
      ]
    },
    {
      id: 'tactical-strike',
      category: 'Intro Skill',
      name: 'Tactical Strike',
      actions: [
        { name: 'Skill DMG', level1: '100.00%', level10: '198.81%', concertoGain: 10 }
      ],
      descriptions: [
        'Pierces the target in mid-air, dealing Aero DMG and restoring Resolve on hit.'
      ]
    },
    {
      id: 'discipline',
      category: 'Outro Skill',
      name: 'Discipline',
      actions: [],
      descriptions: [
        "When the incoming Resonator's Heavy Attack hits a target, Jiyan summons a lance to launch a coordinated attack dealing Aero DMG equal to 313.40% of Jiyan's ATK. Lasts 8s, triggering once every 1s up to 2 times."
      ]
    },
    {
      id: 'heavenly-balance',
      category: 'Inherent Skill',
      name: 'Heavenly Balance',
      actions: [],
      descriptions: [
        "After casting Intro Skill Tactical Strike, Jiyan's ATK is increased by 10% for 15s."
      ]
    },
    {
      id: 'tempest-taming',
      category: 'Inherent Skill',
      name: 'Tempest Taming',
      actions: [],
      descriptions: [
        "When Jiyan's attacks hit a target, Jiyan's Crit. DMG is increased by 12% for 8s."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'tempest-taming' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'heavenly-balance' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "benevolence",
      "name": "Benevolence",
      "descriptions": [
        "Resonance Skill Windqueller can be used 1 more time. When casting Resonance Skill Windqueller, the \"Resolve\" cost is decreased by 15."
      ]
    },
    {
      "sequence": 2,
      "id": "versatility",
      "name": "Versatility",
      "descriptions": [
        "After casting Intro Skill Tactical Strike, Jiyan gains 30 \"Resolve\" and his ATK is increased by 28% for 15s. This can be triggered once every 15s."
      ]
    },
    {
      "sequence": 3,
      "id": "spectation",
      "name": "Spectation",
      "descriptions": [
        "When casting Resonance Skill Windqueller, Resonance Liberation Emerald Storm: Prelude, Resonance Skill Emerald Storm: Finale or Intro Skill Tactical Strike, Jiyan's Crit. Rate is increased by 16% and Crit. DMG is increased by 32% for 8s."
      ]
    },
    {
      "sequence": 4,
      "id": "prudence",
      "name": "Prudence",
      "descriptions": [
        "When casting Resonance Liberation Emerald Storm: Prelude or Resonance Liberation Emerald Storm: Finale, the Heavy Attack DMG Bonus of all team members is increased by 25% for 30s."
      ]
    },
    {
      "sequence": 5,
      "id": "resolution",
      "name": "Resolution",
      "descriptions": [
        "Outro Skill Discipline gains an additional DMG Multiplier of 120%. When Jiyan's attacks hit a target, his ATK is increased by 3% for 8s, stacking up to 15 times; this effect is immediately maxed after he casts Intro Skill Tactical Strike."
      ]
    },
    {
      "sequence": 6,
      "id": "fortitude",
      "name": "Fortitude",
      "descriptions": [
        "Every time Heavy Attack, Intro Skill Tactical Strike or Resonance Skill Windqueller is used, Jiyan gains 1 stack(s) of \"Momentum\", stacking up to 2 times. Resonance Liberation Emerald Storm: Finale will consume all \"Momentum\", and each stack consumed increases the DMG multiplier of Resonance Liberation Emerald Storm: Finale by 120%."
      ]
    }
  ]
} as const satisfies CharacterReference;
