import type { CharacterReference } from './referenceTypes';

export const lucillaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Lucilla/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Base HP/ATK/DEF checkpoints (Lv. 1–90) were not listed in the retrieved wiki table; checkpoints array left empty.',
      'Resonance Liberation (Clear as Day) Basic Attack - Tracing Forms Stage 1 Lv. 10, Stages 2–3, Letting It Go, Mid-air Attack - Reminiscence, Dodge Counter - Reminiscence multipliers, and cooldown were truncated on wiki fetch; no values inferred.',
      'Forte Circuit, Intro Skill (Clip It / Clip It: Hard Cut), Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Lucilla',
  roles: [
    'Main Damage Dealer',
    'Basic Attack DMG',
    'Echo Skill DMG',
    'Glacio Chafe',
    'Traction'
  ],
  recommendedWeaponId: 'freeze-frame',
  checkpoints: [],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Mech Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { "Suncoveter's Reach": 3, 'Forget-Me-Not': 4, 'MF Mech Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { "Suncoveter's Reach": 6, 'Forget-Me-Not': 8, 'MF Mech Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { "Suncoveter's Reach": 9, 'Forget-Me-Not': 12, 'HF Mech Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { "Suncoveter's Reach": 12, 'Forget-Me-Not': 16, 'HF Mech Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { "Suncoveter's Reach": 16, 'Forget-Me-Not': 20, 'FF Mech Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      "Suncoveter's Reach": 46,
      'Forget-Me-Not': 60,
      'LF Mech Core': 4,
      'MF Mech Core': 12,
      'HF Mech Core': 12,
      'FF Mech Core': 4
    }
  },
  mechanics: [
    'Trace (max 150) & Photos (max 3): every 50 Trace restored generates 1 Photo. Trace is restored by Intro Skill - Clip It (+100), Resonance Skill - Spotlight (+50), Basic Attack Stage 3 - Commendable (+50), and Resonance Skill - Compensate or Basic Attack Stage 3 - Unremarkable (+25).',
    'Focus Ring & Perfect Focus: holding Normal Attack on Basic Attack Stage 3 or holding Resonance Skill deploys Focus Ring. Releasing inside Perfect Focus triggers Commendable (Basic Attack) or Spotlight (Resonance Skill; +20 Concerto Energy, +1 extra Glacio Chafe stack in Glacio Chafe mode, interruption immunity); releasing outside triggers Unremarkable or Compensate (-8s Resonance Skill CD).',
    'Zero Resonance Energy & Reminiscence: Lucilla has 0 max Resonance Energy. Clear As Day unlocks at 3 Photos, enters Reminiscence (replaces Basic/Mid-air/Dodge Counter with Tracing Forms / Reminiscence variants and Intro with Clip It: Hard Cut), and grants +30% Basic Attack DMG Bonus (Glacio Chafe mode) or +30% Echo Skill DMG Bonus (Echo mode) for 10s.',
    'Letting It Go: automatically cast upon releasing or finishing Tracing Forms Stage 3, dealing Glacio DMG (Basic Attack DMG in Glacio Chafe mode; Echo Skill DMG in Echo mode), granting immunity to interruption/DMG, restoring 20 Concerto Energy, and ending Reminiscence.'
  ],
  modes: [],
  skills: [
    {
      id: 'snapshot',
      category: 'Basic Attack',
      name: 'Snapshot',
      actions: [
        { name: 'Basic Attack Stage 1', level1: '29.82%', level10: '59.29%' },
        { name: 'Basic Attack Stage 2', level1: '13.53% + 20.29%', level10: '26.89% + 40.34%' },
        { name: 'Basic Attack Stage 3 - Unremarkable', level1: '80.25%', level10: '159.55%' },
        { name: 'Basic Attack Stage 3 - Commendable', level1: '118.34%', level10: '235.27%' },
        { name: 'Mid-air Attack', level1: '43.40%', level10: '86.29%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '34.12% + 41.70%', level10: '67.83% + 82.90%' }
      ],
      descriptions: [
        'Perform up to 3 consecutive attacks dealing Glacio DMG. Holding Normal Attack chains Stages 1–3 and deploys Focus Ring on Stage 3 (Perfect Focus or full ring triggers Commendable; outside triggers Unremarkable).',
        'Mid-air Attack chains into Basic Attack Stage 2; Dodge Counter chains into Basic Attack Stage 3.'
      ]
    },
    {
      id: 'phantom-frame',
      category: 'Resonance Skill',
      name: 'Phantom Frame',
      actions: [
        { name: 'Phantom Frame', level1: '6.67%×3', level10: '13.26%×3', cooldownSeconds: 16 },
        { name: 'Compensate', level1: '125.28%', level10: '249.07%' },
        { name: 'Spotlight', level1: '41.42% + 41.42% + 138.06% + 55.23%', level10: '82.35% + 82.35% + 274.48% + 109.80%', concertoGain: 20 }
      ],
      descriptions: [
        'Pulls in nearby targets dealing Glacio DMG. Hold Resonance Skill to deploy Focus Ring; releasing inside Perfect Focus casts Spotlight (+50 Trace, +20 Concerto Energy, interruption immunity, +1 Glacio Chafe stack in Glacio Chafe mode), while tapping or releasing outside casts Compensate (+25 Trace, -8s Resonance Skill CD).',
        'Both Compensate and Spotlight chain into Basic Attack Stage 2.'
      ]
    },
    {
      id: 'clear-as-day',
      category: 'Resonance Liberation',
      name: 'Clear as Day',
      actions: [
        { name: 'Clear As Day', level1: '71.80%', level10: '142.74%', energyCost: 0 },
        {
          name: 'Basic Attack - Tracing Forms Stage 1',
          level1: '15.41% + 23.12%',
          damageClassification: 'Basic Attack DMG',
          sourceNotes: ['Lv. 10 truncated on wiki fetch (Lv. 8 is 26.47% + ...); omitted until verified.']
        },
        { name: 'Basic Attack - Tracing Forms Stage 2', damageClassification: 'Basic Attack DMG' },
        { name: 'Basic Attack - Tracing Forms Stage 3', damageClassification: 'Basic Attack DMG' },
        { name: 'Letting It Go', concertoGain: 20 },
        { name: 'Mid-air Attack - Reminiscence', damageClassification: 'Basic Attack DMG' },
        { name: 'Dodge Counter - Reminiscence', damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Consumes 0 Resonance Energy; unlocks at 3 Photos (usable in mid-air close to the ground). Deals Glacio DMG (Basic Attack DMG in Glacio Chafe mode; Echo Skill DMG in Echo mode), grants +30% Basic Attack or Echo Skill DMG Bonus for 10s, and enters Reminiscence.',
        'In Reminiscence, Basic Attack becomes Tracing Forms (3 stages; releasing or finishing Stage 3 triggers Letting It Go for +20 Concerto Energy, ending Reminiscence).',
        'Tracing Forms Stages 2–3, Letting It Go, and Reminiscence Mid-air/Dodge Counter multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'memory-palace',
      category: 'Forte Circuit',
      name: 'Memory Palace',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'clip-it',
      category: 'Intro Skill',
      name: 'Clip It / Clip It: Hard Cut',
      actions: [
        { name: 'Clip It' },
        { name: 'Clip It: Hard Cut' }
      ],
      descriptions: [
        'Casting Intro Skill - Clip It restores 100 points of Trace. Replaced by Clip It: Hard Cut during Reminiscence. Multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'montage',
      category: 'Outro Skill',
      name: 'Montage',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'slow-motion',
      category: 'Inherent Skill',
      name: 'Slow Motion',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'remembrance',
      category: 'Inherent Skill',
      name: 'Remembrance',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'remembrance' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'slow-motion' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ]
} as const satisfies CharacterReference;
