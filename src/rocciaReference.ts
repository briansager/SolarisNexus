import type { CharacterReference } from './referenceTypes';

export const rocciaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Roccia/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Roccia, First Mate of the Troupe of Fools',
  roles: [
    'Sub-DPS / Support',
    'Heavy Attack DMG',
    'Traction',
    'Havoc DMG Amplification',
    'Basic Attack DMG Amplification'
  ],
  recommendedWeaponId: 'tragicomedy',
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
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Tidal Residuum': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Cleansing Conch': 3, 'Firecracker Jewelweed': 4, 'MF Tidal Residuum': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Cleansing Conch': 6, 'Firecracker Jewelweed': 8, 'MF Tidal Residuum': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Cleansing Conch': 9, 'Firecracker Jewelweed': 12, 'HF Tidal Residuum': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Cleansing Conch': 12, 'Firecracker Jewelweed': 16, 'HF Tidal Residuum': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Cleansing Conch': 16, 'Firecracker Jewelweed': 20, 'FF Tidal Residuum': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Cleansing Conch': 46,
      'Firecracker Jewelweed': 60,
      'LF Tidal Residuum': 4,
      'MF Tidal Residuum': 12,
      'HF Tidal Residuum': 12,
      'FF Tidal Residuum': 4
    }
  },
  mechanics: [
    'Imagination (max 300): restored by Normal Attacks, holding Normal Attack to charge Heavy Attack, Resonance Skill Acrobatic Trick (+100), and Intro Skill Pero, Help (+100).',
    'Beyond Imagination: entered by casting Acrobatic Trick or hitting a target with Heavy Attack while holding at least 100 Imagination. Ends when not airborne or switched off-field.',
    'Basic Attack - Real Fantasy (up to 3 consecutive Plunging Attacks, considered Heavy Attack DMG): while in Beyond Imagination with 100+ Imagination, tap Basic Attack to consume 100 Imagination per stage. Landing after Stage 1 or 2 with over 100 Imagination launches Roccia back into mid-air.',
    'Commedia Improvviso! Team ATK Buff: for every 0.1% of Roccia\'s Crit. Rate over 50%, increases all team Resonators\' ATK by 1 for 30s (up to +200 ATK at 70% Crit. Rate).'
  ],
  modes: [],
  skills: [
    {
      id: 'pero-easy',
      category: 'Basic Attack',
      name: 'Pero, Easy',
      actions: [
        { name: 'Stage 1', level1: '36.81%', level10: '73.18%' },
        { name: 'Stage 2', level1: '19.19%×3', level10: '38.14%×3' },
        { name: 'Stage 3', level1: '17.00%×2 + 51.00%', level10: '33.80%×2 + 101.40%' },
        { name: 'Stage 4', level1: '52.41%×2', level10: '104.19%×2' },
        { name: 'Heavy Attack', level1: '85.00%', level10: '168.99%', staminaCost: 10 },
        { name: 'Mid-air Attack', level1: '52.70%', level10: '104.78%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '34.66%×3', level10: '68.90%×3' }
      ],
      descriptions: [
        'Perform up to 4 consecutive attacks, dealing Havoc DMG.',
        'Holding Heavy Attack charges Imagination (15 STA/s while charging, continues even after STA depletes). Hitting a target with at least 100 Imagination launches Roccia into mid-air and activates Beyond Imagination.'
      ]
    },
    {
      id: 'acrobatic-trick',
      category: 'Resonance Skill',
      name: 'Acrobatic Trick',
      actions: [
        { name: 'Skill DMG', level1: '30.92%×8', level10: '61.47%×8', cooldownSeconds: 10, concertoGain: 20 }
      ],
      descriptions: [
        'Pulls in nearby targets, deals Havoc DMG, restores 100 Imagination, launches Roccia into mid-air, and activates Beyond Imagination.'
      ]
    },
    {
      id: 'commedia-improvviso',
      category: 'Resonance Liberation',
      name: 'Commedia Improvviso!',
      actions: [
        { name: 'Skill DMG', level1: '140.00%×3', level10: '278.34%×3', cooldownSeconds: 20, energyCost: 125, concertoGain: 20, damageClassification: 'Heavy Attack DMG' }
      ],
      descriptions: [
        'Deals Havoc DMG (considered Heavy Attack DMG).',
        "For every 0.1% of Roccia's Crit. Rate over 50%, increases the ATK of all Resonators in the team by 1 for 30s (up to 200 ATK)."
      ]
    },
    {
      id: 'a-prop-master-prepares',
      category: 'Forte Circuit',
      name: 'A Prop Master Prepares',
      actions: [
        { name: 'Basic Attack - Real Fantasy Stage 1', level1: '162.00%', level10: '322.08%', concertoGain: 10, damageClassification: 'Heavy Attack DMG' },
        { name: 'Basic Attack - Real Fantasy Stage 2', level1: '171.00%', level10: '339.97%', concertoGain: 16, damageClassification: 'Heavy Attack DMG' },
        { name: 'Basic Attack - Real Fantasy Stage 3', level1: '180.00%', level10: '357.86%', concertoGain: 25, damageClassification: 'Heavy Attack DMG' }
      ],
      descriptions: [
        'In Beyond Imagination with at least 100 Imagination, press Basic Attack to consume 100 Imagination and cast Basic Attack - Real Fantasy (up to 3 consecutive attacks, considered Heavy Attack DMG).',
        'Landing after Stage 1 or Stage 2 with over 100 Imagination launches Roccia back into mid-air and re-activates Beyond Imagination.'
      ]
    },
    {
      id: 'pero-help',
      category: 'Intro Skill',
      name: 'Pero, Help',
      actions: [
        { name: 'Skill DMG', level1: '85.00%', level10: '168.99%', concertoGain: 10 }
      ],
      descriptions: [
        'Attacks the target dealing Havoc DMG and restores 100 Imagination. Pressing Basic Attack immediately afterward chains into Basic Attack Stage 4.'
      ]
    },
    {
      id: 'applause-please',
      category: 'Outro Skill',
      name: 'Applause, Please!',
      actions: [],
      descriptions: [
        'The incoming Resonator has their Havoc DMG Amplified by 20% and Basic Attack DMG Amplified by 25% for 14s or until they are switched out.'
      ]
    },
    {
      id: 'immersive-performance',
      category: 'Inherent Skill',
      name: 'Immersive Performance',
      actions: [],
      descriptions: [
        "Casting Resonance Skill or Heavy Attack increases Roccia's ATK by 20% for 12s."
      ]
    },
    {
      id: 'super-attractive-magic-box',
      category: 'Inherent Skill',
      name: 'Super Attractive Magic Box',
      actions: [],
      descriptions: [
        'After casting Outro Skill, the Utility of the incoming Resonator is replaced with Magic Box for 14s (or until switched out).',
        'Using Magic Box pulls nearby targets toward it and deals 100 Havoc DMG (considered an Echo Skill that deals Utility DMG).'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'super-attractive-magic-box' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'immersive-performance' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "when-shadows-engulf-the-hull",
      "name": "When Shadows Engulf the Hull",
      "descriptions": [
        "Casting Resonance Skill Acrobatic Trick grants 100 additional Imagination and 10 Concerto Energy. Immune to interruptions when casting Basic Attack Real Fantasy"
      ]
    },
    {
      "sequence": 2,
      "id": "when-the-luceanite-gleams",
      "name": "When the Luceanite Gleams",
      "descriptions": [
        "Casting Basic Attack Real Fantasy grants all Resonators in the team 10% Havoc DMG Bonus for 30s, stacking up to 3 time. Upon reaching the max stacks, it grants all Resonators in the team 10% additional Havoc DMG Bonus for 30s."
      ]
    },
    {
      "sequence": 3,
      "id": "when-the-heart-sees-and-hands-feel",
      "name": "When the Heart Sees and Hands Feel",
      "descriptions": [
        "Casting Intro Skill Pero, Help increases Roccia's Crit. Rate by 10% and Crit. DMG by 30% for 15s."
      ]
    },
    {
      "sequence": 4,
      "id": "when-wonders-gather-in-the-box",
      "name": "When Wonders Gather in the Box",
      "descriptions": [
        "Casting Resonance Skill Acrobatic Trick increases Basic Attack Real Fantasy's DMG Multiplier by 60% for 12s."
      ]
    },
    {
      "sequence": 5,
      "id": "when-dreams-are-reborn-on-stage",
      "name": "When Dreams Are Reborn on Stage",
      "descriptions": [
        "Increase Resonance Liberation Commedia Improvviso!'s DMG Multiplier by 20% and Heavy Attack's DMG Multiplier by 80%"
      ]
    },
    {
      "sequence": 6,
      "id": "when-the-golden-wings-fly",
      "name": "When the Golden Wings Fly",
      "descriptions": [
        "Casting Resonance Liberation Commedia Improvviso! grants the following effects for 12s: - Basic Attack Real Fantasy ignores enemies' DEF by 60%. - When Roccia lands after performing Basic Attack Real Fantasy Stage 3, she is launched into mid-air, activating Beyond Imagination. In this state, Basic Attack becomes Basic Attack Reality Recreation, dealing DMG equal to 100% of Basic Attack Real Fantasy Stage 3 DMG, considered Heavy Attack DMG. Roccia is immune to interruptions while casting Basic Attack Reality Recreation. - When Roccia lands after performing Basic Attack Reality Recreation, she is launched into mid-air, activating Beyond Imagination. Basic Attack Reality Recreation is only available in the Beyond Imagination state."
      ]
    }
  ]
} as const satisfies CharacterReference;
