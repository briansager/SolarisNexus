import type { CharacterReference } from './referenceTypes';

export const brantReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Brant/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Forte Circuit (Ocean Odyssey) Returned from Ashes Lv. 1/10 multipliers, shield values, and Waves of Acclaims healing scaling were truncated on wiki fetch; no values inferred.',
      'Intro Skill (Applaud for Me!) Lv. 1/10 multipliers and Outro Skill (The Course is Set!) exact amplification percentages were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Brant, Captain of the Troupe of Fools',
  roles: [
    'Support and Healer',
    'Basic Attack DMG',
    'Resonance Skill DMG Amplification',
    'Fusion DMG Amplification'
  ],
  recommendedWeaponId: 'unflickering-valor',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 934.0, baseAtk: 30.0, baseDef: 107.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2428.4, baseAtk: 78.0, baseDef: 273.92 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 3052.31, baseAtk: 99.9, baseDef: 343.47 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4625.63, baseAtk: 150.0, baseDef: 520.02 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 5239.74, baseAtk: 173.4, baseDef: 589.57 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 6033.64, baseAtk: 198.3, baseDef: 678.38 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6659.42, baseAtk: 221.4, baseDef: 746.86 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 7443.98, baseAtk: 246.6, baseDef: 834.6 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 8067.89, baseAtk: 268.2, baseDef: 904.47 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 8856.0, baseAtk: 294.9, baseDef: 993.09 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 9478.23, baseAtk: 309.9, baseDef: 1062.48 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 10264.66, baseAtk: 335.0, baseDef: 1150.25 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 10888.41, baseAtk: 350.0, baseDef: 1219.63 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 11675.0, baseAtk: 375.0, baseDef: 1307.75 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Tidal Residuum': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Blazing Bone': 3, 'Golden Fleece': 4, 'MF Tidal Residuum': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Blazing Bone': 6, 'Golden Fleece': 8, 'MF Tidal Residuum': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Blazing Bone': 9, 'Golden Fleece': 12, 'HF Tidal Residuum': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Blazing Bone': 12, 'Golden Fleece': 16, 'HF Tidal Residuum': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Blazing Bone': 16, 'Golden Fleece': 20, 'FF Tidal Residuum': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Blazing Bone': 46,
      'Golden Fleece': 60,
      'LF Tidal Residuum': 4,
      'MF Tidal Residuum': 12,
      'HF Tidal Residuum': 12,
      'FF Tidal Residuum': 4
    }
  },
  mechanics: [
    'Bravo (Forte Gauge): capped at 100. Gained when Normal Attacks, Resonance Skill, or Intro Skill hit a target.',
    'Waves of Acclaims: heals all nearby team Resonators when Bravo reaches 25, 50, 75, and 100.',
    'Theatrical Moment: gains +12 ATK for every 1% Energy Regen over 150% (up to 1,560 ATK).',
    'Aflame (from Resonance Liberation): doubles Bravo gain efficiency for 12s and upgrades Theatrical Moment to "My" Moment (+20 ATK per 1% ER over 150%, up to 2,600 ATK).',
    'Returned from Ashes: at 100 Bravo, replaces Resonance Skill to deal Fusion DMG (considered Basic Attack DMG) and generate a Shield.'
  ],
  modes: [],
  skills: [
    {
      id: 'captains-rhapsody',
      category: 'Basic Attack',
      name: "Captain's Rhapsody",
      actions: [
        { name: 'Stage 1', level1: '25.42%', level10: '50.53%' },
        { name: 'Stage 2', level1: '25.50% + 25.50%', level10: '50.70% + 50.70%' },
        { name: 'Stage 3', level1: '11.10%×3 + 16.64%×2', level10: '22.06%×3 + 33.08%×2' },
        { name: 'Stage 4', level1: '14.10% + 11.28%×5', level10: '28.02% + 22.42%×5' },
        { name: 'Heavy Attack', level1: '99.37%', level10: '197.55%', staminaCost: 25 },
        { name: 'Heavy Attack - Rhapsodic Riff', level1: '85.00%', level10: '168.99%', staminaCost: 25 },
        { name: 'Mid-air Attack Stage 1', level1: '61.80%', level10: '122.86%', staminaCost: 5 },
        { name: 'Mid-air Attack Stage 1: Charged Attack', level1: '16.72% + 25.08% + 20.90%×6', level10: '33.25% + 49.87% + 41.56%×6', staminaCost: 15 },
        { name: 'Mid-air Attack Stage 1: Flip', level1: '17.00% + 29.75%', level10: '33.80% + 59.15%' },
        { name: 'Mid-air Attack Stage 1: Slash', level1: '14.17%×3', level10: '28.17%×3' },
        { name: 'Mid-air Attack Stage 2', level1: '42.72% + 42.72%', level10: '84.92% + 84.92%', staminaCost: 5 },
        { name: 'Mid-air Attack Stage 2: Charged Attack', level1: '16.54%×6', level10: '32.87%×6', staminaCost: 15 },
        { name: 'Mid-air Attack Stage 2: Flip', level1: '17.00% + 29.75%', level10: '33.80% + 59.15%' },
        { name: 'Mid-air Attack Stage 3', level1: '14.17%×6', level10: '28.17%×6', staminaCost: 5 },
        { name: 'Mid-air Attack Stage 3: Flip', level1: '17.00% + 29.75%', level10: '33.80% + 59.15%' },
        { name: 'Mid-air Attack Stage 4', level1: '51.07% + 12.77%×3 + 38.31%', level10: '101.53% + 25.39%×3 + 76.15%', staminaCost: 5 },
        { name: 'Dodge Counter', level1: '19.13%×3 + 28.69%×2', level10: '38.03%×3 + 57.04%×2' }
      ],
      descriptions: [
        'Perform up to 4 consecutive ground attacks or 4 consecutive Mid-air Attacks, dealing Fusion DMG.',
        'Hold Normal Attack after Basic Attack Stage 2 or 4, or tap Normal Attack while landed after Mid-air Attack Stage 4, to cast Heavy Attack - Rhapsodic Riff.',
        'Mid-air Attack flips reset Mid-air Dodge attempts.'
      ]
    },
    {
      id: 'anchors-aweigh',
      category: 'Resonance Skill',
      name: 'Anchors Aweigh!',
      actions: [
        { name: 'Anchors Aweigh!', level1: '100.77% + 67.18%', level10: '200.35% + 133.57%', cooldownSeconds: 4, concertoGain: 10 },
        { name: 'Plunging Attack', level1: '52.70%', level10: '104.78%', staminaCost: 30, damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Launches Brant into the air and blasts nearby targets, dealing Fusion DMG.',
        'In mid-air while Bravo is not full, Anchors Aweigh! is replaced with Plunging Attack (considered Basic Attack DMG).'
      ]
    },
    {
      id: 'to-the-horizon',
      category: 'Resonance Liberation',
      name: 'To the Horizon',
      actions: [
        { name: 'To the Horizon', level1: '42.78%×4 + 171.12%', level10: '85.06%×4 + 340.21%', cooldownSeconds: 24, energyCost: 175, concertoGain: 20 },
        { name: 'Healing (per 1% Energy Regen)', level1: '500 + 1.75', level10: '950 + 3.32' }
      ],
      descriptions: [
        'Deals Fusion DMG, heals all nearby team Resonators, and enters Aflame for 12s. Can be cast in mid-air.',
        'Aflame: Bravo gain efficiency +100% from Normal Attack and Anchors Aweigh!, and Theatrical Moment is replaced by "My" Moment (+20 ATK per 1% ER over 150%, up to 2,600).'
      ]
    },
    {
      id: 'ocean-odyssey',
      category: 'Forte Circuit',
      name: 'Ocean Odyssey',
      actions: [
        { name: 'Returned from Ashes', damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Theatrical Moment: +12 ATK per 1% Energy Regen over 150%, up to 1,560.',
        'Waves of Acclaims: heals all nearby team Resonators when Bravo reaches 25, 50, 75, and 100.',
        'Returned from Ashes: at 100 Bravo, consumes all Bravo to deal Fusion DMG (considered Basic Attack DMG) and generate a Shield. Ends Aflame after casting.'
      ]
    },
    {
      id: 'applaud-for-me',
      category: 'Intro Skill',
      name: 'Applaud for Me!',
      actions: [{ name: 'Applaud for Me!' }],
      descriptions: [
        'Attacks the target dealing Fusion DMG and grants Interlude Applause, allowing Mid-air Attack to start from Stage 2.'
      ]
    },
    {
      id: 'the-course-is-set',
      category: 'Outro Skill',
      name: 'The Course is Set!',
      actions: [],
      descriptions: [
        "Amplifies the incoming Resonator's Fusion DMG and Resonance Skill DMG (exact percentages unresolved from truncated wiki fetch)."
      ]
    },
    {
      id: 'voyagers-blaze',
      category: 'Inherent Skill',
      name: "Voyager's Blaze",
      actions: [],
      descriptions: [
        'Increases healing from Waves of Acclaims by 20%.'
      ]
    },
    {
      id: 'trial-by-fire-and-tide',
      category: 'Inherent Skill',
      name: 'Trial by Fire and Tide',
      actions: [],
      descriptions: [
        'Increases resistance to interruption during Mid-air Attacks and grants 15% Fusion DMG Bonus.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'trial-by-fire-and-tide' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'voyagers-blaze' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      sequence: 1,
      id: 'by-currents-and-winds',
      name: 'By Currents and Winds',
      descriptions: [
        'Returned from Ashes temporarily causes nearby targets to stagnate while casting (removed if Brant switches off-field).',
        "After casting Intro Skill Applaud for Me! or each flip following Mid-air Attack, Brant's DMG dealt increases by 20% for 5s, stacking up to 3 times."
      ]
    },
    {
      sequence: 2,
      id: 'for-smiles-and-cheers',
      name: 'For Smiles and Cheers',
      descriptions: [
        "Casting Mid-air Attack and Returned from Ashes increases Brant's Crit. Rate by 30%.",
        "Brant's Outro Skill The Course is Set! gains an enhancement: within 20s, when the next Resonator's Resonance Skill hits a target, Brant triggers an explosion dealing Fusion DMG equal to 440% of his ATK (considered Basic Attack DMG), up to 1 time per second and 2 explosions total."
      ]
    },
    {
      sequence: 3,
      id: 'through-storms-i-sail',
      name: 'Through Storms I Sail',
      descriptions: [
        'The DMG Multiplier of Returned from Ashes is increased by 42%.'
      ]
    },
    {
      sequence: 4,
      id: 'to-freedom-i-sing',
      name: 'To Freedom I Sing',
      descriptions: [
        'The Shield obtained from Returned from Ashes is increased by 20%.',
        'Casting Returned from Ashes restores HP for all nearby Resonators in the team (6.60 HP for every 1% Energy Regen).'
      ]
    },
    {
      sequence: 5,
      id: 'all-the-worlds-an-actors-stage',
      name: "All the World's an Actor's Stage",
      descriptions: [
        'Dealing Basic Attack DMG gives Brant 15% Basic Attack DMG Bonus for 10s.'
      ]
    },
    {
      sequence: 6,
      id: 'all-the-worlds-a-captains-carnevale',
      name: "All the World's a Captain's Carnevale",
      descriptions: [
        'Mid-air Attack DMG Multiplier is increased by 30%.',
        'Casting Returned from Ashes causes a secondary blast, dealing Fusion DMG equal to 30% of Returned from Ashes DMG (considered Basic Attack DMG).'
      ]
    }
  ]
} as const satisfies CharacterReference;
