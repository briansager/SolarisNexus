import type { WeaponReference } from './referenceTypes';

export const everbrightPolestarReference = {
  "provenance": {
    "source": "User-supplied Everbright Polestar reference",
    "verification": "user-supplied",
    "unresolved": [
      "Only the 14 supplied level/ascension checkpoints are available; no intermediate levels or interpolation.",
      "Source Rank 4 text had stray characters; intact values 21% / 56% / 25% are preserved as supplied, not independently verified."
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
      "critRatePercent": 20
    },
    {
      "ascension": 5,
      "level": 70,
      "levelCap": 80,
      "baseAtk": 476,
      "critRatePercent": 20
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
    "name": "Starchaser",
    "description": "Increases All-Attribute DMG Bonus. When inflicting Tune Rupture - Shifting or Fusion Burst, the wielder's Resonance Liberation DMG ignores a portion of the target's DEF and Fusion RES for 8s.",
    "ranks": [
      {
        "rank": 1,
        "allAttributeDmgBonusPercent": 12,
        "defIgnoredPercent": 32,
        "fusionResIgnoredPercent": 10
      },
      {
        "rank": 2,
        "allAttributeDmgBonusPercent": 15,
        "defIgnoredPercent": 40,
        "fusionResIgnoredPercent": 15
      },
      {
        "rank": 3,
        "allAttributeDmgBonusPercent": 18,
        "defIgnoredPercent": 48,
        "fusionResIgnoredPercent": 20
      },
      {
        "rank": 4,
        "allAttributeDmgBonusPercent": 21,
        "defIgnoredPercent": 56,
        "fusionResIgnoredPercent": 25
      },
      {
        "rank": 5,
        "allAttributeDmgBonusPercent": 24,
        "defIgnoredPercent": 64,
        "fusionResIgnoredPercent": 30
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
        "parameter": "defIgnoredPercent",
        "kind": "defense-ignored",
        "description": "DEF ignored",
        "trigger": "When the wielder inflicts Tune Rupture - Shifting or Fusion Burst.",
        "recipient": "Target DEF against the wielder's Resonance Liberation DMG",
        "durationSeconds": 8
      },
      {
        "parameter": "fusionResIgnoredPercent",
        "kind": "resistance-ignored",
        "description": "Fusion RES ignored",
        "trigger": "When the wielder inflicts Tune Rupture - Shifting or Fusion Burst.",
        "recipient": "Target Fusion RES against the wielder's Resonance Liberation DMG",
        "durationSeconds": 8
      }
    ],
    "rankUpgradeCosts": [
      {
        "from": 1,
        "to": 2,
        "shellCredit": 10000,
        "materials": {}
      },
      {
        "from": 2,
        "to": 3,
        "shellCredit": 20000,
        "materials": {}
      },
      {
        "from": 3,
        "to": 4,
        "shellCredit": 30000,
        "materials": {}
      },
      {
        "from": 4,
        "to": 5,
        "shellCredit": 40000,
        "materials": {}
      }
    ]
  },
  "acquisition": "Absolute Pulsation: Everbright Polestar (event convene)",
  "releaseDate": "2026-02-05",
  "associatedCharacterId": "aemeath",
  "recommendation": "Aemeath: supplied association/recommendation, not exclusive ownership or automatic equipment.",
  "ascensionCosts": [
    {
      "from": 0,
      "to": 1,
      "shellCredit": 10000,
      "materials": {
        "LF Mech Core": 6
      }
    },
    {
      "from": 1,
      "to": 2,
      "shellCredit": 20000,
      "materials": {
        "Broken Wing Polarizer": 6,
        "MF Mech Core": 6
      }
    },
    {
      "from": 2,
      "to": 3,
      "shellCredit": 40000,
      "materials": {
        "Monowing Polarizer": 8,
        "HF Mech Core": 4
      }
    },
    {
      "from": 3,
      "to": 4,
      "shellCredit": 60000,
      "materials": {
        "Polywing Polarizer": 6,
        "HF Mech Core": 6
      }
    },
    {
      "from": 4,
      "to": 5,
      "shellCredit": 80000,
      "materials": {
        "Layered Wing Polarizer": 8,
        "FF Mech Core": 4
      }
    },
    {
      "from": 5,
      "to": 6,
      "shellCredit": 120000,
      "materials": {
        "Layered Wing Polarizer": 12,
        "FF Mech Core": 8
      }
    }
  ],
  "suppliedAscensionTotals": {
    "shellCredit": 330000,
    "materials": {
      "LF Mech Core": 6,
      "MF Mech Core": 6,
      "HF Mech Core": 10,
      "FF Mech Core": 12,
      "Broken Wing Polarizer": 6,
      "Monowing Polarizer": 8,
      "Polywing Polarizer": 6,
      "Layered Wing Polarizer": 20
    }
  }
} as const satisfies WeaponReference;
