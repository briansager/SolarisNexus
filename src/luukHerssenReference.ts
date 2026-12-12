import type { CharacterReference } from './referenceTypes';

export const luukHerssenReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Luuk Herssen/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Skill (Reunion of All the Fallen) Aureole of Execution: Glare, Basic Attack - Golden Impale, Ichor Blade fixed DMG, Ichor Deposit DMG, cooldowns, and Concerto Regen were truncated on wiki fetch; no values inferred.',
      'Resonance Liberation (Rewritten in Winter\'s Margins), Forte Circuit, Intro Skill, Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Luuk Herssen',
  roles: [
    'Main Damage Dealer',
    'Basic Attack DMG',
    'Tune Strain'
  ],
  recommendedWeaponId: 'daybreakers-spine',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 824.0, baseAtk: 37.0, baseDef: 91.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2142.4, baseAtk: 96.2, baseDef: 232.96 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2692.83, baseAtk: 123.21, baseDef: 292.11 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4080.86, baseAtk: 185.0, baseDef: 442.26 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4622.64, baseAtk: 213.86, baseDef: 501.41 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5323.04, baseAtk: 244.57, baseDef: 576.94 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 5875.12, baseAtk: 273.06, baseDef: 635.18 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6567.28, baseAtk: 304.14, baseDef: 709.8 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7117.71, baseAtk: 330.78, baseDef: 769.22 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 7813.0, baseAtk: 363.71, baseDef: 844.59 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8361.95, baseAtk: 382.21, baseDef: 903.6 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9055.76, baseAtk: 413.17, baseDef: 978.25 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 9606.04, baseAtk: 431.67, baseDef: 1037.26 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10300.0, baseAtk: 462.5, baseDef: 1112.2 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'Fractured Exoswarm Pendant': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { "Suncoveter's Reach": 3, Edelschnee: 4, 'Worn Exoswarm Pendant': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { "Suncoveter's Reach": 6, Edelschnee: 8, 'Worn Exoswarm Pendant': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { "Suncoveter's Reach": 9, Edelschnee: 12, 'Chipped Exoswarm Pendant': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { "Suncoveter's Reach": 12, Edelschnee: 16, 'Chipped Exoswarm Pendant': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { "Suncoveter's Reach": 16, Edelschnee: 20, 'Intact Exoswarm Pendant': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      "Suncoveter's Reach": 46,
      Edelschnee: 60,
      'Fractured Exoswarm Pendant': 4,
      'Worn Exoswarm Pendant': 12,
      'Chipped Exoswarm Pendant': 12,
      'Intact Exoswarm Pendant': 4
    }
  },
  mechanics: [
    'Tune Strain - Shifting (25s): inflicted by Mid-air Attack Stage 2/3 Scythe: Resection (Jump input), Golden Reflux, and Aureole of Execution. When hit by Tune Break, Tune Strain - Shifting is replaced with Tune Strain - Interfered.',
    'Mid-air Scythe Stances: in mid-air, Stages 2 and 3 branch by input—Normal Attack casts Scythe: Dissection, while Jump casts Scythe: Resection (inflicts Tune Strain - Shifting for 25s and reduces DMG taken by 15% for 1s). Mid-air combo does not reset while airborne.',
    'Aureole of Execution Cycle (Ring → Breach → Glare): casting Basic Attack Stage 4 or Mid-air Attack Stage 3 replaces Resonance Skill with Aureole of Execution (Basic Attack DMG, usable in mid-air). Ring and Breach reset Mid-air Attack to Stage 1 and arm Basic Attack - Golden Impale; Breach hurls an Ichor Blade (fixed Spectro Basic Attack DMG); Glare spawns an Ichor Deposit that detonates after 5s.',
    "Endnotes on the Endgame (max 3 stacks): each Aureole of Execution cast grants 1 stack, increasing Resonance Liberation Rewritten in Winter's Margins DMG Multiplier by 25% per stack (removed on Liberation cast or switching out)."
  ],
  modes: [],
  skills: [
    {
      id: 'such-is-light',
      category: 'Basic Attack',
      name: 'Such is Light',
      actions: [
        { name: 'Stage 1', level1: '20.40% + 20.40%', level10: '40.56% + 40.56%' },
        { name: 'Stage 2', level1: '30.26% + 45.39%', level10: '60.16% + 90.24%' },
        { name: 'Stage 3', level1: '2.53%×30', level10: '5.02%×30' },
        { name: 'Stage 4', level1: '48.45%', level10: '96.33%' },
        { name: 'Heavy Attack', level1: '45.90%', level10: '91.26%', staminaCost: 25 },
        { name: 'Mid-air Attack Stage 1', level1: '28.90%', level10: '57.46%' },
        { name: 'Mid-air Attack Stage 2 (Scythe: Dissection)', level1: '14.20% + 14.20% + 18.93%', level10: '28.23% + 28.23% + 37.63%' },
        { name: 'Mid-air Attack Stage 3 (Scythe: Dissection)', level1: '21.59% + 21.59% + 28.79%', level10: '42.93% + 42.93% + 57.24%' },
        { name: 'Mid-air Attack Stage 2 (Scythe: Resection)', level1: '25.36% + 25.36%', level10: '50.42% + 50.42%' },
        { name: 'Mid-air Attack Stage 3 (Scythe: Resection)', level1: '37.69% + 37.69%', level10: '74.92% + 74.92%' },
        { name: 'Mid-air Attack Stage 4 (Plunging Attack)', level1: '52.70%', level10: '104.78%', staminaCost: 30 },
        { name: 'Ground Dodge Counter', level1: '63.33% + 63.33%', level10: '125.90% + 125.90%' },
        { name: 'Mid-air Dodge Counter', level1: '129.20%', level10: '256.87%' }
      ],
      descriptions: [
        'Perform up to 4 consecutive ground attacks or 4 mid-air attacks, dealing Spectro DMG. Heavy Attack leaps into the air.',
        'Mid-air Stages 2 and 3 branch into Scythe: Dissection (Normal Attack) or Scythe: Resection (Jump; inflicts Tune Strain - Shifting for 25s and reduces DMG taken by 15% for 1s). Ground Dodge Counter chains into Basic Attack Stage 3.'
      ]
    },
    {
      id: 'reunion-of-all-the-fallen',
      category: 'Resonance Skill',
      name: 'Reunion of All the Fallen',
      actions: [
        { name: 'Golden Reflux', level1: '101.20%', level10: '201.20%' },
        { name: 'Aureole of Execution: Ring', level1: '13.36%×5 + 44.53%', level10: '26.56%×5 + 88.53%', damageClassification: 'Basic Attack DMG' },
        { name: 'Aureole of Execution: Breach', level1: '48.24%×3', level10: '95.91%×3', damageClassification: 'Basic Attack DMG' },
        { name: 'Aureole of Execution: Glare', damageClassification: 'Basic Attack DMG' },
        { name: 'Basic Attack - Golden Impale', damageClassification: 'Basic Attack DMG' },
        { name: 'Ichor Deposit', damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Golden Reflux (2 charges, usable in mid-air): flashes toward the target, dealing Spectro DMG and inflicting Tune Strain - Shifting for 25s.',
        'Aureole of Execution (Ring → Breach → Glare): replaces Resonance Skill after Basic Attack Stage 4 or Mid-air Attack Stage 3. Deals Basic Attack DMG, inflicts Tune Strain - Shifting (25s), and grants 1 stack of Endnotes on the Endgame (max 3).',
        'Glare, Golden Impale, Ichor Blade, Ichor Deposit multipliers, cooldowns, and Concerto Regen truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'rewritten-in-winters-margins',
      category: 'Resonance Liberation',
      name: "Rewritten in Winter's Margins",
      actions: [
        { name: "Rewritten in Winter's Margins" }
      ],
      descriptions: [
        'DMG Multiplier increased by 25% per stack of Endnotes on the Endgame (max 3 stacks; consumes all stacks on cast).',
        'Multipliers, cooldown, and Resonance Energy cost truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'spark-from-the-frost',
      category: 'Forte Circuit',
      name: 'Spark from the Frost',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'before-injection-of-dawn',
      category: 'Intro Skill',
      name: 'Before Injection of Dawn',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'bow-to-the-last-light',
      category: 'Outro Skill',
      name: 'Bow to the Last Light',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'pulses-under-the-snow',
      category: 'Inherent Skill',
      name: 'Pulses Under the Snow',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'uncaused-diagnosis',
      category: 'Inherent Skill',
      name: 'Uncaused Diagnosis',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'uncaused-diagnosis' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'pulses-under-the-snow' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ]
} as const satisfies CharacterReference;
