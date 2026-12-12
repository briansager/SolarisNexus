import type { CharacterReference } from './referenceTypes';

export const qiuyuanReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Qiuyuan/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Forte Circuit (Verdant Edge) Thus Spoke the Blade: Inkwash / To Teach / To Save / To Sacrifice Lv. 1/10 multipliers and Inksplash of Mind exact duration/consumption were truncated on wiki fetch; no values inferred.',
      'Intro Skill, Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Qiuyuan',
  roles: [
    'Sub-DPS / Support',
    'Heavy Attack DMG',
    'Echo Skill DMG',
    'Crit. DMG & Echo Skill DMG Buff'
  ],
  recommendedWeaponId: 'emerald-sentence',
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
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Truth in Lies': 3, 'Wintry Bell': 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Truth in Lies': 6, 'Wintry Bell': 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Truth in Lies': 9, 'Wintry Bell': 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Truth in Lies': 12, 'Wintry Bell': 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Truth in Lies': 16, 'Wintry Bell': 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Truth in Lies': 46,
      'Wintry Bell': 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    "Swordster's Soliloquy (max 600): restored by Basic Attack Stage 3 (+100), each stage of Thus Spoke the Blade: Inkwash (+100), Dodge Counter (+100), and Intro Skill (+400). Cannot be gained in Inksplash of Mind; cleared when Inksplash of Mind ends.",
    "Soliloquy Thresholds (200 / 400 / 600): at 200, Basic Attack becomes Thus Spoke the Blade: Inkwash (4 stages, Heavy Attack DMG); at 400, grants Bamboo's Shade (+30% Echo Skill DMG Bonus to all nearby active team Resonators for 30s); at 600, enters Inksplash of Mind, consuming Swordster's Soliloquy to cast Thus Spoke the Blade: To Teach → To Save → To Sacrifice.",
    "Sundering Strike Crit. DMG Buff: for every 1% of Qiuyuan's Crit. Rate over 50%, increases all nearby active team Resonators' Crit. DMG by 2% for 30s (up to +30% Crit. DMG at 65% Crit. Rate)."
  ],
  modes: [],
  skills: [
    {
      id: 'inkwash',
      category: 'Basic Attack',
      name: 'Inkwash',
      actions: [
        { name: 'Stage 1', level1: '21.00%', level10: '41.76%' },
        { name: 'Stage 2', level1: '17.50% + 17.50%', level10: '34.80% + 34.80%' },
        { name: 'Stage 3', level1: '12.39% + 12.39% + 12.39% + 12.39% + 33.04%', level10: '24.64% + 24.64% + 24.64% + 24.64% + 65.69%' },
        { name: 'Heavy Attack', level1: '83.30%', level10: '165.61%', staminaCost: 20 },
        { name: 'Mid-air Attack', level1: '58.80%', level10: '116.91%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '98.00% + 14.00%×3', level10: '194.84% + 27.84%×3', damageClassification: 'Heavy Attack DMG' }
      ],
      descriptions: [
        'Perform up to 3 consecutive attacks dealing Aero DMG (Stage 3 restores 100 Swordster\'s Soliloquy).',
        'Heavy Attack chains into Basic Attack Thus Spoke the Blade: Inkwash Stage 4. Moments after a Basic or Heavy Attack, Qiuyuan becomes immune to the next incoming hit and automatically casts Dodge Counter (Heavy Attack DMG).'
      ]
    },
    {
      id: 'through-the-groves',
      category: 'Resonance Skill',
      name: 'Through the Groves',
      actions: [
        { name: 'Skill DMG', level1: '36.14%×3', level10: '71.84%×3', cooldownSeconds: 14, concertoGain: 10, damageClassification: 'Echo Skill DMG' },
        { name: 'Undaunted Wayfarer', level1: '16.26% + 16.26%×3 + 43.36%', level10: '32.33% + 32.33%×3 + 86.21%', cooldownSeconds: 14, concertoGain: 10, damageClassification: 'Echo Skill DMG' }
      ],
      descriptions: [
        'Press Resonance Skill to dash forward dealing Aero DMG (Echo Skill DMG). Casting upon being attacked negates that hit, Stagnates nearby enemies (ends if switched out), and grants interruption immunity during the skill.',
        'Hold Resonance Skill for Undaunted Wayfarer (usable in mid-air; consumes STA to dash through the air if no targets are nearby, dealing Echo Skill DMG on landing).'
      ]
    },
    {
      id: 'sundering-strike',
      category: 'Resonance Liberation',
      name: 'Sundering Strike',
      actions: [
        { name: 'Skill DMG', level1: '400.00%', level10: '795.24%', cooldownSeconds: 25, energyCost: 125, concertoGain: 20, damageClassification: 'Echo Skill DMG' }
      ],
      descriptions: [
        'Deals Aero DMG to targets in range (considered Echo Skill DMG).',
        "For every 1% of Qiuyuan's Crit. Rate over 50%, increases the Crit. DMG of all nearby active Resonators in the team by 2% for 30s (up to +30% Crit. DMG)."
      ]
    },
    {
      id: 'verdant-edge',
      category: 'Forte Circuit',
      name: 'Verdant Edge',
      actions: [
        { name: 'Thus Spoke the Blade: Inkwash', damageClassification: 'Heavy Attack DMG' },
        { name: 'Thus Spoke the Blade: To Teach' },
        { name: 'Thus Spoke the Blade: To Save' },
        { name: 'Thus Spoke the Blade: To Sacrifice' }
      ],
      descriptions: [
        "At 200 Swordster's Soliloquy, Basic Attack becomes Thus Spoke the Blade: Inkwash (4 stages, Heavy Attack DMG; each stage restores 100 Swordster's Soliloquy).",
        "At 400 Swordster's Soliloquy, grants Bamboo's Shade (+30% Echo Skill DMG Bonus to all nearby active team Resonators for 30s).",
        'At 600 Swordster\'s Soliloquy, enters Inksplash of Mind to cast To Teach → To Save → To Sacrifice. Multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'attack-the-must-defend',
      category: 'Intro Skill',
      name: 'Attack the Must-Defend',
      actions: [],
      descriptions: [
        "Restores 400 points of Swordster's Soliloquy. Exact skill name and multipliers truncated on wiki fetch; see provenance.unresolved."
      ]
    },
    {
      id: 'strike-before-ready',
      category: 'Outro Skill',
      name: 'Strike Before Ready',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'quietude-within',
      category: 'Inherent Skill',
      name: 'Quietude Within',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'drink-away-woes-age-old',
      category: 'Inherent Skill',
      name: 'Drink Away Woes Age-Old',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'drink-away-woes-age-old' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'quietude-within' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ]
} as const satisfies CharacterReference;
