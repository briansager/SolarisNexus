import type { CharacterReference } from './referenceTypes';

export const mortefiReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Mortefi/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Mortefi, Researcher of the Huaxu Academy',
  roles: [
    'Sub-DPS / Support',
    'Coordinated Attack',
    'Heavy Attack DMG Amplification'
  ],
  recommendedWeaponId: 'static-mist',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 802.0, baseAtk: 20.0, baseDef: 93.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2085.2, baseAtk: 52.0, baseDef: 238.08 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2620.94, baseAtk: 66.6, baseDef: 298.53 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 3971.91, baseAtk: 100.0, baseDef: 451.98 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4499.22, baseAtk: 115.6, baseDef: 512.43 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5180.92, baseAtk: 132.2, baseDef: 589.62 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5718.26, baseAtk: 147.6, baseDef: 649.14 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6391.94, baseAtk: 164.4, baseDef: 725.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 6927.68, baseAtk: 178.8, baseDef: 786.13 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7604.4, baseAtk: 196.6, baseDef: 863.16 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8138.7, baseAtk: 206.6, baseDef: 923.46 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 8813.98, baseAtk: 223.33, baseDef: 999.75 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9349.57, baseAtk: 233.33, baseDef: 1060.05 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10025.0, baseAtk: 250.0, baseDef: 1136.65 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Rage Tacet Core': 3, Coriolus: 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Rage Tacet Core': 6, Coriolus: 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Rage Tacet Core': 9, Coriolus: 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Rage Tacet Core': 12, Coriolus: 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Rage Tacet Core': 16, Coriolus: 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Rage Tacet Core': 46,
      Coriolus: 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Annoyance (max 100): restored on hit by Normal Attack Impromptu Show, Intro Skill Dissonance, and Resonance Skill Passionate Variation (for 5s after casting Passionate Variation, Impromptu Show restores additional Annoyance). At 100 Annoyance, Resonance Skill becomes Fury Fugue (Resonance Skill DMG).',
    'Burning Rhapsody (10s, from Resonance Liberation): when the active character hits a target with Basic Attack, Mortefi launches a Coordinated Attack firing 1 Marcato; on Heavy Attack hit, fires 2 Marcato (triggers up to once every 0.35s).'
  ],
  modes: [],
  skills: [
    {
      id: 'impromptu-show',
      category: 'Basic Attack',
      name: 'Impromptu Show',
      actions: [
        { name: 'Part 1', level1: '24.29%', level10: '48.30%' },
        { name: 'Part 2', level1: '20.51%×2', level10: '40.78%×2' },
        { name: 'Part 3', level1: '53.97%', level10: '107.30%' },
        { name: 'Part 4', level1: '10.57%×4 + 63.84%', level10: '21.02%×4 + 126.93%' },
        { name: 'Aimed Shot', level1: '49.14%', level10: '97.70%' },
        { name: 'Fully Charged Aimed Shot', level1: '84.00%', level10: '167.01%' },
        { name: 'Mid-air Attack Part 1', level1: '11.69%', level10: '23.25%', staminaCost: 5 },
        { name: 'Mid-air Attack Part 2', level1: '11.69%', level10: '23.25%', staminaCost: 5 },
        { name: 'Dodge Counter', level1: '98.07%', level10: '194.98%' }
      ],
      descriptions: [
        'Uses dual pistols and flames to fire up to 4 consecutive shots dealing Fusion DMG and restoring Annoyance on hit.',
        'Heavy Attack enters aiming state for a charged Fusion DMG shot.'
      ]
    },
    {
      id: 'passionate-variation',
      category: 'Resonance Skill',
      name: 'Passionate Variation',
      actions: [
        { name: 'Skill DMG', level1: '105.00%', level10: '208.76%', cooldownSeconds: 14, concertoGain: 18 }
      ],
      descriptions: [
        'Launches flashing flame lightning forward, dealing Fusion DMG and restoring Annoyance. For 5s afterward, Normal Attack Impromptu Show restores additional Annoyance on hit.'
      ]
    },
    {
      id: 'violent-finale',
      category: 'Resonance Liberation',
      name: 'Violent Finale',
      actions: [
        { name: 'Violent Finale DMG', level1: '80.00%', level10: '159.05%', cooldownSeconds: 20, energyCost: 125, concertoGain: 20 },
        { name: 'Marcato DMG', level1: '16.00%', level10: '31.81%' }
      ],
      descriptions: [
        'Deals Fusion DMG and applies Burning Rhapsody to all team members for 10s.',
        'Burning Rhapsody: when the active character hits with Basic Attack (1 Marcato) or Heavy Attack (2 Marcato), Mortefi launches a Coordinated Attack dealing Fusion DMG (once every 0.35s).'
      ]
    },
    {
      id: 'fury-fugue',
      category: 'Forte Circuit',
      name: 'Fury Fugue',
      actions: [
        { name: 'Resonance Skill: Fury Fugue', level1: '164.00%', level10: '326.05%', concertoGain: 18, damageClassification: 'Resonance Skill DMG' }
      ],
      descriptions: [
        'At 100 Annoyance, replaces Resonance Skill with Fury Fugue, consuming all Annoyance to deal Fusion DMG (considered Resonance Skill DMG).'
      ]
    },
    {
      id: 'dissonance',
      category: 'Intro Skill',
      name: 'Dissonance',
      actions: [
        { name: 'Skill DMG', level1: '85.00%', level10: '168.99%', concertoGain: 10 }
      ],
      descriptions: [
        'Attacks the target dealing Fusion DMG and restoring Annoyance on hit.'
      ]
    },
    {
      id: 'rage-transposition',
      category: 'Outro Skill',
      name: 'Rage Transposition',
      actions: [],
      descriptions: [
        'The incoming Resonator gains 38% Heavy Attack DMG Amplification for 14s or until they are switched out.'
      ]
    },
    {
      id: 'harmonic-control',
      category: 'Inherent Skill',
      name: 'Harmonic Control',
      actions: [],
      descriptions: [
        'After casting Resonance Skill Passionate Variation, the damage of Resonance Skill Fury Fugue is increased by 25% for 8s.'
      ]
    },
    {
      id: 'rhythmic-vibrato',
      category: 'Inherent Skill',
      name: 'Rhythmic Vibrato',
      actions: [],
      descriptions: [
        'During Burning Rhapsody, each hit of Marcato increases the DMG of the next Marcato by 1.5% (once every 0.35s, up to 50 stacks). Resets when Burning Rhapsody ends.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'rhythmic-vibrato' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'harmonic-control' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "solitary-etude",
      "name": "Solitary Etude",
      "descriptions": [
        "During Resonance Liberation Burning RhapsodyBurning Rhapsody- When the active Resonator's Basic Attack hits the target, Mortefi launches a Coordinated Attack, firing 1 Marcato. - When the active Resonator's Heavy Attack hits the target, Mortefi launches a Coordinated Attack, firing 2 Marcato. Mortefi can launch one Coordinated Attack every 0.35s., Mortefi launches Coordinated Attacks when the on-field character performs their Resonance Skills, firing 2 Resonance Liberation's Marcato hits, dealing Fusion DMG."
      ]
    },
    {
      "sequence": 2,
      "id": "hypocritical-hymn",
      "name": "Hypocritical Hymn",
      "descriptions": [
        "After using the Echo Skill, Mortefi restores an additional 10 Resonance Energy. This can be triggered once every 20s."
      ]
    },
    {
      "sequence": 3,
      "id": "flaming-recitativo",
      "name": "Flaming Recitativo",
      "descriptions": [
        "During Resonance Liberation Burning RhapsodyBurning Rhapsody- When the active Resonator's Basic Attack hits the target, Mortefi launches a Coordinated Attack, firing 1 Marcato. - When the active Resonator's Heavy Attack hits the target, Mortefi launches a Coordinated Attack, firing 2 Marcato. Mortefi can launch one Coordinated Attack every 0.35s., the Crit. DMG of Resonance Liberation's Marcato is increased by 30%."
      ]
    },
    {
      "sequence": 4,
      "id": "cathartic-waltz",
      "name": "Cathartic Waltz",
      "descriptions": [
        "The duration of Resonance Liberation Burning RhapsodyBurning Rhapsody- When the active Resonator's Basic Attack hits the target, Mortefi launches a Coordinated Attack, firing 1 Marcato. - When the active Resonator's Heavy Attack hits the target, Mortefi launches a Coordinated Attack, firing 2 Marcato. Mortefi can launch one Coordinated Attack every 0.35s. is extended by 7s."
      ]
    },
    {
      "sequence": 5,
      "id": "funerary-quartet",
      "name": "Funerary Quartet",
      "descriptions": [
        "When Resonance Skill Passionate Variation or Resonance Skill Fury Fugue hits a target, Coordinated Attacks will be triggered to fire 4 Resonance Liberation's Marcato hit(s), dealing Fusion Damage. DMG of Resonance Liberation's Marcato fired in this way is reduced by 50%."
      ]
    },
    {
      "sequence": 6,
      "id": "apoplectic-instrumental",
      "name": "Apoplectic Instrumental",
      "descriptions": [
        "When Resonance Liberation Violent Finale is cast, ATK of all team members is increased by 20% for 20s."
      ]
    }
  ]
} as const satisfies CharacterReference;
