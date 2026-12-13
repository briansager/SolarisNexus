import type { CharacterReference } from './referenceTypes';

export const lynaeReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Lynae/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Kaleidoscopic Parade - Basic Attack Stage 5 Lv. 10 multiplier, Kaleidoscopic Parade - Ground Heavy Attack / Graffiti Blast / Mid-air Heavy Attack / Mid-air Attack / Dodge Counter multipliers, and STA costs were truncated on wiki fetch; no values inferred.',
      'Resonance Skill (Lynae-Style Palettes / Additive Color), Resonance Liberation (Prismatic Overblast), Forte Circuit (Polychrome Leap / Visual Impact / True Color / Photochromic Flux / Tune Rupture & Tune Strain modes), Intro Skill, Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Lynae',
  roles: [
    'Sub-DPS / Support',
    'Basic Attack DMG',
    'All DMG Amplification',
    'Resonance Liberation DMG Amplification',
    'Tune Rupture / Tune Strain'
  ],
  recommendedWeaponId: 'spectrum-blaster',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 979.0, baseAtk: 30.0, baseDef: 98.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2545.4, baseAtk: 78.0, baseDef: 250.88 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 3199.37, baseAtk: 99.9, baseDef: 314.58 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4848.5, baseAtk: 150.0, baseDef: 476.28 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 5492.19, baseAtk: 173.4, baseDef: 539.98 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 6324.34, baseAtk: 198.3, baseDef: 621.32 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6980.27, baseAtk: 221.4, baseDef: 684.04 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 7802.63, baseAtk: 246.6, baseDef: 764.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 8456.6, baseAtk: 268.2, baseDef: 828.39 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 9282.68, baseAtk: 294.9, baseDef: 909.56 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 9934.89, baseAtk: 309.9, baseDef: 973.11 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 10759.21, baseAtk: 335.0, baseDef: 1053.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 11413.01, baseAtk: 350.0, baseDef: 1117.05 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 12237.5, baseAtk: 375.0, baseDef: 1197.76 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Exoswarm Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { "Suncoveter's Reach": 3, Rimewisp: 4, 'MF Exoswarm Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { "Suncoveter's Reach": 6, Rimewisp: 8, 'MF Exoswarm Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { "Suncoveter's Reach": 9, Rimewisp: 12, 'HF Exoswarm Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { "Suncoveter's Reach": 12, Rimewisp: 16, 'HF Exoswarm Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { "Suncoveter's Reach": 16, Rimewisp: 20, 'FF Exoswarm Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      "Suncoveter's Reach": 46,
      Rimewisp: 60,
      'LF Exoswarm Core': 4,
      'MF Exoswarm Core': 12,
      'HF Exoswarm Core': 12,
      'FF Exoswarm Core': 4
    }
  },
  mechanics: [
    'Optical Sampling Stage & Overflow (max 120): default state; Basic Attack, Resonance Skill (Lynae-Style Palettes), Mid-air Attack, Dodge Counter, and Intro Skill restore Overflow. At 120 Overflow, hold Normal Attack to charge Spark Collision (converts 15 Overflow into 12.5% Lumiflow every 0.2s with interruption immunity and 50% DMG reduction) and enter Kaleidoscopic Parade.',
    'Kaleidoscopic Parade & Lumiflow (max 120): increases skating speed and continuously restores Lumiflow (20%/s) while moving on the ground, dodging, or using Kaleidoscopic Parade moves; depletes by 20%/s when stationary or off-field. Replaces Basic Attack with a 5-stage combo.',
    'Polychrome Leap, True Color (max 3), & Visual Impact: with sufficient Lumiflow, press Jump to cast Polychrome Leap (consumes Lumiflow, grants 1 True Color, inflicts Photochromic Flux). At 3 True Color, cast Polychrome Leap then Normal Attack for Visual Impact (grants team bonus alongside Resonance Liberation Prismatic Overblast).',
    'Dual Resonance Modes: Lynae can switch between Resonance Mode - Tune Rupture and Resonance Mode - Tune Strain to inflict Tune Rupture - Shifting or Tune Strain - Shifting on targets.'
  ],
  modes: [
    {
      id: 'Tune Rupture',
      descriptions: [
        'Resonance Mode - Tune Rupture: Lynae can inflict Tune Rupture - Shifting and respond to Tune Rupture - Interfered.',
        'When any Resonator in the team deals Tune Break DMG and inflicts Tune Rupture - Interfered, Lynae casts Tune Rupture Response - Spectral Analysis (up to once every 8s per target).'
      ]
    },
    {
      id: 'Tune Strain',
      descriptions: [
        'Resonance Mode - Tune Strain: Lynae can inflict Tune Strain - Shifting and respond to Tune Strain - Interfered.',
        "For each stack of Tune Strain - Interfered on the target, each point of Lynae's Tune Break Boost increases her total DMG against that target by 0.12%. When Lynae is in the team, the target's max stack limit of Tune Strain - Interfered is increased by 1."
      ]
    }
  ],
  skills: [
    {
      id: 'chroma-drift',
      category: 'Basic Attack',
      name: 'Chroma Drift',
      actions: [
        { name: 'Basic Attack Stage 1', level1: '43.35%', level10: '86.19%' },
        { name: 'Basic Attack Stage 2', level1: '26.35% + 26.35% + 26.35%', level10: '52.39% + 52.39% + 52.39%' },
        { name: 'Basic Attack Stage 3', level1: '62.05%', level10: '123.37%' },
        { name: 'Mid-air Attack', level1: '7.23% + 65.03%', level10: '14.37% + 129.28%' },
        { name: 'Dodge Counter', level1: '120.70%', level10: '239.97%' },
        { name: 'Basic Attack - Spark Collision Lv. 1', level1: '27.95%×2', level10: '55.56%×2' },
        { name: 'Basic Attack - Spark Collision Lv. 2', level1: '83.84%×2', level10: '166.67%×2' },
        { name: 'Basic Attack - Spark Collision Lv. 3', level1: '139.72%×2', level10: '277.78%×2' },
        { name: 'Kaleidoscopic Parade - Basic Attack Stage 1', level1: '41.65%', level10: '82.81%' },
        { name: 'Kaleidoscopic Parade - Basic Attack Stage 2', level1: '19.55%×2', level10: '38.87%×2' },
        { name: 'Kaleidoscopic Parade - Basic Attack Stage 3', level1: '18.99%×3', level10: '37.75%×3' },
        { name: 'Kaleidoscopic Parade - Basic Attack Stage 4', level1: '14.96%×2 + 22.44% + 22.44%', level10: '29.75%×2 + 44.62% + 44.62%' },
        {
          name: 'Kaleidoscopic Parade - Basic Attack Stage 5',
          level1: '38.00% + 7.60%×5 + 50.66%',
          sourceNotes: ['Lv. 10 truncated on wiki fetch; omitted until verified.']
        },
        { name: 'Kaleidoscopic Parade - Ground Heavy Attack / Graffiti Blast', damageClassification: 'Basic Attack DMG' },
        { name: 'Kaleidoscopic Parade - Mid-air Heavy Attack', damageClassification: 'Basic Attack DMG' },
        { name: 'Kaleidoscopic Parade - Mid-air Attack' },
        { name: 'Kaleidoscopic Parade - Dodge Counter' }
      ],
      descriptions: [
        'Optical Sampling Stage: 3-stage Spectro DMG combo. At 120 Overflow, hold Normal Attack to charge Spark Collision (Lv. 1: <50% Lumiflow; Lv. 2: 50%–<100%; Lv. 3: 100%) and enter Kaleidoscopic Parade.',
        'Kaleidoscopic Parade: 5-stage Basic Attack combo (at 120 Lumiflow, Stages 1 & 4 track enemies farther), Ground Heavy Attack → Graffiti Blast (Basic Attack DMG), Mid-air Heavy Attack (Basic Attack DMG), and Dodge Counter (chains into Stage 2).'
      ]
    },
    {
      id: 'lynae-style-palettes',
      category: 'Resonance Skill',
      name: 'Lynae-Style Palettes',
      actions: [],
      descriptions: [
        'Recovers Overflow in Optical Sampling Stage; Additive Color recovers Lumiflow in Kaleidoscopic Parade. Exact skill name, multipliers, and cooldown truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'prismatic-overblast',
      category: 'Resonance Liberation',
      name: 'Prismatic Overblast',
      actions: [{ name: 'Prismatic Overblast' }],
      descriptions: [
        'Grants a team-wide bonus. Multipliers, cooldown, and Resonance Energy cost truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'chromaticity-modeling',
      category: 'Forte Circuit',
      name: 'Chromaticity Modeling',
      actions: [
        { name: 'Polychrome Leap' },
        { name: 'Visual Impact' }
      ],
      descriptions: [
        'Polychrome Leap consumes Lumiflow to grant 1 True Color and inflict Photochromic Flux. At 3 True Color, Polychrome Leap → Normal Attack casts Visual Impact (grants team bonus).',
        'Exact skill name, multipliers, and mode details truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'time-to-show-some-colors',
      category: 'Intro Skill',
      name: 'Time to Show Some Colors!',
      actions: [],
      descriptions: [
        'Recovers Overflow in Optical Sampling Stage and Lumiflow in Kaleidoscopic Parade. Multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'lets-hit-the-road',
      category: 'Outro Skill',
      name: "Let's Hit the Road!",
      actions: [],
      descriptions: [
        'Grants the incoming Resonator All DMG Amplification and Resonance Liberation DMG Amplification. Exact percentages and duration truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'colors-never-fade',
      category: 'Inherent Skill',
      name: 'Colors Never Fade!',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'adaptive-optics-everyday-applications',
      category: 'Inherent Skill',
      name: '"Adaptive Optics: Everyday Applications"',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'spectral-analysis',
      category: 'Tune Break',
      name: 'Spectral Analysis',
      actions: [],
      descriptions: [
        'Lynae can inflict Tune Rupture - Shifting or Tune Strain - Shifting and respond to Tune Rupture - Interfered and Tune Strain - Interfered.',
        'Responding to Tune Rupture - Interfered: when any Resonator in the team deals Tune Break DMG and inflicts Tune Rupture - Interfered, Lynae casts Tune Rupture Response - Spectral Analysis (up to once every 8s per target).',
        "Responding to Tune Strain - Interfered: for each stack on the target, each point of Lynae's Tune Break Boost increases her total DMG against that target by 0.12%, and increases the target's max Tune Strain - Interfered stack limit by 1.",
        "When the target's Off-Tune Level is full, Lynae can cast Tune Break on the target."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'adaptive-optics-everyday-applications' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'colors-never-fade' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "days-to-be-painted-like-a-canvas",
      "name": "Days to be Painted Like a Canvas",
      "descriptions": [
        "The DMG Multiplier of Basic Attack - Polychrome Leap is increased by 120%. The duration of Spray PaintSpray PaintWhen Inherent Skill Colors Never Fade! is activated, Lynae leaves Spray Paint on the ground after casting Basic Attack - Visual Impact, which continuously inflicts Photochromic Flux on targets within the Spray Paint area. is increased by 100%. Targets within the range of Spray Paint are pulled in towards the center every 6s. Lynae is now immune to interruptions during Basic Attack - Polychrome Leap and Basic Attack - Visual Impact. During Optical Sampling StageOptical Sampling StageLynae is in Optical Sampling Stage by default. In this state, Overflow recovers during Basic Attack, Lynae-Style Palettes, Mid-air Attack, and Dodge Counter, or when Intro Skill is cast., after staying in a non-combat state for 2s, restore 120 points of OverflowOverflowMax 120 points. While in Optical Sampling Stage, Overflow recovers during Basic Attack, Lynae-Style Palettes, Mid-air Attack, and Dodge Counter, or when Intro Skill is cast. When Overflow is full, Basic Attack - Spark Collision becomes available. Casting Basic Attack - Spark Collision removes all Overflow. every 2s."
      ]
    },
    {
      "sequence": 2,
      "id": "into-lights-vanishing-point",
      "name": "Into Lights' Vanishing Point",
      "descriptions": [
        "Gain 25% All DMG Amplification. Outro Skill gains the following effect: Casting Outro Skill now additionally grants the incoming Resonator 25% All DMG Amplification for 14s or until the Resonator is switched out."
      ]
    },
    {
      "sequence": 3,
      "id": "for-one-brilliant-moment",
      "name": "For One Brilliant Moment",
      "descriptions": [
        "The DMG Multiplier of Basic Attack - Visual Impact and Basic Attack - Iridescent Splash is increased by 90%. While Lynae is in combat, when LumiflowLumiflowMax 120 points. During Kaleidoscopic Parade: - Restore 20% of Lumiflow per second when Lynae is moving on the ground/climbing, or performs a successful Dodge on the ground, or within a certain time during Kaleidoscopic Parade - Basic Attack, Kaleidoscopic Parade - Ground Heavy Attack, Kaleidoscopic Parade - Mid-air Heavy Attack, Kaleidoscopic Parade - Dodge Counter, Additive Color, ground Dodge, Intro Skill, or Basic Attack - To a Vivid Tomorrow!. - Lumiflow starts to deplete by 20% per second while Lynae is staying still on the ground/climbing/swimming or off the field, or after a certain time following the use of the skills listed above. - Lumiflow does not change while Lynae is not in any of the states described above. Exiting Kaleidoscopic Parade removes all Lumiflow. With 120 points of Lumiflow, Lynae's roller skating speed further increases. Speed Skating consumes STA over time. is at least 120 points, gain 1 stack of Premixed Hue every 1s, up to 25 stacks. Each stack of Premixed Hue increases the Spectro DMG Bonus of Additive Color by 55%. No Premixed Hue is gained while casting Additive Color. When Additive Color ends, remove all stacks of Premixed Hue. Lynae loses a stack of Premixed Hue every 0.5s when Lumiflow is below 120 points. While Lynae is out of combat, with at least 120 points of Lumiflow, gain 1 stack of Premixed Hue every 0.5s; when Lumiflow is below 120 points, lose 1 stack of Premixed Hue every 1s."
      ]
    },
    {
      "sequence": 4,
      "id": "shadows-of-a-wind-racer",
      "name": "Shadows of a Wind Racer",
      "descriptions": [
        "ATK is increased by 20%."
      ]
    },
    {
      "sequence": 5,
      "id": "visions-of-a-future-unbound",
      "name": "Visions of a Future Unbound",
      "descriptions": [
        "The DMG Multiplier of Resonance Liberation - Prismatic Overblast is increased by 70%."
      ]
    },
    {
      "sequence": 6,
      "id": "painted-in-my-true-color",
      "name": "Painted in My True Color",
      "descriptions": [
        "Each time Kaleidoscopic Parade - Graffiti Blast or Kaleidoscopic Parade - Mid-air Heavy Attack is cast, Lynae gains 1 stack of Color of Soul, up to 3 stacks. Each stack of Color of Soul increases the DMG the target takes from Basic Attack - Iridescent Splash and Basic Attack - Visual Impact by 30%. After casting Basic Attack - Iridescent Splash or Basic Attack - Visual Impact, all stacks of Color of Soul are removed. Casting Basic Attack - Polychrome Leap resets the charges of Kaleidoscopic Parade - Mid-air Heavy Attack. Lynae is immune to interruptions, and DMG taken is reduced by 30% during Kaleidoscopic Parade - Mid-air Heavy Attack. Lynae now stays in Kaleidoscopic ParadeKaleidoscopic ParadeCasting Basic Attack - Spark Collision sends Lynae into Kaleidoscopic Parade. In this state, Lynae moves faster and continuously recovers Lumiflow when she moves on the ground or casts Kaleidoscopic Parade - Basic Attack, Kaleidoscopic Parade - Ground Heavy Attack, Kaleidoscopic Parade - Mid-air Heavy Attack, Kaleidoscopic Parade - Mid-air Attack, Additive Color, Dodge, Intro Skill, or Basic Attack - To a Vivid Tomorrow!. after casting Outro Skill - Let's Hit the Road!. The LumiflowLumiflowMax 120 points. During Kaleidoscopic Parade: - Restore 20% of Lumiflow per second when Lynae is moving on the ground/climbing, or performs a successful Dodge on the ground, or within a certain time during Kaleidoscopic Parade - Basic Attack, Kaleidoscopic Parade - Ground Heavy Attack, Kaleidoscopic Parade - Mid-air Heavy Attack, Kaleidoscopic Parade - Dodge Counter, Additive Color, ground Dodge, Intro Skill, or Basic Attack - To a Vivid Tomorrow!. - Lumiflow starts to deplete by 20% per second while Lynae is staying still on the ground/climbing/swimming or off the field, or after a certain time following the use of the skills listed above. - Lumiflow does not change while Lynae is not in any of the states described above. Exiting Kaleidoscopic Parade removes all Lumiflow. With 120 points of Lumiflow, Lynae's roller skating speed further increases. Speed Skating consumes STA over time. upper limit is increased from 120 to 360. At the max limit, Lynae's roller skating speed further increases. If Intro Skill is cast during Kaleidoscopic Parade, restore 120 points of Lumiflow."
      ]
    }
  ]
} as const satisfies CharacterReference;
