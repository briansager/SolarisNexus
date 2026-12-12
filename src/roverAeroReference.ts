import type { CharacterReference } from './referenceTypes';

export const roverAeroReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Cycle of Wind, Omega Storm) & WuWa Wiki',
    verification: 'user-supplied',
    unresolved: [
      'Base HP/ATK/DEF checkpoints (Lv. 1–90) for Rover (Aero) were not listed in the retrieved snippets; checkpoints array left empty.',
      'Basic Attack (Wind Cutter), Resonance Skill (Illusion Breaker), and Intro Skill (Relentless Squall) Lv. 1/10 multipliers, STA costs, cooldowns, and Concerto Regen were not retrieved; no values inferred.'
    ]
  },
  title: 'Rover (Aero)',
  roles: [
    'Support and Healer',
    'Resonance Skill DMG',
    'Aero Erosion'
  ],
  recommendedWeaponId: 'bloodpacts-pledge',
  checkpoints: [],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Mysterious Code': 1, 'Pecok Flower': 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Mysterious Code': 1, 'Pecok Flower': 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Mysterious Code': 1, 'Pecok Flower': 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Mysterious Code': 1, 'Pecok Flower': 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Mysterious Code': 1, 'Pecok Flower': 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Mysterious Code': 5,
      'Pecok Flower': 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Windstring (max 120): restored by Mid-air Attack Cloudburst Dance (+25 per stage on hit), Intro Skill Relentless Squall (+20 on cast), and Basic Attack Stage 3/4 or Dodge Counter (+10 on hit).',
    'Mid-air Attack - Cloudburst Dance (2 stages, Resonance Skill DMG + team heal): cast by pressing Normal Attack right after Resonance Skill Awakening Gale, Intro Skill, or Heavy Attack Razor Wind.',
    'Resonance Skill - Unbound Flow (2 stages, Resonance Skill DMG, +20 Concerto per stage): at 120 Windstrings, Resonance Skill Awakening Gale becomes Unbound Flow (each stage consumes 60 Windstrings). Switching out after Stage 1 automatically triggers Stage 2.',
    'Negative Status Conversion (Skyfall Severance): pressing Resonance Skill in mid-air removes all stacks of Spectro Frazzle, Havoc Bane, Fusion Burst, Glacio Chafe, and Electro Flare from hit targets and inflicts 1 stack of Aero Erosion per stack removed.',
    'Aeolian Realm (Outro, 30s): grants all nearby team Resonators Aeolian Realm; hitting a target increases the maximum Aero Erosion stacks the target can receive by 3 for 10s (non-stackable).'
  ],
  modes: [],
  skills: [
    {
      id: 'wind-cutter',
      category: 'Basic Attack',
      name: 'Wind Cutter',
      actions: [
        { name: 'Stage 1' },
        { name: 'Stage 2' },
        { name: 'Stage 3' },
        { name: 'Stage 4' },
        { name: 'Heavy Attack' },
        { name: 'Heavy Attack: Razor Wind' },
        { name: 'Mid-air Attack' },
        { name: 'Dodge Counter' }
      ],
      descriptions: [
        'Perform up to 4 consecutive attacks dealing Aero DMG. Heavy Attack chains directly into Basic Attack Stage 3; holding Normal Attack after Basic Attack Stage 3, Dodge Counter, or Heavy Attack casts Heavy Attack: Razor Wind.',
        'Landing from Mid-air Attack chains into Basic Attack Stage 4 (or Resonance Skill Unbound Flow at max Windstrings). Lv. 1/10 multipliers omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'illusion-breaker',
      category: 'Resonance Skill',
      name: 'Illusion Breaker',
      actions: [
        { name: 'Awakening Gale' },
        { name: 'Skyfall Severance' }
      ],
      descriptions: [
        'Awakening Gale jumps into mid-air and slashes the target for Aero DMG (chains into Cloudburst Dance).',
        'Skyfall Severance (cast in mid-air) deals Aero DMG and converts all stacks of Spectro Frazzle, Havoc Bane, Fusion Burst, Glacio Chafe, and Electro Flare on hit targets into Aero Erosion stacks (1:1). Lv. 1/10 multipliers omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'omega-storm',
      category: 'Resonance Liberation',
      name: 'Omega Storm',
      actions: [
        { name: 'Skill DMG', level1: '270.00%', level10: '536.79%', cooldownSeconds: 24, energyCost: 150, concertoGain: 20 },
        { name: 'Healing', level1: '1100 + 36.67% ATK', level10: '2090 + 77.00% ATK' }
      ],
      descriptions: [
        'Unleashes the Eye of Tempest, dealing Aero DMG and healing all nearby Resonators in the team. Usable in mid-air close to the ground.'
      ]
    },
    {
      id: 'cycle-of-wind',
      category: 'Forte Circuit',
      name: 'Cycle of Wind',
      actions: [
        { name: 'Cloudburst Dance Stage 1', level1: '64.79%', level10: '128.80%', damageClassification: 'Resonance Skill DMG' },
        { name: 'Cloudburst Dance Stage 2', level1: '71.16%', level10: '141.47%', damageClassification: 'Resonance Skill DMG' },
        { name: 'Cloudburst Dance Healing', level1: '330 + 11.00% ATK', level10: '627 + 23.10% ATK' },
        { name: 'Unbound Flow Stage 1', level1: '17.26%×5', level10: '34.30%×5', concertoGain: 20, damageClassification: 'Resonance Skill DMG' },
        { name: 'Unbound Flow Stage 2', level1: '363.68%', level10: '723.03%', concertoGain: 20, damageClassification: 'Resonance Skill DMG' }
      ],
      descriptions: [
        'Mid-air Attack - Cloudburst Dance (2 stages): deals Aero DMG (considered Resonance Skill DMG), heals all nearby team Resonators, and restores 25 Windstrings per stage on hit.',
        'Resonance Skill - Unbound Flow (at 120 Windstrings): 2 stages consuming 60 Windstrings each (considered Resonance Skill DMG); switching out after Stage 1 auto-triggers Stage 2.'
      ]
    },
    {
      id: 'relentless-squall',
      category: 'Intro Skill',
      name: 'Relentless Squall',
      actions: [
        { name: 'Skill DMG' }
      ],
      descriptions: [
        'Deals Aero DMG, restores 20 Windstrings, and chains into Cloudburst Dance. Lv. 1/10 multipliers omitted pending verification; see provenance.unresolved.'
      ]
    },
    {
      id: 'storms-echo',
      category: 'Outro Skill',
      name: "Storm's Echo",
      actions: [],
      descriptions: [
        'Grants Aeolian Realm to all nearby Resonators in the team for 30s: hitting a target increases the maximum Aero Erosion stacks the target can receive by 3 for 10s (non-stackable).'
      ]
    },
    {
      id: 'sand-in-the-storm',
      category: 'Inherent Skill',
      name: 'Sand in the Storm',
      actions: [],
      descriptions: [
        'Casting Intro Skill Relentless Squall increases ATK by 20% for 10s.'
      ]
    },
    {
      id: 'boundless-winds',
      category: 'Inherent Skill',
      name: 'Boundless Winds',
      actions: [],
      descriptions: [
        'Increases Healing from Resonance Liberation Omega Storm by 20%.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'boundless-winds' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'sand-in-the-storm' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ]
} as const satisfies CharacterReference;
