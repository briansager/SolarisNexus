import type { CharacterReference } from './referenceTypes';

export const lucielReference = {
  provenance: {
    source: 'Preliminary SolarisNexus roster entry (not yet published on Wuthering Waves Wiki)',
    verification: 'user-supplied',
    unresolved: [
      'No Luciel or Luciel/Combat page is currently published on the Wuthering Waves Wiki.',
      'Rarity, Attribute, Weapon Type, portrait, Lv. 1–90 ascension checkpoints, ascension costs, Combat Roles, skill kit, multipliers, Forte stat-bonus nodes, and S1–S6 Resonance Chain are preliminary/unverified; no values inferred.'
    ]
  },
  title: 'Luciel (Preliminary)',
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
