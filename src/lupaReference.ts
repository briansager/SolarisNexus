import type { CharacterReference } from './referenceTypes';

export const lupaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Lupa/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Liberation (Fire-Kissed Glory / Foebreaker) Lv. 1/10 multipliers, cooldown, Resonance Energy cost, Concerto Regen, and Pack Hunt exact DMG Bonus percentages were truncated on wiki fetch; no values inferred.',
      'Forte Circuit (Set the Arena Ablaze), Intro Skill (Nowhere to Run!), Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Lupa',
  roles: [
    'Sub-DPS / Support',
    'Resonance Liberation DMG',
    'Fusion DMG Amplification'
  ],
  recommendedWeaponId: 'wildfire-mark',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 953.0, baseAtk: 31.0, baseDef: 97.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2477.8, baseAtk: 80.6, baseDef: 248.32 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 3114.4, baseAtk: 103.23, baseDef: 311.37 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4719.73, baseAtk: 155.0, baseDef: 471.42 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 5346.33, baseAtk: 179.18, baseDef: 534.47 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 6156.38, baseAtk: 204.91, baseDef: 614.98 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6794.89, baseAtk: 228.78, baseDef: 677.06 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 7595.41, baseAtk: 254.82, baseDef: 756.6 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 8232.01, baseAtk: 277.14, baseDef: 819.94 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 9036.16, baseAtk: 304.73, baseDef: 900.28 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 9671.04, baseAtk: 320.23, baseDef: 963.18 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 10473.47, baseAtk: 346.17, baseDef: 1042.75 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 11109.9, baseAtk: 361.67, baseDef: 1105.65 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 11912.5, baseAtk: 387.5, baseDef: 1185.53 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Howler Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Unfading Glory': 3, 'Bloodleaf Viburnum': 4, 'MF Howler Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Unfading Glory': 6, 'Bloodleaf Viburnum': 8, 'MF Howler Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Unfading Glory': 9, 'Bloodleaf Viburnum': 12, 'HF Howler Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Unfading Glory': 12, 'Bloodleaf Viburnum': 16, 'HF Howler Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Unfading Glory': 16, 'Bloodleaf Viburnum': 20, 'FF Howler Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Unfading Glory': 46,
      'Bloodleaf Viburnum': 60,
      'LF Howler Core': 4,
      'MF Howler Core': 12,
      'HF Howler Core': 12,
      'FF Howler Core': 4
    }
  },
  mechanics: [
    "Wolflame & Wolfaith: hitting targets restores Wolflame (Resonance Skill Shewolf's Hunt / Feral Fang restore 15 each; Resonance Liberation restores 100). With at least 50 Wolflame, Heavy Attack (Wolf's Gnawing / Wolf's Claw) and Mid-air Attack Stage 3 (Firestrike) consume 50 Wolflame to grant 1 Wolfaith.",
    'Enhanced Resonance Skill (Set the Arena Ablaze): becomes available when Wolfaith is full.',
    'Pack Hunt (35s, from Resonance Liberation): grants Pack Hunt DMG Bonus to all team Resonators and allows the active Resonator to auto-recover (considered a successful Dodge on the ground) when hit/launched up to 3 times. Team Intro Skills enhance Pack Hunt; when fully enhanced, Intro Skill - Nowhere to Run! becomes available.'
  ],
  modes: [],
  skills: [
    {
      id: 'flaming-star',
      category: 'Basic Attack',
      name: 'Flaming Star',
      actions: [
        { name: 'Stage 1', level1: '11.33% + 11.33% + 22.66%', level10: '22.52% + 22.52% + 45.04%' },
        { name: 'Stage 2', level1: '45.31%', level10: '90.08%' },
        { name: 'Stage 3', level1: '39.66% + 6.61%×6', level10: '78.84% + 13.14%×6' },
        { name: 'Stage 4', level1: '37.16% + 37.16% + 24.77%×2', level10: '73.87% + 73.87% + 49.25%×2' },
        { name: 'Heavy Attack', level1: '28.35% + 28.35%', level10: '56.36% + 56.36%', staminaCost: 25 },
        { name: "Heavy Attack - Wolf's Gnawing", level1: '28.22% + 28.22%', level10: '56.11% + 56.11%', staminaCost: 25 },
        { name: "Heavy Attack - Wolf's Claw", level1: '36.29% + 9.08%×4 + 48.39%', level10: '72.15% + 18.04%×4 + 96.19%', staminaCost: 25 },
        { name: 'Mid-air Attack Stage 1', level1: '38.59%', level10: '76.73%', staminaCost: 5 },
        { name: 'Mid-air Attack Stage 2', level1: '38.85% + 9.72%×4', level10: '77.23% + 19.31%×4', staminaCost: 5 },
        { name: 'Mid-air Attack Stage 3', level1: '14.33% + 14.33%', level10: '28.48% + 28.48%', staminaCost: 5 },
        { name: 'Mid-air Attack - Firestrike', level1: '14.33% + 14.33%', level10: '28.48% + 28.48%', staminaCost: 30, damageClassification: 'Heavy Attack DMG' },
        { name: 'Plunging Attack', level1: '13.18% + 26.35% + 13.18%', level10: '26.20% + 52.39% + 26.20%', staminaCost: 30 },
        { name: 'Basic Attack - Starfall', level1: '6.37%×4 + 59.39%', level10: '12.65%×4 + 118.06%' },
        { name: 'Dodge Counter', level1: '17.20%×4 + 68.77%', level10: '34.18%×4 + 136.72%' }
      ],
      descriptions: [
        'Perform up to 4 consecutive ground attacks or 3 mid-air attacks, dealing Fusion DMG. Mid-air Attack cycle does not reset.',
        "At 50+ Wolflame, Heavy Attack becomes Wolf's Gnawing (or Wolf's Claw with 1 Wolfaith) and Mid-air Attack Stage 3 becomes Firestrike (Heavy Attack DMG), each consuming 50 Wolflame to grant 1 Wolfaith.",
        'Holding Normal Attack while airborne performs a Plunging Attack; pressing Normal Attack upon landing chains into Basic Attack - Starfall.'
      ]
    },
    {
      id: 'shewolfs-hunt',
      category: 'Resonance Skill',
      name: "Shewolf's Hunt",
      actions: [
        { name: "Shewolf's Hunt", level1: '70.81%', level10: '140.77%', cooldownSeconds: 12 },
        { name: 'Feral Fang', level1: '157.74%', level10: '313.61%' }
      ],
      descriptions: [
        "Hurls Wildfire Banner to deal Fusion DMG, restore 15 Wolflame, and mark the target for 8s. Hold Resonance Skill to leap into the air and chain into Mid-air Attack Stage 1.",
        'Feral Fang: follow-up Resonance Skill that deals Fusion DMG (+50% DMG Multiplier to marked targets) and restores 15 Wolflame. Both can be cast in mid-air close to the ground.'
      ]
    },
    {
      id: 'fire-kissed-glory',
      category: 'Resonance Liberation',
      name: 'Fire-Kissed Glory',
      actions: [
        { name: 'Fire-Kissed Glory' },
        { name: 'Foebreaker' }
      ],
      descriptions: [
        'Deals Fusion DMG, consumes all Wolfaith, and restores 100 Wolflame. Can be cast in mid-air close to the ground. Chains into Resonance Skill Foebreaker.',
        'Grants Pack Hunt to all team Resonators for 35s and up to 3 auto-recoveries (considered successful Dodges on the ground) when hit or launched.',
        'Multipliers, cooldown, and Resonance Energy cost truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'ignis-lupa',
      category: 'Forte Circuit',
      name: 'Ignis Lupa',
      actions: [
        { name: 'Set the Arena Ablaze' }
      ],
      descriptions: [
        'When Wolfaith is full, Enhanced Resonance Skill (Set the Arena Ablaze) becomes available. Multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'try-focusing-eh',
      category: 'Intro Skill',
      name: 'Try Focusing, Eh?',
      actions: [
        { name: 'Nowhere to Run!' }
      ],
      descriptions: [
        'Intro Skill - Nowhere to Run! becomes available when Pack Hunt is fully enhanced. Multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'stand-by-me-warrior',
      category: 'Outro Skill',
      name: 'Stand by Me, Warrior',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'remember-my-name',
      category: 'Inherent Skill',
      name: 'Remember My Name',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'applause-of-victory',
      category: 'Inherent Skill',
      name: 'Applause of Victory',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'applause-of-victory' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'remember-my-name' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "behold-the-nameless-one",
      "name": "Behold the Nameless One",
      "descriptions": [
        "Performing Resonance Liberation Fire-Kissed Glory recovers 10 Concerto Energy for Lupa and increases Lupa's Crit. Rate by 20% for 10s. Gain immunity to interruption when casting Dance With the Wolf: Climax."
      ]
    },
    {
      "sequence": 2,
      "id": "every-ground-her-hunting-field",
      "name": "Every Ground, Her Hunting Field",
      "descriptions": [
        "Performing Fire-Kissed Glory, Heavy Attack - Wolf's Gnawing, Heavy Attack - Wolf's Claw, or Mid-air Attack - Firestrike gives 20% Fusion DMG Bonus to all Resonators in the team for 30s, stacking up to 2 times."
      ]
    },
    {
      "sequence": 3,
      "id": "wolflame-howls-in-her-wake",
      "name": "Wolflame Howls in Her Wake",
      "descriptions": [
        "The DMG Multiplier of Intro Skill Nowhere to Run! increases by 100%. - The Pack Hunt effect of Resonance Liberation now no longer requires 3 Fusion Resonators. - The Glory effect of Resonance Liberation is now modified as: Casting Resonance Liberation Fire-Kissed Glory additionally grants Glory: Resonators in the team ignore 15% Fusion RES of targets for 35s."
      ]
    },
    {
      "sequence": 4,
      "id": "high-and-aflame-is-her-banner",
      "name": "High and Aflame Is Her Banner",
      "descriptions": [
        "The DMG Multiplier of Dance With the Wolf: Climax increases by 125%."
      ]
    },
    {
      "sequence": 5,
      "id": "embrace-the-thunderous-triumph",
      "name": "Embrace the Thunderous Triumph",
      "descriptions": [
        "Performing Intro Skill Try Focusing, Eh? or Nowhere to Run! gives 15% Resonance Liberation DMG Bonus for 10s."
      ]
    },
    {
      "sequence": 6,
      "id": "to-the-brightest-flaming-star",
      "name": "To the Brightest Flaming Star",
      "descriptions": [
        "- The damage dealt by Forte Circuit Dance With the Wolf: Climax, Resonance Liberation Fire-Kissed Glory, and Intro Skill Nowhere to Run! ignores 30% of the target's DEF. - Resonance Skill Feral Fang restores 100 points of Wolflame on hit, triggered once per 20s. - Forte Circuit Dance With the Wolf is replaced with Dance With the Wolf: Climax. Dance With the Wolf: Climax can be performed when Lupa is not in Burning Matchpoint state. - Casting Intro Skill Nowhere to Run! no longer ends Pack Hunt and Glory."
      ]
    }
  ]
} as const satisfies CharacterReference;
