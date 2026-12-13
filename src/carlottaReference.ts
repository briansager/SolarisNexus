import type { CharacterReference } from './referenceTypes';

export const carlottaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Carlotta/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Forte Circuit Heavy Attack - Imminent Oblivion Lv. 1/10 multipliers, Intro Skill (Wintertime Aria) Lv. 1/10 multipliers, Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Carlotta, Second Daughter of the Montelli Family',
  roles: [
    'Main Damage Dealer',
    'Resonance Skill DMG'
  ],
  recommendedWeaponId: 'the-last-dance',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 996.0, baseAtk: 37.0, baseDef: 98.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2589.6, baseAtk: 96.2, baseDef: 250.88 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 3254.93, baseAtk: 123.21, baseDef: 314.58 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4932.69, baseAtk: 185.0, baseDef: 476.28 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 5587.56, baseAtk: 213.86, baseDef: 539.98 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 6434.16, baseAtk: 244.57, baseDef: 621.32 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 7101.48, baseAtk: 273.06, baseDef: 684.04 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 7938.12, baseAtk: 304.14, baseDef: 764.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 8603.45, baseAtk: 330.78, baseDef: 828.39 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 9443.87, baseAtk: 363.71, baseDef: 909.56 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 10107.41, baseAtk: 382.21, baseDef: 973.11 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 10946.04, baseAtk: 413.17, baseDef: 1053.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 11611.19, baseAtk: 431.67, baseDef: 1117.05 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 12450.0, baseAtk: 462.5, baseDef: 1197.76 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Polygon Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Platinum Core': 3, 'Sword Acorus': 4, 'MF Polygon Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Platinum Core': 6, 'Sword Acorus': 8, 'MF Polygon Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Platinum Core': 9, 'Sword Acorus': 12, 'HF Polygon Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Platinum Core': 12, 'Sword Acorus': 16, 'HF Polygon Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Platinum Core': 16, 'Sword Acorus': 20, 'FF Polygon Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Platinum Core': 46,
      'Sword Acorus': 60,
      'LF Polygon Core': 4,
      'MF Polygon Core': 12,
      'HF Polygon Core': 12,
      'FF Polygon Core': 4
    }
  },
  mechanics: [
    'Moldable Crystals (max 6): restored (+3) by Basic Attack Stage 2, Heavy Attack, Mid-air Attack Customary Greetings, Intro Skill Wintertime Aria, Resonance Skill Art of Violence, or a successful Dodge. Cannot be gained during Twilight Tango.',
    'Substance (max 120): restored by Intro Skill (+30) and by consuming Moldable Crystals (+10 per crystal via Necessary Measures, Chromatic Splendor, or Dodge Counter). Full Substance activates Final Bow (+80% DMG Multiplier to Era of New Wave, Death Knell, and Fatal Finale).',
    'Tinted Crystal (22s CD): when active with full Substance, holding Normal Attack casts Heavy Attack - Imminent Oblivion (Resonance Skill DMG) and reduces Art of Violence cooldown by 6s.',
    'Twilight Tango (10s, from Resonance Liberation): fires 4 shots of Death Knell (granting 1 Meta Vector each) followed by Fatal Finale (all considered Resonance Skill DMG). Targets hit by Era of New Wave suffer Deconstruction (4s, ignores 18% DEF).'
  ],
  modes: [],
  skills: [
    {
      id: 'silent-execution',
      category: 'Basic Attack',
      name: 'Silent Execution',
      actions: [
        { name: 'Basic Attack Stage 1', level1: '27.20%', level10: '54.08%' },
        { name: 'Basic Attack Stage 2', level1: '19.89% + 19.89% + 26.52%', level10: '39.55% + 39.55% + 52.73%' },
        { name: 'Necessary Measures Stage 1', level1: '33.15%', level10: '65.91%' },
        { name: 'Necessary Measures Stage 2', level1: '30.22% + 36.94%', level10: '60.08% + 73.43%' },
        { name: 'Necessary Measures Stage 3', level1: '70.38% + 11.73%×4', level10: '139.93% + 23.33%×4' },
        { name: 'Heavy Attack', level1: '11.48%×2 + 11.48%×2 + 30.60%', level10: '22.82%×2 + 22.82%×2 + 60.84%', staminaCost: 25 },
        { name: 'Heavy Attack - Containment Tactics', level1: '17.22%×2 + 17.22%×2 + 45.90%', level10: '34.23%×2 + 34.23%×2 + 91.26%', concertoGain: 15 },
        { name: 'Mid-air Attack', level1: '52.70%', level10: '104.78%', staminaCost: 30 },
        { name: 'Mid-air Attack - Customary Greetings', level1: '54.32% + 66.39%', level10: '107.99% + 131.99%' },
        { name: 'Dodge Counter', level1: '52.20% + 69.19%', level10: '103.77% + 137.55%' }
      ],
      descriptions: [
        'With Moldable Crystals, Basic Attack becomes Necessary Measures (up to 3 strikes, consuming 1 Moldable Crystal per strike).',
        'At full Substance, Heavy Attack becomes Containment Tactics, consuming all Substance and reducing Art of Violence cooldown by 6s.',
        'Using Basic Attack shortly after landing from Mid-air Attack casts Customary Greetings.'
      ]
    },
    {
      id: 'art-of-violence',
      category: 'Resonance Skill',
      name: 'Art of Violence',
      actions: [
        { name: 'Art of Violence', level1: '72.49% + 72.49%', level10: '144.11% + 144.11%', cooldownSeconds: 14, concertoGain: 5 },
        { name: 'Chromatic Splendor', level1: '56.70% + 56.70% + 170.10%', level10: '112.73% + 112.73% + 338.18%', concertoGain: 5 }
      ],
      descriptions: [
        'Art of Violence deals Glacio DMG and inflicts Dispersion (immobilizes targets for 1.5s).',
        'Press Resonance Skill again shortly after to cast Chromatic Splendor, consuming all Moldable Crystals to deal Glacio DMG.'
      ]
    },
    {
      id: 'era-of-new-wave',
      category: 'Resonance Liberation',
      name: 'Era of New Wave',
      actions: [
        { name: 'Era of New Wave', level1: '202.56%', level10: '402.71%', cooldownSeconds: 25, energyCost: 125, concertoGain: 20, damageClassification: 'Resonance Skill DMG' },
        { name: 'Death Knell', level1: '92.37% + 7.30%×4', level10: '183.64% + 14.50%×4', concertoGain: 7, damageClassification: 'Resonance Skill DMG' },
        { name: 'Fatal Finale', level1: '324.09%', level10: '644.33%', concertoGain: 10, damageClassification: 'Resonance Skill DMG' }
      ],
      descriptions: [
        'Deals Glacio DMG (Resonance Skill DMG), inflicts Deconstruction (4s, ignores 18% DEF), and activates Twilight Tango for 10s. Can be cast in mid-air close to the ground.',
        'During Twilight Tango, press Normal Attack or Resonance Liberation to cast Death Knell (up to 4 Meta Vectors), then Fatal Finale to end Twilight Tango.'
      ]
    },
    {
      id: 'lethal-repertoire',
      category: 'Forte Circuit',
      name: 'Lethal Repertoire',
      actions: [
        { name: 'Heavy Attack - Imminent Oblivion', damageClassification: 'Resonance Skill DMG' }
      ],
      descriptions: [
        'Heavy Attack - Imminent Oblivion: when Substance is full and Tinted Crystal (22s CD) is active, hold Normal Attack to consume all Substance, deal Glacio DMG (Resonance Skill DMG), and reduce Art of Violence cooldown by 6s.',
        'Final Bow: at full Substance, increases the DMG Multiplier of Era of New Wave, Death Knell, and Fatal Finale by 80% until Twilight Tango ends or Carlotta switches off-field during Twilight Tango.'
      ]
    },
    {
      id: 'wintertime-aria',
      category: 'Intro Skill',
      name: 'Wintertime Aria',
      actions: [{ name: 'Wintertime Aria' }],
      descriptions: [
        'Restores 30 Substance and 3 Moldable Crystals upon casting. Multipliers unresolved from truncated wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'closing-remark',
      category: 'Outro Skill',
      name: 'Closing Remark',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'flawless-purity',
      category: 'Inherent Skill',
      name: 'Flawless Purity',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'ars-gratia-artis',
      category: 'Inherent Skill',
      name: 'Ars Gratia Artis',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'ars-gratia-artis' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'flawless-purity' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "beauty-blazes-brightest-before-it-fades",
      "name": "Beauty Blazes Brightest Before It Fades",
      "descriptions": [
        "When Carlotta deals DMG to a target inflicted with Deconstruction, the Crit. Rate of this instance of DMG is increased by 12.5%. When Resonance Skill Chromatic Splendor hits a target inflicted with Dispersion, Carlotta additionally restores 30 points of Substance."
      ]
    },
    {
      "sequence": 2,
      "id": "fallen-petals-give-life-to-new-blooms",
      "name": "Fallen Petals Give Life to New Blooms",
      "descriptions": [
        "The DMG Multiplier of Resonance Liberation Fatal Finale is increased by 126%."
      ]
    },
    {
      "sequence": 3,
      "id": "adelante-cortado-spinning-in-grace",
      "name": "Adelante, Cortado, Spinning in Grace",
      "descriptions": [
        "Enable Outro Skill Kaleidoscope Sparks: Deal 1 additional strike at the end of Outro Skill Closing Remark, dealing Glacio DMG equal to 1032.18% of Carlotta's ATK. The DMG Multiplier of Resonance Skill Art of Violence and Resonance Skill Chromatic Splendor is increased by 93%."
      ]
    },
    {
      "sequence": 4,
      "id": "yesterdays-raindrops-make-finest-wine",
      "name": "Yesterday's Raindrops Make Finest Wine",
      "descriptions": [
        "Casting Heavy Attack, Heavy Attack Containment Tactics, and Heavy Attack Imminent Oblivion grants all Resonators in the team 25% Resonance Skill DMG Bonus for 30s."
      ]
    },
    {
      "sequence": 5,
      "id": "toast-to-past-today-and-every-day-to-come",
      "name": "Toast to Past, Today, and Every Day to Come",
      "descriptions": [
        "The DMG Multiplier of Heavy Attack Imminent Oblivion is increased by 47%."
      ]
    },
    {
      "sequence": 6,
      "id": "as-the-curtain-falls-i-remain-what-i-am",
      "name": "As the Curtain Falls, I Remain What I Am",
      "descriptions": [
        "Shots of Resonance Liberation Death Knell deal higher DMG and shoot out double the number of crystal shards, representing a total increase of 186.6% in the DMG Multiplier of Resonance Liberation Death Knell. Shots of Resonance Liberation Death Knell inflict Scattering on targets when hit, during which the target is immobilized. This effect is removed after 1.5s or when the target receives DMG."
      ]
    }
  ]
} as const satisfies CharacterReference;
