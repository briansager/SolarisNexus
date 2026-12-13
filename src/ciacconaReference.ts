import type { CharacterReference } from './referenceTypes';

export const ciacconaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Ciaccona/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Ciaccona, Bard of Rinascita',
  roles: [
    'Sub-DPS / Support',
    'Traction',
    'Aero Erosion',
    'Aero Erosion DMG Amplification'
  ],
  recommendedWeaponId: 'woodland-aria',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 929.0, baseAtk: 38.0, baseDef: 98.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2415.4, baseAtk: 98.8, baseDef: 250.88 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 3035.97, baseAtk: 126.54, baseDef: 314.58 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4600.87, baseAtk: 190.0, baseDef: 476.28 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 5211.69, baseAtk: 219.64, baseDef: 539.98 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 6001.34, baseAtk: 251.18, baseDef: 621.32 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6623.77, baseAtk: 280.44, baseDef: 684.04 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 7404.13, baseAtk: 312.36, baseDef: 764.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 8024.7, baseAtk: 339.72, baseDef: 828.39 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 8808.59, baseAtk: 373.54, baseDef: 909.56 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 9427.49, baseAtk: 392.54, baseDef: 973.11 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 10209.71, baseAtk: 424.33, baseDef: 1053.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 10830.12, baseAtk: 443.33, baseDef: 1117.05 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 11612.5, baseAtk: 475.0, baseDef: 1197.76 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Tidal Residuum': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Blazing Bone': 3, 'Golden Fleece': 4, 'MF Tidal Residuum': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Blazing Bone': 6, 'Golden Fleece': 8, 'MF Tidal Residuum': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Blazing Bone': 9, 'Golden Fleece': 12, 'HF Tidal Residuum': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Blazing Bone': 12, 'Golden Fleece': 16, 'HF Tidal Residuum': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Blazing Bone': 16, 'Golden Fleece': 20, 'FF Tidal Residuum': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Blazing Bone': 46,
      'Golden Fleece': 60,
      'LF Tidal Residuum': 4,
      'MF Tidal Residuum': 12,
      'HF Tidal Residuum': 12,
      'FF Tidal Residuum': 4
    }
  },
  mechanics: [
    'Solo Concert & Ensemble Sylphs (max 2): after Basic Attack Stage 4, Ciaccona begins Solo Concert, granting 24% Aero DMG Bonus to all nearby team Resonators (non-stackable). Interrupting Stage 4 or Solo Concert generates an Ensemble Sylph to finish/continue it.',
    'Musical Essence (max 3 segments): restored (+1) by casting Basic Attack Stage 4 or Intro Skill. At 3 segments, Heavy Attack becomes Heavy Attack - Quadruple Downbeat, pulling in nearby targets and inflicting 1 stack of Aero Erosion.',
    'Recital (from Resonance Liberation): persists off-field. Periodically generates Symphonic Poem: Tonic waves—Green Tonic inflicts Aero Erosion and Yellow Tonic inflicts Spectro Frazzle. Switching out auto-generates the last selected Tonic (Green by default). During Recital, Ciaccona is immune to interruption and takes 50% less DMG.'
  ],
  modes: [],
  skills: [
    {
      id: 'quadruple-time-steps',
      category: 'Basic Attack',
      name: 'Quadruple Time Steps',
      actions: [
        { name: 'Stage 1', level1: '28.70%', level10: '57.06%' },
        { name: 'Stage 2', level1: '24.60% + 12.30%×2 + 32.80%', level10: '48.91% + 24.46%×2 + 65.21%' },
        { name: 'Stage 3', level1: '16.61%×4', level10: '33.02%×4' },
        { name: 'Stage 4', level1: '30.75%×4', level10: '61.14%×4' },
        { name: 'Heavy Attack', level1: '54.12%', level10: '107.60%', staminaCost: 25 },
        { name: 'Aimed Shot', level1: '16.40%', level10: '32.61%', damageClassification: 'Heavy Attack DMG' },
        { name: 'Fully Charged Aimed Shot', level1: '36.90%', level10: '73.37%', damageClassification: 'Heavy Attack DMG' },
        { name: 'Mid-air Attack Stage 1', level1: '27.88%×2', level10: '55.43%×2', staminaCost: 15 },
        { name: 'Mid-air Attack Stage 2', level1: '12.30%×4', level10: '24.46%×4', staminaCost: 15 },
        { name: 'Dodge Counter', level1: '28.76%×4', level10: '57.17%×4' }
      ],
      descriptions: [
        'Basic Attack Stage 4 inflicts 1 stack of Aero Erosion and begins Solo Concert (24% Aero DMG Bonus to nearby team Resonators).',
        'Dodging during Basic Attack Stages 1–3 preserves the combo chain. Pressing Normal Attack after Mid-air Attack Stage 2 casts Basic Attack Stage 4.'
      ]
    },
    {
      id: 'harmonic-allegro',
      category: 'Resonance Skill',
      name: 'Harmonic Allegro',
      actions: [
        { name: 'Skill DMG', level1: '20.32%×4', level10: '40.39%×4', cooldownSeconds: 10, concertoGain: 15 }
      ],
      descriptions: [
        'Moves a distance, deals Aero DMG, and inflicts 1 stack of Aero Erosion. Can be cast in mid-air; tap Normal Attack afterward to cast Basic Attack Stage 2.',
        'Interrupting Basic Attack, Heavy Attack, Mid-air Attack, or Solo Concert with Resonance Skill generates an Ensemble Sylph.'
      ]
    },
    {
      id: 'singers-triple-cadenza',
      category: 'Resonance Liberation',
      name: "Singer's Triple Cadenza",
      actions: [
        { name: 'Improvised Symphonic Poem', level1: '553.50%', level10: '1100.42%', cooldownSeconds: 20, energyCost: 125, concertoGain: 20 },
        { name: 'Symphonic Poem: Tonic', level1: '3.08%×20', level10: '6.12%×20', concertoGain: 10 }
      ],
      descriptions: [
        'Deals Aero DMG and enters Recital. Tap green (Aero Erosion) or yellow (Spectro Frazzle) on the rhythm indicator to generate Symphonic Poem: Tonic and recover 10 Concerto Energy.',
        "Switching to another Resonator keeps Recital active off-field, auto-generating the last selected Tonic (Green by default). Ensemble Sylphs directly grant Solo Concert's Aero DMG Bonus during Recital."
      ]
    },
    {
      id: 'symphony-of-wind-and-verse',
      category: 'Forte Circuit',
      name: 'Symphony of Wind and Verse',
      actions: [
        { name: 'Heavy Attack - Quadruple Downbeat', level1: '15.80%×10 + 157.95%', level10: '31.41%×10 + 314.03%', concertoGain: 25, damageClassification: 'Heavy Attack DMG' }
      ],
      descriptions: [
        'At 3 segments of Musical Essence, Heavy Attack becomes Quadruple Downbeat (usable in mid-air close to the ground).',
        'Consumes all Musical Essence to deal Aero DMG, pull in nearby targets, and inflict 1 stack of Aero Erosion.'
      ]
    },
    {
      id: 'roaming-with-the-wind',
      category: 'Intro Skill',
      name: 'Roaming With The Wind',
      actions: [
        { name: 'Skill DMG', level1: '95.12%', level10: '189.11%', concertoGain: 10 }
      ],
      descriptions: [
        'Deals Aero DMG, inflicts 1 stack of Aero Erosion, and restores 1 segment of Musical Essence. Follow up with Basic Attack to cast Basic Attack Stage 3.'
      ]
    },
    {
      id: 'windcalling-tune',
      category: 'Outro Skill',
      name: 'Windcalling Tune',
      actions: [],
      descriptions: [
        'Aero Erosion DMG dealt to targets near the active Resonator is Amplified by 100% for 30s.'
      ]
    },
    {
      id: 'interlude-tune',
      category: 'Inherent Skill',
      name: 'Interlude Tune',
      actions: [],
      descriptions: [
        "Casting Resonance Liberation Singer's Triple Cadenza grants Ciaccona a Shield equal to 100% of her Max HP for 4s. Switching out Ciaccona removes the Shield."
      ]
    },
    {
      id: 'winds-of-rinascita',
      category: 'Inherent Skill',
      name: 'Winds of Rinascita',
      actions: [],
      descriptions: [
        "Increases Heavy Attack - Quadruple Downbeat's DMG by 30%."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'winds-of-rinascita' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'interlude-tune' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "where-wind-sings",
      "name": "Where Wind Sings",
      "descriptions": [
        "Casting Resonance Skill Harmonic Allegro grants Ciaccona immunity to interruption for 3s. Casting Basic Attack increases Ciaccona's ATK by 35% for 10s."
      ]
    },
    {
      "sequence": 2,
      "id": "song-of-the-four-seasons",
      "name": "Song of the Four Seasons",
      "descriptions": [
        "During Resonance Liberation Singer's Triple Cadenza, Resonators in the team gain 40% Aero DMG Bonus."
      ]
    },
    {
      "sequence": 3,
      "id": "starlit-improv",
      "name": "Starlit Improv",
      "descriptions": [
        "Casting Basic Attack Stage 4 additionally grants 1 segment of Musical Essence. Resonance Skill Harmonic Allegro gains 1 more charge."
      ]
    },
    {
      "sequence": 4,
      "id": "toccata-and-fugue",
      "name": "Toccata and Fugue",
      "descriptions": [
        "Ciaccona ignores 45% of the targets' DEF when dealing damage with Heavy Attack Quadruple Downbeat; Ciaccona ignores 45% of the targets' DEF when dealing Resonance Liberation DMG."
      ]
    },
    {
      "sequence": 5,
      "id": "eternal-idyll-to-lasting-summer",
      "name": "Eternal Idyll to Lasting Summer",
      "descriptions": [
        "Gain 40% Resonance Liberation DMG Bonus; DMG taken by Resonators within and around the range of Resonance Liberation Singer's Triple Cadenza is reduced by 30%."
      ]
    },
    {
      "sequence": 6,
      "id": "unending-cadence",
      "name": "Unending Cadence",
      "descriptions": [
        "When in Solo Concert, Ciaccona or Ensemble Sylph deals Aero DMG equal to 220% of Ciaccona's ATK to nearby targets, considered Resonance Liberation DMG."
      ]
    }
  ]
} as const satisfies CharacterReference;
