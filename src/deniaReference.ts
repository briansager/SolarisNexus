import type { CharacterReference } from './referenceTypes';

export const deniaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Denia/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Basic Attack - Stagecraft Form Stage 1 Lv. 10 is partially masked as "32.**%" on the wiki table; verify exact value.',
      'Banish - Breakdown Form Stage 2 Lv. 10 multiplier is missing from the wiki table (only Lv. 1–9 listed, ending at 104.16%); no value inferred.',
      'Resonance Liberation (Final Act) multipliers, cooldown, and Resonance Energy cost were truncated on wiki fetch; no values inferred.',
      "Forte Circuit, Intro Skills (It's Been A While! / Knock Knock), Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred."
    ]
  },
  title: 'Denia',
  roles: [
    'Main Damage Dealer',
    'Resonance Liberation DMG',
    'Traction'
  ],
  recommendedWeaponId: 'forged-dwarf-star',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 882.0, baseAtk: 34.0, baseDef: 94.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2293.2, baseAtk: 88.4, baseDef: 240.64 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2882.38, baseAtk: 113.22, baseDef: 301.74 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4368.1, baseAtk: 170.0, baseDef: 456.84 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4948.02, baseAtk: 196.52, baseDef: 517.94 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5697.72, baseAtk: 224.74, baseDef: 595.96 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6288.66, baseAtk: 250.92, baseDef: 656.12 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 7029.54, baseAtk: 279.48, baseDef: 733.2 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7618.72, baseAtk: 303.96, baseDef: 794.58 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 8362.95, baseAtk: 334.22, baseDef: 872.44 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8950.54, baseAtk: 351.22, baseDef: 933.39 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9693.18, baseAtk: 379.67, baseDef: 1010.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 10282.2, baseAtk: 396.67, baseDef: 1071.45 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 11025.0, baseAtk: 425.0, baseDef: 1148.87 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Mech Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Burning Judgment': 3, 'Dream of Stars': 4, 'MF Mech Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Burning Judgment': 6, 'Dream of Stars': 8, 'MF Mech Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Burning Judgment': 9, 'Dream of Stars': 12, 'HF Mech Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Burning Judgment': 12, 'Dream of Stars': 16, 'HF Mech Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Burning Judgment': 16, 'Dream of Stars': 20, 'FF Mech Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Burning Judgment': 46,
      'Dream of Stars': 60,
      'LF Mech Core': 4,
      'MF Mech Core': 12,
      'HF Mech Core': 12,
      'FF Mech Core': 4
    }
  },
  mechanics: [
    'Dual Forms (Stagecraft Form & Breakdown Form): attacking in Stagecraft Form grants Void Particle; in Breakdown Form, Void Particle is consumed and converted into Conformal Charge to unlock Final Act - Breakdown Form.',
    'Entropy Shift: casting Final Act - Stagecraft Form grants Entropy Shift: Breakdown Form (12s, +30% ATK) and switches to Breakdown Form. Casting Final Act - Breakdown Form grants Entropy Shift: Stagecraft Form, continuously restoring Void Particle.',
    "Dark Cores (max 3): gained (+1 every 12s) while in Entropy Shift states, or (+1) when casting Intro Skill It's Been A While! or Knock Knock. Holding a Dark Core replaces Beckon - Breakdown Form with Banish - Breakdown Form, whose Stage 2 consumes all Dark Cores for +150% DMG Multiplier per core (Resonance Liberation DMG)."
  ],
  modes: [
    {
      id: 'Tune Strain',
      descriptions: [
        'Resonance Mode - Tune Strain: Denia can inflict Tune Strain - Shifting and respond to Tune Strain - Interfered.',
        "For each stack of Tune Strain - Interfered on the target, each point of Denia's Tune Break Boost increases her total DMG against the target by 0.12%. While Denia is in the team, the max stack limit of Tune Strain - Interfered on a target is increased by 1."
      ]
    },
    {
      id: 'Fusion Burst',
      descriptions: [
        "Resonance Mode - Fusion Burst: pairs with Denia's Stagecraft Form / Breakdown Form rotation and Fusion Burst team triggers (enhanced further at S2 and S6)."
      ]
    }
  ],
  skills: [
    {
      id: 'dreamweavers-banquet',
      category: 'Basic Attack',
      name: "Dreamweaver's Banquet",
      actions: [
        {
          name: 'Stagecraft Form Stage 1',
          level1: '16.44%',
          sourceNotes: ['Wiki table masks Lv. 10 as 32.**%; omitted until verified.']
        },
        { name: 'Stagecraft Form Stage 2', level1: '15.18%×2', level10: '30.18%×2' },
        { name: 'Stagecraft Form Stage 3', level1: '12.82%×3', level10: '25.49%×3' },
        { name: 'Stagecraft Form Stage 4', level1: '64.38%', level10: '128.00%' },
        { name: 'Heavy Attack - Stagecraft Form', level1: '40.62%×2', level10: '80.76%×2', staminaCost: 20 },
        { name: 'Mid-air Attack - Stagecraft Form', level1: '14.88% + 22.32%', level10: '29.59% + 44.38%', staminaCost: 30 },
        { name: 'Dodge Counter - Stagecraft Form', level1: '24.82%×3', level10: '49.35%×3' },
        { name: 'Breakdown Form Stage 1', level1: '18.36%', level10: '36.51%' },
        { name: 'Breakdown Form Stage 2', level1: '18.87% + 7.08%×4', level10: '37.51% + 14.07%×4' },
        { name: 'Breakdown Form Stage 3', level1: '31.38%', level10: '62.39%' },
        { name: 'Breakdown Form Stage 4', level1: '17.88% + 41.71%', level10: '35.54% + 82.92%' },
        { name: 'Heavy Attack - Breakdown Form', level1: '68.94%', level10: '137.06%', staminaCost: 20 },
        { name: 'Mid-air Attack - Breakdown Form Stage 1', level1: '18.36%', level10: '36.51%', staminaCost: 5 },
        { name: 'Mid-air Attack - Breakdown Form Stage 2', level1: '18.87% + 7.08%×4', level10: '37.51% + 14.07%×4', staminaCost: 5 },
        { name: 'Mid-air Attack - Breakdown Form Stage 3', level1: '31.38%', level10: '62.39%', staminaCost: 5 },
        { name: 'Mid-air Attack - Breakdown Form Stage 4', level1: '17.88% + 41.71%', level10: '35.54% + 82.92%', staminaCost: 5 },
        { name: 'Mid-air Heavy Attack - Breakdown Form', level1: '14.88% + 22.32%', level10: '29.59% + 44.38%', staminaCost: 30 },
        { name: 'Dodge Counter - Breakdown Form', level1: '54.36%', level10: '108.08%' }
      ],
      descriptions: [
        'Both Stagecraft Form and Breakdown Form perform up to 4 consecutive Fusion DMG attacks. Breakdown Form also has a 4-stage Mid-air Attack combo.',
        'Heavy Attack - Breakdown Form pulls in nearby targets. Dodge Counters in either form chain directly into Stage 4.'
      ]
    },
    {
      id: 'bubbles-and-baits',
      category: 'Resonance Skill',
      name: 'Bubbles and Baits',
      actions: [
        { name: 'Phantom Bubble - Stagecraft Form', level1: '8.76%×3 + 26.28%', level10: '17.42%×3 + 52.25%', cooldownSeconds: 20 },
        { name: 'Beckon - Breakdown Form', level1: '15.65% + 7.30%×5', level10: '31.10% + 14.52%×5', cooldownSeconds: 4 },
        { name: 'Banish - Breakdown Form Stage 1', level1: '17.44%×3', level10: '34.68%×3', cooldownSeconds: 4, damageClassification: 'Resonance Liberation DMG' },
        {
          name: 'Banish - Breakdown Form Stage 2',
          level1: '56.34%',
          damageClassification: 'Resonance Liberation DMG',
          sourceNotes: ['Wiki table omits Lv. 10 (Lv. 9 is 104.16%); omitted until verified.']
        }
      ],
      descriptions: [
        'Phantom Bubble - Stagecraft Form and Beckon - Breakdown Form pull in nearby targets and deal Fusion DMG.',
        'While holding a Dark Core, Beckon - Breakdown Form is replaced with Banish - Breakdown Form (shares 4s cooldown; usable in mid-air).',
        'Banish - Breakdown Form Stage 2 consumes all Dark Cores, increasing its DMG Multiplier by 150% per Dark Core consumed (considered Resonance Liberation DMG).'
      ]
    },
    {
      id: 'final-act',
      category: 'Resonance Liberation',
      name: 'Final Act',
      actions: [
        { name: 'Final Act - Stagecraft Form' },
        { name: 'Final Act - Breakdown Form' }
      ],
      descriptions: [
        'Final Act - Stagecraft Form: deals Fusion DMG, grants Entropy Shift: Breakdown Form (+30% ATK for 12s), and switches to Breakdown Form.',
        'Final Act - Breakdown Form: available when Conformal Charge is full; grants Entropy Shift: Stagecraft Form (continuously restores Void Particle).',
        'Multipliers, cooldown, and Resonance Energy cost truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'flawless',
      category: 'Forte Circuit',
      name: '"Flawless"',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'formal-greetings',
      category: 'Intro Skill',
      name: 'Formal Greetings',
      actions: [],
      descriptions: [
        "Casting Intro Skill It's Been A While! or Knock Knock grants 1 Dark Core. Multipliers truncated on wiki fetch; see provenance.unresolved."
      ]
    },
    {
      id: 'unfinished-lies',
      category: 'Outro Skill',
      name: 'Unfinished Lies',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'vestiges-of-falsehood',
      category: 'Inherent Skill',
      name: 'Vestiges of Falsehood',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'etched-colors',
      category: 'Inherent Skill',
      name: 'Etched Colors',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'shattered-hours',
      category: 'Tune Break',
      name: 'Shattered Hours',
      actions: [],
      descriptions: [
        "When the target's Off-Tune Level is full, Denia can cast Tune Break on the target.",
        "In Resonance Mode - Tune Strain: Denia can inflict Tune Strain - Shifting and respond to Tune Strain - Interfered. For each stack of Tune Strain - Interfered on the target, each point of Denia's Tune Break Boost increases her total DMG against the target by 0.12%. While Denia is in the team, the max stack limit of Tune Strain - Interfered on a target is increased by 1."
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'etched-colors' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'vestiges-of-falsehood' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "silent-glows-in-a-dimlit-dream",
      "name": "Silent Glows in a Dimlit Dream",
      "descriptions": [
        "Crit. DMG is increased by 30%. When performing Resonance Skill Phantom Bubble - Stagecraft Form, or Resonance Skill Banish - Breakdown Form, Basic Attack - Breakdown Form Stage 3, Basic Attack - Breakdown Form Stage 4, Mid-air Attack - Breakdown Form Stage 3, and Mid-air Attack - Breakdown Form Stage 4, Denia becomes immune to interruption. When Denia enters combat in Stagecraft Form, she obtains the Entropy Shift: Stagecraft FormEntropy Shift: Breakdown FormGrants 1 point of Void Particle per second. Obtaining this effect removes the Entropy Shift: Breakdown Form effect. effect for 30s. When Denia enters combat in Breakdown Form, she obtains the Entropy Shift: Breakdown FormEntropy Shift: Breakdown FormIncreases ATK by 30%. Obtaining this effect removes the Entropy Shift: Stagecraft Form effect. effect for 12s."
      ]
    },
    {
      "sequence": 2,
      "id": "tossed-in-the-tides-of-reality",
      "name": "Tossed in the Tides of Reality",
      "descriptions": [
        "When Denia is in Resonance Mode - Fusion Burst, after a Resonator in the team inflicts Fusion BurstFusion Burst- When Fusion Burst is stacked to its max, all stacks will be removed to trigger an explosion, dealing Fusion DMG to the target and nearby enemies. - Fusion Burst stacks up to 10 times by default. The higher the stacks, the more DMG dealt. on the target, they gain 50% Fusion DMG Bonus for 15s. After Fusion BurstFusion Burst- When Fusion Burst is stacked to its max, all stacks will be removed to trigger an explosion, dealing Fusion DMG to the target and nearby enemies. - Fusion Burst stacks up to 10 times by default. The higher the stacks, the more DMG dealt. is triggered on enemies near the active Resonator in the team, Denia gains 1 stacks of Degenerate Voidmatter for 15s, up to 10 stacks. Each stack of Degenerate Voidmatter causes Denia to ignore 1% of the target's Fusion RES. This effect ends when Denia switches modes. When Denia is in Resonance Mode - Tune Strain, her Forte Circuit effect is enhanced: After a Resonator in the team inflicts Tune Strain - ShiftingTune Strain - ShiftingCertain Resonators can inflict Tune Strain - Shifting on the target. During this state, if the affected target is hit by Tune Break, their Tune Strain - Shifting state is replaced with Tune Strain - Interfered. on the target, their Tune Break Boost is increased by 20 for 15s, and the target's Off-Tune Level is increased by 100% of the max. This effect can only be triggered once per 300s on the same target. This effect ends when Denia switches forms. The DMG Multiplier of Resonance Skill Banish - Breakdown Form is increased by 40%."
      ]
    },
    {
      "sequence": 3,
      "id": "through-dark-and-wind-the-erlking-follows",
      "name": "Through Dark and Wind, the Erlking Follows",
      "descriptions": [
        "The DMG Multiplier of Resonance Liberation Final Act - Breakdown Form is increased by 80%. Denia now holds up to 5 Dark CoreDark Cores- When holding a Dark Core, replace Resonance Skill Beckon - Breakdown Form with Banish - Breakdown Form. - Denia can hold up to 3 Dark Cores. - While in the Entropy Shift states, Denia obtains 1 Dark Core every 12s. - Casting Intro Skill It's Been A While! and Intro Skill Knock Knock grants 1 Dark Core.. While in Entropy ShiftEntropy ShiftEntropy Shift: Stagecraft Form Grants 1 point of Void Particle per second. Obtaining this effect removes the Entropy Shift: Breakdown Form effect. Entropy Shift: Breakdown Form Increases ATK by 30%. Obtaining this effect removes the Entropy Shift: Stagecraft Form effect., the shortest interval at which she can obtain Dark CoreDark Core- When holding a Dark Core, replace Resonance Skill Beckon - Breakdown Form with Banish - Breakdown Form. - Denia can hold up to 3 Dark Cores. - While in the Entropy Shift states, Denia obtains 1 Dark Core every 12s. - Casting Intro Skill It's Been A While! and Intro Skill Knock Knock grants 1 Dark Core. is reduced to 6s. The Entropy Shift: Stagecraft FormEntropy Shift: Breakdown FormGrants 1 point of Void Particle per second. Obtaining this effect removes the Entropy Shift: Breakdown Form effect. effect is enhanced and now grants 4 points of Void ParticleVoid ParticleWhen in Breakdown Form while holding Void Particle, Normal Attack consumes Void Particle on hit and grants the following effects: - The skill DMG is considered Resonance Liberation DMG and the DMG Multiplier is increased by 50%. - Conformal Charge regenerates 100% faster. Denia can hold up to 100 points of Void Particle. - While in Stagecraft Form, dealing damage through Normal Attack grants Void Particle. - Casting Intro Skill It’s Been A While!, Intro Skill Knock Knock, or Resonance Skill Phantom Bubble - Stagecraft Form grants 25 points of Void Particle. per second. The Entropy Shift: Breakdown FormEntropy Shift: Breakdown FormIncreases ATK by 30%. Obtaining this effect removes the Entropy Shift: Stagecraft Form effect. effect is enhanced: Casting Resonance Liberation Final Act - Breakdown Form additionally restores 30 points of Concerto Energy. Denia's Inherent Skill Vestiges of Falsehood is enhanced: Upon entering combat, Dark CoreDark Core- When holding a Dark Core, replace Resonance Skill Beckon - Breakdown Form with Banish - Breakdown Form. - Denia can hold up to 3 Dark Cores. - While in the Entropy Shift states, Denia obtains 1 Dark Core every 12s. - Casting Intro Skill It's Been A While! and Intro Skill Knock Knock grants 1 Dark Core. and Void ParticleVoid ParticleWhen in Breakdown Form while holding Void Particle, Normal Attack consumes Void Particle on hit and grants the following effects: - The skill DMG is considered Resonance Liberation DMG and the DMG Multiplier is increased by 50%. - Conformal Charge regenerates 100% faster. Denia can hold up to 100 points of Void Particle. - While in Stagecraft Form, dealing damage through Normal Attack grants Void Particle. - Casting Intro Skill It’s Been A While!, Intro Skill Knock Knock, or Resonance Skill Phantom Bubble - Stagecraft Form grants 25 points of Void Particle. are restored to the max. This effect can be triggered once every 12s. When the number of Dark CoresDark Core- When holding a Dark Core, replace Resonance Skill Beckon - Breakdown Form with Banish - Breakdown Form. - Denia can hold up to 3 Dark Cores. - While in the Entropy Shift states, Denia obtains 1 Dark Core every 12s. - Casting Intro Skill It's Been A While! and Intro Skill Knock Knock grants 1 Dark Core. reaches the limit, casting Basic Attack - Stagecraft Form Stage 4 or Resonance Skill Phantom Bubble - Stagecraft Form consumes all Dark CoreDark Cores- When holding a Dark Core, replace Resonance Skill Beckon - Breakdown Form with Banish - Breakdown Form. - Denia can hold up to 3 Dark Cores. - While in the Entropy Shift states, Denia obtains 1 Dark Core every 12s. - Casting Intro Skill It's Been A While! and Intro Skill Knock Knock grants 1 Dark Core. and increases the DMG Multiplier of this skill by 1200%. The DMG dealt is considered Resonance Liberation DMG."
      ]
    },
    {
      "sequence": 4,
      "id": "from-the-far-beyond-to-the-far-beyond",
      "name": "From the Far Beyond, to the Far Beyond",
      "descriptions": [
        "The attack interval of Erosion Field is reduced to 3s."
      ]
    },
    {
      "sequence": 5,
      "id": "if-lies-patch-up-a-heart",
      "name": "If Lies Patch Up a Heart",
      "descriptions": [
        "The DMG of Resonance Liberation Final Act - Stagecraft Form is increased by 100%."
      ]
    },
    {
      "sequence": 6,
      "id": "may-you-find-your-sun-in-the-silence",
      "name": "May You Find Your Sun in the Silence",
      "descriptions": [
        "While in Entropy ShiftEntropy ShiftEntropy Shift: Stagecraft Form Grants 1 point of Void Particle per second. Obtaining this effect removes the Entropy Shift: Breakdown Form effect. Entropy Shift: Breakdown Form Increases ATK by 30%. Obtaining this effect removes the Entropy Shift: Stagecraft Form effect. states, gain 60% ATK increase and 60% Fusion DMG Bonus. While Denia is in Resonance Mode - Fusion Burst, after Erosion Field deals damage, trigger Fusion BurstFusion Burst- When Fusion Burst is stacked to its max, all stacks will be removed to trigger an explosion, dealing Fusion DMG to the target and nearby enemies. - Fusion Burst stacks up to 10 times by default. The higher the stacks, the more DMG dealt. on the target based on its max limit. The Fusion BurstFusion Burst- When Fusion Burst is stacked to its max, all stacks will be removed to trigger an explosion, dealing Fusion DMG to the target and nearby enemies. - Fusion Burst stacks up to 10 times by default. The higher the stacks, the more DMG dealt. DMG triggered gains a 200% DMG Multiplier increase against the main target and does not remove the Fusion BurstFusion Burst- When Fusion Burst is stacked to its max, all stacks will be removed to trigger an explosion, dealing Fusion DMG to the target and nearby enemies. - Fusion Burst stacks up to 10 times by default. The higher the stacks, the more DMG dealt. stacks on the targets hit. The effect can be triggered on the same target up to 1 time. When the target is damaged by Resonance Liberation Final Act: Breakdown Form, the effect's trigger count is reset. The trigger count can be reset for the same target once every 2s. While Denia is in Resonance Mode - Tune Strain, when Resonators in the team deal Tune Break DMG to Mistuned enemies in Tune Strain - ShiftingTune Strain - ShiftingCertain Resonators can inflict Tune Strain - Shifting on the target. During this state, if the affected target is hit by Tune Break, their Tune Strain - Shifting state is replaced with Tune Strain - Interfered., they additionally inflict 1 stack of Tune Strain - InterferedTune Strain - InterferedA target enters this state when they are hit by Tune Break under the Tune Strain - Shifting state. Resonators who can respond to Tune Strain - Interfered cause additional effects when attacking targets in this state. Tune Strain - Interfered lasts for 30s. on the target. This effect can only be triggered on the same target once every 3s."
      ]
    }
  ]
} as const satisfies CharacterReference;
