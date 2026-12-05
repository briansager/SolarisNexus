import type { WeaponReference } from './referenceTypes';

export const thunderflareDominionReference = {
  "provenance": {
    "source": "User-supplied Thunderflare Dominion weapon reference",
    "verification": "user-supplied",
    "unresolved": [
      "Only the 14 supplied high-ATK/lower-Crit-Rate checkpoints are available; no intermediate numerical stats or interpolation.",
      "Five-stack maximums are calculated per-stack ×5 values supplied by the user, not quoted source values or always-active effects.",
      "Independent/shared stack durations and refresh rules were not supplied and are not invented.",
      "Best-weapon ranking and shield synergy are supplied recommendation commentary, not independently verified or calculated effects."
    ]
  },
  "checkpoints": [
    {
      "ascension": 0,
      "level": 1,
      "levelCap": 20,
      "baseAtk": 54,
      "critRatePercent": 2.7
    },
    {
      "ascension": 0,
      "level": 20,
      "levelCap": 20,
      "baseAtk": 140,
      "critRatePercent": 4.7
    },
    {
      "ascension": 1,
      "level": 20,
      "levelCap": 40,
      "baseAtk": 176,
      "critRatePercent": 4.7
    },
    {
      "ascension": 1,
      "level": 40,
      "levelCap": 40,
      "baseAtk": 267,
      "critRatePercent": 6.8
    },
    {
      "ascension": 2,
      "level": 40,
      "levelCap": 50,
      "baseAtk": 303,
      "critRatePercent": 6.8
    },
    {
      "ascension": 2,
      "level": 50,
      "levelCap": 50,
      "baseAtk": 348,
      "critRatePercent": 7.9
    },
    {
      "ascension": 3,
      "level": 50,
      "levelCap": 60,
      "baseAtk": 384,
      "critRatePercent": 7.9
    },
    {
      "ascension": 3,
      "level": 60,
      "levelCap": 60,
      "baseAtk": 430,
      "critRatePercent": 8.9
    },
    {
      "ascension": 4,
      "level": 60,
      "levelCap": 70,
      "baseAtk": 466,
      "critRatePercent": 8.9
    },
    {
      "ascension": 4,
      "level": 70,
      "levelCap": 70,
      "baseAtk": 511,
      "critRatePercent": 10
    },
    {
      "ascension": 5,
      "level": 70,
      "levelCap": 80,
      "baseAtk": 547,
      "critRatePercent": 10
    },
    {
      "ascension": 5,
      "level": 80,
      "levelCap": 80,
      "baseAtk": 593,
      "critRatePercent": 11
    },
    {
      "ascension": 6,
      "level": 80,
      "levelCap": 90,
      "baseAtk": 629,
      "critRatePercent": 11
    },
    {
      "ascension": 6,
      "level": 90,
      "levelCap": 90,
      "baseAtk": 675,
      "critRatePercent": 12.1
    }
  ],
  "passive": {
    "name": "Thunderblaze Eminence",
    "description": "Increases ATK. Casting Intro Skill OR Resonance Skill grants Heavy Attack DMG Bonus for 15s. Obtaining a Shield allows Heavy Attack DMG to ignore a portion of target DEF for 7s, stacking up to 5 times and triggering once every 0.5s. No independent/shared stack-duration or refresh rule is established.",
    "ranks": [
      {
        "rank": 1,
        "atkBonusPercent": 12,
        "heavyAttackDmgBonusPercent": 20,
        "heavyAttackDefIgnoredPerStackPercent": 7.2
      },
      {
        "rank": 2,
        "atkBonusPercent": 15,
        "heavyAttackDmgBonusPercent": 25,
        "heavyAttackDefIgnoredPerStackPercent": 8.4
      },
      {
        "rank": 3,
        "atkBonusPercent": 18,
        "heavyAttackDmgBonusPercent": 30,
        "heavyAttackDefIgnoredPerStackPercent": 9.6
      },
      {
        "rank": 4,
        "atkBonusPercent": 21,
        "heavyAttackDmgBonusPercent": 35,
        "heavyAttackDefIgnoredPerStackPercent": 10.8
      },
      {
        "rank": 5,
        "atkBonusPercent": 24,
        "heavyAttackDmgBonusPercent": 40,
        "heavyAttackDefIgnoredPerStackPercent": 12
      }
    ],
    "effects": [
      {
        "parameter": "atkBonusPercent",
        "kind": "atk-bonus",
        "description": "ATK Bonus",
        "trigger": "Unconditional grant.",
        "recipient": "Wielder"
      },
      {
        "parameter": "heavyAttackDmgBonusPercent",
        "kind": "damage-bonus",
        "description": "Heavy Attack DMG Bonus",
        "trigger": "Casting Intro Skill OR Resonance Skill.",
        "recipient": "Wielder’s Heavy Attack DMG",
        "durationSeconds": 15
      },
      {
        "parameter": "heavyAttackDefIgnoredPerStackPercent",
        "kind": "defense-ignored",
        "description": "Heavy Attack DEF ignored per stack",
        "trigger": "Obtaining a Shield.",
        "recipient": "Target DEF against the wielder’s Heavy Attack DMG only",
        "durationSeconds": 7,
        "triggerIntervalSeconds": 0.5,
        "maxStacks": 5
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
  "acquisition": "Absolute Pulsation: Thunderflare Dominion (event convene)",
  "releaseDate": "2025-08-28",
  "associatedCharacterId": "augusta",
  "recommendation": "Augusta’s best weapon and Glory’s Favor shield synergy are user-supplied recommendation commentary, not an independently verified ranking or a calculated result. Previewing does not equip it.",
  "ascensionCosts": [
    {
      "from": 0,
      "to": 1,
      "shellCredit": 10000,
      "materials": {
        "LF Whisperin Core": 6
      }
    },
    {
      "from": 1,
      "to": 2,
      "shellCredit": 20000,
      "materials": {
        "Waveworn Residue 210": 6,
        "MF Whisperin Core": 6
      }
    },
    {
      "from": 2,
      "to": 3,
      "shellCredit": 40000,
      "materials": {
        "Waveworn Residue 226": 8,
        "HF Whisperin Core": 4
      }
    },
    {
      "from": 3,
      "to": 4,
      "shellCredit": 60000,
      "materials": {
        "Waveworn Residue 235": 6,
        "HF Whisperin Core": 6
      }
    },
    {
      "from": 4,
      "to": 5,
      "shellCredit": 80000,
      "materials": {
        "Waveworn Residue 239": 8,
        "FF Whisperin Core": 4
      }
    },
    {
      "from": 5,
      "to": 6,
      "shellCredit": 120000,
      "materials": {
        "Waveworn Residue 239": 12,
        "FF Whisperin Core": 8
      }
    }
  ],
  "suppliedAscensionTotals": {
    "shellCredit": 330000,
    "materials": {
      "LF Whisperin Core": 6,
      "MF Whisperin Core": 6,
      "HF Whisperin Core": 10,
      "FF Whisperin Core": 12,
      "Waveworn Residue 210": 6,
      "Waveworn Residue 226": 8,
      "Waveworn Residue 235": 6,
      "Waveworn Residue 239": 20
    }
  }
} as const satisfies WeaponReference;
