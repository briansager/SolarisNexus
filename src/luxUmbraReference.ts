import type { WeaponReference } from './referenceTypes';

export const luxUmbraReference = {
  "provenance": {
    "source": "User-supplied Lux & Umbra weapon reference",
    "verification": "user-supplied",
    "unresolved": [
      "Only supplied checkpoints and rank parameters; no intermediate numerical stats or interpolation.",
      "Amplification stack increments and refresh rules were not supplied and are not invented.",
      "Conditional effects are reference descriptions only, not calculated by the Echo scoring engine."
    ]
  },
  "checkpoints": [
    {
      "ascension": 0,
      "level": 1,
      "levelCap": 20,
      "baseAtk": 47,
      "critDmgPercent": 10.8
    },
    {
      "ascension": 0,
      "level": 20,
      "levelCap": 20,
      "baseAtk": 122,
      "critDmgPercent": 19.1
    },
    {
      "ascension": 1,
      "level": 20,
      "levelCap": 40,
      "baseAtk": 153,
      "critDmgPercent": 19.1
    },
    {
      "ascension": 1,
      "level": 40,
      "levelCap": 40,
      "baseAtk": 232,
      "critDmgPercent": 27.5
    },
    {
      "ascension": 2,
      "level": 40,
      "levelCap": 50,
      "baseAtk": 264,
      "critDmgPercent": 27.5
    },
    {
      "ascension": 2,
      "level": 50,
      "levelCap": 50,
      "baseAtk": 303,
      "critDmgPercent": 31.7
    },
    {
      "ascension": 3,
      "level": 50,
      "levelCap": 60,
      "baseAtk": 335,
      "critDmgPercent": 31.7
    },
    {
      "ascension": 3,
      "level": 60,
      "levelCap": 60,
      "baseAtk": 374,
      "critDmgPercent": 35.9
    },
    {
      "ascension": 4,
      "level": 60,
      "levelCap": 70,
      "baseAtk": 406,
      "critDmgPercent": 35.9
    },
    {
      "ascension": 4,
      "level": 70,
      "levelCap": 70,
      "baseAtk": 445,
      "critDmgPercent": 40.1
    },
    {
      "ascension": 5,
      "level": 70,
      "levelCap": 80,
      "baseAtk": 476,
      "critDmgPercent": 40.1
    },
    {
      "ascension": 5,
      "level": 80,
      "levelCap": 80,
      "baseAtk": 516,
      "critDmgPercent": 44.3
    },
    {
      "ascension": 6,
      "level": 80,
      "levelCap": 90,
      "baseAtk": 547,
      "critDmgPercent": 44.3
    },
    {
      "ascension": 6,
      "level": 90,
      "levelCap": 90,
      "baseAtk": 587,
      "critDmgPercent": 48.6
    }
  ],
  "passive": {
    "name": "To Fire She Returns",
    "description": "Increases ATK. Upon dealing Echo Skill DMG, gain Heavy Attack DMG Amplification for 6s. Upon dealing Heavy Attack DMG, gain Echo Skill DMG Amplification for 6s. Each attack-type amplification is capped at the listed value. While both effects are active, dealing damage ignores a portion of the target’s DEF.",
    "ranks": [
      {
        "rank": 1,
        "atkBonusPercent": 12,
        "heavyAttackDmgAmplificationCapPercent": 24,
        "echoSkillDmgAmplificationCapPercent": 24,
        "defIgnoredPercent": 8
      },
      {
        "rank": 2,
        "atkBonusPercent": 15,
        "heavyAttackDmgAmplificationCapPercent": 30,
        "echoSkillDmgAmplificationCapPercent": 30,
        "defIgnoredPercent": 10
      },
      {
        "rank": 3,
        "atkBonusPercent": 18,
        "heavyAttackDmgAmplificationCapPercent": 36,
        "echoSkillDmgAmplificationCapPercent": 36,
        "defIgnoredPercent": 12
      },
      {
        "rank": 4,
        "atkBonusPercent": 21,
        "heavyAttackDmgAmplificationCapPercent": 42,
        "echoSkillDmgAmplificationCapPercent": 42,
        "defIgnoredPercent": 14
      },
      {
        "rank": 5,
        "atkBonusPercent": 24,
        "heavyAttackDmgAmplificationCapPercent": 48,
        "echoSkillDmgAmplificationCapPercent": 48,
        "defIgnoredPercent": 16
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
        "parameter": "heavyAttackDmgAmplificationCapPercent",
        "kind": "damage-amplification",
        "description": "Heavy Attack DMG Amplification cap",
        "trigger": "Upon dealing Echo Skill DMG. The Heavy Attack amplification is capped at this value.",
        "recipient": "Wielder’s Heavy Attack DMG",
        "durationSeconds": 6
      },
      {
        "parameter": "echoSkillDmgAmplificationCapPercent",
        "kind": "damage-amplification",
        "description": "Echo Skill DMG Amplification cap",
        "trigger": "Upon dealing Heavy Attack DMG. The Echo Skill amplification is capped at this value.",
        "recipient": "Wielder’s Echo Skill DMG",
        "durationSeconds": 6
      },
      {
        "parameter": "defIgnoredPercent",
        "kind": "defense-ignored",
        "description": "DEF ignored while both effects are active",
        "trigger": "While both amplification effects are active, dealing damage ignores this portion of target DEF.",
        "recipient": "Target DEF"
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
  "acquisition": "Absolute Pulsation: Lux & Umbra (event convene)",
  "releaseDate": "2025-10-09",
  "associatedCharacterId": "galbrena",
  "recommendation": "Galbrena: user-supplied best-weapon recommendation for the Heavy Attack/Echo Skill split, not an independently calculated ranking, exclusive ownership or automatic equipment.",
  "ascensionCosts": [
    {
      "from": 0,
      "to": 1,
      "shellCredit": 10000,
      "materials": {
        "Crude Ring": 6
      }
    },
    {
      "from": 1,
      "to": 2,
      "shellCredit": 20000,
      "materials": {
        "Impure Phlogiston": 6,
        "Basic Ring": 6
      }
    },
    {
      "from": 2,
      "to": 3,
      "shellCredit": 40000,
      "materials": {
        "Extracted Phlogiston": 8,
        "Improved Ring": 4
      }
    },
    {
      "from": 3,
      "to": 4,
      "shellCredit": 60000,
      "materials": {
        "Refined Phlogiston": 6,
        "Improved Ring": 6
      }
    },
    {
      "from": 4,
      "to": 5,
      "shellCredit": 80000,
      "materials": {
        "Flawless Phlogiston": 8,
        "Tailored Ring": 4
      }
    },
    {
      "from": 5,
      "to": 6,
      "shellCredit": 120000,
      "materials": {
        "Flawless Phlogiston": 12,
        "Tailored Ring": 8
      }
    }
  ],
  "suppliedAscensionTotals": {
    "shellCredit": 330000,
    "materials": {
      "Crude Ring": 6,
      "Basic Ring": 6,
      "Improved Ring": 10,
      "Tailored Ring": 12,
      "Impure Phlogiston": 6,
      "Extracted Phlogiston": 8,
      "Refined Phlogiston": 6,
      "Flawless Phlogiston": 20
    }
  }
} as const satisfies WeaponReference;
