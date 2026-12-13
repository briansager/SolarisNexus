import type { CharacterReference } from './referenceTypes';

export const mornyeReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Mornye/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Skill (Resolution) Distributed Array cooldown and Concerto Regen values were truncated on wiki fetch; no values inferred.',
      'Resonance Liberation, Forte Circuit (Syntony Field / Relative Momentum / Heavy Attack - Inversion), Intro Skill, Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Mornye',
  roles: [
    'Support and Healer',
    'DEF-Scaling Healing',
    'Parry / Counter'
  ],
  recommendedWeaponId: 'starfield-calibrator',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 1230.0, baseAtk: 23.0, baseDef: 111.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 3198.0, baseAtk: 59.8, baseDef: 284.16 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 4019.64, baseAtk: 76.59, baseDef: 356.31 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 6091.58, baseAtk: 115.0, baseDef: 539.46 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 6900.3, baseAtk: 132.94, baseDef: 611.61 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 7945.8, baseAtk: 152.03, baseDef: 703.74 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 8769.9, baseAtk: 169.74, baseDef: 774.78 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 9803.1, baseAtk: 189.06, baseDef: 865.8 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 10624.74, baseAtk: 205.62, baseDef: 938.28 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 11662.61, baseAtk: 226.09, baseDef: 1030.22 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 12482.04, baseAtk: 237.59, baseDef: 1102.2 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 13517.7, baseAtk: 256.83, baseDef: 1193.25 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 14339.12, baseAtk: 268.33, baseDef: 1265.23 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 15375.0, baseAtk: 287.5, baseDef: 1356.64 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Mech Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Burning Judgment': 3, 'Gemini Spore': 4, 'MF Mech Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Burning Judgment': 6, 'Gemini Spore': 8, 'MF Mech Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Burning Judgment': 9, 'Gemini Spore': 12, 'HF Mech Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Burning Judgment': 12, 'Gemini Spore': 16, 'HF Mech Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Burning Judgment': 16, 'Gemini Spore': 20, 'FF Mech Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Burning Judgment': 46,
      'Gemini Spore': 60,
      'LF Mech Core': 4,
      'MF Mech Core': 12,
      'HF Mech Core': 12,
      'FF Mech Core': 4
    }
  },
  mechanics: [
    'Wide Field Observation Mode (30s): upon entering, Mornye generates a Syntony Field and builds Relative Momentum. Replaces Basic Attack with a 3-stage Wide Field Observation Mode combo, Dodge Counter with Wide Field Observation Mode Dodge Counter, and Resonance Skill with Distributed Array. Ends when switching out, no longer airborne, or using Utilities/environmental interactions.',
    'Relative Momentum & Heavy Attack - Inversion: while holding Normal Attack in Wide Field Observation Mode with below 100 Relative Momentum, Mornye cycles Stages 1–3; upon reaching 100 Relative Momentum, she casts Heavy Attack - Inversion instead.',
    'Aerial Mobility & Recovery: in Wide Field Observation Mode, moving consumes STA (STA cannot regenerate); directional Dodge flies at speed (up to 10s or until STA depletes); pressing Dodge when hit/launched immediately recovers (counts as a successful Dodge, up to 3 times per mode).',
    'DEF-Scaling Healing & Parry: Resonance Skill Expectation Error heals the team (scaling with DEF) and enters a Parry state (100% DMG reduction); being hit triggers Optimal Solution (Stagnates nearby targets, deals Fusion DMG, reduces Expectation Error CD by 2s).'
  ],
  modes: [
    {
      id: 'Ground State',
      descriptions: [
        'Default combat stance: 4-stage Ground State Calibration combo and Resonance Skill Expectation Error (DEF-scaling heal + Parry state).'
      ]
    },
    {
      id: 'Wide Field Observation Mode',
      descriptions: [
        'Wide Field Observation Mode (30s): generates a Syntony Field and builds Relative Momentum. Replaces Basic Attack with a 3-stage Wide Field Observation Mode combo, Dodge Counter with Wide Field Observation Mode Dodge Counter, and Resonance Skill with Distributed Array.'
      ]
    }
  ],
  skills: [
    {
      id: 'ground-state-calibration',
      category: 'Basic Attack',
      name: 'Ground State Calibration',
      actions: [
        { name: 'Basic Attack Stage 1', level1: '11.20% + 8.40%×2', level10: '22.27% + 16.71%×2' },
        { name: 'Basic Attack Stage 2', level1: '12.00% + 12.00% + 9.00%×4', level10: '23.86% + 23.86% + 17.90%×4' },
        { name: 'Basic Attack Stage 3', level1: '20.80% + 5.20%×6', level10: '41.36% + 10.34%×6' },
        { name: 'Basic Attack Stage 4', level1: '68.00%', level10: '135.20%' },
        { name: 'Heavy Attack', level1: '5.58% + 5.58% + 7.44%', level10: '11.10% + 11.10% + 14.80%', staminaCost: 25 },
        { name: 'Mid-air Attack', level1: '49.60%', level10: '98.61%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '81.60%', level10: '162.23%' },
        { name: 'Wide Field Observation Mode Stage 1', level1: '7.00%×4', level10: '13.92%×4' },
        { name: 'Wide Field Observation Mode Stage 2', level1: '13.00%×4', level10: '25.85%×4' },
        { name: 'Wide Field Observation Mode Stage 3', level1: '4.68%×4 + 16.64%×2', level10: '9.31%×4 + 33.09%×2' },
        { name: 'Wide Field Observation Mode Dodge Counter', level1: '13.00%×4', level10: '25.85%×4' }
      ],
      descriptions: [
        'Ground State: 4-stage Fusion DMG combo. Mid-air Attack chains into Basic Attack Stage 3; Ground Dodge Counter chains into Basic Attack Stage 2.',
        'Wide Field Observation Mode: 3-stage Fusion DMG combo and enhanced Dodge Counter (chains into Wide Field Observation Mode Stage 3).'
      ]
    },
    {
      id: 'resolution-mornye',
      category: 'Resonance Skill',
      name: 'Resolution',
      actions: [
        { name: 'Expectation Error Healing (DEF)', level1: '49 + 11.88% DEF', level10: '94 + 24.94% DEF', cooldownSeconds: 5 },
        { name: 'Optimal Solution DMG (ATK)', level1: '90.40%', level10: '179.73%' },
        { name: 'Distributed Array Healing (DEF)', level1: '225 + 54.00% DEF', level10: '427 + 113.40% DEF' },
        { name: 'Distributed Array DMG (ATK)', level1: '20.00%×4', level10: '39.77%×4' }
      ],
      descriptions: [
        'Expectation Error (5s CD): heals all nearby team Resonators (scales with DEF) and enters Parry state (100% DMG reduction). Being attacked triggers Optimal Solution (Stagnates nearby targets, deals Fusion DMG, reduces Expectation Error CD by 2s); otherwise, Normal Attack exits into Basic Attack Stage 2.',
        'Distributed Array (Wide Field Observation Mode): heals all nearby team Resonators (scales with DEF) and summons Hover Cannons to deal Fusion DMG. Cooldown and Concerto Regen truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'critical-protocol',
      category: 'Resonance Liberation',
      name: 'Critical Protocol',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'mass-energy-equivalence',
      category: 'Forte Circuit',
      name: 'Mass-Energy Equivalence',
      actions: [
        { name: 'Heavy Attack - Inversion' }
      ],
      descriptions: [
        'Governs Wide Field Observation Mode (30s), Syntony Field, Relative Momentum, and Heavy Attack - Inversion. Exact skill name and multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'convergence',
      category: 'Intro Skill',
      name: 'Convergence',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'recursion',
      category: 'Outro Skill',
      name: 'Recursion',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'blueprint',
      category: 'Inherent Skill',
      name: 'Blueprint',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'boundedness',
      category: 'Inherent Skill',
      name: 'Boundedness',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'decoupling',
      category: 'Tune Break',
      name: 'Decoupling',
      actions: [],
      descriptions: [
        'Mornye can respond to Tune Rupture - Interfered and Tune Strain - Interfered.',
        'Responding to Tune Rupture - Interfered: when any Resonator in the team deals Tune Break DMG and inflicts Tune Rupture - Interfered, Mornye casts Tune Rupture Response - Particle Jet (up to once every 8s per target).',
        "Responding to Tune Strain - Interfered: each stack on the target increases Mornye's total DMG against them (0.12% per point of Tune Break Boost), and increases the max Tune Strain - Interfered stack limit by 1 while Mornye is in the team.",
        'Mornye can perform Tune Break against targets with full Off-Tune Level.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'boundedness' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'blueprint' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "the-silent-observer",
      "name": "The Silent Observer",
      "descriptions": [
        "Basic Attack &#8211; Wide Field Observation Mode becomes immune to interruption. The duration of Interfered MarkerInterfered MarkerTargets affected by Tune Rupture - Interfered or Tune Strain - Interfered take increased DMG from all nearby Resonators in the team. For every 1% of Mornye's Energy Regen exceeding 100%, their DMG is increased by 0.25%, up to 40%. is extended by 150%. Interfered Marker now grants DMG increase even when the target is not affected by Tune Rupture - InterferedTune Rupture - InterferedA target enters this state when they are hit by Tune Break under the Tune Rupture - Shifting state. Resonators who can respond to Tune Rupture- Interfered cause additional effects when attacking targets in this state. Tune Rupture- Interfered lasts for 8s. or Tune Strain - InterferedTune Strain - InterferedA target enters this state when they are hit by Tune Break under the Tune Strain - Shifting state. Resonators who can respond to Tune Strain - Interfered cause additional effects when attacking targets in this state. Tune Strain - Interfered lasts for 30s.. When Mornye applies Observation MarkerObservation MarkerWhen a Resonator in the team deals Tune Break DMG to a target inflicted with Observation Marker, Mornye inflicts an Interfered Marker on the target for 8s. on a target, she also inflicts Interfered Marker."
      ]
    },
    {
      "sequence": 2,
      "id": "morning-star-of-entropy",
      "name": "Morning Star of Entropy",
      "descriptions": [
        "All nearby Resonators in the team gain Crit. DMG increase against targets with Interfered MarkerInterfered MarkerTargets affected by Tune Rupture - Interfered or Tune Strain - Interfered take increased DMG from all nearby Resonators in the team. For every 1% of Mornye's Energy Regen exceeding 100%, their DMG is increased by 0.25%, up to 40%.: Every 1% of Mornye's Energy Regen over 100% grants 0.2% Crit. DMG increase, up to 32%. Syntony FieldSyntony Field- Syntony Field lasts for 25s. - When the Syntony Field is generated, deal Fusion DMG, considered Resonance Liberation DMG. - Continuously restores HP for all nearby Resonators in the team within the Syntony Field, triggered once every 3s. - Increases the Off-Tune Buildup Rate of all nearby Resonators in the team within the Syntony Field by 50%. - Enhances the resistance to interruption of all nearby Resonators in the team within the Syntony Field. and High Syntony FieldHigh Syntony Field- High Syntony Field lasts for 25s. - Increases the DEF of all nearby Resonators in the team within the High Syntony Field by 20%. - Inherits the Syntony Field's boost to resistance to interruption and Off-Tune Buildup Rate. - Inherits the Syntony Field's healing effect and increases the Healing Multiplier by 40%. further increase the Off-Tune Buildup Rate of all nearby Resonators in the team by 20%."
      ]
    },
    {
      "sequence": 3,
      "id": "blueprint-of-recursion",
      "name": "Blueprint of Recursion",
      "descriptions": [
        "Casting Resonance Skill - Distributed Array additionally restores 25 points of Concerto Energy and 100 Relative MomentumRelative MomentumMornye can hold up to 100 points of Relative Momentum. While in Wide Field Observation Mode, she gains Relative Momentum when Basic Attack - Wide Field Observation Mode, Dodge Counter - Wide Field Observation Mode, or Resonance Skill - Distributed Array hits the target. Mornye cannot gain Relative Momentum during Heavy Attack - Inversion., triggered once every 25s."
      ]
    },
    {
      "sequence": 4,
      "id": "latent-variables-of-the-cosmos",
      "name": "Latent Variables of the Cosmos",
      "descriptions": [
        "The healing of High Syntony FieldHigh Syntony Field- High Syntony Field lasts for 25s. - Increases the DEF of all nearby Resonators in the team within the High Syntony Field by 20%. - Inherits the Syntony Field's boost to resistance to interruption and Off-Tune Buildup Rate. - Inherits the Syntony Field's healing effect and increases the Healing Multiplier by 40%. is increased by 30%."
      ]
    },
    {
      "sequence": 5,
      "id": "time-dilation-effect",
      "name": "Time Dilation Effect",
      "descriptions": [
        "The DMG Multiplier of Resonance Liberation - Critical Protocol is increased by 40%. The DMG Multiplier of Tune Rupture Response - Particle Jet is increased by 160%."
      ]
    },
    {
      "sequence": 6,
      "id": "to-the-far-shores-of-the-stars",
      "name": "To the Far Shores of the Stars",
      "descriptions": [
        "Resonance Liberation - Critical Protocol deals 400% more DMG. If Mornye has not engaged in combat for over 4s, she restores Resonance Energy equal to 10% of her Max Resonance Energy every 0.2s."
      ]
    }
  ]
} as const satisfies CharacterReference;
