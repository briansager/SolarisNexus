import type { CharacterReference } from './referenceTypes';

export const bulingReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Buling/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Base HP/ATK/DEF checkpoints (Lv. 1–90) were not listed in the retrieved wiki table; checkpoints array left empty.',
      'Resonance Chain S1–S6 node names and exact descriptions were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Buling',
  roles: [
    'Support and Healer',
    'Electro Flare',
    'Resonance Skill DMG Bonus',
    'DMG Amplification',
    'Traction'
  ],
  recommendedWeaponId: 'variation',
  checkpoints: [],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Whisperin Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Blighted Crown of Puppet King': 3, 'Pecok Flower': 4, 'MF Whisperin Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Blighted Crown of Puppet King': 6, 'Pecok Flower': 8, 'MF Whisperin Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Blighted Crown of Puppet King': 9, 'Pecok Flower': 12, 'HF Whisperin Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Blighted Crown of Puppet King': 12, 'Pecok Flower': 16, 'HF Whisperin Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Blighted Crown of Puppet King': 16, 'Pecok Flower': 20, 'FF Whisperin Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Blighted Crown of Puppet King': 46,
      'Pecok Flower': 60,
      'LF Whisperin Core': 4,
      'MF Whisperin Core': 12,
      'HF Whisperin Core': 12,
      'FF Whisperin Core': 4
    }
  },
  mechanics: [
    'Trigrams (max 4, FIFO queue): Trigram - Mountain is gained on Basic Attack Stage 2 hit; Trigram - Thunder is gained on Basic Attack Stage 4 hit, Mid-air Attack hit, or casting Resonance Skill In Shadow Thunder Stirs.',
    'Divination Heavy Attacks (consumes 2 Trigrams left-to-right, +15 Concerto): Mountain + Thunder = Mountain Over Thunder (Electro DMG, grants Minor Yang); Thunder + Mountain = Thunder Over Mountain (Vibration Strength reduction, grants Minor Yang); 2× Mountain = Twin Mountains (team burst heal, grants Minor Yin); 2× Thunder = Twin Thunders (team HoT 1/s for 8s, grants Minor Yin). Casting with fewer than 2 Trigrams triggers Ghost Gate Omen (failed divination, self-immobilize, -20% current HP).',
    'Yin-Yang Balance & Five Thunders Spell Array (24s): holding both Minor Yin and Minor Yang replaces Resonance Liberation with Flashing Thunder Spell: Harmony, generating Five Thunders Spell Array (deals Electro DMG and inflicts 2 stacks of Electro Flare every 2s).',
    'Thunder Spell Progression: while Five Thunders Spell Array is active, team Resonators start in Primordial Qi; casting 1 teammate Intro Skill upgrades it to Yin and Yang (+10% Resonance Skill DMG Bonus for active team Resonators); casting a 2nd Intro Skill upgrades it to Heaven, Earth, Mind (+25% Resonance Skill DMG Bonus).'
  ],
  modes: [],
  skills: [
    {
      id: 'hexagram-calls-lightning-falls',
      category: 'Basic Attack',
      name: 'Hexagram Calls, Lightning Falls',
      actions: [
        { name: 'Stage 1', level1: '10.43%×2', level10: '20.73%×2' },
        { name: 'Stage 2', level1: '16.83%×2', level10: '33.45%×2' },
        { name: 'Stage 3', level1: '11.83%×2', level10: '23.51%×2' },
        { name: 'Stage 4', level1: '47.10%', level10: '93.64%' },
        { name: 'Heavy Attack - Mountain Over Thunder', level1: '90.00%', level10: '178.93%', staminaCost: 20, concertoGain: 15 },
        { name: 'Heavy Attack - Thunder Over Mountain', level1: '45.00%', level10: '89.47%', staminaCost: 20, concertoGain: 15 },
        { name: 'Heavy Attack - Twin Mountains Healing', level1: '360 + 68.00%', level10: '716 + 135.20%', staminaCost: 20, concertoGain: 15 },
        { name: 'Heavy Attack - Twin Thunders Healing (1/s, 8s)', level1: '85 + 9.20%', level10: '169 + 18.30%', staminaCost: 20, concertoGain: 15 },
        { name: 'Heavy Attack - Ghost Gate Omen', staminaCost: 20 },
        { name: 'Mid-air Attack', level1: '37.20%', level10: '73.96%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '11.83%×2', level10: '23.51%×2' }
      ],
      descriptions: [
        'Perform up to 4 consecutive attacks dealing Electro DMG. Stage 2 grants Trigram - Mountain; Stage 4 and Mid-air Attack grant Trigram - Thunder. Dodge Counter performs Stage 3 and chains into Stage 4.',
        'Holding Normal Attack consumes 2 Trigrams left-to-right to cast Mountain Over Thunder (DMG), Thunder Over Mountain (Vibration Strength reduction), Twin Mountains (burst heal), or Twin Thunders (8s HoT). Fewer than 2 Trigrams triggers Ghost Gate Omen.'
      ]
    },
    {
      id: 'in-shadow-thunder-stirs',
      category: 'Resonance Skill',
      name: 'In Shadow Thunder Stirs',
      actions: [
        { name: 'Thunder Talisman DMG', level1: '29.37%', level10: '58.40%', cooldownSeconds: 15, concertoGain: 23 },
        { name: 'Pull-in Effect Continuous DMG', level1: '2.94%×10', level10: '5.84%×10' }
      ],
      descriptions: [
        'Deals Electro DMG, continuously pulls in nearby targets, and grants Trigram - Thunder. Pressing Normal Attack right after chains directly into Basic Attack Stage 4.'
      ]
    },
    {
      id: 'flashing-thunder-spell',
      category: 'Resonance Liberation',
      name: 'Flashing Thunder Spell',
      actions: [
        { name: 'Flashing Thunder Spell DMG', level1: '180.00%', level10: '357.86%', cooldownSeconds: 24, energyCost: 150, concertoGain: 20 }
      ],
      descriptions: [
        'Attacks the target dealing Electro DMG. Replaced by Flashing Thunder Spell: Harmony when Buling holds both Minor Yin and Minor Yang.'
      ]
    },
    {
      id: 'thunder-begets-life',
      category: 'Forte Circuit',
      name: 'Thunder Begets Life',
      actions: [
        { name: 'Flashing Thunder Spell - Harmony', level1: '270.00%', level10: '536.79%' },
        { name: 'Five Thunders Spell Array Continuous DMG', level1: '10.00%', level10: '19.89%' }
      ],
      descriptions: [
        'Obtaining both Minor Yang (Mountain Over Thunder / Thunder Over Mountain) and Minor Yin (Twin Mountains / Twin Thunders) enters Yin-Yang Balance, upgrading Resonance Liberation to Flashing Thunder Spell: Harmony.',
        'Harmony generates Five Thunders Spell Array for 24s (deals Electro DMG and inflicts 2 stacks of Electro Flare every 2s) and buffs active team Resonators via teammate Intro Skills: Yin and Yang (+10% Resonance Skill DMG Bonus) → Heaven, Earth, Mind (+25% Resonance Skill DMG Bonus).'
      ]
    },
    {
      id: 'summon-and-smite',
      category: 'Intro Skill',
      name: 'Summon and Smite',
      actions: [
        { name: 'Skill DMG', level1: '65.94%', level10: '131.10%', concertoGain: 10 },
        { name: 'Skill Healing', level1: '350 + 40.00%', level10: '696 + 79.53%' }
      ],
      descriptions: [
        'Attacks the target dealing Electro DMG and heals all nearby Resonators in the team.'
      ]
    },
    {
      id: 'exorcism-spell',
      category: 'Outro Skill',
      name: 'Exorcism Spell',
      actions: [],
      descriptions: [
        "Heals the active Resonator by 18% of Buling's ATK per second for 16s. All nearby Resonators in the team have their DMG Amplified by 15% for 30s."
      ]
    },
    {
      id: 'time-arrives-evil-declines',
      category: 'Inherent Skill',
      name: 'Time Arrives, Evil Declines',
      actions: [],
      descriptions: [
        'Buling gains 25% Healing Bonus when restoring HP for Resonators with less than 50% HP.'
      ]
    },
    {
      id: 'earthly-immortal-is-here',
      category: 'Inherent Skill',
      name: 'Earthly Immortal is Here!',
      actions: [],
      descriptions: [
        'Targets damaged by Intro Skill - Summon and Smite obtain 4 stacks of Electro Flare. Triggered once every 10s.'
      ]
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'earthly-immortal-is-here' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'time-arrives-evil-declines' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: [
    {
      "sequence": 1,
      "id": "exorcist-gadgets-lend-me-your-power",
      "name": "Exorcist Gadgets, Lend Me Your Power",
      "descriptions": [
        "The Crit. Rate of Resonance Liberation - Flashing Thunder Spell: Harmony is increased by 20% upon dealing damage."
      ]
    },
    {
      "sequence": 2,
      "id": "talisman-burns-spirits-turn",
      "name": "Talisman Burns, Spirits Turn",
      "descriptions": [
        "Buling restores 25 points of Resonance Energy when she enters the Yin-Yang BalanceYin-Yang BalanceWhen Buling obtains Minor Yin and Minor Yang, she enters the Yin-Yang Balance state, replacing her Resonance Liberation - Flashing Thunder Spell with Resonance Liberation - Flashing Thunder Spell: Harmony. state. This effect is triggered once every 24s."
      ]
    },
    {
      "sequence": 3,
      "id": "summoner-of-spirits-seeker-of-fate",
      "name": "Summoner of Spirits, Seeker of Fate",
      "descriptions": [
        "While Five Thunders Spell ArrayFive Thunders Spell ArrayWhen Five Thunders Spell Array is active, all Resonators in the team enter the Thunder Spell - Primordial Qi state. - While in the Thunder Spell - Primordial Qi state, when any Resonator in the team casts Intro Skill, Thunder Spell - Primordial Qi becomes Thunder Spell - Yin and Yang. - Thunder Spell - Yin and Yang grants 10% Resonance Skill DMG Bonus to all active Resonators in the team. When any Resonator in the team casts Intro Skill during this state, Thunder Spell - Yin and Yang becomes Thunder Spell - Heaven, Earth, Mind. - Thunder Spell - Heaven, Earth, Mind grants 25% Resonance Skill DMG Bonus to all active Resonators in the team. lasts, whenever the HP of Resonators in the team drops below 50%, immediately restore their HP by 350+150% of Buling's ATK. This effect can be triggered once every 24s."
      ]
    },
    {
      "sequence": 4,
      "id": "wanderer-of-solaris-blessed-by-fortune",
      "name": "Wanderer of Solaris, Blessed by Fortune",
      "descriptions": [
        "Buling gains 20% Healing Bonus."
      ]
    },
    {
      "sequence": 5,
      "id": "forum-ban-new-account",
      "name": "Forum Ban? New Account!",
      "descriptions": [
        "Five Thunders Spell ArrayFive Thunders Spell ArrayWhen Five Thunders Spell Array is active, all Resonators in the team enter the Thunder Spell - Primordial Qi state. - While in the Thunder Spell - Primordial Qi state, when any Resonator in the team casts Intro Skill, Thunder Spell - Primordial Qi becomes Thunder Spell - Yin and Yang. - Thunder Spell - Yin and Yang grants 10% Resonance Skill DMG Bonus to all active Resonators in the team. When any Resonator in the team casts Intro Skill during this state, Thunder Spell - Yin and Yang becomes Thunder Spell - Heaven, Earth, Mind. - Thunder Spell - Heaven, Earth, Mind grants 25% Resonance Skill DMG Bonus to all active Resonators in the team. instantly inflicts another 6 stacks of Electro Flare on all targets within its range upon generation."
      ]
    },
    {
      "sequence": 6,
      "id": "almighty-forum-lord-of-thunder-spell",
      "name": "\"Almighty Forum Lord of Thunder Spell\"",
      "descriptions": [
        "The Thunder Spell - Heaven, Earth, Mind state now grants 50% Resonance Skill DMG Bonus to the active Resonator in the team."
      ]
    }
  ]
} as const satisfies CharacterReference;
