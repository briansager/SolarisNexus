import type { CharacterReference } from './referenceTypes';

export const aaltoReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Aalto/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Aalto, Information Broker of the Black Shores',
  roles: [
    'Sub-DPS / Support',
    'Aero DMG Amplification'
  ],
  recommendedWeaponId: 'static-mist',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 788.0, baseAtk: 21.0, baseDef: 88.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2048.8, baseAtk: 54.6, baseDef: 225.28 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2575.18, baseAtk: 69.93, baseDef: 282.48 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 3902.57, baseAtk: 105.0, baseDef: 427.68 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4420.68, baseAtk: 121.38, baseDef: 484.88 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5090.48, baseAtk: 138.81, baseDef: 557.92 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5618.44, baseAtk: 154.98, baseDef: 614.24 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6280.36, baseAtk: 172.62, baseDef: 686.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 6806.74, baseAtk: 187.74, baseDef: 743.86 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7471.66, baseAtk: 206.43, baseDef: 816.75 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 7996.62, baseAtk: 216.93, baseDef: 873.81 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 8660.12, baseAtk: 234.5, baseDef: 946.0 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9186.36, baseAtk: 245.0, baseDef: 1003.06 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 9850.0, baseAtk: 262.5, baseDef: 1075.54 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Howler Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Roaring Rock Fist': 3, 'Wintry Bell': 4, 'MF Howler Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Roaring Rock Fist': 6, 'Wintry Bell': 8, 'MF Howler Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Roaring Rock Fist': 9, 'Wintry Bell': 12, 'HF Howler Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Roaring Rock Fist': 12, 'Wintry Bell': 16, 'HF Howler Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Roaring Rock Fist': 16, 'Wintry Bell': 20, 'FF Howler Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Roaring Rock Fist': 46,
      'Wintry Bell': 60,
      'LF Howler Core': 4,
      'MF Howler Core': 12,
      'HF Howler Core': 12,
      'FF Howler Core': 4
    }
  },
  mechanics: [
    'Mist & Mist Drops (max 6): Basic Attack Stage 4 spreads Mist forward (1.5s) and Resonance Skill Shift Trick casts Mist alongside a taunting Mist Avatar. When Basic Attack or Mid-air Attack passes through Mist and hits a target, Aalto recovers 1 Mist Drop.',
    'Mistcloak Dash: passing through Mist or Gate of Quandary enters Mistcloak Dash (+40% movement speed), continuously consuming Mist Drops to generate 1 Mist Bullet per Mist Drop consumed.',
    'Gate of Quandary (10s, from Resonance Liberation): bullets passing through the Gate of Quandary gain +10% ATK.'
  ],
  modes: [],
  skills: [
    {
      id: 'half-truths',
      category: 'Basic Attack',
      name: 'Half Truths',
      actions: [
        { name: 'Part 1', level1: '16.00%', level10: '31.81%' },
        { name: 'Part 2', level1: '26.67%', level10: '53.02%' },
        { name: 'Part 3', level1: '24.00%×2', level10: '47.72%×2' },
        { name: 'Part 4', level1: '25.34%×2', level10: '50.37%×2' },
        { name: 'Part 5', level1: '90.40%', level10: '179.73%' },
        { name: 'Aimed Shot', level1: '18.00%', level10: '35.79%' },
        { name: 'Fully Charged Aimed Shot', level1: '40.50%', level10: '80.52%' },
        { name: 'Mid-air Attack', level1: '30.00%', level10: '59.65%', staminaCost: 5 },
        { name: 'Dodge Counter', level1: '107.70%', level10: '214.12%' }
      ],
      descriptions: [
        'Fires up to 5 consecutive shots dealing Aero DMG. Basic Attack Stage 4 spreads Mist forward for 1.5s.',
        'Heavy Attack enters aiming state for a charged Aero DMG shot.'
      ]
    },
    {
      id: 'shift-trick',
      category: 'Resonance Skill',
      name: 'Shift Trick',
      actions: [
        { name: 'Mist Missile DMG', level1: '30.00%', level10: '59.65%', cooldownSeconds: 10, concertoGain: 15, damageClassification: 'Resonance Skill DMG' }
      ],
      descriptions: [
        "Casts Mist and summons 1 Mist Avatar (inherits 100% of Aalto's HP, lasts 8s) to taunt surrounding targets and generate 6 Mist Bullets dealing Aero DMG (considered Resonance Skill DMG)."
      ]
    },
    {
      id: 'flower-in-the-mist',
      category: 'Resonance Liberation',
      name: 'Flower in the Mist',
      actions: [
        { name: 'Skill DMG', level1: '200.00%', level10: '397.62%', cooldownSeconds: 20, energyCost: 150, concertoGain: 20 }
      ],
      descriptions: [
        'Generates a Gate of Quandary in front for 10s, dealing Aero DMG. Bullets passing through the Gate of Quandary gain +10% ATK.'
      ]
    },
    {
      id: 'misty-cover',
      category: 'Forte Circuit',
      name: 'Misty Cover',
      actions: [
        { name: 'Mist Missile DMG', level1: '30.00%', level10: '59.65%' }
      ],
      descriptions: [
        'Passing through Mist or Gate of Quandary enters Mistcloak Dash (+40% movement speed), continuously consuming Mist Drops (max 6) to generate 1 Mist Bullet per Mist Drop consumed.'
      ]
    },
    {
      id: 'feint-shot',
      category: 'Intro Skill',
      name: 'Feint Shot',
      actions: [
        { name: 'Skill DMG', level1: '33.34%×3', level10: '66.27%×3', concertoGain: 10 }
      ],
      descriptions: [
        'Appears out of thin air to perform rapid continuous shooting, dealing Aero DMG.'
      ]
    },
    {
      id: 'dissolving-mist',
      category: 'Outro Skill',
      name: 'Dissolving Mist',
      actions: [],
      descriptions: [
        'The incoming Resonator has their Aero DMG Amplified by 23% for 14s or until they are switched out.'
      ]
    },
    {
      id: 'perfect-performance',
      category: 'Inherent Skill',
      name: 'Perfect Performance',
      actions: [],
      descriptions: [
        "Aalto's Heavy Attack will always critically hit, triggered once every 30s."
      ]
    },
    {
      id: 'mid-game-break',
      category: 'Inherent Skill',
      name: 'Mid-game Break',
      actions: [],
      descriptions: [
        'Aalto continuously recovers STA while in the Forte Circuit Mistcloak Dash state.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'mid-game-break' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'perfect-performance' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "tricksters-opening-show",
      "name": "Trickster's Opening Show",
      "descriptions": [
        "The cooldown of Resonance Skill Shift Trick is reduced by 4s."
      ]
    },
    {
      "sequence": 2,
      "id": "mistweavers-debut",
      "name": "Mistweaver's Debut",
      "descriptions": [
        "\"Mist Avatar\" inherits 100% more HP from Aalto. When Aalto attacks targets taunted by the \"Mist Avatar(s)\", his ATK is increased by 15%."
      ]
    },
    {
      "sequence": 3,
      "id": "hazey-transition",
      "name": "Hazey Transition",
      "descriptions": [
        "When Aalto's Basic Attack or Mid-air Attack passes through the MistMist- When Aalto passes through Mist or Gate of Quandary, he enters the Mistcloak Dash. - When Basic Attack or Mid-air Attack passes through Mist and hits the target, 1 Mist Drop is recovered., 2 more bullets will be generated, dealing 50% of the DMG of Basic Attack or Mid-air Attack."
      ]
    },
    {
      "sequence": 4,
      "id": "blake-bloom-for-finale",
      "name": "Blake Bloom for Finale",
      "descriptions": [
        "The damage of Resonance Skill Mist Bullets is increased by 30%; Aalto receives 30% less DMG in his Forte Circuit Mistcloak Dash state."
      ]
    },
    {
      "sequence": 5,
      "id": "applause-of-the-lost",
      "name": "Applause of the Lost",
      "descriptions": [
        "In the Forte Circuit Mistcloak Dash state, Aalto's Aero DMG Bonus is increased by 25% for 6s."
      ]
    },
    {
      "sequence": 6,
      "id": "brokers-secrets",
      "name": "Broker's Secrets",
      "descriptions": [
        "Resonance Liberation Flower in the Mist now additionally increases Crit. Rate by 8%. When Aalto's Heavy Attack passes through the Gate of QuandaryGate of QuandaryWhen Aalto passes through Mist or Gate of Quandary, he enters the Mistcloak Dash., the damage dealt is additionally increased by 50%."
      ]
    }
  ]
} as const satisfies CharacterReference;
