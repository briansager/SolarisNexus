import type { CharacterReference } from './referenceTypes';

export const hiyukiReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Hiyuki/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Basic Attack (Flaming Sakura Blade Art) Lv. 1/10 multipliers and STA costs were truncated on wiki fetch; no values inferred.',
      'Resonance Skill, Resonance Liberation (Foreclaiming: Inward Vision / Foreclaiming: Blade Liberation), Forte Circuit (Frostheart / Iai Stance), Intro Skill (Frostedge), Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Hiyuki',
  roles: [
    'Main Damage Dealer',
    'Resonance Liberation DMG',
    'Glacio Chafe'
  ],
  recommendedWeaponId: 'frostburn',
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
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Exoswarm Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Our Choice': 3, Redbell: 4, 'MF Exoswarm Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Our Choice': 6, Redbell: 8, 'MF Exoswarm Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Our Choice': 9, Redbell: 12, 'HF Exoswarm Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Our Choice': 12, Redbell: 16, 'HF Exoswarm Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Our Choice': 16, Redbell: 20, 'FF Exoswarm Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Our Choice': 46,
      Redbell: 60,
      'LF Exoswarm Core': 4,
      'MF Exoswarm Core': 12,
      'HF Exoswarm Core': 12,
      'FF Exoswarm Core': 4
    }
  },
  mechanics: [
    'Dedication (Present Self, max 300): restored by Basic Attack - Present Self Stage 3 (+100; +100 more if enhanced by Resonance Skill - Present Self) and Intro Skill - Frostedge (+200). At 300 Dedication, Heavy Attack - Frost Splinter: Present Self and Resonance Liberation Foreclaiming: Inward Vision become available.',
    'Foreclaimed Self & Frostheart: casting Foreclaiming: Inward Vision enters Foreclaimed Self. Normal Attack - Foreclaimed Self hits and Resonance Skill casts restore Frostheart; with sufficient Frostheart, tap Dodge after certain attacks to enter Iai Stance and tap Normal Attack to cast Basic Attack - Iai.',
    'Whiteout Bitterfrost (max 3) & Snowforged Blade (max 3): each Basic Attack - Iai grants 1 Whiteout Bitterfrost. At 3 stacks, Heavy Attack becomes Heavy Attack - Bitterfrost: Foreclaimed Self, consuming 3 Whiteout Bitterfrost to grant 1 Snowforged Blade. Holding Resonance Liberation in Foreclaimed Self consumes Snowforged Blade stacks to boost Foreclaiming: Blade Liberation DMG (unspent stacks are reserved).'
  ],
  modes: [],
  skills: [
    {
      id: 'flaming-sakura-blade-art',
      category: 'Basic Attack',
      name: 'Flaming Sakura Blade Art',
      actions: [
        { name: 'Basic Attack - Present Self' },
        { name: 'Heavy Attack - Frost Splinter: Present Self', damageClassification: 'Resonance Liberation DMG' },
        { name: 'Mid-air Attack - Present Self' },
        { name: 'Dodge Counter - Present Self' },
        { name: 'Basic Attack - Foreclaimed Self', damageClassification: 'Resonance Liberation DMG' },
        { name: 'Heavy Attack - Foreclaimed Self', damageClassification: 'Resonance Liberation DMG' },
        { name: 'Heavy Attack - Bitterfrost: Foreclaimed Self', damageClassification: 'Resonance Liberation DMG' },
        { name: 'Mid-air Attack - Foreclaimed Self', damageClassification: 'Resonance Liberation DMG' }
      ],
      descriptions: [
        'Present Self: 3-stage Basic Attack (Stage 3 applies Glacio Chafe). At 300 Dedication, Heavy Attack - Frost Splinter fires 3 arrows (Resonance Liberation DMG, immune to interruption and incoming DMG), consumes 300 Dedication, applies Glacio Chafe, and unlocks Foreclaiming: Inward Vision.',
        'Foreclaimed Self: 5-stage Basic Attack (Stages 3–5 apply Glacio Chafe) and 3-stage Mid-air Attack (Stages 2–3 apply Glacio Chafe), all considered Resonance Liberation DMG.',
        'Heavy Attack - Foreclaimed Self: holds breath and thrusts forward (can counter/neutralize an incoming hit, Stagnate nearby targets, and chain into Stage 4). At 3 Whiteout Bitterfrost, replaced by Heavy Attack - Bitterfrost: Foreclaimed Self (grants 1 Snowforged Blade, applies Glacio Chafe).',
        'Multipliers and STA costs truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'frostblight',
      category: 'Resonance Skill',
      name: 'Frostblight',
      actions: [],
      descriptions: [
        'Casting Resonance Skill - Present Self enhances the next Basic Attack - Present Self Stage 3 to restore an additional 100 Dedication (ends if switched out). Multipliers and cooldown truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'foreclaiming',
      category: 'Resonance Liberation',
      name: 'Foreclaiming',
      actions: [
        { name: 'Foreclaiming: Inward Vision' },
        { name: 'Foreclaiming: Blade Liberation' }
      ],
      descriptions: [
        'Foreclaiming: Inward Vision transforms Hiyuki into Foreclaimed Self.',
        'Foreclaiming: Blade Liberation can be held to consume Snowforged Blade stacks (up to 3) to increase its Glacio DMG Multiplier.',
        'Multipliers, cooldown, and Resonance Energy cost truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'everfrost-dominion',
      category: 'Forte Circuit',
      name: 'Everfrost Dominion',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'frostedge',
      category: 'Intro Skill',
      name: 'Frostedge',
      actions: [{ name: 'Frostedge' }],
      descriptions: [
        'Restores 200 points of Dedication in Present Self. Multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'snowlight-blessing',
      category: 'Outro Skill',
      name: 'Snowlight Blessing',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'fine-snow',
      category: 'Inherent Skill',
      name: 'Fine Snow',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'ephemeral-realm',
      category: 'Inherent Skill',
      name: 'Ephemeral Realm',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'ephemeral-realm' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'fine-snow' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ]
} as const satisfies CharacterReference;
