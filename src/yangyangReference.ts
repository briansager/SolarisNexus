import type { CharacterReference } from './referenceTypes';

export const yangyangReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Yangyang/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Yangyang, Outrider of the Midnight Rangers',
  roles: [
    'Sub-DPS / Support',
    'Resonance Energy Regeneration',
    'Traction'
  ],
  recommendedWeaponId: 'emerald-of-genesis',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 816.0, baseAtk: 20.0, baseDef: 90.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2121.6, baseAtk: 52.0, baseDef: 230.4 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2666.69, baseAtk: 66.6, baseDef: 288.9 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4041.24, baseAtk: 100.0, baseDef: 437.4 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4577.76, baseAtk: 115.6, baseDef: 495.9 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5271.36, baseAtk: 132.2, baseDef: 570.6 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5818.08, baseAtk: 147.6, baseDef: 628.2 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6503.52, baseAtk: 164.4, baseDef: 702.0 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7048.61, baseAtk: 178.8, baseDef: 760.77 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7737.15, baseAtk: 196.6, baseDef: 835.31 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8280.77, baseAtk: 206.6, baseDef: 893.67 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 8967.84, baseAtk: 223.33, baseDef: 967.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9512.78, baseAtk: 233.33, baseDef: 1025.86 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10200.0, baseAtk: 250.0, baseDef: 1099.98 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'Crude Ring': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Roaring Rock Fist': 3, 'Wintry Bell': 4, 'Basic Ring': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Roaring Rock Fist': 6, 'Wintry Bell': 8, 'Basic Ring': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Roaring Rock Fist': 9, 'Wintry Bell': 12, 'Improved Ring': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Roaring Rock Fist': 12, 'Wintry Bell': 16, 'Improved Ring': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Roaring Rock Fist': 16, 'Wintry Bell': 20, 'Tailored Ring': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Roaring Rock Fist': 46,
      'Wintry Bell': 60,
      'Crude Ring': 4,
      'Basic Ring': 12,
      'Improved Ring': 12,
      'Tailored Ring': 4
    }
  },
  mechanics: [
    'Melody (max 3): gained (+1) on Basic Attack Stage 4 hit, Heavy Attack: Zephyr Song hit, Resonance Skill Zephyr Domain hit, or casting Intro Skill Cerulean Song.',
    'Heavy Attack: Stormy Strike & Mid-air Attack: Feather Release: at 3 Melodies, follow Heavy Attack with Stormy Strike or cast Basic Attack in mid-air to consume all Melodies for Feather Release (dives and sheathes sword for Aero DMG considered Basic Attack DMG, +30 Concerto Energy).',
    'Energy Battery (Outro): Whispering Breeze restores 4 Resonance Energy per second for 5s (20 total) to the incoming Resonator.'
  ],
  modes: [],
  skills: [
    {
      id: 'feather-as-blade',
      category: 'Basic Attack',
      name: 'Feather as Blade',
      actions: [
        { name: 'Part 1', level1: '22.50%', level10: '44.73%' },
        { name: 'Part 2', level1: '30.00%', level10: '59.64%' },
        { name: 'Part 3', level1: '23.55%×2', level10: '46.81%×2' },
        { name: 'Part 4', level1: '29.86%×2 + 39.81%', level10: '59.36%×2 + 79.14%' },
        { name: 'Heavy Attack', level1: '10.00%×3', level10: '19.88%×3', staminaCost: 25 },
        { name: 'Heavy Attack: Zephyr Song', level1: '53.62%', level10: '106.61%' },
        { name: 'Mid-air Attack', level1: '46.50%', level10: '92.44%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '43.80%×2', level10: '87.07%×2' }
      ],
      descriptions: [
        'Perform up to 4 consecutive attacks dealing Aero DMG (Stage 4 restores 1 Melody on hit).',
        'Press Basic Attack after Heavy Attack or Dodge Counter to cast Heavy Attack: Zephyr Song (restores 1 Melody on hit).'
      ]
    },
    {
      id: 'zephyr-domain',
      category: 'Resonance Skill',
      name: 'Zephyr Domain',
      actions: [
        { name: 'Skill DMG', level1: '17.37%×4 + 104.22%', level10: '34.53%×4 + 207.19%', cooldownSeconds: 10, concertoGain: 15 }
      ],
      descriptions: [
        'Creates a whirling wind vortex that gathers nearby enemies to the center, dealing Aero DMG and restoring 1 Melody on hit.'
      ]
    },
    {
      id: 'wind-spirals',
      category: 'Resonance Liberation',
      name: 'Wind Spirals',
      actions: [
        { name: 'Skill DMG', level1: '23.43%×12 + 187.46%', level10: '46.58%×12 + 372.70%', cooldownSeconds: 16, energyCost: 100, concertoGain: 20 }
      ],
      descriptions: [
        'Conjures a cyclone that gathers nearby enemies and deals Aero DMG.'
      ]
    },
    {
      id: 'echoing-feathers',
      category: 'Forte Circuit',
      name: 'Echoing Feathers',
      actions: [
        { name: 'Heavy Attack: Stormy Strike', level1: '19.12%×2', level10: '38.02%×2' },
        { name: 'Mid-air Attack: Feather Release', level1: '10.93%×5 + 63.78%×2', level10: '21.73%×5 + 126.81%×2', concertoGain: 30, damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Heavy Attack: Stormy Strike: at 3 Melodies, can be cast after Heavy Attack to deal Aero DMG.',
        'Mid-air Attack: Feather Release: at 3 Melodies, casting Basic Attack in mid-air consumes all Melodies to strike, dive, and sheathe on landing for Aero DMG (considered Basic Attack DMG).'
      ]
    },
    {
      id: 'cerulean-song',
      category: 'Intro Skill',
      name: 'Cerulean Song',
      actions: [
        { name: 'Skill DMG', level1: '40.00%×2', level10: '79.52%×2', concertoGain: 10 }
      ],
      descriptions: [
        'Sends the target into the air dealing Aero DMG and grants 1 Melody.'
      ]
    },
    {
      id: 'whispering-breeze',
      category: 'Outro Skill',
      name: 'Whispering Breeze',
      actions: [],
      descriptions: [
        'Restores 4 Resonance Energy per second for 5s for the incoming Resonator.'
      ]
    },
    {
      id: 'compassion',
      category: 'Inherent Skill',
      name: 'Compassion',
      actions: [],
      descriptions: [
        'Yangyang recovers 30 STA after casting Mid-air Attack: Feather Release.'
      ]
    },
    {
      id: 'lazuline-mercy',
      category: 'Inherent Skill',
      name: 'Lazuline Mercy',
      actions: [],
      descriptions: [
        "Yangyang's Aero DMG Bonus is increased by 8% for 8s after casting Intro Skill Cerulean Song."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'lazuline-mercy' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'compassion' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "sapphire-skies-soaring-sparrows",
      "name": "Sapphire Skies, Soaring Sparrows",
      "descriptions": [
        "Intro Skill Cerulean Song increases Yangyang's Aero DMG Bonus by an additional 15% for 8s."
      ]
    },
    {
      "sequence": 2,
      "id": "nesting-twigs-in-beaks-they-harrow",
      "name": "Nesting Twigs, in Beaks They Harrow",
      "descriptions": [
        "Heavy Attack recovers an additional 10 Resonance Energy for Yangyang when it hits a target, which can be triggered 1 time every 20 seconds."
      ]
    },
    {
      "sequence": 3,
      "id": "nature-sings-in-symphony",
      "name": "Nature Sings in Symphony",
      "descriptions": [
        "Resonance Skill DMG Bonus is increased by 40%. The Wind Field's pulling effect on surrounding targets is enhanced, and the pulling range is expanded by 33%."
      ]
    },
    {
      "sequence": 4,
      "id": "close-your-eyes-and-listen-in",
      "name": "Close Your Eyes and Listen in",
      "descriptions": [
        "Mid-Air Attack Feather Release's damage is increased by 95%."
      ]
    },
    {
      "sequence": 5,
      "id": "winds-whisper-in-harmony",
      "name": "Winds Whisper in Harmony",
      "descriptions": [
        "Resonance Liberation Wind Spirals's damage is increased by 85%."
      ]
    },
    {
      "sequence": 6,
      "id": "a-tribute-to-lifes-sweet-hymn",
      "name": "A Tribute to Life's Sweet Hymn",
      "descriptions": [
        "After casting Mid-Air Attack Feather Release, the ATK of all team members is increased by 20% for 20s."
      ]
    }
  ]
} as const satisfies CharacterReference;
