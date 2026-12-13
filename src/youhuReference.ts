import type { CharacterReference } from './referenceTypes';

export const youhuReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Youhu/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Basic Attack (Frosty Punches, including Heavy Attack Frostfall, Mid-air Attack, and Dodge Counter) Lv. 1/10 multipliers were not present in the retrieved wiki snippet; no values inferred.',
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Youhu, Antique Appraiser',
  roles: [
    'Support and Healer',
    'Coordinated Attack DMG Amplification',
    'Vibration Strength Reduction',
    'Traction'
  ],
  recommendedWeaponId: 'marcato',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 798.0, baseAtk: 21.0, baseDef: 86.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2074.8, baseAtk: 54.6, baseDef: 220.16 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2607.86, baseAtk: 69.93, baseDef: 276.06 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 3952.1, baseAtk: 105.0, baseDef: 417.96 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4476.78, baseAtk: 121.38, baseDef: 473.86 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5155.08, baseAtk: 138.81, baseDef: 545.24 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5689.74, baseAtk: 154.98, baseDef: 600.28 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6360.06, baseAtk: 172.62, baseDef: 670.8 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 6893.12, baseAtk: 187.74, baseDef: 726.96 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7566.48, baseAtk: 206.43, baseDef: 798.19 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8098.1, baseAtk: 216.93, baseDef: 853.95 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 8770.02, baseAtk: 234.5, baseDef: 924.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9302.94, baseAtk: 245.0, baseDef: 980.27 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 9975.0, baseAtk: 262.5, baseDef: 1051.09 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'Crude Ring': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Topological Confinement': 3, 'Violet Coral': 4, 'Basic Ring': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Topological Confinement': 6, 'Violet Coral': 8, 'Basic Ring': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Topological Confinement': 9, 'Violet Coral': 12, 'Improved Ring': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Topological Confinement': 12, 'Violet Coral': 16, 'Improved Ring': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Topological Confinement': 16, 'Violet Coral': 20, 'Tailored Ring': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Topological Confinement': 46,
      'Violet Coral': 60,
      'Crude Ring': 4,
      'Basic Ring': 12,
      'Improved Ring': 12,
      'Tailored Ring': 4
    }
  },
  mechanics: [
    'Lucky Draw & Antiques (max 1 active): obtained via Resonance Skill Scroll Divination, Intro Skill Scroll of Wonders, Heavy Attack Frostfall, Dodge Counter, or Resonance Liberation Fortune\'s Favor (allows choosing a specific Antique).',
    'Antique Appraisal & Auspices (max 4): pressing Basic Attack while holding an Antique casts the matching Antique Appraisal (+10 Concerto Energy) and grants its Auspice—Chime (Vibration Strength reduction), Ruyi (higher DMG multiplier), Ding (stance break), or Mask (pull-in).',
    'Poetic Essence (4 Auspices): hold Normal Attack to consume all 4 Auspices, dealing Resonance Skill DMG and healing nearby party members with bonus effects by combination—Free Verse (4 different: extra Vibration Strength reduction), Antithesis (1 pair: +70% DMG), Double Pun (2 pairs: bonus team heal), Triplet (3 identical: +175% DMG), Perfect Rhyme (4 identical: triggers Free Verse + Double Pun + Triplet).'
  ],
  modes: [],
  skills: [
    {
      id: 'frosty-punches',
      category: 'Basic Attack',
      name: 'Frosty Punches',
      actions: [
        { name: 'Heavy Attack - Frostfall' }
      ],
      descriptions: [
        'Hold Normal Attack to charge Forte Gauge; when full, release to cast Heavy Attack Frostfall and obtain 1 random Antique. Exact multipliers were omitted from the retrieved wiki snippet; see provenance.unresolved.'
      ]
    },
    {
      id: 'scroll-divination',
      category: 'Resonance Skill',
      name: 'Scroll Divination',
      actions: [
        { name: 'Skill DMG', level1: '78.70%', level10: '156.46%', cooldownSeconds: 15, concertoGain: 10 },
        { name: 'Scroll Divination Healing', level1: '1041 + 39.00% ATK', level10: '1767 + 81.90% ATK' },
        { name: 'Antique Appraisal - Chime', level1: '20.65% + 25.07%×3 + 51.62%', level10: '41.05% + 49.85%×3 + 102.62%', concertoGain: 10 },
        { name: 'Antique Appraisal - Ruyi', level1: '68.91% + 84.23%', level10: '137.00% + 167.45%', concertoGain: 10 },
        { name: 'Antique Appraisal - Ding', level1: '14.38%×6 + 57.49%', level10: '28.57%×6 + 114.28%', concertoGain: 10 },
        { name: 'Antique Appraisal - Mask', level1: '5.77%×9 + 22.23%', level10: '11.46%×9 + 44.20%', concertoGain: 10 }
      ],
      descriptions: [
        'Smashes her scroll down dealing Glacio DMG, healing all nearby party members, and performing Lucky Draw once to obtain a random Antique.',
        'With an Antique, the next Basic Attack triggers Antique Appraisal (Chime: Vibration Strength reduction; Ruyi: high DMG; Ding: stance break; Mask: pull-in) and grants the corresponding Auspice.'
      ]
    },
    {
      id: 'fortunes-favor',
      category: 'Resonance Liberation',
      name: "Fortune's Favor",
      actions: [
        { name: 'Skill DMG', level1: '164.58%', level10: '327.19%', cooldownSeconds: 25, energyCost: 100, concertoGain: 20 }
      ],
      descriptions: [
        'Hurls her scroll to cause a Glacio DMG blast and displays 4 buttons to select a specific Antique (or grants a random Antique if none is chosen).'
      ]
    },
    {
      id: 'poetic-essence',
      category: 'Forte Circuit',
      name: 'Poetic Essence',
      actions: [
        { name: 'Poetic Essence Skill DMG', level1: '18.72%×10', level10: '37.21%×10', concertoGain: 20, damageClassification: 'Resonance Skill DMG' },
        { name: 'Poetic Essence Healing', level1: '1180 + 44.20% ATK', level10: '2002 + 92.82% ATK' },
        { name: 'Double Pun Bonus Healing', level1: '694 + 26.00% ATK', level10: '1178 + 54.60% ATK' }
      ],
      descriptions: [
        'At 4 Auspices, hold Normal Attack to consume all Auspices, dealing Glacio DMG (considered Resonance Skill DMG) and healing all nearby party members.',
        'Grants bonus effects based on Auspice combination: Free Verse (Vibration Strength reduction), Antithesis (+70% DMG), Double Pun (bonus team heal), Triplet (+175% DMG), or Perfect Rhyme (Free Verse + Double Pun + Triplet).'
      ]
    },
    {
      id: 'scroll-of-wonders',
      category: 'Intro Skill',
      name: 'Scroll of Wonders',
      actions: [
        { name: 'Skill DMG', level1: '45.00% + 55.00%', level10: '89.47% + 109.35%', concertoGain: 10 }
      ],
      descriptions: [
        'Tosses out the scroll dealing Glacio DMG and performs Lucky Draw once.'
      ]
    },
    {
      id: 'timeless-classics',
      category: 'Outro Skill',
      name: 'Timeless Classics',
      actions: [],
      descriptions: [
        'The incoming Resonator has their Coordinated Attack DMG Amplified by 100% for 28s.'
      ]
    },
    {
      id: 'treasured-piece',
      category: 'Inherent Skill',
      name: 'Treasured Piece',
      actions: [],
      descriptions: [
        'Restores HP for all nearby party members based on 30% of the healing provided by Resonance Skill Scroll Divination when Antique Appraisal is cast.'
      ]
    },
    {
      id: 'rare-find',
      category: 'Inherent Skill',
      name: 'Rare Find',
      actions: [],
      descriptions: [
        'Gain 15% Glacio DMG Bonus for 14s upon casting Intro Skill Scroll of Wonders.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'rare-find' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'treasured-piece' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "waterside-respite",
      "name": "Waterside Respite",
      "descriptions": [
        "Youhu has a 10% chance to gain immunity to damage and interruption after casting Lucky DrawLucky DrawYouhu obtains a random Antique after the Lucky Draw. With an Antique, her next Basic Attack will activate the corresponding Antique Appraisal. Only one Antique can exist at a time, and the newly drawn Antique will replace the existing one.. This effect lasts for 5s or until she is switched out."
      ]
    },
    {
      "sequence": 2,
      "id": "sunroom-siesta",
      "name": "Sunroom Siesta",
      "descriptions": [
        "The DMG bonus of Antithesis, Triplet, and Perfect Rhyme on Poetic Essence is doubled."
      ]
    },
    {
      "sequence": 3,
      "id": "restless-sleep",
      "name": "Restless Sleep",
      "descriptions": [
        "Youhu's ATK is increased by 20%."
      ]
    },
    {
      "sequence": 4,
      "id": "frosted-lullaby",
      "name": "Frosted Lullaby",
      "descriptions": [
        "Every time Resonance Skill Scroll Divination is cast, there is a 20% chance that the skill will not enter Cooldown."
      ]
    },
    {
      "sequence": 5,
      "id": "dreamland-meander",
      "name": "Dreamland Meander",
      "descriptions": [
        "When Intro Skill Scroll of Wonders is cast, Youhu's Crit. Rate is increased by 15% for 14s."
      ]
    },
    {
      "sequence": 6,
      "id": "slumber-evermore",
      "name": "Slumber Evermore",
      "descriptions": [
        "When casting Resonance Skill Antique Appraisal, gain 1 stack of Sky Blue, stackable up to 4 times, lasting for 7s. Each stack increases Youhu's Crit. DMG by 15%."
      ]
    }
  ]
} as const satisfies CharacterReference;
