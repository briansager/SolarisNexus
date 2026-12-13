import type { CharacterReference } from './referenceTypes';

export const changliReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Changli/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Intro Skill (Obedience of Rules) Lv. 1/10 multipliers, Outro Skill, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Changli, Counselor to the Jinzhou Magistrate',
  roles: [
    'Main Damage Dealer',
    'Resonance Skill DMG',
    'Fusion DMG Amplification',
    'Resonance Liberation DMG Amplification'
  ],
  recommendedWeaponId: 'blazing-brilliance',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 831.0, baseAtk: 37.0, baseDef: 90.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2160.6, baseAtk: 96.2, baseDef: 230.4 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2715.71, baseAtk: 123.21, baseDef: 288.9 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4115.53, baseAtk: 185.0, baseDef: 437.4 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4661.91, baseAtk: 213.86, baseDef: 495.9 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5368.26, baseAtk: 244.57, baseDef: 570.6 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5925.03, baseAtk: 273.06, baseDef: 628.2 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6623.07, baseAtk: 304.14, baseDef: 702.0 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7178.18, baseAtk: 330.78, baseDef: 760.77 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7879.38, baseAtk: 363.71, baseDef: 835.31 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8432.99, baseAtk: 382.21, baseDef: 893.67 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9132.69, baseAtk: 413.17, baseDef: 967.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9687.65, baseAtk: 431.67, baseDef: 1025.86 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10387.5, baseAtk: 462.5, baseDef: 1099.98 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'Crude Ring': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Rage Tacet Core': 3, 'Pavo Plum': 4, 'Basic Ring': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Rage Tacet Core': 6, 'Pavo Plum': 8, 'Basic Ring': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Rage Tacet Core': 9, 'Pavo Plum': 12, 'Improved Ring': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Rage Tacet Core': 12, 'Pavo Plum': 16, 'Improved Ring': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Rage Tacet Core': 16, 'Pavo Plum': 20, 'Tailored Ring': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Rage Tacet Core': 46,
      'Pavo Plum': 60,
      'Crude Ring': 4,
      'Basic Ring': 12,
      'Improved Ring': 12,
      'Tailored Ring': 4
    }
  },
  mechanics: [
    'True Sight (12s): entered after Basic Attack Stage 4, Mid-air Attack Stage 4, Resonance Skill True Sight: Capture, or Intro Skill Obedience of Rules. Ground Basic Attack casts True Sight - Conquest; Jump or Mid-air Basic Attack casts True Sight - Charge (both considered Resonance Skill DMG and end True Sight).',
    'Enflamement (max 4 stacks): gained (+1) on hit from True Sight - Conquest or True Sight - Charge, or (+4) from Resonance Liberation Radiance of Fealty.',
    'Heavy Attack: Flaming Sacrifice: at 4 Enflamement stacks, holding Normal Attack consumes all 4 stacks to deal Fusion DMG (considered Resonance Skill DMG) while taking 40% less DMG.',
    "Fiery Feather (10s, from Resonance Liberation): increases Changli's ATK by 25% when casting Heavy Attack Flaming Sacrifice, then ends."
  ],
  modes: [],
  skills: [
    {
      id: 'blazing-enlightment',
      category: 'Basic Attack',
      name: 'Blazing Enlightment',
      actions: [
        { name: 'Basic Attack 1', level1: '14.84%×2', level10: '29.49%×2' },
        { name: 'Basic Attack 2', level1: '17.85%×2', level10: '35.49%×2' },
        { name: 'Basic Attack 3', level1: '18.34%×3', level10: '36.45%×3' },
        { name: 'Basic Attack 4', level1: '25.50% + 14.88%×4', level10: '50.70% + 29.58%×4' },
        { name: 'Mid-air Attack 1', level1: '30.86%', level10: '61.35%', staminaCost: 5 },
        { name: 'Mid-air Attack 2', level1: '25.59%×2', level10: '50.87%×2', staminaCost: 5 },
        { name: 'Mid-air Attack 3', level1: '22.13%×3', level10: '44.00%×3', staminaCost: 5 },
        { name: 'Mid-air Attack 4', level1: '19.13% + 11.16%×4', level10: '38.03% + 22.18%×4', staminaCost: 5 },
        { name: 'Heavy Attack', level1: '14.58%×3 + 18.75%', level10: '28.99%×3 + 37.27%', staminaCost: 25 },
        { name: 'Mid-air Heavy Attack', level1: '62.00%', level10: '123.27%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '41.57%×3', level10: '82.64%×3' }
      ],
      descriptions: [
        'Perform up to 4 consecutive ground or mid-air attacks, dealing Fusion DMG. Stage 4 of either combo enters True Sight for 12s.',
        'Ground Heavy Attack leads into Mid-air Attack 3; Mid-air Heavy Attack (plunging attack) leads into Basic Attack 3.'
      ]
    },
    {
      id: 'tripartite-flames',
      category: 'Resonance Skill',
      name: 'Tripartite Flames',
      actions: [
        { name: 'True Sight: Capture', level1: '41.19%×3 + 82.37%', level10: '81.88%×3 + 163.76%', cooldownSeconds: 12, concertoGain: 14 },
        { name: 'True Sight: Conquest', level1: '29.65%×2 + 41.51% + 47.44%', level10: '58.95%×2 + 82.52% + 94.31%', concertoGain: 7, damageClassification: 'Resonance Skill DMG' },
        { name: 'True Sight: Charge', level1: '36.56% + 54.84%', level10: '72.68% + 109.02%', concertoGain: 6, damageClassification: 'Resonance Skill DMG' }
      ],
      descriptions: [
        'True Sight: Capture holds up to 2 charges (1 charge replenished every 12s). Can be cast in mid-air. Dashes to the enemy, enters True Sight for 12s, and finishes with a plunging attack.',
        'In True Sight, ground Basic Attack casts True Sight: Conquest and Jump/mid-air Basic Attack casts True Sight: Charge (both considered Resonance Skill DMG and end True Sight).'
      ]
    },
    {
      id: 'radiance-of-fealty',
      category: 'Resonance Liberation',
      name: 'Radiance of Fealty',
      actions: [
        { name: 'Skill DMG', level1: '610.00%', level10: '1212.75%', cooldownSeconds: 20, energyCost: 125, concertoGain: 20 }
      ],
      descriptions: [
        'Deals Fusion DMG to nearby targets, grants 4 stacks of Enflamement, and enters Fiery Feather for 10s. Can be cast in mid-air.',
        "Fiery Feather increases Changli's ATK by 25% when casting Heavy Attack Flaming Sacrifice within 10s, then ends."
      ]
    },
    {
      id: 'flaming-sacrifice',
      category: 'Forte Circuit',
      name: 'Flaming Sacrifice',
      actions: [
        { name: 'Heavy Attack: Flaming Sacrifice', level1: '19.74%×5 + 230.30%', level10: '39.25%×5 + 457.85%', concertoGain: 10, damageClassification: 'Resonance Skill DMG' }
      ],
      descriptions: [
        'When holding 4 stacks of Enflamement, casting Heavy Attack consumes all 4 stacks to cast Flaming Sacrifice (considered Resonance Skill DMG) while taking 40% less DMG.'
      ]
    },
    {
      id: 'obedience-of-rules',
      category: 'Intro Skill',
      name: 'Obedience of Rules',
      actions: [{ name: 'Obedience of Rules' }],
      descriptions: [
        'Appears in mid-air, attacks the target, and enters True Sight. Multipliers unresolved from truncated wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'strategy-of-duality',
      category: 'Outro Skill',
      name: 'Strategy of Duality',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'secret-strategist',
      category: 'Inherent Skill',
      name: 'Secret Strategist',
      actions: [],
      descriptions: [
        'When casting Basic Attack: True Sight - Conquest or Basic Attack: True Sight - Charge, each stack of Enflamement increases Fusion DMG Bonus by 5%.'
      ]
    },
    {
      id: 'sweeping-force',
      category: 'Inherent Skill',
      name: 'Sweeping Force',
      actions: [],
      descriptions: [
        "Casting Heavy Attack Flaming Sacrifice or Resonance Liberation Radiance of Fealty grants 20% Fusion DMG Bonus and ignores 15% of the target's DEF when dealing damage."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'sweeping-force' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'secret-strategist' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "hidden-thoughts",
      "name": "Hidden Thoughts",
      "descriptions": [
        "Resonance Skill Tripartite Flames and Heavy Attack Flaming Sacrifice increase Changli's DMG dealt by 10% and resistance to interruption."
      ]
    },
    {
      "sequence": 2,
      "id": "pursuit-of-desires",
      "name": "Pursuit of Desires",
      "descriptions": [
        "EnflamementEnflamementChangli can hold up to 4 stacks of Enflamement. Changli obtains 1 stack of Enflamement for every Basic Attack: True Sight - Conquest on hit. Changli obtains 1 stack of Enflamement for every Basic Attack: True Sight - Charge on hit. Changli obtains 4 stacks of Enflamement for every Resonance Liberation Radiance of Fealty. increases Changli's Crit. Rate by 25% for 8s."
      ]
    },
    {
      "sequence": 3,
      "id": "learned-secrets",
      "name": "Learned Secrets",
      "descriptions": [
        "Resonance Liberation Radiance of Fealty DMG is increased by 80%."
      ]
    },
    {
      "sequence": 4,
      "id": "polished-words",
      "name": "Polished Words",
      "descriptions": [
        "After Intro Skill is cast, all team members' ATK is increased by 20% for 30s."
      ]
    },
    {
      "sequence": 5,
      "id": "sacrificed-gains",
      "name": "Sacrificed Gains",
      "descriptions": [
        "Heavy Attack Flaming Sacrifice's Multiplier is increased by 50% and its DMG dealt is increased by 50%."
      ]
    },
    {
      "sequence": 6,
      "id": "realized-plans",
      "name": "Realized Plans",
      "descriptions": [
        "Resonance Skill Tripartite Flames, Heavy Attack Flaming Sacrifice, and Resonance Liberation Radiance of Fealty ignore an additional 40% of the target's DEF when dealing damage."
      ]
    }
  ]
} as const satisfies CharacterReference;
