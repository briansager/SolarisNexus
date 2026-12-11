import type { CharacterReference } from './referenceTypes';

export const cantarellaReference = {
  provenance: {
    source: 'Wuthering Waves Wiki (Cantarella/Combat)',
    verification: 'user-supplied',
    unresolved: [
      'Forte Circuit Perception Drain multipliers/healing, Shadowy Sweep multipliers, Intro Skill, Outro Skill, Inherent Skills, and Resonance Chain S1–S6 were truncated on wiki fetch; no values inferred.'
    ]
  },
  title: 'Cantarella, The Thirty-Sixth Head of the Fisalia Family',
  roles: [
    'Support and Healer',
    'Coordinated Attack',
    'Basic Attack DMG',
    'Havoc DMG Amplification',
    'Resonance Skill DMG Amplification'
  ],
  recommendedWeaponId: 'whispers-of-sirens',
  checkpoints: [
    { level: 1, ascension: 0, levelCap: 20, baseHp: 928.0, baseAtk: 32.0, baseDef: 90.0 },
    { level: 20, ascension: 0, levelCap: 20, baseHp: 2412.8, baseAtk: 83.2, baseDef: 230.4 },
    { level: 20, ascension: 1, levelCap: 40, baseHp: 3032.7, baseAtk: 106.56, baseDef: 288.9 },
    { level: 40, ascension: 1, levelCap: 40, baseHp: 4595.92, baseAtk: 160.0, baseDef: 437.4 },
    { level: 40, ascension: 2, levelCap: 50, baseHp: 5206.08, baseAtk: 184.96, baseDef: 495.9 },
    { level: 50, ascension: 2, levelCap: 50, baseHp: 5994.88, baseAtk: 211.52, baseDef: 570.6 },
    { level: 50, ascension: 3, levelCap: 60, baseHp: 6616.64, baseAtk: 236.16, baseDef: 628.2 },
    { level: 60, ascension: 3, levelCap: 60, baseHp: 7396.16, baseAtk: 263.04, baseDef: 702.0 },
    { level: 60, ascension: 4, levelCap: 70, baseHp: 8016.06, baseAtk: 286.08, baseDef: 760.77 },
    { level: 70, ascension: 4, levelCap: 70, baseHp: 8799.11, baseAtk: 314.56, baseDef: 835.31 },
    { level: 70, ascension: 5, levelCap: 80, baseHp: 9417.34, baseAtk: 330.56, baseDef: 893.67 },
    { level: 80, ascension: 5, levelCap: 80, baseHp: 10198.72, baseAtk: 357.33, baseDef: 967.5 },
    { level: 80, ascension: 6, levelCap: 90, baseHp: 10818.46, baseAtk: 373.33, baseDef: 1025.86 },
    { level: 90, ascension: 6, levelCap: 90, baseHp: 11600.0, baseAtk: 400.0, baseDef: 1099.98 }
  ],
  ascensionCosts: [
    { from: 0, to: 1, shellCredit: 5000, materials: { 'LF Polygon Core': 4 } },
    { from: 1, to: 2, shellCredit: 10000, materials: { 'Cleansing Conch': 3, 'Seaside Cendrelis': 4, 'MF Polygon Core': 4 } },
    { from: 2, to: 3, shellCredit: 15000, materials: { 'Cleansing Conch': 6, 'Seaside Cendrelis': 8, 'MF Polygon Core': 8 } },
    { from: 3, to: 4, shellCredit: 20000, materials: { 'Cleansing Conch': 9, 'Seaside Cendrelis': 12, 'HF Polygon Core': 4 } },
    { from: 4, to: 5, shellCredit: 40000, materials: { 'Cleansing Conch': 12, 'Seaside Cendrelis': 16, 'HF Polygon Core': 8 } },
    { from: 5, to: 6, shellCredit: 80000, materials: { 'Cleansing Conch': 16, 'Seaside Cendrelis': 20, 'FF Polygon Core': 4 } }
  ],
  suppliedAscensionTotals: {
    shellCredit: 170000,
    materials: {
      'Cleansing Conch': 46,
      'Seaside Cendrelis': 60,
      'LF Polygon Core': 4,
      'MF Polygon Core': 12,
      'HF Polygon Core': 12,
      'FF Polygon Core': 4
    }
  },
  mechanics: [
    'Trance (max 5): gained from Intro Skill (+1), Basic Attack Stage 3 (+1), Resonance Skill Graceful Step (+1), Resonance Liberation Flowing Suffocation (+3), or in water (+1 every 5s).',
    'Mirage (8s): entered via Heavy Attack - Delusive Dive when holding Trance. Replaces Basic Attack with Phantom Sting, Mid-air Attack with Abysmal Vortex, Dodge Counter with Shadowy Sweep, and Resonance Skill with Flickering Reverie. Ends when Trance is depleted.',
    'Shiver (max 3): gained by consuming Trance in Mirage (also heals nearby team Resonators). At 3 Shiver, Resonance Skill becomes Perception Drain (considered Basic Attack DMG and Echo Skill).',
    'Hazy Dream (6.5s): slows target; taking damage triggers Jolt (Basic Attack DMG) and removes Hazy Dream.',
    'Abyssal Rebirth (25s): triggered on Intro Skill; up to 6 times, team Echo Skill casts restore 6 Concerto Energy to Cantarella (once per unique Echo name).'
  ],
  modes: [],
  skills: [
    {
      id: 'illusion-collapse',
      category: 'Basic Attack',
      name: 'Illusion Collapse',
      actions: [
        { name: 'Stage 1', level1: '40.00%', level10: '79.53%' },
        { name: 'Stage 2', level1: '18.33%×4', level10: '36.44%×4' },
        { name: 'Stage 3', level1: '36.50%×2', level10: '72.57%×2' },
        { name: 'Heavy Attack', level1: '28.76%×2', level10: '57.18%×2', staminaCost: 20 },
        { name: 'Heavy Attack - Delusive Dive', level1: '26.68%×2', level10: '53.05%×2' },
        { name: 'Mid-air Attack', level1: '21.12% + 31.68%', level10: '41.99% + 62.99%', staminaCost: 30 },
        { name: 'Dodge Counter', level1: '26.66%×4', level10: '53.01%×4' }
      ],
      descriptions: [
        'Perform up to 3 consecutive Havoc DMG attacks.',
        'When holding Trance, Heavy Attack becomes Delusive Dive and enters Mirage (can be cast in water).'
      ]
    },
    {
      id: 'dance-with-shadows',
      category: 'Resonance Skill',
      name: 'Dance with Shadows',
      actions: [
        { name: 'Graceful Step', level1: '37.02%×2', level10: '73.60%×2', cooldownSeconds: 6, concertoGain: 10 },
        { name: 'Flickering Reverie', level1: '98.70%', level10: '196.23%', cooldownSeconds: 12, concertoGain: 10, damageClassification: 'Echo Skill DMG' },
        { name: 'Jolt', level1: '100.00%', level10: '198.81%', damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Graceful Step deals Havoc DMG.',
        'In Mirage, becomes Flickering Reverie (considered an Echo Skill when cast; usable in mid-air), inflicting Hazy Dream for 6.5s.',
        'Hazy Dream triggers Jolt (Basic Attack DMG) when the target takes damage.'
      ]
    },
    {
      id: 'beneath-the-sea',
      category: 'Resonance Liberation',
      name: 'Beneath the Sea',
      actions: [
        { name: 'Flowing Suffocation', level1: '189.13%', level10: '376.00%', cooldownSeconds: 25, energyCost: 125, concertoGain: 20, damageClassification: 'Basic Attack DMG' },
        { name: 'Diffusion (Dreamweavers)', level1: '7.31%×21', level10: '14.54%×21', damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'Deals Havoc DMG (Basic Attack DMG; also considered casting an Echo Skill) and grants Diffusion to the team for 30s.',
        'Diffusion summons up to 21 Dreamweavers (1/s) to perform Coordinated Attacks dealing Havoc DMG (Basic Attack DMG).'
      ]
    },
    {
      id: 'between-illusion-and-reality',
      category: 'Forte Circuit',
      name: 'Between Illusion and Reality',
      actions: [
        { name: 'Phantom Sting Stage 1', level1: '17.77%×3', level10: '35.33%×3' },
        { name: 'Phantom Sting Stage 2', level1: '31.65%×2', level10: '62.93%×2' },
        { name: 'Phantom Sting Stage 3', level1: '32.50%×4', level10: '64.62%×4' },
        { name: 'Abysmal Vortex', level1: '21.12% + 31.68%', level10: '41.99% + 62.99%' },
        { name: 'Perception Drain', damageClassification: 'Basic Attack DMG' }
      ],
      descriptions: [
        'In Mirage, Phantom Sting, Abysmal Vortex, and Shadowy Sweep consume 1 Trance to gain 1 Shiver and heal nearby team Resonators.',
        'At 3 Shiver in Mirage, Resonance Skill becomes Perception Drain (Basic Attack DMG + Echo Skill cast), inflicting Hazy Dream and healing the team.'
      ]
    },
    {
      id: 'cantarella-intro-unresolved',
      category: 'Intro Skill',
      name: 'Intro Skill (Unresolved)',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'cantarella-outro-unresolved',
      category: 'Outro Skill',
      name: 'Outro Skill (Unresolved)',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'cantarella-inherent-1-unresolved',
      category: 'Inherent Skill',
      name: 'Inherent Skill 1 (Unresolved)',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    },
    {
      id: 'cantarella-inherent-2-unresolved',
      category: 'Inherent Skill',
      name: 'Inherent Skill 2 (Unresolved)',
      actions: [],
      descriptions: ['Truncated on wiki fetch; see provenance.unresolved.']
    }
  ],
  nodes: [
    { id: 'basic-attack-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'basic-attack-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'resonance-skill-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-skill-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'forte-circuit-upper', category: 'Forte Circuit', position: 'upper', kind: 'inherent', skillId: 'cantarella-inherent-2-unresolved' },
    { id: 'forte-circuit-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'cantarella-inherent-1-unresolved' },
    { id: 'resonance-liberation-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'resonance-liberation-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', suppliedSymbol: 'crossed-swords' },
    { id: 'intro-skill-upper', category: 'Intro Skill', position: 'upper', kind: 'stat', suppliedSymbol: 'star' },
    { id: 'intro-skill-lower', category: 'Intro Skill', position: 'lower', kind: 'stat', suppliedSymbol: 'star' }
  ]
} as const satisfies CharacterReference;
