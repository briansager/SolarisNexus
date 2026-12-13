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
  ],
  chain: [
    {
      "sequence": 1,
      "id": "sword-sheathed-mind-unclouded",
      "name": "Sword Sheathed, Mind Unclouded",
      "descriptions": [
        "Thus Spoke the Blade: To Teach, Thus Spoke the Blade: To Save, and Thus Spoke the Blade: To Sacrifice can no longer be interrupted. Qiuyuan gains 20% Crit. Rate increase."
      ]
    },
    {
      "sequence": 2,
      "id": "o-blade-i-who-teach-no-more",
      "name": "O Blade, I, Who Teach No More",
      "descriptions": [
        "Bamboo ShadeBamboo ShadeWhen Qiuyuan holds 400 points of Swordster's Soliloquy, he obtains the Bamboo's Shade effect, allowing all nearby active Resonators in the team to gain 30% Echo Skill DMG Bonus for 30s. now grants an additional 30% Echo Skill DMG Amplification to all nearby Resonators in the team."
      ]
    },
    {
      "sequence": 3,
      "id": "o-blade-i-who-save-no-more",
      "name": "O Blade, I, Who Save No More",
      "descriptions": [
        "The DMG Multiplier of Resonance Liberation Sundering Strike is increased by 500%. If Concerto Energy is full when not in the Inksplash of Mind state, Qiuyuan's Resonance Skill is replaced with Resonance Skill Straw Cape in Drizzly Rain, available once every 20s. Upon casting Straw Cape in Drizzly Rain, the Quietude Within effect immediately ends and 60 Concerto Energy is consumed to deal Aero DMG equal to 500% of Qiuyuan's ATK, considered Echo Skill DMG, and restore 400 points of Swordster's SoliloquySwordster's SoliloquyQiuyuan can hold up to 600 points of Swordster's Soliloquy. - 100 points of Swordster's Soliloquy is obtained when performing Basic Attack Stage 3. - 100 points of Swordster's Soliloquy is obtained when performing each stage of Thus Spoke the Blade: Inkwash. - 100 points of Swordster's Soliloquy is obtained when performing Dodge Counter. - 400 points of Swordster's Soliloquy is obtained when performing Intro Skill. - Swordster's Soliloquy cannot be obtained during the Inksplash of Mind state. - Swordster's Soliloquy is cleared when the Inksplash of Mind state ends.. The next Basic Attack is replaced with Thus Spoke the Blade: Inkwash Stage 3. Upon casting Straw Cape in Drizzly Rain, Qiuyuan cannot gain the Quietude Within effect the next time he enters Inksplash of MindInksplash of MindWhen Swordster's Soliloquy is full, Qiuyuan enters the Inksplash of Mind state for 8s. During this state, Heavy Attack is replaced by Heavy Attack Thus Spoke the Blade: To Save. In this state, hold Normal Attack to consume Swordster's Soliloquy to perform Heavy Attack Thus Spoke the Blade: To Teach, Thus Spoke the Blade: To Save, and Thus Spoke the Blade: To Sacrifice in order, dealing Aero DMG, considered as Heavy Attack DMG. - Inksplash of Mind ends when Swordster's Soliloquy is used up.. Thus Spoke the Blade: To Teach, Thus Spoke the Blade: To Save, and Thus Spoke the Blade: To Sacrifice gain 600% DMG Multiplier increase and additionally restore 30 point of Concerto Energy on hit. When not in Co-op mode, upon casting Straw Cape in Drizzly Rain, the next Outro Skill is replaced with Outro Skill Sheath Fallen, New Shoots Revealed, which deals Aero DMG equal to 500% of Qiuyuan's ATK, considered Echo Skill DMG."
      ]
    },
    {
      "sequence": 4,
      "id": "o-blade-i-who-sacrifice-no-more",
      "name": "O Blade, I, Who Sacrifice No More",
      "descriptions": [
        "ATK is increased by 20%."
      ]
    },
    {
      "sequence": 5,
      "id": "o-blade-i-who-await-to-be-wielded",
      "name": "O Blade, I, Who Await to be Wielded",
      "descriptions": [
        "Qiuyuan now ignores 15% of the target's DEF when dealing damage."
      ]
    },
    {
      "sequence": 6,
      "id": "thus-i-heard-thus-i-saw-thus-i-spoke",
      "name": "Thus I Heard, Thus I Saw, Thus I Spoke",
      "descriptions": [
        "Casting Heavy Attack Thus Spoke the Blade: To Sacrifice stagnates nearby targets for 5s or until the targets are damaged or until Qiuyuan is switched off the field. This effect is not available in the Co-op Mode. When Qiuyuan is the active Resonator in the team, upon exiting Inksplash of MindInksplash of MindWhen Swordster's Soliloquy is full, Qiuyuan enters the Inksplash of Mind state for 8s. During this state, Heavy Attack is replaced by Heavy Attack Thus Spoke the Blade: To Save. In this state, hold Normal Attack to consume Swordster's Soliloquy to perform Heavy Attack Thus Spoke the Blade: To Teach, Thus Spoke the Blade: To Save, and Thus Spoke the Blade: To Sacrifice in order, dealing Aero DMG, considered as Heavy Attack DMG. - Inksplash of Mind ends when Swordster's Soliloquy is used up., he deals Aero DMG equal to 600% of his ATK to all targets within range, considered Echo Skill DMG. Casting Resonance Skill Straw Cape in Drizzly Rain increases Qiuyuan's Crit. DMG by 100% for 6s. Switching to another Resonator ends this effect early."
      ]
    }
  ]
} as const satisfies CharacterReference;
