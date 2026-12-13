import type { CharacterReference } from './referenceTypes';

export const cartethyiaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Cartethyia/Combat)',
    verification: 'user-supplied',
    unresolved: [
      "Resonance Liberation (A Knight's Heartfelt Prayers / Blade of Howling Squall) Lv. 1/10 multipliers, cooldown, and Resonance Energy cost were truncated on wiki fetch; no values inferred.",
      'Forte Circuit (Fleurdelys form skills, Conviction scaling), Intro Skill, Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.',
      'Cartethyia scales off Max HP rather than ATK; action strings preserve explicit "% HP" notation from the wiki table.'
    ]
  },
  title: 'Cartethyia, Blessed Maiden of Rinascita',
  roles: [
    'Main Damage Dealer',
    'Basic Attack DMG',
    'Aero Erosion'
  ],
  recommendedWeaponId: 'defiers-thorn',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 1184.0, baseAtk: 25.0, baseDef: 50.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 3078.4, baseAtk: 65.0, baseDef: 128.0 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 3869.31, baseAtk: 83.25, baseDef: 160.5 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 5863.76, baseAtk: 125.0, baseDef: 243.0 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 6642.24, baseAtk: 144.5, baseDef: 275.5 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 7648.64, baseAtk: 165.25, baseDef: 317.0 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 8441.92, baseAtk: 184.5, baseDef: 349.0 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 9436.48, baseAtk: 205.5, baseDef: 390.0 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 10227.39, baseAtk: 223.5, baseDef: 422.65 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 11226.45, baseAtk: 245.75, baseDef: 464.06 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 12015.23, baseAtk: 258.25, baseDef: 496.48 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 13012.16, baseAtk: 279.17, baseDef: 537.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 13802.86, baseAtk: 291.67, baseDef: 569.92 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 14800.0, baseAtk: 312.5, baseDef: 611.1 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Tidal Residuum': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Unfading Glory': 3, 'Bamboo Iris': 4, 'MF Tidal Residuum': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Unfading Glory': 6, 'Bamboo Iris': 8, 'MF Tidal Residuum': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Unfading Glory': 9, 'Bamboo Iris': 12, 'HF Tidal Residuum': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Unfading Glory': 12, 'Bamboo Iris': 16, 'HF Tidal Residuum': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Unfading Glory': 16, 'Bamboo Iris': 20, 'FF Tidal Residuum': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Unfading Glory': 46,
      'Bamboo Iris': 60,
      'LF Tidal Residuum': 4,
      'MF Tidal Residuum': 12,
      'HF Tidal Residuum': 12,
      'FF Tidal Residuum': 4
    }
  },
  mechanics: [
    "Sword Shadows (20s each, max 1 of each type): Cartethyia summons Sword of Divinity's Shadow (Basic Attack Stage 4), Sword of Discord's Shadow (Heavy Attack), and Sword of Virtue's Shadow (Resonance Skill).",
    'Plunging Attack Recall: casting Mid-air Attack - Cartethyia recalls all active Sword Shadows, dealing enhanced Plunging Attack DMG and granting Heart of Virtue, Mandate of Divinity, and/or Power of Discord.',
    'Manifest (12s, Fleurdelys form): triggered via Resonance Liberation (reduces HP to 50% Max HP; no HP cost if already below 50%). Fleurdelys gains bonus effects from the recalled Sword Shadows and restores Conviction on hit.',
    'Conviction (max 120): at 120 Conviction as Fleurdelys, Resonance Liberation becomes Blade of Howling Squall. Below 120 Conviction, pressing Resonance Liberation temporarily transforms back to Cartethyia and pauses the Manifest timer.'
  ],
  modes: [],
  skills: [
    {
      id: 'sword-to-carve-my-forms',
      category: 'Basic Attack',
      name: 'Sword to Carve My Forms',
      actions: [
        { name: 'Stage 1', level1: '2.41% HP', level10: '4.78% HP' },
        { name: 'Stage 2', level1: '1.98% + 1.98% + 2.64% HP', level10: '3.94% + 3.94% + 5.25% HP' },
        { name: 'Stage 3', level1: '2.15% + 2.15% + 2.15% + 2.15% HP', level10: '4.28% + 4.28% + 4.28% + 4.28% HP' },
        { name: 'Stage 4', level1: '1.27%×3 + 3.80% HP', level10: '2.52%×3 + 7.54% HP' },
        { name: 'Heavy Attack', level1: '1.05%×3 + 3.14% HP', level10: '2.08%×3 + 6.24% HP', staminaCost: 20, damageClassification: 'Basic Attack DMG' },
        { name: 'Mid-air Attack', level1: '2.84% HP', level10: '5.65% HP', staminaCost: 30 },
        { name: 'Mid-air Attack (1 Sword Shadow Recalled)', level1: '2.84% HP', level10: '5.65% HP' },
        { name: 'Mid-air Attack (2 Sword Shadows Recalled)', level1: '1.66%×3 HP', level10: '3.30%×3 HP' },
        { name: 'Mid-air Attack (3 Sword Shadows Recalled)', level1: '5.68%×3 HP', level10: '11.29%×3 HP' },
        { name: 'Dodge Counter', level1: '3.45% + 3.45% + 3.45% + 3.45% HP', level10: '6.85% + 6.85% + 6.85% + 6.85% HP' }
      ],
      descriptions: [
        "Basic Attack - Cartethyia Stage 4 inflicts 1 stack of Aero Erosion and summons Sword of Divinity's Shadow (20s).",
        "Heavy Attack - Cartethyia (considered Basic Attack DMG; usable in mid-air) summons Sword of Discord's Shadow (20s).",
        'Mid-air Attack - Cartethyia (also considered Aero Erosion DMG) recalls all Sword Shadows to grant Heart of Virtue, Mandate of Divinity, and/or Power of Discord.'
      ]
    },
    {
      id: 'sword-to-bear-their-names',
      category: 'Resonance Skill',
      name: 'Sword to Bear Their Names',
      actions: [
        { name: 'Resonance Skill - Cartethyia', level1: '3.47%×3 + 4.46% HP', level10: '6.89%×3 + 8.86% HP', cooldownSeconds: 14, concertoGain: 20, damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        "Launches nearby enemies and plunges them to the ground, dealing Aero DMG (Basic Attack DMG), inflicting 2 stacks of Aero Erosion, and summoning Sword of Virtue's Shadow (20s). Can be performed in mid-air."
      ]
    },
    {
      id: 'a-knights-heartfelt-prayers',
      category: 'Resonance Liberation',
      name: "A Knight's Heartfelt Prayers",
      actions: [
        { name: "A Knight's Heartfelt Prayers" },
        { name: 'Blade of Howling Squall' }
      ],
      descriptions: [
        'Reduces HP to 50% Max HP (no cost if below 50%) to transform into Fleurdelys and enter Manifest for 12s. Can be performed in mid-air.',
        'Heart of Virtue (in Manifest): Fleurdelys Basic Attack Stage 4 generates a Stagnate force field and increases interruption resistance.',
        'Mandate of Divinity (in Manifest): Aero Erosion DMG is Amplified by 50% and its damage interval is decreased by 50% for nearby enemies.',
        'Power of Discord (in Manifest): Fleurdelys Stage 5, Mid-air Stage 2, Enhanced Heavy Attack, or May Tempest Break the Tides raises Aero Erosion stacks on all nearby targets to the highest count among them.',
        'Multipliers, cooldown, and Resonance Energy cost not yet retrieved; see provenance.unresolved.'
      ]
    },
    {
      id: 'tempest',
      category: 'Forte Circuit',
      name: 'Tempest',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'sword-to-mark-tides-trace',
      category: 'Intro Skill',
      name: "Sword to Mark Tide's Trace",
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'winds-divine-blessing',
      category: 'Outro Skill',
      name: "Wind's Divine Blessing",
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'a-hearts-truest-wishes',
      category: 'Inherent Skill',
      name: "A Heart's Truest Wishes",
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'winds-indelible-imprint',
      category: 'Inherent Skill',
      name: "Wind's Indelible Imprint",
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'winds-indelible-imprint' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'a-hearts-truest-wishes' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "crown-destined-by-fate",
      "name": "Crown Destined by Fate",
      "descriptions": [
        "Gain Zeal that lasts for 10s when Cartethyia's or Fleurdelys's attacks directly damage and defeat targets inflicted with Aero Erosion. In the Zeal state, upon defeating enemies, the next move that directly damages targets raises the Aero Erosion stacks on the targets to the highest count among the targets defeated. This will not exceed the current max Aero Erosion stack limit. Zeal is removed afterward and enters a 1s cooldown. When Fleurdelys's Conviction hits 30/60/90/120, Fleurdelys's Crit. DMG is increased by 25% for 15s, up to 4 stacks. The duration of this effect does not reset upon gaining new stacks. After casting Resonance Liberation - Blade of Howling Squall, the increased Crit. DMG is removed."
      ]
    },
    {
      "sequence": 2,
      "id": "blade-broken-by-tempest",
      "name": "Blade Broken by Tempest",
      "descriptions": [
        "Casting Resonance Liberation - A Knight's Heartfelt Prayers increases the max stack limit of Aero Erosion on targets within a certain range by 3 stacks. The next attack that directly damages the target inflicts 3 stack [sic] of Aero Erosion on all targets within a certain range and immediately triggers the Aero Erosion DMG on the targets hit once without consuming the Aero Erosion stacks. The DMG Multipliers of Cartethyia's Basic Attack, Heavy Attack, Dodge Counter, and Intro Skill are increased by 50% and the DMG Multiplier of her Mid-air Attack is increased by 200%. After casting Mid-air Attack - Cartethyia, every 1 type of Sword Shadow recalled reduces the cooldown of Resonance Skill - Cartethyia by 1s."
      ]
    },
    {
      "sequence": 3,
      "id": "prisoner-hanged-in-the-tower",
      "name": "Prisoner Hanged in the Tower",
      "descriptions": [
        "Basic Attack - Fleurdelys Stage 5, Mid-air Attack - Fleurdelys Stage 2, Enhanced Heavy Attack - Fleurdelys, and Resonance Skill - May Tempest Break the Tides now inflict 2 stacks of Aero Erosion on the targets hit. The DMG Multiplier of Resonance Skill - Blade of Howling Squall is increased by 100%."
      ]
    },
    {
      "sequence": 4,
      "id": "sacrifice-made-for-salvation",
      "name": "Sacrifice Made for Salvation",
      "descriptions": [
        "After Resonators in the team inflict Havoc Bane, Fusion Burst, Spectro Frazzle, Electro Flare, Glacio Chafe, or Aero Erosion, all Resonators in the team gain 20% DMG Bonus for all Attributes for 20s."
      ]
    },
    {
      "sequence": 5,
      "id": "hope-reshaped-in-storms",
      "name": "Hope Reshaped in Storms",
      "descriptions": [
        "When Cartethyia or Fleurdelys takes a fatal blow, they will not be downed by this instance of damage, but instead gain a Shield equal to 20% of Cartethyia's Max HP for 10s. This effect can be triggered once every 10 min. The HP cost for casting Resonance Liberation - A Knight's Heartfelt Prayers is reduced to 25% of Max HP. The 10-minute cooldown of the revival ability does not reset upon entering or exiting a new area or battle."
      ]
    },
    {
      "sequence": 6,
      "id": "freedom-found-in-storms-wake",
      "name": "Freedom Found in Storm's Wake",
      "descriptions": [
        "After casting Resonance Liberation - Blade of Howling Squall, raise the Aero Erosion stacks on the target hit to max. Casting Resonance Liberation - Blade of Howling Squall no longer removes the Aero Erosion stacks on the target. Within 30s after casting Intro Skill - Sword to Mark Tide's Trace, Intro Skill - Sword to Call for Freedom, Resonance Liberation - A Knight's Heartfelt Prayers, and Resonance Liberation - Blade of Howling Squall, when any Resonator in the team inflicts Aero Erosion on the targets with max stacks of Aero Erosion, immediately trigger the Aero Erosion DMG once. The targets take 40% more DMG from Fleurdelys."
      ]
    }
  ]
} as const satisfies CharacterReference;
