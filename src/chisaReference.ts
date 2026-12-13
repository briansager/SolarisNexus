import type { CharacterReference } from './referenceTypes';

export const chisaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Chisa/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Resonance Skill (Fractured Composition) Lv. 1/10 multipliers and cooldowns were truncated on wiki fetch; no values inferred.',
      'Resonance Liberation (Moment of Nihility), Forte Circuit (Chainsaw Mode / Sawring - Blitz / Sawring - Eradication / Lifethread - Glide), Intro Skill (Reverberance - Return), Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.',
      'Heavy Attack Lv. 1 DMG is listed as 8.00%×2 on the wiki table (vs. Lv. 2 19.48%×2); preserved verbatim for user verification.'
    ]
  },
  title: 'Chisa',
  roles: [
    'Support and Healer',
    'Resonance Liberation DMG',
    'Havoc Bane'
  ],
  recommendedWeaponId: 'kumokiri',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 862.0, baseAtk: 35.0, baseDef: 93.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2241.2, baseAtk: 91.0, baseDef: 238.08 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 2817.02, baseAtk: 116.55, baseDef: 298.53 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4269.05, baseAtk: 175.0, baseDef: 451.98 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 4835.82, baseAtk: 202.3, baseDef: 512.43 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5568.52, baseAtk: 231.35, baseDef: 589.62 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6146.06, baseAtk: 258.3, baseDef: 649.14 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 6870.14, baseAtk: 287.7, baseDef: 725.4 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 7445.96, baseAtk: 312.9, baseDef: 786.13 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 8173.31, baseAtk: 344.05, baseDef: 863.16 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 8747.58, baseAtk: 361.55, baseDef: 923.46 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 9473.38, baseAtk: 390.83, baseDef: 999.75 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 10049.04, baseAtk: 408.33, baseDef: 1060.05 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 10775.0, baseAtk: 437.5, baseDef: 1136.65 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Polygon Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Abyssal Husk': 3, 'Summer Flower': 4, 'MF Polygon Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Abyssal Husk': 6, 'Summer Flower': 8, 'MF Polygon Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Abyssal Husk': 9, 'Summer Flower': 12, 'HF Polygon Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Abyssal Husk': 12, 'Summer Flower': 16, 'HF Polygon Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Abyssal Husk': 16, 'Summer Flower': 20, 'FF Polygon Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Abyssal Husk': 46,
      'Summer Flower': 60,
      'LF Polygon Core': 4,
      'MF Polygon Core': 12,
      'HF Polygon Core': 12,
      'FF Polygon Core': 4
    }
  },
  mechanics: [
    'Ring of Chainsaw (max 100): gained by hitting targets with Normal Attack and Resonance Skill Eye of Unraveling, casting Resonance Liberation Moment of Nihility (+40), or casting Intro Skill Reverberance - Return (+20).',
    'Scissors Mode vs. Chainsaw Mode: at full Ring of Chainsaw on the ground, Resonance Skill becomes Serrated Loop, entering Chainsaw Mode. In Chainsaw Mode, attacks consume Ring of Chainsaw to increase Sawring - Eradication DMG Multiplier.',
    'Lifethread - Jetstream & Chainsaw Fever: in Scissors Mode, Lifethread - Jetstream enables mid-air Special Dodge (Lifethread - Glide). In Chainsaw Mode, it is replaced with Chainsaw Fever, which resets on hit and depletes when not attacking; dropping to 0 exits Chainsaw Mode into Burnout State.',
    'Resonance Liberation significantly increases the DMG Multiplier of Chainsaw Mode skills.'
  ],
  modes: [],
  skills: [
    {
      id: 'reign-of-silence',
      category: 'Basic Attack',
      name: 'Reign of Silence',
      actions: [
        { name: 'Stage 1', level1: '8.40%×2', level10: '16.71%×2' },
        { name: 'Stage 2', level1: '4.80% + 9.60% + 33.60%', level10: '9.55% + 19.09% + 66.81%' },
        { name: 'Rending Lunge', level1: '7.61%×4 + 45.61%', level10: '15.11%×4 + 90.66%' },
        { name: 'Death Snip', level1: '15.00% + 7.50% + 52.48%', level10: '29.81% + 14.91% + 104.34%', damageClassification: 'Resonance Liberation DMG' },
        { name: 'Death Snip Additional DMG', level1: '24.03%', level10: '47.78%', damageClassification: 'Resonance Liberation DMG' },
        { name: 'Death Snip Healing', level1: '600 + 24.00%', level10: '1140 + 50.40%' },
        { name: 'Thread Withdrawn', level1: '5.11%×2 + 23.82%', level10: '10.15%×2 + 47.35%' },
        {
          name: 'Heavy Attack',
          level1: '8.00%×2',
          level10: '35.79%×2',
          staminaCost: 20,
          sourceNotes: ['Wiki table lists Lv. 1 as 8.00%×2 while Lv. 2 is 19.48%×2; verify against in-game table.']
        },
        { name: 'Mid-air Attack', level1: '37.20%', level10: '73.96%', staminaCost: 30 },
        { name: 'Heavy Attack - Severed Facet', level1: '22.50%×2', level10: '44.74%×2', staminaCost: 10 },
        { name: 'Hanging Finality', level1: '6.00% + 12.00%×2 + 30.00%', level10: '11.93% + 23.86%×2 + 59.65%', staminaCost: 10 },
        { name: 'Dodge Counter', level1: '12.00% + 24.00% + 84.00%', level10: '23.86% + 47.72% + 167.01%' },
        { name: 'Dodge Counter - Eye of Unraveling: Retraction', level1: '90.00%', level10: '178.93%' }
      ],
      descriptions: [
        'Basic Attack Stage 2 chains into Rending Lunge, which chains into Death Snip on the ground (or Hanging Finality in mid-air).',
        'Death Snip deals Havoc DMG (considered Resonance Liberation DMG), heals all nearby team Resonators, and chains into Thread Withdrawn.',
        'Hold Dodge after a successful ground Dodge to cast Eye of Unraveling: Retraction, Stagnating the target.'
      ]
    },
    {
      id: 'fractured-composition',
      category: 'Resonance Skill',
      name: 'Fractured Composition',
      actions: [
        { name: 'Eye of Unraveling' },
        { name: 'Serrated Loop' }
      ],
      descriptions: [
        'Eye of Unraveling: Stagnates and deals Havoc DMG (usable in mid-air). Chains into Rending Lunge in Scissors Mode or Sawring - Blitz Stage 2 on the ground in Chainsaw Mode.',
        'Serrated Loop: replaces Resonance Skill on the ground at full Ring of Chainsaw. Stagnates, pulls in nearby targets, deals Havoc DMG, and enters Chainsaw Mode.',
        'Multipliers and cooldowns not yet retrieved; see provenance.unresolved.'
      ]
    },
    {
      id: 'moment-of-nihility',
      category: 'Resonance Liberation',
      name: 'Moment of Nihility',
      actions: [{ name: 'Moment of Nihility' }],
      descriptions: [
        'Grants 40 points of Ring of Chainsaw and significantly increases Chainsaw Mode skill DMG Multipliers. Full details and multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'sight-of-unraveling-oblivion',
      category: 'Forte Circuit',
      name: 'Sight of Unraveling - Oblivion',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'reverberance-return',
      category: 'Intro Skill',
      name: 'Reverberance - Return',
      actions: [{ name: 'Reverberance - Return' }],
      descriptions: [
        'Grants 20 points of Ring of Chainsaw. Multipliers truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    {
      id: 'unraveling-law-zero',
      category: 'Outro Skill',
      name: 'Unraveling - Law Zero',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'inescapable-fate',
      category: 'Inherent Skill',
      name: 'Inescapable Fate',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'all-ends-here',
      category: 'Inherent Skill',
      name: 'All Ends Here',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'all-ends-here' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'inescapable-fate' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "wandering-through-the-desolate-corridors",
      "name": "Wandering Through the Desolate Corridors",
      "descriptions": [
        "Chisa is immune to interruption during Sawring - Blitz, Sawring - Eradication, and Chainsaw Mode - Dodge Counter Inflicting Unseen SnareUnseen SnareWhen targets marked by Unseen Snare take direct damage from Resonators, Chisa inflicts 1 stacks of Havoc Bane on them. This effect can be triggered up to once every 2s. grants the following additional effects: - Chisa's ATK is increased by 30% for 15s. - Deal fixed 61803 points of Havoc DMG. The target's HP can be reduced to 61.80% at most and each target can take this damage only once. This instance of damage is considered Basic Attack DMG that does not bear any effect from damage bonuses."
      ]
    },
    {
      "sequence": 2,
      "id": "into-the-web-of-endless-bonds",
      "name": "Into the Web of Endless Bonds",
      "descriptions": [
        "Ignore 10% of the target's Havoc RES when dealing damage. Nearby Resonators in the team with Thread of BaneThread of BaneWhen dealing damage to the targets affected by Unseen Snare, ignore 18% of their DEF. gain 50% All-Attribute DMG Bonus."
      ]
    },
    {
      "sequence": 3,
      "id": "across-the-confusion-of-the-long-night",
      "name": "Across the Confusion of the Long Night",
      "descriptions": [
        "The DMG Multipliers of Sawring - Blitz, Chainsaw Mode - Dodge Counter and Sawring - Eradication are increased by 120%. This effect is mutually stackable with that of Woven Myriad - Convergence. The bonus DMG Multiplier for Sawring - Eradication granted by Sawring- Blitz and Chainsaw Mode - Dodge Counter when Ring of ChainsawRing of ChainsawChisa can hold up to 100 points of Ring of Chainsaw. Hitting a target with Normal Attack and Resonance Skill Eye of Unraveling grants Ring of Chainsaw. Casting Resonance Liberation Moment of Nihility grants 40 points of Ring of Chainsaw. Casting Intro Skill Reverberance - Return grants 20 points of Ring of Chainsaw. is consumed is increased by 120%. This effect is mutually stackable with that of Woven Myriad - Convergence. The Vibration Strength Reduction Rate of Sawring - Blitz, Chainsaw Mode - Dodge Counter and Sawring - Eradication is increased by 50%."
      ]
    },
    {
      "sequence": 4,
      "id": "severing-the-endless-cycle-of-tragic-fate",
      "name": "Severing the Endless Cycle of Tragic Fate",
      "descriptions": [
        "The effect of Unseen SnareUnseen SnareWhen targets marked by Unseen Snare take direct damage from Resonators, Chisa inflicts 1 stacks of Havoc Bane on them. This effect can be triggered up to once every 2s. becomes: When targets marked by Unseen SnareUnseen SnareWhen targets marked by Unseen Snare take direct damage from Resonators, Chisa inflicts 1 stacks of Havoc Bane on them. This effect can be triggered up to once every 2s. take direct damage from Resonators, Chisa inflicts 1 stacks of Havoc BaneHavoc Bane- While Havoc Bane lasts, the DEF of the inflicted target is reduced. - Havoc Bane stacks up to 3 times by default. Each stack reduces the target's DEF by 2%. on them. This effect is triggered up to once every 1s."
      ]
    },
    {
      "sequence": 5,
      "id": "thousands-of-lights-to-guide-the-way-home",
      "name": "Thousands of Lights to Guide the Way Home",
      "descriptions": [
        "Resonance Liberation Moment of Nihility gains 100% DMG Bonus. Lifethread - Glide costs 50% less Lifethread - JetstreamLifethread - JetstreamChisa can hold up to 100 points of Lifethread - Jetstream. Chisa continuously obtains Lifethread - Jetstream over time. Chisa obtains 100 points of Lifethread - Jetstream upon defeating a target. Exiting Chainsaw Mode resets Lifethread - Jetstream to the max limit. Chisa cannot obtain Lifethread - Jetstream passively for a short period of time after casting Lifethread - Glide.."
      ]
    },
    {
      "sequence": 6,
      "id": "thus-hope-is-rekindled-with-the-rising-dawn",
      "name": "Thus, Hope is Rekindled with the Rising Dawn",
      "descriptions": [
        "When Chisa takes a fatal blow during Sawring - Blitz, Sawring - Eradication, and Chainsaw Mode - Dodge Counter, she will remain standing with at least 1 HP. Unseen SnareUnseen SnareWhen targets marked by Unseen Snare take direct damage from Resonators, Chisa inflicts 1 stacks of Havoc Bane on them. This effect can be triggered up to once every 2s. becomes Unseen Snare - Finality, which has the following effects: - Unseen Snare - Finality has all the effects of Unseen Snare. - Targets affected by Unseen Snare - Finality takes 30% Amplified DMG from Negative Statuses. - Targets affected by Unseen Snare - Finality takes 40% increased DMG from Chisa."
      ]
    }
  ]
} as const satisfies CharacterReference;
