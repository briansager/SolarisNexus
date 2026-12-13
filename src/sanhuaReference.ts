import type { CharacterReference } from './referenceTypes';

export const sanhuaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Sanhua/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Sanhua, Bodyguard of the Jinzhou Magistrate',
  roles: [
    'Sub-DPS / Support',
    'Concerto Efficiency',
    'Basic Attack DMG Amplification'
  ],
  recommendedWeaponId: 'emerald-of-genesis',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 805.0, baseAtk: 22.0, baseDef: 77.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2093.0, baseAtk: 57.2, baseDef: 197.12 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2630.74, baseAtk: 73.26, baseDef: 247.17 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 3986.76, baseAtk: 110.0, baseDef: 374.22 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4516.05, baseAtk: 127.16, baseDef: 424.27 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5200.3, baseAtk: 145.42, baseDef: 488.18 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5739.65, baseAtk: 162.36, baseDef: 537.46 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6415.85, baseAtk: 180.84, baseDef: 600.6 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 6953.59, baseAtk: 196.68, baseDef: 650.88 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7632.85, baseAtk: 216.26, baseDef: 714.66 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8169.14, baseAtk: 227.26, baseDef: 764.59 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 8846.95, baseAtk: 245.67, baseDef: 827.75 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9384.55, baseAtk: 256.67, baseDef: 877.68 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10062.5, baseAtk: 275.0, baseDef: 941.09 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Sound-Keeping Tacet Core': 3, 'Wintry Bell': 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Sound-Keeping Tacet Core': 6, 'Wintry Bell': 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Sound-Keeping Tacet Core': 9, 'Wintry Bell': 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Sound-Keeping Tacet Core': 12, 'Wintry Bell': 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Sound-Keeping Tacet Core': 16, 'Wintry Bell': 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Sound-Keeping Tacet Core': 46,
      'Wintry Bell': 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Frostbite Area & Clarity (max 2 stacks, 5s): holding Basic Attack moves a cursor along the Forte Gauge; releasing inside the Frostbite area casts Heavy Attack: Detonate (Heavy Attack DMG, +15 Concerto). Clarity widens the Frostbite area (+1 stack from Basic Attack 5, Intro Skill, or Resonance Skill; +2 stacks from Resonance Liberation; cleared on Detonate).',
    'Ice Structures & Ice Burst: Intro Skill creates 1 Ice Thorn (5s), Resonance Skill creates 1 Ice Prism (5s), and Resonance Liberation creates 1 Glacier (5s). Heavy Attack: Detonate shatters all Ice Thorns, Ice Prisms, and Glaciers in range, dealing Resonance Skill DMG and granting +15 Concerto per Glacier or Ice Prism burst.'
  ],
  modes: [],
  skills: [
    {
      id: 'frigid-light',
      category: 'Basic Attack',
      name: 'Frigid Light',
      actions: [
        { name: 'Stage 1', level1: '24.50%', level10: '48.71%' },
        { name: 'Stage 2', level1: '37.10%', level10: '73.76%' },
        { name: 'Stage 3', level1: '10.85%×4', level10: '21.58%×4' },
        { name: 'Stage 4', level1: '19.95%×2', level10: '39.67%×2' },
        { name: 'Stage 5', level1: '117.60%', level10: '233.81%' },
        { name: 'Heavy Attack', level1: '11.20%×5', level10: '22.27%×5', staminaCost: 25 },
        { name: 'Mid-air Attack', level1: '43.40%', level10: '86.29%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '84.00%', level10: '167.01%' }
      ],
      descriptions: [
        'Perform up to 5 consecutive attacks dealing Glacio DMG. Basic Attack Stage 5 grants 1 stack of Clarity.'
      ]
    },
    {
      id: 'eternal-frost',
      category: 'Resonance Skill',
      name: 'Eternal Frost',
      actions: [
        { name: 'Skill DMG', level1: '181.00%', level10: '359.85%', cooldownSeconds: 10, concertoGain: 15 }
      ],
      descriptions: [
        'Sends an air blade to create 1 Ice Prism on the ground (lasts 5s), dealing Glacio DMG and granting 1 stack of Clarity.'
      ]
    },
    {
      id: 'glacial-gaze',
      category: 'Resonance Liberation',
      name: 'Glacial Gaze',
      actions: [
        { name: 'Skill DMG', level1: '407.16%', level10: '809.48%', cooldownSeconds: 16, energyCost: 100, concertoGain: 20 }
      ],
      descriptions: [
        'Deals Glacio DMG, creates 1 Glacier (lasts 5s), and grants 2 stacks of Clarity.'
      ]
    },
    {
      id: 'clarity-of-mind',
      category: 'Forte Circuit',
      name: 'Clarity of Mind',
      actions: [
        { name: 'Heavy Attack: Detonate', level1: '93.70%×2', level10: '186.29%×2', concertoGain: 15, damageClassification: 'Heavy Attack DMG' },
        { name: 'Glacier Burst', level1: '70.00%', level10: '139.17%', concertoGain: 15, damageClassification: 'Resonance Skill DMG' },
        { name: 'Ice Prism Burst', level1: '40.00%', level10: '79.53%', concertoGain: 15, damageClassification: 'Resonance Skill DMG' },
        { name: 'Ice Thorn Burst', level1: '30.00%', level10: '59.65%', damageClassification: 'Resonance Skill DMG' }
      ],
      descriptions: [
        'Release Basic Attack while the moving cursor is inside the Frostbite area to cast Heavy Attack: Detonate (Heavy Attack DMG), removing all Clarity stacks.',
        'Detonate shatters all Ice Thorns, Ice Prisms, and Glaciers in range to trigger Ice Burst (Resonance Skill DMG).'
      ]
    },
    {
      id: 'freezing-thorns',
      category: 'Intro Skill',
      name: 'Freezing Thorns',
      actions: [
        { name: 'Skill DMG', level1: '70.00%', level10: '139.17%', concertoGain: 10 }
      ],
      descriptions: [
        'Swings her blade downward to deal Glacio DMG, create 1 Ice Thorn (lasts 5s), and grant 1 stack of Clarity.'
      ]
    },
    {
      id: 'silversnow',
      category: 'Outro Skill',
      name: 'Silversnow',
      actions: [],
      descriptions: [
        'The incoming Resonator has their Basic Attack DMG Amplified by 38% for 14s or until they are switched out.'
      ]
    },
    {
      id: 'condensation',
      category: 'Inherent Skill',
      name: 'Condensation',
      actions: [],
      descriptions: [
        "Damage dealt by Sanhua's Resonance Skill is increased by 20% for 8s after casting her Intro Skill."
      ]
    },
    {
      id: 'avalanche',
      category: 'Inherent Skill',
      name: 'Avalanche',
      actions: [],
      descriptions: [
        "Damage dealt by Sanhua's Forte Circuit Ice Burst is increased by 20% for 8s after casting Basic Attack 5."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'avalanche' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'condensation' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "solitudes-embrace",
      "name": "Solitude's Embrace",
      "descriptions": [
        "Basic Attack V increases Sanhua's Crit. Rate by 15% for 10s."
      ]
    },
    {
      "sequence": 2,
      "id": "snowy-clarity",
      "name": "Snowy Clarity",
      "descriptions": [
        "Heavy Attack Detonate STA cost is reduced by 10. When Sanhua casts Resonance Skill Eternal Frost, her resistance to interruption is enhanced for 10s."
      ]
    },
    {
      "sequence": 3,
      "id": "anomalous-vision",
      "name": "Anomalous Vision",
      "descriptions": [
        "Sanhua's damage dealt is increased by 35% against targets with HP below 70%."
      ]
    },
    {
      "sequence": 4,
      "id": "blade-mastery",
      "name": "Blade Mastery",
      "descriptions": [
        "Resonance Liberation Glacial Gaze restores 10 Resonance Energy. DMG of the next Heavy Attack Detonate within 5s is increased by 120%."
      ]
    },
    {
      "sequence": 5,
      "id": "unraveling-fate",
      "name": "Unraveling Fate",
      "descriptions": [
        "Crit. DMG of Forte Circuit Ice Burst is increased by 100%. Ice Creations (Ice ThornIce ThornCan be detonated by Heavy Attack Detonate, dealing Glacio DMG., Ice PrismIce PrismCan be detonated by Heavy Attack Detonate, dealing Glacio DMG., and GlacierGlacierCan be detonated by Heavy Attack Detonate, dealing Glacio DMG.) will explode even if they are not detonated."
      ]
    },
    {
      "sequence": 6,
      "id": "daybreak-radiance",
      "name": "Daybreak Radiance",
      "descriptions": [
        "After an Ice PrismIce PrismCan be detonated by Heavy Attack Detonate, dealing Glacio DMG. or a GlacierGlacierCan be detonated by Heavy Attack Detonate, dealing Glacio DMG. is detonated, all team members' ATK is increased by 10% for 20s, stacking up to 2 times."
      ]
    }
  ]
} as const satisfies CharacterReference;
