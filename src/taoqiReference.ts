import type { CharacterReference } from './referenceTypes';

export const taoqiReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Taoqi/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Taoqi, Director of Border Defense',
  roles: [
    'Support / Shielder',
    'DEF-Scaling Damage',
    'Resonance Skill DMG Amplification'
  ],
  recommendedWeaponId: 'discord',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 716.0, baseAtk: 18.0, baseDef: 128.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 1861.6, baseAtk: 46.8, baseDef: 327.68 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2339.89, baseAtk: 59.94, baseDef: 410.88 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 3545.99, baseAtk: 90.0, baseDef: 622.08 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4016.76, baseAtk: 104.04, baseDef: 705.28 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 4625.36, baseAtk: 118.98, baseDef: 811.52 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5105.08, baseAtk: 132.84, baseDef: 893.44 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 5706.52, baseAtk: 147.96, baseDef: 998.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 6184.81, baseAtk: 160.92, baseDef: 1081.98 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 6788.97, baseAtk: 176.94, baseDef: 1188.0 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 7265.97, baseAtk: 185.94, baseDef: 1271.0 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 7868.84, baseAtk: 201.0, baseDef: 1376.0 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 8347.0, baseAtk: 210.0, baseDef: 1459.0 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 8950.0, baseAtk: 225.0, baseDef: 1564.42 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Howler Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Gold-Dissolving Feather': 3, Iris: 4, 'MF Howler Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Gold-Dissolving Feather': 6, Iris: 8, 'MF Howler Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Gold-Dissolving Feather': 9, Iris: 12, 'HF Howler Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Gold-Dissolving Feather': 12, Iris: 16, 'HF Howler Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Gold-Dissolving Feather': 16, Iris: 20, 'FF Howler Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Gold-Dissolving Feather': 46,
      Iris: 60,
      'LF Howler Core': 4,
      'MF Howler Core': 12,
      'HF Howler Core': 12,
      'FF Howler Core': 4
    }
  },
  mechanics: [
    'Rocksteady Defense & Strategic Parry: holding Basic Attack enters Rocksteady Defense (-35% DMG taken). Being attacked during Rocksteady Defense or Resonance Skill Fortified Defense—or holding Rocksteady Defense for 3s—automatically triggers Strategic Parry.',
    'Rocksteady Shields (3 stacks) & Resolving Caliber (max 3): Resonance Skill Fortified Defense generates 3 Rocksteady Shields (-15% DMG taken per hit consumed). Rocksteady Shields convert into Resolving Caliber when consumed by incoming hits, when Basic Attack Stage 4 hits, or when the shields expire.',
    'Timed Counters (up to 3 consecutive attacks, Basic Attack DMG): with Resolving Caliber, press Basic Attack after Strategic Parry or Intro Skill Defense Formation to consume 1 Resolving Caliber per hit, dealing DEF-scaling Havoc DMG and granting an 18s shield.'
  ],
  modes: [],
  skills: [
    {
      id: 'concealed-edge',
      category: 'Basic Attack',
      name: 'Concealed Edge',
      actions: [
        { name: 'Part 1', level1: '45.34%', level10: '90.15%' },
        { name: 'Part 2', level1: '42.67%', level10: '84.84%' },
        { name: 'Part 3', level1: '56.00%', level10: '111.34%' },
        { name: 'Part 4', level1: '136.00%', level10: '270.39%' },
        { name: 'Heavy Attack', level1: '110.84%', level10: '220.37%', staminaCost: 30 },
        { name: 'Strategic Parry', level1: '39.59%', level10: '78.70%' },
        { name: 'Mid-air Attack', level1: '62.00%', level10: '123.27%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '125.00%', level10: '248.52%' }
      ],
      descriptions: [
        'Perform up to 4 continuous attacks dealing Havoc DMG. Stage 4 converts all Rocksteady Shields into Resolving Caliber.',
        'Hold Basic Attack to enter Rocksteady Defense (-35% DMG taken); being hit or holding for 3s casts Strategic Parry.'
      ]
    },
    {
      id: 'fortified-defense',
      category: 'Resonance Skill',
      name: 'Fortified Defense',
      actions: [
        { name: 'Skill DMG (DEF)', level1: '67.86%', level10: '134.92%', cooldownSeconds: 15, concertoGain: 15 },
        { name: 'HP Recovery (DEF)', level1: '950 + 45.00%', level10: '1805 + 94.50%' }
      ],
      descriptions: [
        'Deals Havoc DMG to surrounding targets, heals Taoqi, and generates 3 Rocksteady Shields (-15% DMG taken when the active character is hit).',
        'Being attacked while casting Fortified Defense automatically triggers Strategic Parry.'
      ]
    },
    {
      id: 'unmovable',
      category: 'Resonance Liberation',
      name: 'Unmovable',
      actions: [
        { name: 'Skill DMG (DEF)', level1: '226.20%', level10: '449.71%', cooldownSeconds: 16, energyCost: 125, concertoGain: 20 }
      ],
      descriptions: [
        "Attacks the target based on Taoqi's DEF, dealing Havoc DMG."
      ]
    },
    {
      id: 'power-shift',
      category: 'Forte Circuit',
      name: 'Power Shift',
      actions: [
        { name: 'Timed Counters Part 1 DMG (DEF)', level1: '43.36%', level10: '86.20%', damageClassification: 'Basic Attack DMG' },
        { name: 'Timed Counters Part 2 DMG (DEF)', level1: '55.80%', level10: '110.93%', damageClassification: 'Basic Attack DMG' },
        { name: 'Timed Counters Part 3 DMG (DEF)', level1: '73.14%', level10: '145.41%', damageClassification: 'Basic Attack DMG' },
        { name: 'Timed Counters Part 1 Shield (DEF)', level1: '300 + 11.25%', level10: '570 + 23.62%' },
        { name: 'Timed Counters Part 2 Shield (DEF)', level1: '450 + 16.87%', level10: '855 + 35.43%' },
        { name: 'Timed Counters Part 3 Shield (DEF)', level1: '750 + 28.12%', level10: '1425 + 59.06%' }
      ],
      descriptions: [
        'With Resolving Caliber (max 3), press Basic Attack after Strategic Parry or Intro Skill Defense Formation to cast up to 3 Timed Counters (considered Basic Attack DMG).',
        'Each Timed Counter hit consumes 1 Resolving Caliber to grant a shield lasting 18s.'
      ]
    },
    {
      id: 'defense-formation',
      category: 'Intro Skill',
      name: 'Defense Formation',
      actions: [
        { name: 'Skill DMG', level1: '105.00%', level10: '208.76%', concertoGain: 10 }
      ],
      descriptions: [
        'Attacks the target dealing Havoc DMG. Pressing Basic Attack immediately afterward casts Timed Counters directly.'
      ]
    },
    {
      id: 'iron-will',
      category: 'Outro Skill',
      name: 'Iron Will',
      actions: [],
      descriptions: [
        'The incoming Resonator has their Resonance Skill DMG Amplified by 38% for 14s or until they are switched out.'
      ]
    },
    {
      id: 'steadfast-protection',
      category: 'Inherent Skill',
      name: 'Steadfast Protection',
      actions: [],
      descriptions: [
        "While Resonance Skill Rocksteady Shield lasts, Taoqi's DEF is increased by 15%."
      ]
    },
    {
      id: 'unyielding',
      category: 'Inherent Skill',
      name: 'Unyielding',
      actions: [],
      descriptions: [
        'After Heavy Attack Strategic Parry is successfully triggered, 25 STA is recovered.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'unyielding' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'steadfast-protection' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "essense-of-tranquility",
      "name": "Essense of Tranquility",
      "descriptions": [
        "Forte Circuit Power Shift's Shield is increased by 40%."
      ]
    },
    {
      "sequence": 2,
      "id": "silent-strength",
      "name": "Silent Strength",
      "descriptions": [
        "The Crit. Rate and Crit. DMG of Resonance Liberation Unmovable is increased by 20% and 20%, respectively."
      ]
    },
    {
      "sequence": 3,
      "id": "keen-eyed-observer",
      "name": "Keen-eyed Observer",
      "descriptions": [
        "The duration of Resonance Skill Rocksteady ShieldRocksteady ShieldWhen the active character on the team is attacked, 1 Rocksteady Shield is consumed to reduce the damage taken. is extended to 30s."
      ]
    },
    {
      "sequence": 4,
      "id": "heavylifting-duty",
      "name": "Heavylifting Duty",
      "descriptions": [
        "When Taoqi successfully triggers Heavy Attack Strategic Parry, she restores 25% HP and increases her DEF by 50% for 5s. This can be triggered once every 15s."
      ]
    },
    {
      "sequence": 5,
      "id": "benevolent-guardian",
      "name": "Benevolent Guardian",
      "descriptions": [
        "The damage of Forte Circuit Power Shift is increased by 50%. When Forte Circuit Power Shift hits a target, restore 20 Resonance Energy."
      ]
    },
    {
      "sequence": 6,
      "id": "defender-of-peace",
      "name": "Defender of Peace",
      "descriptions": [
        "The damage of Taoqi's Basic Attack and Heavy Attack is increased by 40% while the Shield granted by Resonance Skill Rocksteady Shield holds."
      ]
    }
  ]
} as const satisfies CharacterReference;
