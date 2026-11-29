import type { WeaponReference } from './referenceTypes';

export const bloomingJadehavenReference = {
  "provenance": {
    "source": "User-supplied Blooming Jadehaven reference",
    "verification": "user-supplied",
    "unresolved": [
      "Intermediate weapon levels were not supplied; no interpolation.",
      "Resonance Skill DMG Amplification and Electro RES ignored durations are unspecified. Their trigger is retained; no duration is inferred.",
      "The range of the active-wielder Electro Flare effect is not quantified.",
      "The supplied wiki reference is described as a stub with a missing wiki ID; the existing canonical catalog ID is retained."
    ]
  },
  "checkpoints": [
    {
      "ascension": 0,
      "level": 1,
      "levelCap": 20,
      "baseAtk": 47,
      "critRatePercent": 5.4
    },
    {
      "ascension": 0,
      "level": 20,
      "levelCap": 20,
      "baseAtk": 122,
      "critRatePercent": 9.5
    },
    {
      "ascension": 1,
      "level": 20,
      "levelCap": 40,
      "baseAtk": 153,
      "critRatePercent": 9.5
    },
    {
      "ascension": 1,
      "level": 40,
      "levelCap": 40,
      "baseAtk": 232,
      "critRatePercent": 13.7
    },
    {
      "ascension": 2,
      "level": 40,
      "levelCap": 50,
      "baseAtk": 264,
      "critRatePercent": 13.7
    },
    {
      "ascension": 2,
      "level": 50,
      "levelCap": 50,
      "baseAtk": 303,
      "critRatePercent": 15.8
    },
    {
      "ascension": 3,
      "level": 50,
      "levelCap": 60,
      "baseAtk": 335,
      "critRatePercent": 15.8
    },
    {
      "ascension": 3,
      "level": 60,
      "levelCap": 60,
      "baseAtk": 374,
      "critRatePercent": 17.9
    },
    {
      "ascension": 4,
      "level": 60,
      "levelCap": 70,
      "baseAtk": 406,
      "critRatePercent": 17.9
    },
    {
      "ascension": 4,
      "level": 70,
      "levelCap": 70,
      "baseAtk": 445,
      "critRatePercent": 20.0
    },
    {
      "ascension": 5,
      "level": 70,
      "levelCap": 80,
      "baseAtk": 476,
      "critRatePercent": 20.0
    },
    {
      "ascension": 5,
      "level": 80,
      "levelCap": 80,
      "baseAtk": 516,
      "critRatePercent": 22.1
    },
    {
      "ascension": 6,
      "level": 80,
      "levelCap": 90,
      "baseAtk": 547,
      "critRatePercent": 22.1
    },
    {
      "ascension": 6,
      "level": 90,
      "levelCap": 90,
      "baseAtk": 587,
      "critRatePercent": 24.3
    }
  ],
  "passive": {
    "name": "Hundredfold Artifice",
    "description": "Grants All-Attribute DMG Bonus. After the wielder inflicts Electro Flare or triggers Unison Response, Resonance Skill DMG is Amplified and ignores a portion of the target's Electro RES. While the wielder is the active Resonator, Electro Flare DMG taken by targets within range is Amplified for 30s (triggers once every 0.1s). Only the strongest effect of the same name applies.",
    "ranks": [
      {
        "rank": 1,
        "allAttributeDmgBonusPercent": 12,
        "resonanceSkillDmgAmplificationPercent": 36,
        "electroResIgnoredPercent": 10,
        "electroFlareDmgTakenAmplificationPercent": 30
      },
      {
        "rank": 2,
        "allAttributeDmgBonusPercent": 15,
        "resonanceSkillDmgAmplificationPercent": 45,
        "electroResIgnoredPercent": 13.5,
        "electroFlareDmgTakenAmplificationPercent": 37.5
      },
      {
        "rank": 3,
        "allAttributeDmgBonusPercent": 18,
        "resonanceSkillDmgAmplificationPercent": 54,
        "electroResIgnoredPercent": 17,
        "electroFlareDmgTakenAmplificationPercent": 45
      },
      {
        "rank": 4,
        "allAttributeDmgBonusPercent": 21,
        "resonanceSkillDmgAmplificationPercent": 63,
        "electroResIgnoredPercent": 20.5,
        "electroFlareDmgTakenAmplificationPercent": 52.5
      },
      {
        "rank": 5,
        "allAttributeDmgBonusPercent": 24,
        "resonanceSkillDmgAmplificationPercent": 72,
        "electroResIgnoredPercent": 24,
        "electroFlareDmgTakenAmplificationPercent": 60
      }
    ],
    "effects": [
      {
        "parameter": "allAttributeDmgBonusPercent",
        "kind": "attribute-dmg-bonus",
        "description": "All-Attribute DMG Bonus",
        "trigger": "Unconditional grant in supplied wording.",
        "recipient": "Wielder"
      },
      {
        "parameter": "resonanceSkillDmgAmplificationPercent",
        "kind": "damage-amplification",
        "description": "Resonance Skill DMG Amplification",
        "trigger": "After the wielder inflicts Electro Flare or triggers Unison Response.",
        "recipient": "Wielder's Resonance Skill damage"
      },
      {
        "parameter": "electroResIgnoredPercent",
        "kind": "resistance-ignored",
        "description": "Electro RES ignored",
        "trigger": "After the wielder inflicts Electro Flare or triggers Unison Response.",
        "recipient": "Target's Electro RES against the affected Resonance Skill damage"
      },
      {
        "parameter": "electroFlareDmgTakenAmplificationPercent",
        "kind": "damage-taken-amplification",
        "description": "Electro Flare DMG taken amplification",
        "trigger": "While the wielder is the active Resonator; only the strongest effect of the same name applies.",
        "recipient": "Targets within range",
        "durationSeconds": 30,
        "triggerIntervalSeconds": 0.1
      }
    ],
    "rankUpgradeCosts": [
      {
        "to": 2,
        "shellCredit": 10000,
        "materials": {},
        "from": 1
      },
      {
        "to": 3,
        "shellCredit": 20000,
        "materials": {},
        "from": 2
      },
      {
        "to": 4,
        "shellCredit": 30000,
        "materials": {},
        "from": 3
      },
      {
        "to": 5,
        "shellCredit": 40000,
        "materials": {},
        "from": 4
      }
    ]
  },
  "acquisition": "Absolute Pulsation: Blooming Jadehaven (event convene)",
  "releaseDate": "2026-09-30",
  "associatedCharacterId": "hsin",
  "recommendation": "Hsin (most optimal): supplied recommendation, not a restriction or automatic equipment.",
  "ascensionCosts": [
    {
      "to": 1,
      "shellCredit": 10000,
      "materials": {
        "LF Exoswarm Core": 6
      },
      "from": 0
    },
    {
      "to": 2,
      "shellCredit": 20000,
      "materials": {
        "Spliced String": 6,
        "MF Exoswarm Core": 6
      },
      "from": 1
    },
    {
      "to": 3,
      "shellCredit": 40000,
      "materials": {
        "Broken String": 8,
        "HF Exoswarm Core": 4
      },
      "from": 2
    },
    {
      "to": 4,
      "shellCredit": 60000,
      "materials": {
        "Solidified String": 6,
        "HF Exoswarm Core": 6
      },
      "from": 3
    },
    {
      "to": 5,
      "shellCredit": 80000,
      "materials": {
        "Melodic String": 8,
        "FF Exoswarm Core": 4
      },
      "from": 4
    },
    {
      "to": 6,
      "shellCredit": 120000,
      "materials": {
        "Melodic String": 12,
        "FF Exoswarm Core": 8
      },
      "from": 5
    }
  ],
  "suppliedAscensionTotals": {
    "shellCredit": 330000,
    "materials": {
      "LF Exoswarm Core": 6,
      "MF Exoswarm Core": 6,
      "HF Exoswarm Core": 10,
      "FF Exoswarm Core": 12,
      "Spliced String": 6,
      "Broken String": 8,
      "Solidified String": 6,
      "Melodic String": 20
    }
  }
} as const satisfies WeaponReference;
