import type { CharacterReference } from './referenceTypes';

export const annaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Anna — Upcoming)',
    verification: 'user-supplied',
    unresolved: [
      'Anna is listed on the Wuthering Waves Wiki as an upcoming 5-Star Fusion Rectifier Resonator (alias: "Queen of the Deep", affiliation: New Federation / Old Eden / Clotho Doctors Alliance; JP VA: Aya Endō).',
      'Anna/Combat is not yet published on the wiki: Lv. 1–90 ascension checkpoints, ascension costs, Combat Roles, skill kit, multipliers, Forte stat-bonus types, and S1–S6 Resonance Chain remain unavailable; no values inferred.',
      'Official portrait File:Resonator Anna.png is on Fandom Wiki (Cloudflare-gated for automated fetch); save to src/assets/anna-icon.png to display locally.'
    ]
  },
  title: 'Anna, Queen of the Deep',
  roles: [],
  recommendedWeaponId: '',
  checkpoints: [],
  ascensionCosts: [],
  suppliedAscensionTotals: {
    shellCredit: 0,
    materials: {}
  },
  mechanics: [],
  modes: [],
  skills: [],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ],
  chain: []
} as const satisfies CharacterReference;
