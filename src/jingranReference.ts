import type { CharacterReference } from './referenceTypes';

export const jingranReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Jingran/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Base HP/ATK/DEF checkpoints (Lv. 1–90) were not listed in the retrieved wiki table; checkpoints array left empty.',
      'Resonance Skill (Malevolent Encounter: Encroaching Yin / Scorching Yang / Netherworld Traverse / Afterlife\'s Guide) Lv. 1/10 multipliers and cooldowns were truncated on wiki fetch; no values inferred.',
      'Resonance Liberation (Burial of Thousand Souls), Forte Circuit (Soul Raid / Stardome Meander / Wayfarer\'s Mark), Intro Skill (Question the Tombs), Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.',
      'Shadow Step fixed damage is listed as "30 + 25" in the wiki table (55 total Fusion DMG, unaffected by DMG Bonus effects).'
    ]
  },
  title: 'Jingran',
  roles: [
    'Main Damage Dealer',
    'Heavy Attack DMG'
  ],
  recommendedWeaponId: 'thousandfold-deliverance',
  checkpoints: [],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { "Forged Empyrean's Sigh": 3, 'Cloudperch Seed': 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { "Forged Empyrean's Sigh": 6, 'Cloudperch Seed': 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { "Forged Empyrean's Sigh": 9, 'Cloudperch Seed': 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { "Forged Empyrean's Sigh": 12, 'Cloudperch Seed': 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { "Forged Empyrean's Sigh": 16, 'Cloudperch Seed': 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      "Forged Empyrean's Sigh": 46,
      'Cloudperch Seed': 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Dual States (Yin Vessel & Yang Font): Yin Vessel uses Basic Attack - Drink Soul, Dodge Counter - Nether Dive, and Resonance Skill - Encroaching Yin; Yang Font uses Basic Attack - Devil\'s Bane, Dodge Counter - Light Watch, and Resonance Skill - Scorching Yang.',
    'Qi (max 300): restored by Basic Attack Stage 3 or Stage 4 in either state (+50), Dodge Counter / Netherworld Traverse / Afterlife\'s Guide / Intro Skill Question the Tombs (+100), and Resonance Liberation Burial of Thousand Souls or Heavy Attack Soul Raid / Stardome Meander with Wayfarer\'s Mark (+200).',
    'At 300 Qi, hold Normal Attack to consume 300 Qi and cast Heavy Attack - Soul Raid or Heavy Attack - Stardome Meander.',
    'Shadow Step: while in combat on the ground, directional Dodge deals fixed Fusion DMG (55 total; Basic Attack DMG, unaffected by DMG Bonus effects), can trigger a successful Dodge, and chains into Basic Attack Stage 2.'
  ],
  modes: [],
  skills: [
    {
      id: 'edge-of-life-and-death',
      category: 'Basic Attack',
      name: 'Edge of Life and Death',
      actions: [
        { name: 'Basic Attack - Drink Soul Stage 1', level1: '22.50%', level10: '44.74%' },
        { name: 'Basic Attack - Drink Soul Stage 2', level1: '18.75% + 18.75%', level10: '37.28% + 37.28%' },
        { name: 'Basic Attack - Drink Soul Stage 3', level1: '13.75%×4', level10: '27.33%×4', damageClassification: 'Heavy Attack DMG' },
        { name: 'Basic Attack - Drink Soul Stage 4', level1: '23.11% + 23.11% + 15.41% + 15.41%', level10: '45.95% + 45.95% + 30.63% + 30.63%', damageClassification: 'Heavy Attack DMG' },
        { name: "Basic Attack - Devil's Bane Stage 1", level1: '20.03%', level10: '39.82%' },
        { name: "Basic Attack - Devil's Bane Stage 2", level1: '30.02% + 20.01%', level10: '59.68% + 39.79%' },
        { name: "Basic Attack - Devil's Bane Stage 3", level1: '24.01% + 24.01% + 32.01%', level10: '47.73% + 47.73% + 63.64%', damageClassification: 'Heavy Attack DMG' },
        { name: "Basic Attack - Devil's Bane Stage 4", level1: '43.74% + 6.25%×3', level10: '86.95% + 12.43%×3', damageClassification: 'Heavy Attack DMG' },
        { name: 'Mid-air Attack', level1: '46.50%', level10: '92.45%', staminaCost: 30 },
        { name: 'Dodge Counter - Nether Dive', level1: '25.00%×4', level10: '49.70%×4', damageClassification: 'Heavy Attack DMG' },
        { name: 'Dodge Counter - Light Watch', level1: '37.51% + 37.51% + 50.01%', level10: '74.57% + 74.57% + 99.43%', damageClassification: 'Heavy Attack DMG' },
        {
          name: 'Shadow Step',
          fixedScaling: '30 + 25',
          staminaCost: 20,
          damageClassification: 'Basic Attack DMG',
          fixedDamage: { amount: 55, element: 'Fusion', receivesDamageBuffs: false }
        }
      ],
      descriptions: [
        'Yin Vessel uses Drink Soul (Stages 1–4) and Dodge Counter - Nether Dive; Yang Font uses Devil\'s Bane (Stages 1–4) and Dodge Counter - Light Watch.',
        'Stages 3 and 4 (both states) restore 50 Qi and deal Heavy Attack DMG. Dodge Counters restore 100 Qi, deal Heavy Attack DMG, and chain into Stage 4.',
        'Mid-air Attack and Shadow Step chain into Basic Attack Stage 2 of the active state.'
      ]
    },
    {
      id: 'malevolent-encounter',
      category: 'Resonance Skill',
      name: 'Malevolent Encounter',
      actions: [
        { name: 'Resonance Skill - Encroaching Yin' },
        { name: 'Resonance Skill - Scorching Yang' }
      ],
      descriptions: [
        'Encroaching Yin (Yin Vessel) and Scorching Yang (Yang Font) deal Fusion DMG and can be cast in mid-air.',
        'Multipliers, cooldowns, and Netherworld Traverse / Afterlife\'s Guide details truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'burial-of-thousand-souls',
      category: 'Resonance Liberation',
      name: 'Burial of Thousand Souls',
      actions: [{ name: 'Burial of Thousand Souls' }],
      descriptions: [
        'Restores 200 points of Qi. Multipliers, cooldown, and Resonance Energy cost truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'upstream-along-santu',
      category: 'Forte Circuit',
      name: 'Upstream Along Santu',
      actions: [
        { name: 'Heavy Attack - Soul Raid', damageClassification: 'Heavy Attack DMG' },
        { name: 'Heavy Attack - Stardome Meander', damageClassification: 'Heavy Attack DMG' }
      ],
      descriptions: [
        'At 300 Qi, hold Normal Attack to consume 300 Qi and cast Heavy Attack - Soul Raid or Heavy Attack - Stardome Meander. Multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'question-the-tombs',
      category: 'Intro Skill',
      name: 'Question the Tombs',
      actions: [{ name: 'Question the Tombs' }],
      descriptions: [
        'Restores 100 points of Qi. Multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'rising-fortune-and-ebbing-evil',
      category: 'Outro Skill',
      name: 'Rising Fortune and Ebbing Evil',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'hark-the-dust',
      category: 'Inherent Skill',
      name: 'Hark the Dust',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'trace-the-vestige',
      category: 'Inherent Skill',
      name: 'Trace the Vestige',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'trace-the-vestige' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'hark-the-dust' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ]
} as const satisfies CharacterReference;
