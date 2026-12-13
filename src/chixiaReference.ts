import type { CharacterReference } from './referenceTypes';

export const chixiaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Chixia/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Chixia, Jinzhou Patroller',
  roles: [
    'Main Damage Dealer',
    'Resonance Skill DMG',
    'Resonance Liberation DMG'
  ],
  recommendedWeaponId: 'static-mist',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 727.0, baseAtk: 24.0, baseDef: 78.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 1890.2, baseAtk: 62.4, baseDef: 199.68 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2375.84, baseAtk: 79.92, baseDef: 250.38 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 3600.47, baseAtk: 120.0, baseDef: 379.08 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4078.47, baseAtk: 138.72, baseDef: 429.78 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 4696.42, baseAtk: 158.64, baseDef: 494.52 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5183.51, baseAtk: 177.12, baseDef: 544.44 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 5794.19, baseAtk: 197.28, baseDef: 608.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 6279.83, baseAtk: 214.56, baseDef: 659.33 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 6893.27, baseAtk: 235.92, baseDef: 723.94 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 7377.6, baseAtk: 247.92, baseDef: 774.52 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 7989.73, baseAtk: 268.0, baseDef: 838.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 8475.24, baseAtk: 280.0, baseDef: 889.08 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 9087.5, baseAtk: 300.0, baseDef: 953.32 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Rage Tacet Core': 3, 'Belle Poppy': 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Rage Tacet Core': 6, 'Belle Poppy': 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Rage Tacet Core': 9, 'Belle Poppy': 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Rage Tacet Core': 12, 'Belle Poppy': 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Rage Tacet Core': 16, 'Belle Poppy': 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Rage Tacet Core': 46,
      'Belle Poppy': 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Thermobaric Bullets (max 60; 70 with Inherent Skill Scorching Magazine): gained from Normal Attack POW POW hits, Intro Skill Grand Entrance, and Resonance Skill Whizzing Fight Spirit.',
    'Resonance Skill: DAKA DAKA!: hold Resonance Skill Whizzing Fight Spirit to continuously fire Thermobaric Bullets (Resonance Skill DMG). Tapping Basic Attack exits DAKA DAKA! with Basic Attack Stage 4—or casts Resonance Skill Boom Boom (Resonance Skill DMG) if at least 30 Thermobaric Bullets have been fired.'
  ],
  modes: [],
  skills: [
    {
      id: 'pow-pow',
      category: 'Basic Attack',
      name: 'POW POW',
      actions: [
        { name: 'Part 1', level1: '33.30%', level10: '66.21%' },
        { name: 'Part 2', level1: '24.30%×2', level10: '48.32%×2' },
        { name: 'Part 3', level1: '16.88%×4', level10: '33.55%×4' },
        { name: 'Part 4', level1: '117.00%', level10: '232.61%' },
        { name: 'Heavy Attack', level1: '18.00%', level10: '35.79%' },
        { name: 'Full Charge Heavy Attack', level1: '40.50%', level10: '80.52%' },
        { name: 'Mid-air Attack', level1: '16.20%', level10: '32.21%', staminaCost: 5 },
        { name: 'Dodge Counter', level1: '171.00%', level10: '339.97%' }
      ],
      descriptions: [
        'Fires up to 4 consecutive shots dealing Fusion DMG and restoring Thermobaric Bullets on hit.',
        'Heavy Attack enters aiming state for a charged Fusion DMG shot.'
      ]
    },
    {
      id: 'whizzing-fight-spirit',
      category: 'Resonance Skill',
      name: 'Whizzing Fight Spirit',
      actions: [
        { name: 'Skill DMG', level1: '16.00%×8', level10: '31.81%×8', cooldownSeconds: 9, concertoGain: 10 }
      ],
      descriptions: [
        'Unleashes a flurry of shots dealing Fusion DMG and restoring Thermobaric Bullets. Has 2 initial charges.'
      ]
    },
    {
      id: 'blazing-flames',
      category: 'Resonance Liberation',
      name: 'Blazing Flames',
      actions: [
        { name: 'Skill DMG', level1: '480.00% + 29.10%×11', level10: '954.29% + 57.84%×11', cooldownSeconds: 20, energyCost: 150, concertoGain: 20 }
      ],
      descriptions: [
        'Fires rapid shots at nearby enemies, dealing Fusion DMG.'
      ]
    },
    {
      id: 'heroic-bullets',
      category: 'Forte Circuit',
      name: 'Heroic Bullets',
      actions: [
        { name: 'Thermobaric Bullets DMG', level1: '10.00%', level10: '19.89%', concertoGain: 0.5, damageClassification: 'Resonance Skill DMG' },
        {
          name: 'Resonance Skill: Boom Boom',
          level1: '220.00%',
          level10: '437.39%',
          concertoGain: 10,
          damageClassification: 'Resonance Skill DMG',
          sourceNotes: ['Labeled "POW POW Damage" in the wiki Forte Circuit table; corresponds to Resonance Skill: Boom Boom.']
        }
      ],
      descriptions: [
        'Hold Resonance Skill to enter DAKA DAKA!, continuously firing Thermobaric Bullets (Resonance Skill DMG; +0.5 Concerto per bullet, +10 Concerto on DAKA DAKA!).',
        'Tapping Basic Attack after firing at least 30 Thermobaric Bullets casts Resonance Skill: Boom Boom (Resonance Skill DMG) and exits DAKA DAKA!.'
      ]
    },
    {
      id: 'grand-entrance',
      category: 'Intro Skill',
      name: 'Grand Entrance',
      actions: [
        { name: 'Skill DMG', level1: '24.75%×2 + 12.38%×4', level10: '49.21%×2 + 24.61%×4', concertoGain: 10 }
      ],
      descriptions: [
        'Fires rapidly with dual pistols dealing Fusion DMG and restoring Thermobaric Bullets.'
      ]
    },
    {
      id: 'leaping-flames',
      category: 'Outro Skill',
      name: 'Leaping Flames',
      actions: [],
      descriptions: [
        "Releases a shock wave surrounding the target, dealing Fusion DMG equal to 530.00% of Chixia's ATK to enemies within range."
      ]
    },
    {
      id: 'scorching-magazine',
      category: 'Inherent Skill',
      name: 'Scorching Magazine',
      actions: [],
      descriptions: [
        'Max Thermobaric Bullets is increased by 10 rounds. Damage of Resonance Skill Boom Boom is increased by 50%.'
      ]
    },
    {
      id: 'numbingly-spicy',
      category: 'Inherent Skill',
      name: 'Numbingly Spicy!',
      actions: [],
      descriptions: [
        'Each Thermobaric Bullet that hits a target during Resonance Skill DAKA DAKA! increases ATK by 1% for 10s, stacking up to 30 times.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'numbingly-spicy' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'scorching-magazine' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "no1-hero-play-fan",
      "name": "No.1 Hero Play Fan",
      "descriptions": [
        "Resonance Skill Boom Boom hits will always be Critical Hits."
      ]
    },
    {
      "sequence": 2,
      "id": "leaping-sparkles",
      "name": "Leaping Sparkles",
      "descriptions": [
        "During Resonance Liberation Blazing Flames, for every 1 target defeated, Chixia recovers 5 Resonance Energy, up to 20 each time."
      ]
    },
    {
      "sequence": 3,
      "id": "eternal-flames",
      "name": "Eternal Flames",
      "descriptions": [
        "Resonance Liberation Blazing Flames deals 40% more DMG to targets whose HP is below 50%."
      ]
    },
    {
      "sequence": 4,
      "id": "heros-ultimate-move",
      "name": "Hero’s Ultimate Move",
      "descriptions": [
        "Resonance Liberation Blazing Flames grants 60 \"Thermobaric BulletsThermobaric BulletsChixia can hold up to 60 Thermobaric Bullets. Inherent Skill Scorching Magazine increases Max Thermobaric Bullets by 10. Chixia obtains Thermobaric Bullets for every Normal Attack POW POW on hit. Chixia obtains Thermobaric Bullets upon casting Intro Skill Grand Entrance and Resonance Skill Whizzing Fight Spirit.\" and immediately resets the Cooldown of Resonance Skill Whizzing Fight Spirit."
      ]
    },
    {
      "sequence": 5,
      "id": "triumphant-explosions",
      "name": "Triumphant Explosions",
      "descriptions": [
        "When the Inherent Skill Numbingly Spicy! reaches max stacks, ATK is additionally increased by 30%."
      ]
    },
    {
      "sequence": 6,
      "id": "easter-egg-performance",
      "name": "Easter Egg Performance",
      "descriptions": [
        "Resonance Skill Boom Boom increases the Basic Attack DMG Bonus of all team members by 25% for 15s."
      ]
    }
  ]
} as const satisfies CharacterReference;
