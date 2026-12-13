import type { CharacterReference } from './referenceTypes';

export const sigrikaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Sigrika/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Forte Circuit (Within Infinity\'s Embrace) Heavy Attack - Schemata of Runes (Runic Outburst / Runic Chain Whip / Runic Soliskin), Learn My True Name Lv. 1/10 multipliers, Soliskin Vitality scaling, and Convergent details were truncated on wiki fetch; no values inferred.',
      'Intro Skill, Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Sigrika',
  roles: [
    'Main Damage Dealer',
    'Echo Skill DMG',
    'Heavy Attack DMG'
  ],
  recommendedWeaponId: 'solsworn-ciphers',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 862.0, baseAtk: 35.0, baseDef: 93.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2241.2, baseAtk: 91.0, baseDef: 238.08 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2817.02, baseAtk: 116.55, baseDef: 298.53 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4269.05, baseAtk: 175.0, baseDef: 451.98 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4835.82, baseAtk: 202.3, baseDef: 512.43 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5568.52, baseAtk: 231.35, baseDef: 589.62 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6146.06, baseAtk: 258.3, baseDef: 649.14 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6870.14, baseAtk: 287.7, baseDef: 725.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7445.96, baseAtk: 312.9, baseDef: 786.13 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 8173.31, baseAtk: 344.05, baseDef: 863.16 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8747.58, baseAtk: 361.55, baseDef: 923.46 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9473.38, baseAtk: 390.83, baseDef: 999.75 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 10049.04, baseAtk: 408.33, baseDef: 1060.05 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10775.0, baseAtk: 437.5, baseDef: 1136.65 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'Fractured Exoswarm Pendant': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Our Choice': 3, 'Arithmetic Shell': 4, 'Worn Exoswarm Pendant': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Our Choice': 6, 'Arithmetic Shell': 8, 'Worn Exoswarm Pendant': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Our Choice': 9, 'Arithmetic Shell': 12, 'Chipped Exoswarm Pendant': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Our Choice': 12, 'Arithmetic Shell': 16, 'Chipped Exoswarm Pendant': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Our Choice': 16, 'Arithmetic Shell': 20, 'Intact Exoswarm Pendant': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Our Choice': 46,
      'Arithmetic Shell': 60,
      'Fractured Exoswarm Pendant': 4,
      'Worn Exoswarm Pendant': 12,
      'Chipped Exoswarm Pendant': 12,
      'Intact Exoswarm Pendant': 4
    }
  },
  mechanics: [
    'Decipher State (5s, after Basic Attack Stage 4) & Runes: hitting with Basic Attack - Elucidated or Dodge Counter - Decipher grants Rune: Trust; hitting with Resonance Skill BIG BOOMY BOOM! or Soliskin to the Aid grants Rune: Answer.',
    'Heavy Attack - Schemata of Runes: hold Normal Attack to consume 2 Runes for Aero DMG with variant effects (Trust + Answer = Runic Outburst; 2× Trust = Runic Chain Whip; 2× Answer = Runic Soliskin) and restore 50 Full Stop.',
    'Full Stop (max 100): at 50+ Full Stop, Basic Attack starts from Stage 2 and Decipher Resonance Skill becomes Soliskin to the Aid. At 100 Full Stop, hold Resonance Skill to consume 100 Full Stop and cast Forte Circuit - Learn My True Name.',
    'Soliskin Vitality (max 60): +10 whenever any nearby team Resonator casts an Echo Skill. Casting Schemata of Runes with 30+ Soliskin Vitality consumes 30 points to enhance its damage.',
    'Divergent (20s, from Resonance Liberation): the next Rune obtained also grants a Rune of the opposite type (removed on trigger; disabled at 100 Full Stop; Convergent takes priority).'
  ],
  modes: [],
  skills: [
    {
      id: 'one-two-three',
      category: 'Basic Attack',
      name: 'One, Two, Three',
      actions: [
        { name: 'Basic Attack Stage 1', level1: '26.64%', level10: '52.97%' },
        { name: 'Basic Attack Stage 2', level1: '25.32% + 25.32%', level10: '50.34% + 50.34%' },
        { name: 'Basic Attack Stage 3', level1: '16.80% + 16.80% + 22.40%', level10: '33.41% + 33.41% + 44.54%' },
        { name: 'Basic Attack Stage 4', level1: '20.80% + 26.00% + 26.00% + 31.20%', level10: '41.36% + 51.70% + 51.70% + 62.03%' },
        { name: 'Basic Attack - Elucidated', level1: '30.96%×3 + 61.92%', level10: '61.56%×3 + 123.11%', damageClassification: 'Echo Skill DMG' },
        { name: 'Heavy Attack', level1: '29.24%×2', level10: '58.14%×2', staminaCost: 20 },
        { name: 'Mid-air Attack', level1: '52.70%', level10: '104.78%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '33.15% + 33.15% + 44.20%', level10: '65.91% + 65.91% + 87.88%' },
        { name: 'Dodge Counter - Decipher', level1: '30.96%×3 + 61.92%', level10: '61.56%×3 + 123.11%', damageClassification: 'Echo Skill DMG' },
        { name: 'Mid-air Dodge Counter', level1: '103.70%', level10: '206.17%', staminaCost: 30 }
      ],
      descriptions: [
        'Perform up to 4 consecutive attacks dealing Aero DMG (starts from Stage 2 at 50+ Full Stop). Stage 4 enters Decipher for 5s (ends if switched out).',
        'In Decipher, grounded Normal Attack casts Basic Attack - Elucidated and grounded Dodge Counter casts Dodge Counter - Decipher (both Echo Skill DMG, exiting Decipher and granting Rune: Trust on hit).',
        'Heavy Attack, Mid-air Attack, and Mid-air Dodge Counter chain into Basic Attack Stage 2; standard Dodge Counter chains into Stage 4.'
      ]
    },
    {
      id: 'royan-close-quarters-combat',
      category: 'Resonance Skill',
      name: 'Royan Close Quarters Combat',
      actions: [
        { name: 'BOOMY BOOM!', level1: '14.40% + 14.40% + 14.40% + 28.80%', level10: '28.63% + 28.63% + 28.63% + 57.26%', cooldownSeconds: 10 },
        { name: 'BIG BOOMY BOOM!', level1: '14.49%×4 + 86.94%', level10: '28.81%×4 + 172.85%', damageClassification: 'Echo Skill DMG' },
        { name: 'Soliskin to the Aid', level1: '14.00%×3 + 97.97%', level10: '27.83%×3 + 194.77%', damageClassification: 'Echo Skill DMG' }
      ],
      descriptions: [
        'BOOMY BOOM! (10s CD): deals Aero DMG and chains into Basic Attack Stage 3.',
        'In Decipher on the ground, Resonance Skill becomes BIG BOOMY BOOM! (or Soliskin to the Aid at 50+ Full Stop); both deal Echo Skill DMG, exit Decipher, and grant Rune: Answer on hit.'
      ]
    },
    {
      id: 'where-trust-leads-me',
      category: 'Resonance Liberation',
      name: 'Where Trust Leads Me!',
      actions: [
        { name: 'Skill DMG', level1: '433.29%', level10: '861.43%', cooldownSeconds: 25, energyCost: 125, concertoGain: 20, damageClassification: 'Echo Skill DMG' }
      ],
      descriptions: [
        'Deals Aero DMG (considered Echo Skill DMG) and grants Divergent for 20s (next Rune obtained also grants a Rune of the opposite type, unless at 100 Full Stop).'
      ]
    },
    {
      id: 'within-infinitys-embrace',
      category: 'Forte Circuit',
      name: "Within Infinity's Embrace",
      actions: [
        { name: 'Heavy Attack - Schemata of Runes', damageClassification: 'Heavy Attack DMG' },
        { name: 'Learn My True Name' }
      ],
      descriptions: [
        'Heavy Attack - Schemata of Runes consumes 2 Runes (Runic Outburst / Runic Chain Whip / Runic Soliskin), restores 50 Full Stop, and consumes 30 Soliskin Vitality (if available) to enhance damage.',
        'At 100 Full Stop, hold Resonance Skill to consume 100 Full Stop and cast Learn My True Name. Multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'solsworn-etymology',
      category: 'Intro Skill',
      name: 'Solsworn Etymology',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'in-this-very-moment',
      category: 'Outro Skill',
      name: 'In This Very Moment',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'true-names-invoked',
      category: 'Inherent Skill',
      name: 'True Names Invoked',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'true-names-aligned',
      category: 'Inherent Skill',
      name: 'True Names Aligned',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'true-names-aligned' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'true-names-invoked' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "the-gleam-meant-for-radiance",
      "name": "The Gleam Meant for Radiance",
      "descriptions": [
        "The DMG Multipliers of Basic Attack - Elucidated, Dodge Counter - Decipher, Resonance Skill - BIG BOOMY BOOM!, and Resonance Skill - Soliskin to the Aid are increased by 70%. Sigrika becomes immune to interruptions while casting Basic Attack - Elucidated, Resonance Skill - BIG BOOMY BOOM!, and Resonance Skill - Soliskin to the Aid. EncapsulatedEncapsulatedWhen any nearby Resonators in the team cast Echo Skills, Stagnate the target and consume 1 stacks of Encapsulated. Encapsulated stacks up to 2 times. All stacks of Encapsulated are removed when Sigrika is removed from the lineup. now stacks up to 3 times. After casting Outro Skill In This Very Moment, Sigrika obtains 1 additional stacks."
      ]
    },
    {
      "sequence": 2,
      "id": "the-bitterness-steeped-in-hope",
      "name": "The Bitterness Steeped in Hope",
      "descriptions": [
        "The DMG Multiplier of Forte Circuit - Learn My True Name is increased by 120%. When not in combat for over 4s, Sigrika gains DivergentDivergentThe next time Sigrika obtains a Rune, she additionally obtains a Rune of the opposite type and removes Divergent. When Sigrika holds Divergent and Convergent at the same time, Convergent takes priority. When Sigrika holds 100 points of Full Stop, Divergent doesn't take effect.. This effect is active for up to 1 time every 4s."
      ]
    },
    {
      "sequence": 3,
      "id": "i-flee-yet-i-seek",
      "name": "I Flee, Yet I Seek",
      "descriptions": [
        "Innate Gift?Innate Gift?Sigrika can hold up to 2 stacks of Innate Gift?. Each stack grants Runic Outburst, Runic Chain Whip, Runic Soliskin and Forte Circuit - Learn My True Name 30% DMG Amplification. This effect ends after Sigrika casts Forte Circuit - Learn My True Name or is switched off the field. now stacks up to 4 times and is no longer removed after Sigrika casts Forte Circuit - Learn My True Name or is switched off the field. When not in combat, all Innate Gift?Innate Gift?Sigrika can hold up to 2 stacks of Innate Gift?. Each stack grants Runic Outburst, Runic Chain Whip, Runic Soliskin and Forte Circuit - Learn My True Name 30% DMG Amplification. This effect ends after Sigrika casts Forte Circuit - Learn My True Name or is switched off the field. stacks are removed every 30s."
      ]
    },
    {
      "sequence": 4,
      "id": "i-lose-yet-i-gain",
      "name": "I Lose, Yet I Gain",
      "descriptions": [
        "When a Resonator in the team casts Echo Skill, all Resonators in the team gain an 20% ATK increase for 20s."
      ]
    },
    {
      "sequence": 5,
      "id": "until-submerged-by-the-dark",
      "name": "Until Submerged by the Dark",
      "descriptions": [
        "The DMG Multiplier of Resonance Liberation Where Trust Leads Me! is increased by 30%."
      ]
    },
    {
      "sequence": 6,
      "id": "true-names-resurfaced-rising-in-light",
      "name": "True Names Resurfaced, Rising in Light",
      "descriptions": [
        "Targets take 30% more DMG from Sigrika. Innate Gift?Innate Gift?Sigrika can hold up to 2 stacks of Innate Gift?. Each stack grants Runic Outburst, Runic Chain Whip, Runic Soliskin and Forte Circuit - Learn My True Name 30% DMG Amplification. This effect ends after Sigrika casts Forte Circuit - Learn My True Name or is switched off the field. gains following effects: - Each stack additionally grants Runic Outburst, Runic Chain Whip, Runic Soliskin, and Forte Circuit - Learn My True Name 15% DMG Amplification, up to 60%. - Each stack causes Runic Outburst, Runic Chain Whip, Runic Soliskin, and Forte Circuit - Learn My True Name to ignore 7.5% of the target's DEF when dealing damage, up to 30%."
      ]
    }
  ]
} as const satisfies CharacterReference;
