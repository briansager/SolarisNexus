import type { CharacterReference } from './referenceTypes';

export const phrolovaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Phrolova/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Dodge Counter Lv. 10 multiplier is missing from the wiki table (only Lv. 1–9 listed, ending at 113.44%); no value inferred.',
      'Forte Circuit (Rhapsody of a New World) Movement of Fate and Finality / Murmurs in a Haunting Dream Lv. 1/10 multipliers, Aftersound full details, Volatile Notes generation, Intro Skill, Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Phrolova',
  roles: [
    'Main Damage Dealer',
    'Sub-DPS / Support',
    'Resonance Skill DMG',
    'Echo Skill DMG'
  ],
  recommendedWeaponId: 'lethean-elegy',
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
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Truth in Lies': 3, '"Afterlife"': 4, 'MF Polygon Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Truth in Lies': 6, '"Afterlife"': 8, 'MF Polygon Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Truth in Lies': 9, '"Afterlife"': 12, 'HF Polygon Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Truth in Lies': 12, '"Afterlife"': 16, 'HF Polygon Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Truth in Lies': 16, '"Afterlife"': 20, 'FF Polygon Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Truth in Lies': 46,
      '"Afterlife"': 60,
      'LF Polygon Core': 4,
      'MF Polygon Core': 12,
      'HF Polygon Core': 12,
      'FF Polygon Core': 4
    }
  },
  mechanics: [
    'Zero Resonance Energy: Phrolova has 0 max Resonance Energy; Waltz of Forsaken Depths does not consume Resonance Energy and becomes available when in the Resolving Chord state.',
    'Compose (25s CD), Scarlet Coda, and Resolving Chord: when holding 6 Volatile Notes in Compose state (and not in Resolving Chord), Heavy Attack becomes Scarlet Coda (Resonance Skill DMG; counts as casting an Echo Skill; scales further with Aftersound stacks, max 24). Casting Scarlet Coda enters Resolving Chord.',
    'Maestro State (24s, from Resonance Liberation): grants +120% ATK while Phrolova floats and commands Hecate (shares stats/statuses; deals Echo Skill DMG). Each Volatile Note holds for 4s (Strings / Winds / Cadenza). Off-field, Hecate attacks automatically and casts Enhanced Attack - Hecate whenever teammates cast Echo Skills (up to 10 times; once per unique Echo name).',
    'Reincarnate: entered via Basic Attack Stage 3 or Resonance Skill Whispers in a Fleeting Dream, unlocking Movement of Fate and Finality (Basic Attack) or Murmurs in a Haunting Dream (Resonance Skill), both dealing Resonance Skill DMG.'
  ],
  modes: [],
  skills: [
    {
      id: 'movement-of-life-and-death',
      category: 'Basic Attack',
      name: 'Movement of Life and Death',
      actions: [
        { name: 'Stage 1', level1: '26.88%×2', level10: '53.45%×2' },
        { name: 'Stage 2', level1: '48.00%', level10: '95.43%' },
        { name: 'Stage 3', level1: '16.44%×6', level10: '32.69%×6' },
        { name: 'Heavy Attack', level1: '40.16%×2', level10: '79.85%×2', staminaCost: 25 },
        { name: 'Heavy Attack - Scarlet Coda', level1: '16.61%×2 + 6.23%×8 + 249.03%', level10: '33.01%×2 + 12.38%×8 + 495.10%', staminaCost: 25, concertoGain: 40, damageClassification: 'Resonance Skill DMG' },
        { name: 'Scarlet Coda Bonus per Aftersound', level1: '41.53%', level10: '82.55%', damageClassification: 'Resonance Skill DMG' },
        { name: 'Mid-air Attack', level1: '64.00%', level10: '127.24%', staminaCost: 30 },
        {
          name: 'Dodge Counter',
          level1: '61.36%',
          sourceNotes: ['Wiki table omits Lv. 10 (Lv. 9 is 113.44%); omitted until verified.']
        }
      ],
      descriptions: [
        'Perform up to 3 consecutive attacks dealing Havoc DMG. Basic Attack Stage 3 enters Reincarnate. Dodge Counter chains directly into Basic Attack Stage 3.',
        'Scarlet Coda: replaces Heavy Attack when holding 6 Volatile Notes in Compose state (25s CD). Stagnates and pulls in nearby targets, deals Resonance Skill DMG (counts as casting an Echo Skill), scales with Aftersound stacks, and activates Resolving Chord.'
      ]
    },
    {
      id: 'whispers-in-a-fleeting-dream',
      category: 'Resonance Skill',
      name: 'Whispers in a Fleeting Dream',
      actions: [
        { name: 'Skill DMG', level1: '53.30%×2', level10: '105.97%×2', cooldownSeconds: 12, concertoGain: 10 }
      ],
      descriptions: [
        'Attacks the target dealing Havoc DMG and sends Phrolova into the Reincarnate state.'
      ]
    },
    {
      id: 'waltz-of-forsaken-depths',
      category: 'Resonance Liberation',
      name: 'Waltz of Forsaken Depths',
      actions: [
        { name: 'Basic Attack - Hecate Stage 1', level1: '14.00%', level10: '27.84%', energyCost: 0, concertoGain: 20, damageClassification: 'Echo Skill DMG' },
        { name: 'Basic Attack - Hecate Stage 2', level1: '7.00%×2', level10: '13.92%×2', damageClassification: 'Echo Skill DMG' },
        { name: 'Enhanced Attack - Hecate: Strings', level1: '52.50% + 122.50%', level10: '104.38% + 243.55%', damageClassification: 'Echo Skill DMG' },
        { name: 'Enhanced Attack - Hecate: Winds', level1: '49.88% + 116.38%', level10: '99.16% + 231.37%', damageClassification: 'Echo Skill DMG' },
        { name: 'Enhanced Attack - Hecate: Cadenza', level1: '52.50% + 122.50%', level10: '104.38% + 243.55%', damageClassification: 'Echo Skill DMG' },
        { name: 'Curtain Call', level1: '234.00%', level10: '465.22%' }
      ],
      descriptions: [
        'Requires 0 Resonance Energy; available during Resolving Chord. Ends Resolving Chord and enters Maestro state for 24s (+120% ATK), commanding Hecate to fight (Echo Skill DMG).',
        'Off-field, Hecate is invulnerable, auto-attacks, and triggers Enhanced Attack - Hecate (Strings: Stagnate; Winds: pull; Cadenza: Stagnate + pull) when teammates cast Echo Skills (up to 10 times; once per unique Echo name).',
        'Curtain Call Stagnates targets, deals Havoc DMG, removes Volatile Notes, and ends Maestro / Resolving Chord.'
      ]
    },
    {
      id: 'rhapsody-of-a-new-world',
      category: 'Forte Circuit',
      name: 'Rhapsody of a New World',
      actions: [
        { name: 'Basic Attack - Movement of Fate and Finality', damageClassification: 'Resonance Skill DMG' },
        { name: 'Resonance Skill - Murmurs in a Haunting Dream', damageClassification: 'Resonance Skill DMG' }
      ],
      descriptions: [
        'In Reincarnate on the ground, press Normal Attack for Movement of Fate and Finality (Stagnates target) or Resonance Skill for Murmurs in a Haunting Dream. Both deal Resonance Skill DMG and end Reincarnate.',
        'Holds up to 24 stacks of Aftersound. Multipliers and full Aftersound details truncated on wiki fetch; see provenance.unresolved.'
      ]
    },
    { id: 'suite-of-quietus', category: 'Intro Skill', name: 'Suite of Quietus', actions: [], descriptions: ['Truncated on wiki fetch; see provenance.unresolved.'] },
    { id: 'unfinished-piece', category: 'Outro Skill', name: 'Unfinished Piece', actions: [], descriptions: ['Truncated on wiki fetch; see provenance.unresolved.'] },
    { id: 'accidental', category: 'Inherent Skill', name: 'Accidental', actions: [], descriptions: ['Truncated on wiki fetch; see provenance.unresolved.'] },
    { id: 'octet', category: 'Inherent Skill', name: 'Octet', actions: [], descriptions: ['Truncated on wiki fetch; see provenance.unresolved.'] }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'octet' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'accidental' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "a-key-to-netherworlds-secrets",
      "name": "A Key to Netherworld's Secrets",
      "descriptions": [
        "The DMG Multiplier of Movement of Fate and Finality is increased by 80%. The DMG Multiplier of Murmurs in a Haunting Dream is increased by 80%. If Phrolova has less than 2 Volatile Notes when she is not in the Maestro state and stays out of combat for 4s, she gains Volatile Note - Cadenza until she has at least 2 Volatile Notes."
      ]
    },
    {
      "sequence": 2,
      "id": "a-rope-tied-to-a-life-beyond",
      "name": "A Rope Tied to a Life Beyond",
      "descriptions": [
        "The DMG Multiplier of Scarlet Coda is increased by 75%. Aftersound now additionally increases the DMG Multiplier of Scarlet Coda by 75%. Casting Scarlet Coda grants 14 stacks of Aftersound."
      ]
    },
    {
      "sequence": 3,
      "id": "a-dagger-to-cut-clean-obsessions",
      "name": "A Dagger to Cut Clean Obsessions",
      "descriptions": [
        "Echo Skill DMG is Amplified by 80%. Casting Scarlet Coda will convert all Volatile Notes to Volatile Notes - Cadenza in turn. Targets hit by Enhanced Attack - Hecate: Cadenza will have their ATK reduced by 20% for 15s."
      ]
    },
    {
      "sequence": 4,
      "id": "a-torch-illuminating-the-path",
      "name": "A Torch Illuminating the Path",
      "descriptions": [
        "Casting Echo Skill grants 20% Attribute DMG Bonus for all Resonators in the team for 30s."
      ]
    },
    {
      "sequence": 5,
      "id": "a-forked-road-in-fates-heartland",
      "name": "A Forked Road in Fate's Heartland",
      "descriptions": [
        "Upon entering the Maestro state, generate a field to Stagnate the nearby targets, which lasts for 4s. Leaving the Maestro state or switching to other Resonators removes the Stagnation effect early. Damage taken during the Maestro state is reduced by 30%."
      ]
    },
    {
      "sequence": 6,
      "id": "a-night-to-depart-from-eternal-rest",
      "name": "A Night to Depart From Eternal Rest",
      "descriptions": [
        "The DMG Multiplier of Enhanced Attack - Hecate is increased by 24%. During Movement of Fate and Finality and Murmurs in a Haunting Dream, command Hecate to cast 1 Apparition of Beyond - Hecate, dealing Havoc DMG equal to 216.42% of Phrolova's ATK (considered Echo Skill DMG) and granting 8 stacks of Aftersound on hit. If Phrolova is not the active Resonator during the Maestro state, targets take 40% more DMG from Hecate and Phrolova. If Phrolova is the active Resonator during the Maestro state, gain 60% Havoc DMG Bonus."
      ]
    }
  ]
} as const satisfies CharacterReference;
