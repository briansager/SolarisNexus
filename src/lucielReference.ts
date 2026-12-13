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
