import type { CharacterReference } from './referenceTypes';

export const zaniReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Zani/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Forte Circuit (There Will Be A Light) Heavy Slash - Daybreak / Dawning / Nightfall / Lightsmash Lv. 1/10 multipliers and Blaze costs were truncated on wiki fetch; no values inferred.',
      'Intro Skill, Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Zani',
  roles: [
    'Main Damage Dealer',
    'Heavy Attack DMG',
    'Spectro Frazzle'
  ],
  recommendedWeaponId: 'blazing-justice',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 862.0, baseAtk: 35.0, baseDef: 93.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2241.2, baseAtk: 91.0, baseDef: 238.08 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2817.02, baseAtk: 116.55, baseDef: 298.53 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4269.05, baseAtk: 175.0, baseDef: 451.98 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4835.82, baseAtk: 202.3, baseDef: 512.43 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5568.52, baseAtk: 231.35, baseDef: 589.62 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6146.06, baseAtk: 258.3, baseDef: 649.14 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6870.14, baseAtk: 287.7, baseDef: 725.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7445.96, baseAtk: 312.9, baseDef: 786.13 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 8173.31, baseAtk: 344.05, baseDef: 863.16 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8747.58, baseAtk: 361.55, baseDef: 923.46 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9473.38, baseAtk: 390.83, baseDef: 999.75 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 10049.04, baseAtk: 408.33, baseDef: 1060.05 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10775.0, baseAtk: 437.5, baseDef: 1136.65 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Polygon Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Platinum Core': 3, 'Sword Acorus': 4, 'MF Polygon Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Platinum Core': 6, 'Sword Acorus': 8, 'MF Polygon Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Platinum Core': 9, 'Sword Acorus': 12, 'HF Polygon Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Platinum Core': 12, 'Sword Acorus': 16, 'HF Polygon Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Platinum Core': 16, 'Sword Acorus': 20, 'FF Polygon Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Platinum Core': 46,
      'Sword Acorus': 60,
      'LF Polygon Core': 4,
      'MF Polygon Core': 12,
      'HF Polygon Core': 12,
      'FF Polygon Core': 4
    }
  },
  mechanics: [
    'Heliacal Ember (max 60 stacks, 6s each) & Blaze (max 100; 150 in Inferno Mode): when any nearby teammate inflicts Spectro Frazzle, Zani immediately consumes all stacks, triggers their DMG, converts them into Heliacal Embers (counts toward Eternal Radiance Sonata Effect), and gains Blaze.',
    'Redundant Energy & Crisis Response Protocol: at full Redundant Energy outside Inferno Mode, Resonance Skill becomes Crisis Response Protocol (Targeted Action or counter Forcible Riposte), consuming all Redundant Energy to deal Spectro Frazzle DMG, inflict Heliacal Ember, restore Blaze, and enter Sunburst (14s, +20% Spectro Frazzle DMG Amplification).',
    'Inferno Mode (20s, from Resonance Liberation Rekindle): increases Max Blaze to 150, grants 50 Blaze, increases Basic Attack DMG Multiplier by 25%, and unlocks Heavy Slash - Daybreak / Dawning / Nightfall / Lightsmash (considered both Heavy Attack DMG and Spectro Frazzle DMG).',
    'The Last Stand: becomes available in Inferno Mode when Blaze drops below 30 or after 8s, dealing Spectro DMG and ending Inferno Mode.'
  ],
  modes: [],
  skills: [
    {
      id: 'routine-negotiation',
      category: 'Basic Attack',
      name: 'Routine Negotiation',
      actions: [
        { name: 'Stage 1', level1: '29.60%', level10: '58.85%' },
        { name: 'Stage 2', level1: '40.00%', level10: '79.53%' },
        { name: 'Stage 3', level1: '21.34%×3', level10: '42.42%×3' },
        { name: 'Stage 4', level1: '34.00%×4', level10: '67.60%×4' },
        { name: 'Basic Attack: Breakthrough', level1: '30.94% + 8.84%×7', level10: '61.50% + 17.58%×7' },
        { name: 'Heavy Attack', level1: '20.66%×4', level10: '41.08%×4', staminaCost: 20 },
        { name: 'Mid-air Attack', level1: '52.80%', level10: '104.98%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '37.34%×3', level10: '74.23%×3' }
      ],
      descriptions: [
        'Perform up to 4 consecutive attacks dealing Spectro DMG. Tapping Normal Attack at the right time after Stage 3 or Dodge Counter casts Breakthrough, which chains into Stage 4.',
        'Heavy Attack and Mid-air Attack chain directly into Basic Attack Stage 3.'
      ]
    },
    {
      id: 'restless-watch',
      category: 'Resonance Skill',
      name: 'Restless Watch',
      actions: [
        { name: 'Standard Defense Protocol', level1: '32.16%', level10: '63.94%', cooldownSeconds: 5, concertoGain: 5 },
        { name: 'Pinpoint Strike', level1: '30.68% + 61.36%', level10: '61.00% + 121.99%', concertoGain: 5 },
        { name: 'Targeted Action', level1: '43.35% + 14.45% + 86.70%', level10: '86.19% + 28.73% + 172.37%', concertoGain: 10, damageClassification: 'Spectro Frazzle DMG' },
        { name: 'Forcible Riposte', level1: '43.35% + 14.45% + 86.70%', level10: '86.19% + 28.73% + 172.37%', concertoGain: 10, damageClassification: 'Spectro Frazzle DMG' }
      ],
      descriptions: [
        'Standard Defense Protocol: enters block stance (negates 100% of an incoming hit, Stagnates nearby targets, reduces Vibration Strength by 5%, and counters with Pinpoint Strike while gaining 30% DMG reduction for 2s). Follow up with Normal Attack for Basic Attack Stage 3 (+10 Redundant Energy).',
        'Crisis Response Protocol (at full Redundant Energy outside Inferno Mode): hold Resonance Skill for Ready Stance (immune to interruption); release for Targeted Action or counter an attack for Forcible Riposte. Both deal Spectro Frazzle DMG, inflict Heliacal Ember, restore Blaze, and grant Sunburst (14s, +20% Spectro Frazzle DMG Amplification).'
      ]
    },
    {
      id: 'between-dawn-and-dusk',
      category: 'Resonance Liberation',
      name: 'Between Dawn and Dusk',
      actions: [
        { name: 'Rekindle', level1: '160.22%', level10: '318.52%', cooldownSeconds: 25, energyCost: 125, concertoGain: 20 },
        { name: 'The Last Stand', level1: '96.13% + 544.73%', level10: '191.12% + 1082.96%', concertoGain: 10 }
      ],
      descriptions: [
        'Rekindle deals Spectro DMG and enters Inferno Mode for 20s (Max Blaze 100 → 150, +50 Blaze, +25% Basic Attack DMG Multiplier).',
        'The Last Stand becomes available when Blaze is below 30 or after 8s in Inferno Mode, dealing Spectro DMG and ending Inferno Mode.'
      ]
    },
    {
      id: 'there-will-be-a-light',
      category: 'Forte Circuit',
      name: 'There Will Be A Light',
      actions: [
        { name: 'Heavy Slash - Daybreak', damageClassification: 'Heavy Attack DMG' },
        { name: 'Heavy Slash - Dawning', damageClassification: 'Heavy Attack DMG' },
        { name: 'Heavy Slash - Nightfall', damageClassification: 'Heavy Attack DMG' },
        { name: 'Heavy Slash - Lightsmash', damageClassification: 'Heavy Attack DMG' }
      ],
      descriptions: [
        'Converts nearby teammates\' Spectro Frazzle applications into Heliacal Embers (max 60 stacks, 6s each) and grants Blaze.',
        'In Inferno Mode with 30+ Blaze, unlocks Heavy Slash - Daybreak / Dawning / Nightfall / Lightsmash (considered both Heavy Attack DMG and Spectro Frazzle DMG) and replaces Standard Defense Protocol with Scorching Light.',
        'Heavy Slash multipliers and Blaze costs truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'immediate-execution',
      category: 'Intro Skill',
      name: 'Immediate Execution',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'beacon-for-the-future',
      category: 'Outro Skill',
      name: 'Beacon for the Future',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'quick-response',
      category: 'Inherent Skill',
      name: 'Quick Response',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'fear-no-pain',
      category: 'Inherent Skill',
      name: 'Fear No Pain',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'fear-no-pain' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'quick-response' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "when-the-alarm-clock-rings",
      "name": "When the Alarm Clock Rings",
      "descriptions": [
        "Casting Targeted Action or Forcible Riposte gives a 50% Spectro DMG Bonus for 14s. Resonance Skill Heavy Slash - Nightfall can't be interrupted."
      ]
    },
    {
      "sequence": 2,
      "id": "stale-bread-with-energy-drink",
      "name": "Stale Bread With Energy Drink",
      "descriptions": [
        "Crit. Rate is increased by 20%. The DMG Multiplier of Targeted Action and Forcible Riposte is increased by 80%."
      ]
    },
    {
      "sequence": 3,
      "id": "each-day-a-new-commute",
      "name": "Each Day A New Commute",
      "descriptions": [
        "When in Inferno Mode, every 1 [Blaze] consumed increases the last stage DMG Multiplier of Resonance Liberation Judgement Day by 8%, maxed at 1200%."
      ]
    },
    {
      "sequence": 4,
      "id": "more-efficiency-less-drama",
      "name": "More Efficiency, Less Drama",
      "descriptions": [
        "When Intro Skill Immediate Execution is cast, the ATK of all Resonators in the team is increased by 20% for 30s."
      ]
    },
    {
      "sequence": 5,
      "id": "delivered-in-full-on-time",
      "name": "Delivered In Full On Time",
      "descriptions": [
        "The DMG Multiplier of Resonance Liberation Rekindle is increased by 120%."
      ]
    },
    {
      "sequence": 6,
      "id": "first-things-first-clock-out",
      "name": "First Things First? Clock Out!",
      "descriptions": [
        "The DMG Multipliers of Heavy Slash - Daybreak, Heavy Slash- Dawning, Heavy Slash - Nightfall, and Heavy Slash - Lightsmash are increased by 40%. Gain following effects when in Inferno Mode: - When Blaze is lower than 70, restore 70 Blazes immediately. This effect is triggered once in Inferno Mode. - Within 8s after entering Inferno Mode, Zani will remain standing with at least 1 HP if hit by a fatal blow."
      ]
    }
  ]
} as const satisfies CharacterReference;
