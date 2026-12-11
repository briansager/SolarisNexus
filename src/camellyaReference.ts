import type { CharacterReference } from './referenceTypes';

export const camellyaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Camellya/Combat, Bloom For You Thousand Times Over, Roots Set Deep In Eternity)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1, S3, S4, and S5 exact descriptions were truncated on wiki fetch; no values inferred.',
      'S6 (Bloom For You Thousand Times Over) partial text verified (Perennial 25s CD, Budding Mode + Sweet Dream bonus DMG Multiplier increased to 250%, interruption immunity); verify full S6 clauses and Perennial multiplier on wiki.'
    ]
  },
  title: 'Camellya, Bloom Bearer of the Black Shores',
  roles: [
    'Main Damage Dealer',
    'Basic Attack DMG'
  ],
  recommendedWeaponId: 'red-spring',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 826.0, baseAtk: 36.0, baseDef: 95.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2147.6, baseAtk: 93.6, baseDef: 243.2 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2699.37, baseAtk: 119.88, baseDef: 304.95 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4090.77, baseAtk: 180.0, baseDef: 461.7 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4633.86, baseAtk: 208.08, baseDef: 523.45 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5335.96, baseAtk: 237.96, baseDef: 602.3 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5889.38, baseAtk: 265.68, baseDef: 663.1 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6583.22, baseAtk: 295.92, baseDef: 741.0 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7134.99, baseAtk: 321.84, baseDef: 803.04 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7831.97, baseAtk: 353.88, baseDef: 881.72 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8382.25, baseAtk: 371.88, baseDef: 943.32 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9077.74, baseAtk: 402.0, baseDef: 1021.25 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9629.36, baseAtk: 420.0, baseDef: 1082.85 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10325.0, baseAtk: 450.0, baseDef: 1161.09 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Topological Confinement': 3, Nova: 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Topological Confinement': 6, Nova: 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Topological Confinement': 9, Nova: 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Topological Confinement': 12, Nova: 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Topological Confinement': 16, Nova: 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Topological Confinement': 46,
      Nova: 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Blossom Mode: entered by casting Resonance Skill Crimson Blossom. Replaces Basic Attack with Vining Waltz, Dodge Counter with Atonement, Jump with Vining Ronde, and Resonance Skill with Floral Ravage (all considered Basic Attack DMG).',
    'Crimson Pistils & Crimson Buds: consuming 10 Crimson Pistils recovers 4 Concerto Energy and grants 1 Crimson Bud (15s, max 10 stacks).',
    'Ephemeral & Budding Mode: at full Concerto Energy (25s CD), consumes 70 Concerto Energy and all Crimson Buds to enter Budding Mode (15s), boosting Sweet Dream DMG Multiplier by 50% (+5% per Crimson Bud consumed, up to +50%).'
  ],
  modes: [],
  skills: [
    {
      id: 'burgeoning',
      category: 'Basic Attack',
      name: 'Burgeoning',
      actions: [
        { name: 'Basic Attack 1', level1: '31.45%', level10: '62.53%' },
        { name: 'Basic Attack 2', level1: '23.38%×2', level10: '46.48%×2' },
        { name: 'Basic Attack 3', level1: '25.50%×3', level10: '50.70%×3' },
        { name: 'Basic Attack 4', level1: '12.42%×20', level10: '24.70%×20' },
        { name: 'Basic Attack 5', level1: '24.23%×4', level10: '48.17%×4' },
        { name: 'Heavy Attack - Pruning', level1: '44.33%×3', level10: '88.14%×3', staminaCost: 25, damageClassification: 'Basic Attack DMG' },
        { name: 'Mid-air Attack', level1: '33.00%×2', level10: '65.61%×2', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '50.00%×3', level10: '99.40%×3' }
      ],
      descriptions: [
        'Perform up to 5 consecutive Havoc DMG attacks. Hold Normal Attack after Stage 3 or Heavy Attack Pruning to continuously strike.',
        'Basic Attack Stage 4 automatically follows into Stage 5.'
      ]
    },
    {
      id: 'valse-of-bloom-and-blight',
      category: 'Resonance Skill',
      name: 'Valse of Bloom and Blight',
      actions: [
        { name: 'Crimson Blossom', level1: '57.15%×2', level10: '113.62%×2', cooldownSeconds: 4, concertoGain: 7, damageClassification: 'Basic Attack DMG' },
        { name: 'Vining Waltz 1', level1: '48.45%', level10: '96.33%', staminaCost: 5, damageClassification: 'Basic Attack DMG' },
        { name: 'Vining Waltz 2', level1: '22.95%×2', level10: '45.63%×2', staminaCost: 5, damageClassification: 'Basic Attack DMG' },
        { name: 'Vining Waltz 3', level1: '11.04%×6', level10: '21.95%×6', staminaCost: 5, damageClassification: 'Basic Attack DMG' },
        { name: 'Blazing Waltz', level1: '11.04%×19', level10: '21.95%×19', staminaCost: 5, damageClassification: 'Basic Attack DMG' },
        { name: 'Vining Waltz 4', level1: '34.00%×3', level10: '67.59%×3', staminaCost: 5, damageClassification: 'Basic Attack DMG' },
        { name: 'Floral Ravage', level1: '26.46%×5', level10: '52.61%×5', cooldownSeconds: 4, concertoGain: 7, damageClassification: 'Basic Attack DMG' },
        { name: 'Vining Ronde', level1: '26.64%×3', level10: '52.95%×3', staminaCost: 5, damageClassification: 'Basic Attack DMG' },
        { name: 'Atonement (Dodge Counter)', level1: '57.00%×2', level10: '113.33%×2', damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Crimson Blossom deals Havoc DMG (Basic Attack DMG) and enters Blossom Mode. Can be cast in mid-air.',
        'Staying suspended on vines in Blossom Mode consumes 5 STA/s. Casting Floral Ravage or Vining Ronde ends Blossom Mode.'
      ]
    },
    {
      id: 'fervor-efflorescent',
      category: 'Resonance Liberation',
      name: 'Fervor Efflorescent',
      actions: [
        { name: 'Skill DMG', level1: '605.00%', level10: '1202.81%', cooldownSeconds: 25, energyCost: 125, concertoGain: 20 }
      ],
      descriptions: [
        'Attacks the target dealing Havoc DMG. Can be performed in mid-air.'
      ]
    },
    {
      id: 'vegetative-universe',
      category: 'Forte Circuit',
      name: 'Vegetative Universe',
      actions: [
        { name: 'Ephemeral', level1: '635.00%', level10: '1262.45%', cooldownSeconds: 25, damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Consuming 10 Crimson Pistils recovers 4 Concerto Energy and grants 1 Crimson Bud (15s, max 10 stacks).',
        'Ephemeral: at full Concerto Energy, consumes 70 Concerto Energy and all Crimson Buds to deal Havoc DMG (Basic Attack DMG) and enter Budding Mode for 15s.',
        'Budding Mode (Sweet Dream): increases DMG Multiplier of Basic/Blossom attacks by 50%, plus 5% per Crimson Bud consumed (up to +50%).'
      ]
    },
    {
      id: 'everblooming',
      category: 'Intro Skill',
      name: 'Everblooming',
      actions: [
        { name: 'Skill DMG', level1: '100.00%', level10: '198.81%', concertoGain: 10 }
      ],
      descriptions: [
        'Attacks the target dealing Havoc DMG.'
      ]
    },
    {
      id: 'twining',
      category: 'Outro Skill',
      name: 'Twining',
      actions: [],
      descriptions: [
        "Deals Havoc DMG equal to 329.24% of Camellya's ATK.",
        "After activating Forte Circuit's Ephemeral, the next Outro Skill Twining deals additional Havoc DMG equal to 459.02% of Camellya's ATK."
      ]
    },
    {
      id: 'seedbed',
      category: 'Inherent Skill',
      name: 'Seedbed',
      actions: [],
      descriptions: [
        'Gain 15% Havoc DMG Bonus. DMG dealt by Heavy Attack Pruning is now considered Basic Attack DMG.'
      ]
    },
    {
      id: 'epiphyte',
      category: 'Inherent Skill',
      name: 'Epiphyte',
      actions: [],
      descriptions: [
        'Gain 15% Basic Attack DMG Bonus. Gain increased resistance to interruption when casting Basic Attack, Vining Waltz, and Blazing Waltz.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'epiphyte' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'seedbed' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      sequence: 1,
      id: 'somewhere-no-one-travelled',
      name: 'Somewhere No One Travelled',
      descriptions: ['Description unresolved from truncated wiki fetch.'],
      unresolved: ['Verify S1 text on Camellya/Combat.']
    },
    {
      sequence: 2,
      id: 'calling-upon-the-silent-rose',
      name: 'Calling Upon the Silent Rose',
      descriptions: ['The DMG Multiplier of Resonance Skill Ephemeral is increased by 120%.']
    },
    {
      sequence: 3,
      id: 'a-bud-adorned-by-thorns',
      name: 'A Bud Adorned by Thorns',
      descriptions: ['Description unresolved from truncated wiki fetch.'],
      unresolved: ['Verify S3 text on Camellya/Combat.']
    },
    {
      sequence: 4,
      id: 'roots-set-deep-in-eternity',
      name: 'Roots Set Deep In Eternity',
      descriptions: ['Description unresolved from truncated wiki fetch.'],
      unresolved: ['Verify S4 text on Camellya/Combat.']
    },
    {
      sequence: 5,
      id: 'infinity-held-in-your-palm',
      name: 'Infinity Held in Your Palm',
      descriptions: ['Description unresolved from truncated wiki fetch.'],
      unresolved: ['Verify S5 text on Camellya/Combat.']
    },
    {
      sequence: 6,
      id: 'bloom-for-you-thousand-times-over',
      name: 'Bloom For You Thousand Times Over',
      descriptions: [
        'Unlocks Perennial (can be cast once every 25s).',
        "Camellya enters Budding Mode after casting Perennial and removes all Crimson Buds. The bonus DMG Multiplier granted by Forte Circuit's Sweet Dream is increased to 250%.",
        'Immune to interruptions when casting Perennial.'
      ],
      unresolved: ['Verify full S6 clauses and Perennial multiplier on Camellya/Combat.']
    }
  ]
} as const satisfies CharacterReference;
