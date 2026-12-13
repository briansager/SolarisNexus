import type { CharacterReference } from './referenceTypes';

export const roverElectroReference = {
  provenance: {
    source: "Wuthering Waves Wiki (Myriad Omens' Mandate, Ultimate Tactics) & WuWa Wiki",
    verification: 'user-supplied',
    unresolved: [
      'Base HP/ATK/DEF checkpoints (Lv. 1–90) for Rover (Electro) were not listed in the retrieved snippets; checkpoints array left empty.',
      'Basic Attack (Deterrence), Resonance Skill (Thunderclap / Basic Attack - Repel), and Intro Skill (Thunderous Fury) Lv. 1/10 multipliers, STA costs, cooldowns, and Concerto Regen were not retrieved; no values inferred.',
      'Resonance Chain S1–S6 exact descriptions were not retrieved; no values inferred.'
    ]
  },
  title: 'Rover (Electro)',
  roles: [
    'Sub-DPS / Support',
    'Concerto Efficiency',
    'Resonance Skill DMG',
    'Electro Flare'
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
    'Electric Surge (max 120) & Overshock (25s CD, usable in mid-air): Electric Surge is restored on hit by Intro Skill Thunderous Fury, Normal Attack Deterrence, Resonance Skill Thunderclap, and Basic Attack - Repel. At 120 Electric Surge, Resonance Skill becomes Overshock (inflicts 10 stacks of Electro Flare via Inherent Skill Decipher). Tapping Overshock clears Electric Surge to grant all team Resonators +10% ATK for 20s; holding Overshock consumes 60 Concerto Energy and clears Electric Surge to enter Apex Resonance (+20% Resonance Skill DMG Bonus for 20s via Regression).',
    'Apex Resonance & Thunder Rage (max 100): entering Apex Resonance fills Thunder Rage to 100 and unlocks Resonance Skill Thrum of All Sounds (drains 10% Thunder Rage/s; restored on Thrum of All Sounds hits). Ground casts cycle 7 stages (3× Spectro → 3× Havoc → Silencing Blade Aero); holding on ground casts Aero and leaps airborne; airborne casts cycle 6 stages (3× Havoc → 2× Aero with team heal → Aero Plunging Attack → Silencing Blade). Every Thrum of All Sounds hit triggers Thunder Bane (Electro Resonance Skill DMG).',
    'Parry Stance: holding Normal Attack consumes STA for interruption immunity and 60% DMG reduction. Releasing performs Riposte Strike; neutralizing an incoming attack Stagnates the target and performs Riposte Strike: Crumble (chains into Mid-air Attack - Havoc).',
    'Electro Core (Outro, 20s): grants Electro Core to the incoming Resonator. When they inflict Negative Statuses, Electro Core is consumed to grant +25% All DMG Amplification for 14s (ends on swap). Casting Outro ends Apex Resonance and clears all Thunder Rage.'
  ],
  modes: [
    {
      id: 'apex-resonance',
      label: 'Apex Resonance',
      summary: 'Entered by holding Overshock at 120 Electric Surge (costs 60 Concerto Energy). Unlocks multi-attribute Resonance Skill Thrum of All Sounds (Spectro/Havoc/Aero + Thunder Bane Electro follow-up) and drains 10% Thunder Rage/s. Ends on Outro Skill.'
    }
  ],
  skills: [
    {
      id: 'deterrence',
      category: 'Basic Attack',
      name: 'Deterrence',
      actions: [
        { name: 'Stage 1' },
        { name: 'Stage 2' },
        { name: 'Stage 3' },
        { name: 'Stage 4' },
        { name: 'Basic Attack - Riposte Strike' },
        { name: 'Basic Attack - Riposte Strike: Crumble' },
        { name: 'Mid-air Attack' },
        { name: 'Mid-air Attack - Havoc (3 Stages)' },
        { name: 'Dodge Counter' },
        { name: 'Mid-air Dodge Counter' }
      ],
      descriptions: [
        'Perform up to 4 consecutive attacks dealing Electro DMG. Hold Normal Attack to enter Parry Stance (interruption immunity, -60% DMG taken); release for Riposte Strike (chains into Stage 2) or neutralize an attack for Riposte Strike: Crumble (Stagnates target, chains into 3-stage Mid-air Attack - Havoc → Basic Attack - Repel).',
        'Dodge Counter chains into Stage 3. Lv. 1/10 multipliers omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'thunderclap',
      category: 'Resonance Skill',
      name: 'Thunderclap',
      actions: [
        { name: 'Thunderclap' },
        { name: 'Basic Attack - Repel', damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Launches Cloudrift Bolt and grapples toward the target, dealing Electro DMG. Pressing Normal Attack shortly after casts Basic Attack - Repel (Electro DMG, considered Basic Attack DMG).',
        'Lv. 1/10 multipliers, cooldown, and Concerto Regen omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'ultimate-tactics',
      category: 'Resonance Liberation',
      name: 'Ultimate Tactics',
      actions: [
        { name: 'Skill DMG', level1: '600.00%', level10: '1192.86%', cooldownSeconds: 25, energyCost: 125, concertoGain: 20 }
      ],
      descriptions: [
        'Launches Thunder Quietus, dealing Electro DMG.'
      ]
    },
    {
      id: 'myriad-omens-mandate',
      category: 'Forte Circuit',
      name: "Myriad Omens' Mandate",
      actions: [
        { name: 'Overshock', level1: '40.60%×7 + 213.15% + 213.15%', level10: '80.72%×7 + 423.77% + 423.77%', cooldownSeconds: 25 },
        { name: 'Thrum of All Sounds: Spectro Stage 1', level1: '49.86%', level10: '99.12%' },
        { name: 'Thrum of All Sounds: Spectro Stage 2', level1: '24.68% + 24.68% + 32.90%', level10: '49.06% + 49.06% + 65.41%' },
        { name: 'Thrum of All Sounds: Spectro Stage 3', level1: '51.34% + 77.00%', level10: '102.06% + 153.08%' },
        { name: 'Thrum of All Sounds: Havoc Stage 1', level1: '7.54%×3 + 52.73%', level10: '14.98%×3 + 104.82%' },
        { name: 'Thrum of All Sounds: Havoc Stage 2', level1: '6.96%×4 + 41.74%', level10: '13.83%×4 + 82.98%' },
        { name: 'Thrum of All Sounds: Havoc Stage 3', level1: '31.45% + 31.45% + 10.49%×4', level10: '62.51% + 62.51% + 20.84%×4' },
        { name: 'Thrum of All Sounds: Silencing Blade', level1: '23.68%×5 + 118.37%', level10: '47.07%×5 + 235.33%' },
        { name: 'Thrum of All Sounds: Aero', level1: '79.52%', level10: '158.09%' },
        { name: 'Thrum of All Sounds: Havoc Mid-air Attack Stage 1', level1: '25.47%', level10: '50.63%' },
        { name: 'Thrum of All Sounds: Havoc Mid-air Attack Stage 2', level1: '32.10%', level10: '63.82%' },
        { name: 'Thrum of All Sounds: Havoc Mid-air Attack Stage 3', level1: '46.03% + 46.03% + 47.43%', level10: '91.51% + 91.51% + 94.28%' },
        { name: 'Thrum of All Sounds: Aero Mid-air Attack Stage 1', level1: '42.56%', level10: '84.61%' },
        { name: 'Thrum of All Sounds: Aero Mid-air Attack Stage 2', level1: '49.00%', level10: '97.41%' },
        { name: 'Thrum of All Sounds: Aero Mid-air Attack Healing', level1: '330 + 11.00% ATK', level10: '627 + 23.10% ATK' },
        { name: 'Thrum of All Sounds: Aero Plunging Attack', level1: '142.09%', level10: '282.48%' },
        { name: 'Thunder Bane', level1: '20.00%', level10: '39.77%', damageClassification: 'Resonance Skill DMG' }
      ],
      descriptions: [
        'At 120 Electric Surge, tap Overshock for team +10% ATK (20s) or hold Overshock (costs 60 Concerto Energy) to enter Apex Resonance and unlock Thrum of All Sounds.',
        'Every Thrum of All Sounds hit triggers Thunder Bane (Electro DMG, considered Resonance Skill DMG) and restores Thunder Rage.'
      ]
    },
    {
      id: 'thunderous-fury',
      category: 'Intro Skill',
      name: 'Thunderous Fury',
      actions: [
        { name: 'Skill DMG' }
      ],
      descriptions: [
        'Attacks the target dealing Electro DMG and restores Electric Surge on hit. Lv. 1/10 multipliers omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'rumbling-thunders',
      category: 'Outro Skill',
      name: 'Rumbling Thunders',
      actions: [],
      descriptions: [
        'Grants Electro Core to the incoming Resonator for 20s (or until switched out). When they inflict Negative Statuses, Electro Core is consumed to grant 25% All DMG Amplification for 14s (ends on swap). Casting Outro ends Apex Resonance and clears all Thunder Rage.'
      ]
    },
    {
      id: 'decipher',
      category: 'Inherent Skill',
      name: 'Decipher',
      actions: [],
      descriptions: [
        'Resonance Skill Overshock inflicts 10 stacks of Electro Flare on the target it damages.'
      ]
    },
    {
      id: 'regression',
      category: 'Inherent Skill',
      name: 'Regression',
      actions: [],
      descriptions: [
        'When Resonance Skill Overshock is cast by holding down the button, gain 20% Resonance Skill DMG Bonus for 20s. Switching to another Resonator ends this effect.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'regression' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'decipher' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ]
} as const satisfies CharacterReference;
