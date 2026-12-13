import type { CharacterReference } from './referenceTypes';

export const iunoReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Iuno/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Moonring - Dodge Counter Lv. 1 is listed as "1.29%×2 + 42.54%" on the wiki table (vs. Lv. 2 "44.67%×2 + 46.03%"); preserved verbatim for user verification.',
      'Forte Circuit (Ebb and Flow) Flux - Moonring Lv. 10 multiplier, Heavy Attack - Absolute Fullness Lv. 1/10 multipliers/healing, Full Moon Domain healing/STA recovery, Intro Skill, Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Iuno',
  roles: [
    'Support and Healer',
    'Resonance Liberation DMG',
    'DMG Amplification'
  ],
  recommendedWeaponId: 'moongazers-sigil',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 842.0, baseAtk: 36.0, baseDef: 92.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2189.2, baseAtk: 93.6, baseDef: 235.52 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2751.66, baseAtk: 119.88, baseDef: 295.32 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4170.01, baseAtk: 180.0, baseDef: 447.12 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4723.62, baseAtk: 208.08, baseDef: 506.92 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5439.32, baseAtk: 237.96, baseDef: 583.28 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6003.46, baseAtk: 265.68, baseDef: 642.16 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6710.74, baseAtk: 295.92, baseDef: 717.6 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7273.2, baseAtk: 321.84, baseDef: 777.68 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7983.68, baseAtk: 353.88, baseDef: 853.88 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8544.62, baseAtk: 371.88, baseDef: 913.53 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9253.58, baseAtk: 402.0, baseDef: 989.0 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9815.89, baseAtk: 420.0, baseDef: 1048.66 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10525.0, baseAtk: 450.0, baseDef: 1124.42 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Polygon Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Abyssal Husk': 3, 'Sliverglow Bloom': 4, 'MF Polygon Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Abyssal Husk': 6, 'Sliverglow Bloom': 8, 'MF Polygon Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Abyssal Husk': 9, 'Sliverglow Bloom': 12, 'HF Polygon Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Abyssal Husk': 12, 'Sliverglow Bloom': 16, 'HF Polygon Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Abyssal Husk': 16, 'Sliverglow Bloom': 20, 'FF Polygon Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Abyssal Husk': 46,
      'Sliverglow Bloom': 60,
      'LF Polygon Core': 4,
      'MF Polygon Core': 12,
      'HF Polygon Core': 12,
      'FF Polygon Core': 4
    }
  },
  mechanics: [
    'Lunar Cycle (15s): activated by Resonance Skill Closing Refrain or Resonance Liberation Beneath Lunar Tides. Defaults to Half Moon (Moonring attacks restore Sentience) and switches to New Moon (Moonbow attacks consume Sentience to boost DMG Multiplier, restore Concerto Energy, and heal nearby team Resonators) via Heavy Attack - Flux (replaces Jump).',
    'Sentience (max 100): restored by Intro Skill (+40), Resonance Liberation (+60), Closing Refrain / Unfinished Refrain (+25), and Moonring attacks/Dodge Counter/Mid-air Attack during Lunar Cycle.',
    'Heavy Attack - Absolute Fullness (25s CD): at full Concerto Energy, replaces Heavy Attack. Ends Lunar Cycle, heals nearby team Resonators, deals Aero DMG (Resonance Liberation DMG), and conjures a Full Moon Domain.',
    'Full Moon Domain & Blessing of the Wan Light: periodically restores HP and STA to Resonators inside. Gaining a Shield inside the domain grants 1 stack of Blessing of the Wan Light (0.5s CD; +4% All-DMG Amplification for 10s, max 10 stacks; ends early if switched off-field).'
  ],
  modes: [],
  skills: [
    {
      id: 'moon-steps',
      category: 'Basic Attack',
      name: 'Moon Steps',
      actions: [
        { name: 'Moonring - Basic Attack 1', level1: '44.10%', level10: '87.68%' },
        { name: 'Moonring - Basic Attack 2', level1: '23.17%×2 + 23.87%', level10: '46.06%×2 + 47.46%' },
        { name: 'Moonring - Basic Attack 3', level1: '44.26%×2 + 45.60%', level10: '87.98%×2 + 90.65%' },
        { name: 'Mid-air Attack', level1: '27.00%×2', level10: '53.68%×2', staminaCost: 30 },
        {
          name: 'Moonring - Dodge Counter',
          level1: '1.29%×2 + 42.54%',
          level10: '82.08%×2 + 84.57%',
          sourceNotes: ['Wiki table lists Lv. 1 as 1.29%×2 + 42.54% (likely typo for 41.29%×2); verify against in-game table.']
        },
        { name: 'Moonbow - Basic Attack 1', level1: '63.60%', level10: '126.45%', damageClassification: 'Resonance Liberation DMG' },
        { name: 'Moonbow - Basic Attack 2', level1: '28.00%×3', level10: '55.67%×3', damageClassification: 'Resonance Liberation DMG' },
        { name: 'Moonbow - Basic Attack 3', level1: '84.00%×2', level10: '167.01%×2', damageClassification: 'Resonance Liberation DMG' },
        { name: 'Moonbow - Dodge Counter', level1: '52.00%×3', level10: '103.39%×3', damageClassification: 'Resonance Liberation DMG' }
      ],
      descriptions: [
        'Moonring: 3-stage Aero DMG combo. Dodge Counter chains into Moonring Stage 3.',
        'Moonbow (Lunar Cycle - New Moon): 3-stage Aero DMG combo and Dodge Counter (all usable in mid-air and considered Resonance Liberation DMG). Moonbow Dodge Counter chains into Moonbow Stage 3.'
      ]
    },
    {
      id: 'foresight-fugue',
      category: 'Resonance Skill',
      name: 'Foresight Fugue',
      actions: [
        { name: 'Pulse of Origins', level1: '9.38%×7 + 65.65%', level10: '18.65%×7 + 130.52%', cooldownSeconds: 6, concertoGain: 6 },
        { name: 'Closing Refrain', level1: '70.79%×2 + 72.93%', level10: '140.73%×2 + 145.00%', cooldownSeconds: 8, concertoGain: 8 },
        { name: 'Unfinished Refrain', level1: '70.79%×2 + 72.93%', level10: '140.73%×2 + 145.00%', cooldownSeconds: 8, concertoGain: 8 },
        { name: 'Arc Beyond the Edge', level1: '110.55%×2', level10: '219.79%×2', cooldownSeconds: 10, concertoGain: 8, damageClassification: 'Resonance Liberation DMG' }
      ],
      descriptions: [
        'Pulse of Origins dashes forward dealing Aero DMG.',
        'Outside Lunar Cycle, Moonring Stage 3, Intro Skill, or Pulse of Origins replaces Resonance Skill with Closing Refrain (5s), which activates Lunar Cycle.',
        'In Half Moon, Resonance Skill becomes Unfinished Refrain (shares 8s CD with Closing Refrain).',
        'In New Moon, Resonance Skill becomes Arc Beyond the Edge (2 initial charges, usable in mid-air, Resonance Liberation DMG; can recover from being hit/launched).'
      ]
    },
    {
      id: 'beneath-lunar-tides',
      category: 'Resonance Liberation',
      name: 'Beneath Lunar Tides',
      actions: [
        { name: 'Skill DMG', level1: '550.00%', level10: '1093.46%', cooldownSeconds: 25, energyCost: 125, concertoGain: 20 }
      ],
      descriptions: [
        'Deals Aero DMG, restores 60 Sentience, and activates Lunar Cycle. Can be cast in mid-air.'
      ]
    },
    {
      id: 'ebb-and-flow',
      category: 'Forte Circuit',
      name: 'Ebb and Flow',
      actions: [
        { name: 'Heavy Attack - Flux: Moonbow', level1: '126.00%', level10: '250.51%', damageClassification: 'Resonance Liberation DMG' },
        {
          name: 'Heavy Attack - Flux: Moonring',
          level1: '39.83%×4',
          damageClassification: 'Resonance Liberation DMG',
          sourceNotes: ['Lv. 10 truncated on wiki fetch (Lv. 6 is 57.95%×4); omitted until verified.']
        },
        { name: 'Heavy Attack - Absolute Fullness', cooldownSeconds: 25, damageClassification: 'Resonance Liberation DMG' }
      ],
      descriptions: [
        'Lunar Cycle (15s) toggles between Half Moon (Moonring) and New Moon (Moonbow) via Heavy Attack - Flux (usable in mid-air).',
        'In New Moon, Moonbow Basic Attack, Arc Beyond the Edge, and Moonbow Dodge Counter consume Sentience to boost DMG Multiplier, restore Concerto Energy, and heal nearby team Resonators.',
        'At full Concerto Energy, Heavy Attack becomes Absolute Fullness (25s CD), ending Lunar Cycle, healing the team, dealing Aero DMG (Resonance Liberation DMG), and creating a Full Moon Domain.'
      ]
    },
    {
      id: 'illuminated-manifestation',
      category: 'Intro Skill',
      name: 'Illuminated Manifestation',
      actions: [],
      descriptions: [
        'Restores 40 points of Sentience. Multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'from-gloom-to-gleam',
      category: 'Outro Skill',
      name: 'From Gloom to Gleam',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'waxing-ascent',
      category: 'Inherent Skill',
      name: 'Waxing Ascent',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'derivation',
      category: 'Inherent Skill',
      name: 'Derivation',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'derivation' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'waxing-ascent' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "wax-or-wane-all-gild-the-bough",
      "name": "Wax or Wane, All Gild the Bough",
      "descriptions": [
        "When Iuno is in Lunar Cycle, her ATK is increased by 40%. When Iuno is inside the Full Moon Domain, she additionally restores 1 point of Resonance Energy per second. Resonance Skill - Arc Beyond the Edge and Heavy Attack - Absolute Fullness become immune to interruption."
      ]
    },
    {
      "sequence": 2,
      "id": "day-or-night-let-this-be-eternal",
      "name": "Day or Night, Let This Be Eternal",
      "descriptions": [
        "Resonators in the team with 10 stacks of Blessing of the Wan Light gain an additional 40% all DMG Amplification."
      ]
    },
    {
      "sequence": 3,
      "id": "i-drink-deep-of-their-forgetting",
      "name": "I Drink Deep of Their Forgetting",
      "descriptions": [
        "When Iuno is in Lunar Cycle, DMG dealt by Moonbow - Basic Attack, Resonance Skill - Arc Beyond the Edge, and Moonbow - Dodge Counter is Amplified by 65%. Within a certain period after performing Moonbow - Basic Attack or Moonbow - Dodge Counter, casting Resonance Skill - Arc Beyond the Edge does not reset the cycle of Moonbow - Basic Attack."
      ]
    },
    {
      "sequence": 4,
      "id": "rainy-season-dwell-in-my-eyes",
      "name": "Rainy Season Dwell in My Eyes",
      "descriptions": [
        "Casting Heavy Attack - Absolute Fullness grants a Shield equal to 160% of Iuno's ATK to all Resonators in the team for 30s, which cannot be passed on to the incoming Resonator."
      ]
    },
    {
      "sequence": 5,
      "id": "a-thousand-futile-glimpses",
      "name": "A Thousand Futile Glimpses",
      "descriptions": [
        "Iuno gains 20% Resonance Liberation DMG Bonus."
      ]
    },
    {
      "sequence": 6,
      "id": "i-am-the-constant-in-the-chaos",
      "name": "I Am the Constant in the Chaos",
      "descriptions": [
        "The DMG Multiplier of Heavy Attack - Absolute Fullness is increased by 1600%. Upon casting this skill, Iuno re-enters Lunar Cycle - New Moon, gains 100 points of Sentience, and resets all the cooldown of Resonance Skill - Arc Beyond the Edge."
      ]
    }
  ]
} as const satisfies CharacterReference;
