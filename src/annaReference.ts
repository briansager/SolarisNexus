import type { CharacterReference } from './referenceTypes';

export const annaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Anna — Upcoming)',
    verification: 'user-supplied',
    unresolved: [
      'Anna is listed on the Wuthering Waves Wiki as an upcoming 5-Star Fusion Rectifier Resonator (alias: "Queen of the Deep", affiliation: New Federation / Old Eden / Clotho Doctors Alliance).',
      'Anna/Combat is not yet published on the wiki: Lv. 1–90 ascension checkpoints, ascension costs, Combat Roles, skill kit, multipliers, Forte stat-bonus nodes, and S1–S6 Resonance Chain remain unavailable; no values inferred.',
      'Portrait and skill PNGs on static.wikia.nocookie.net are pending official combat release / local staging.'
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
  nodes: [],
  chain: []
} as const satisfies CharacterReference;
