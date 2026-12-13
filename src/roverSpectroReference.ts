import type { CharacterReference } from './referenceTypes';

export const roverSpectroReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Rover/Combat — Spectro)',
    verification: 'user-supplied',
    unresolved: [
      'Basic Attack Heavy Attack DMG Lv. 1 appeared as "9.**%*5" on wiki fetch; Lv. 1 omitted until verified (Lv. 10 is 19.27%×5).',
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Rover (Spectro)',
  roles: [
    'Sub-DPS / Support',
    'Spectro Frazzle',
    'Stasis / Utility'
  ],
  recommendedWeaponId: 'emerald-of-genesis',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 912.0, baseAtk: 30.0, baseDef: 112.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2371.2, baseAtk: 78.0, baseDef: 286.72 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2980.42, baseAtk: 99.9, baseDef: 359.52 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4516.68, baseAtk: 150.0, baseDef: 544.32 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 5116.32, baseAtk: 173.4, baseDef: 617.12 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5891.52, baseAtk: 198.3, baseDef: 710.08 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6502.56, baseAtk: 221.4, baseDef: 781.76 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 7268.64, baseAtk: 246.6, baseDef: 873.6 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7877.86, baseAtk: 268.2, baseDef: 946.74 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 8647.4, baseAtk: 294.9, baseDef: 1039.5 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 9254.98, baseAtk: 309.9, baseDef: 1112.13 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 10022.88, baseAtk: 335.0, baseDef: 1204.0 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 10631.93, baseAtk: 350.0, baseDef: 1276.63 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 11400.0, baseAtk: 375.0, baseDef: 1368.86 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Mysterious Code': 3, 'Pecok Flower': 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Mysterious Code': 6, 'Pecok Flower': 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Mysterious Code': 9, 'Pecok Flower': 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Mysterious Code': 12, 'Pecok Flower': 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Mysterious Code': 16, 'Pecok Flower': 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Mysterious Code': 46,
      'Pecok Flower': 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Diminutive Sound (max 100): restored on hit by Normal Attack Vibration Manifestation, Heavy Attack: Aftertune, and casting Intro Skill Waveshock.',
    'Resonating Spin & Shimmer: at 50+ Diminutive Sound, casting Resonance Skill consumes 50 Diminutive Sound to cast Resonating Spin (Resonance Skill DMG, +20 Concerto), applying 2 stacks of Spectro Frazzle and Shimmer (prevents Spectro Frazzle stacks from decaying over time). Following up with Basic Attack casts Resonating Echoes (Resonance Skill DMG, +8 Concerto).',
    'Spectro Frazzle Liberation: Resonance Liberation Echoing Orchestra deals Spectro DMG and applies 6 stacks of Spectro Frazzle.',
    'Heavy Attack Chain: pressing Basic Attack at the right time after Basic Attack Stage 3 or Heavy Attack casts Heavy Attack: Resonance; pressing Basic Attack after Resonance or Dodge Counter hits casts Heavy Attack: Aftertune.'
  ],
  modes: [],
  skills: [
    {
      id: 'vibration-manifestation',
      category: 'Basic Attack',
      name: 'Vibration Manifestation',
      actions: [
        { name: 'Stage 1', level1: '29.75%', level10: '59.15%' },
        { name: 'Stage 2', level1: '38.25%', level10: '76.05%' },
        { name: 'Stage 3', level1: '7.65%×5', level10: '15.21%×5' },
        { name: 'Stage 4', level1: '65.45%', level10: '130.13%' },
        {
          name: 'Heavy Attack',
          level10: '19.27%×5',
          staminaCost: 25,
          sourceNotes: ['Lv. 1 appeared as "9.**%*5" on wiki fetch; omitted until verified.']
        },
        { name: 'Heavy Attack: Resonance', level1: '38.25%', level10: '76.05%' },
        { name: 'Heavy Attack: Aftertune', level1: '63.75%', level10: '126.75%' },
        { name: 'Mid-air Attack', level1: '52.70%', level10: '104.78%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '98.25%', level10: '195.34%' }
      ],
      descriptions: [
        'Perform up to 4 consecutive attacks dealing Spectro DMG and restoring Diminutive Sound on hit.',
        'After Basic Attack Stage 3 or Heavy Attack, timed Basic Attack casts Heavy Attack: Resonance. After Resonance or Dodge Counter hits, Basic Attack casts Heavy Attack: Aftertune.'
      ]
    },
    {
      id: 'resonating-slashes',
      category: 'Resonance Skill',
      name: 'Resonating Slashes',
      actions: [
        { name: 'Skill DMG', level1: '118.80%', level10: '236.19%', cooldownSeconds: 6, concertoGain: 10 }
      ],
      descriptions: [
        'Launches an attack forward dealing Spectro DMG. Replaced by Resonating Spin when Diminutive Sound exceeds 50.'
      ]
    },
    {
      id: 'echoing-orchestra',
      category: 'Resonance Liberation',
      name: 'Echoing Orchestra',
      actions: [
        { name: 'Skill DMG', level1: '100.00% + 340.00%', level10: '198.81% + 675.96%', cooldownSeconds: 20, energyCost: 125, concertoGain: 20 }
      ],
      descriptions: [
        'Channels Spectro energy to attack the target area and cause a delayed blast, dealing Spectro DMG and applying 6 stacks of Spectro Frazzle.'
      ]
    },
    {
      id: 'world-in-a-grain-of-sand',
      category: 'Forte Circuit',
      name: 'World in a Grain of Sand',
      actions: [
        { name: 'Resonance Skill: Resonating Spin', level1: '64.93%×2', level10: '129.08%×2', concertoGain: 20, damageClassification: 'Resonance Skill DMG' },
        { name: 'Resonating Whirl', level1: '20.00%', level10: '39.77%', damageClassification: 'Resonance Skill DMG' },
        { name: 'Basic Attack: Resonating Echoes Part 1', level1: '40.00%', level10: '79.53%', concertoGain: 8, damageClassification: 'Resonance Skill DMG' },
        { name: 'Basic Attack: Resonating Echoes Part 2', level1: '80.00%', level10: '159.05%', concertoGain: 8, damageClassification: 'Resonance Skill DMG' }
      ],
      descriptions: [
        'Consumes 50 Diminutive Sound to cast Resonating Spin (Resonance Skill DMG), applying 2 stacks of Spectro Frazzle and Shimmer (prevents Spectro Frazzle stacks from reducing over time).',
        'Follow up with Basic Attack after Resonating Spin to cast Resonating Echoes (considered Resonance Skill DMG).'
      ]
    },
    {
      id: 'waveshock',
      category: 'Intro Skill',
      name: 'Waveshock',
      actions: [
        { name: 'Skill DMG', level1: '85.00%', level10: '168.99%', concertoGain: 10 }
      ],
      descriptions: [
        'Attacks the target dealing Spectro DMG and restores Diminutive Sound.'
      ]
    },
    {
      id: 'instant',
      category: 'Outro Skill',
      name: 'Instant',
      actions: [],
      descriptions: [
        'Generates an area of stasis centered around the incoming Resonator, lasting for 3s.'
      ]
    },
    {
      id: 'reticence',
      category: 'Inherent Skill',
      name: 'Reticence',
      actions: [],
      descriptions: [
        "Damage dealt by Rover's Basic Attack Resonating Echoes is increased by 60%."
      ]
    },
    {
      id: 'silent-listener',
      category: 'Inherent Skill',
      name: 'Silent Listener',
      actions: [],
      descriptions: [
        'Rover gains 15% ATK increase for 5s upon casting Heavy Attack: Resonance.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'silent-listener' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'reticence' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "odyssey-of-beginnings",
      "name": "Odyssey of Beginnings",
      "descriptions": [
        "Rover's Crit. Rate is increased by 15% for 7s when casting Resonance Skill Resonating Slashes or Resonance Skill Resonating Spin."
      ]
    },
    {
      "sequence": 2,
      "id": "microcosmic-murmurs",
      "name": "Microcosmic Murmurs",
      "descriptions": [
        "Rover's Spectro DMG Bonus is increased by 20%."
      ]
    },
    {
      "sequence": 3,
      "id": "visages-of-dust",
      "name": "Visages of Dust",
      "descriptions": [
        "Rover's Energy Regen is increased by 20%."
      ]
    },
    {
      "sequence": 4,
      "id": "resonating-lamella",
      "name": "Resonating Lamella",
      "descriptions": [
        "When casting Resonance Liberation Echoing Resonance[1], Rover continuously restores HP for all team members: HP equal to 20% of Rover's ATK will be restored every second for 5s."
      ]
    },
    {
      "sequence": 5,
      "id": "temporal-virtuoso",
      "name": "Temporal Virtuoso",
      "descriptions": [
        "Rover's Resonance Liberation DMG Bonus is increased by 40%."
      ]
    },
    {
      "sequence": 6,
      "id": "echoes-of-wanderlust",
      "name": "Echoes of Wanderlust",
      "descriptions": [
        "Resonance Skill Resonating Slashes and Resonance Skill Resonating Spin reduces the target's Spectro DMG RES by 10% on hit for 20s."
      ]
    }
  ]
} as const satisfies CharacterReference;
