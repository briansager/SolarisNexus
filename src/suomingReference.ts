import type { CharacterReference } from './referenceTypes';

export const suomingReference = {
  "provenance": {
    "source": "Wuthering Waves Fandom Wiki (Suoming/Combat)",
    "verification": "user-supplied",
    "unresolved": [
      "Intermediate skill levels (2–9) and exact Forte Stat-Bonus node statTypes/values are not published in Fandom Wiki tables; no values inferred."
    ]
  },
  "title": "Suoming, Power of Ten",
  "roles": [
    "Concerto Efficiency",
    "Basic Attack Damage",
    "Unison",
    "Electro DMG Amplification",
    "Resonance Skill DMG Amplification"
  ],
  "recommendedWeaponId": "unspoken-rue",
  "checkpoints": [
    {
      "ascension": 0,
      "level": 1,
      "levelCap": 20,
      "baseHp": 824,
      "baseAtk": 37,
      "baseDef": 91
    },
    {
      "ascension": 0,
      "level": 20,
      "levelCap": 20,
      "baseHp": 2142.4,
      "baseAtk": 96.2,
      "baseDef": 232.96
    },
    {
      "ascension": 1,
      "level": 20,
      "levelCap": 40,
      "baseHp": 2692.83,
      "baseAtk": 123.21,
      "baseDef": 292.11
    },
    {
      "ascension": 1,
      "level": 40,
      "levelCap": 40,
      "baseHp": 4080.86,
      "baseAtk": 185,
      "baseDef": 442.26
    },
    {
      "ascension": 2,
      "level": 40,
      "levelCap": 50,
      "baseHp": 4622.64,
      "baseAtk": 213.86,
      "baseDef": 501.41
    },
    {
      "ascension": 2,
      "level": 50,
      "levelCap": 50,
      "baseHp": 5323.04,
      "baseAtk": 244.57,
      "baseDef": 576.94
    },
    {
      "ascension": 3,
      "level": 50,
      "levelCap": 60,
      "baseHp": 5875.12,
      "baseAtk": 273.06,
      "baseDef": 635.18
    },
    {
      "ascension": 3,
      "level": 60,
      "levelCap": 60,
      "baseHp": 6567.28,
      "baseAtk": 304.14,
      "baseDef": 709.8
    },
    {
      "ascension": 4,
      "level": 60,
      "levelCap": 70,
      "baseHp": 7117.71,
      "baseAtk": 330.78,
      "baseDef": 769.22
    },
    {
      "ascension": 4,
      "level": 70,
      "levelCap": 70,
      "baseHp": 7813,
      "baseAtk": 363.71,
      "baseDef": 844.59
    },
    {
      "ascension": 5,
      "level": 70,
      "levelCap": 80,
      "baseHp": 8361.95,
      "baseAtk": 382.21,
      "baseDef": 903.6
    },
    {
      "ascension": 5,
      "level": 80,
      "levelCap": 80,
      "baseHp": 9055.76,
      "baseAtk": 413.17,
      "baseDef": 978.25
    },
    {
      "ascension": 6,
      "level": 80,
      "levelCap": 90,
      "baseHp": 9606.04,
      "baseAtk": 431.67,
      "baseDef": 1037.26
    },
    {
      "ascension": 6,
      "level": 90,
      "levelCap": 90,
      "baseHp": 10300,
      "baseAtk": 462.5,
      "baseDef": 1112.2
    }
  ],
  "ascensionCosts": [],
  "suppliedAscensionTotals": {
    "shellCredit": 0,
    "materials": {}
  },
  "mechanics": [],
  "modes": [],
  "skills": [
    {
      "id": "furled-canopy",
      "category": "Basic Attack",
      "name": "Furled Canopy",
      "actions": [
        {
          "name": "Basic Attack Stage 1 DMG",
          "level1": "15.87%",
          "level10": "31.55%"
        },
        {
          "name": "Basic Attack Stage 2 DMG",
          "level1": "7.92%*2 + 15.83%",
          "level10": "15.73%*2 + 31.46%"
        },
        {
          "name": "Basic Attack Stage 3 DMG",
          "level1": "11.07%*3 + 22.14%",
          "level10": "22.01%*3 + 44.02%"
        },
        {
          "name": "Basic Attack - Unfurled Canopy Stage 1 DMG",
          "level1": "32.91% + 16.46%*2",
          "level10": "65.42% + 32.71%*2"
        },
        {
          "name": "Basic Attack - Unfurled Canopy Stage 2 DMG",
          "level1": "57.54% + 19.18%*3",
          "level10": "114.40% + 38.14%*3"
        },
        {
          "name": "Basic Attack - Unfurled Canopy Stage 3 DMG",
          "level1": "29.50%*2 + 29.50%*2",
          "level10": "58.64%*2 + 58.64%*2"
        },
        {
          "name": "Basic Attack - Unfurled Canopy Stage 4 DMG",
          "level1": "53.95% + 53.95% + 23.98%*3",
          "level10": "107.25% + 107.25% + 47.67%*3"
        },
        {
          "name": "Dodge Counter DMG",
          "level1": "13.92%*2 + 27.83%",
          "level10": "27.66%*2 + 55.32%"
        },
        {
          "name": "Dodge Counter - Unfurled Canopy DMG",
          "level1": "87.54% + 29.18%*3",
          "level10": "174.04% + 58.02%*3"
        },
        {
          "name": "Plunging Attack DMG",
          "level1": "42.35%",
          "level10": "84.20%"
        },
        {
          "name": "Basic Attack - Unfurled Canopy: Whirling Thunder Stage 1 DMG",
          "level1": "36.88% + 18.44%*2 + 36.88% + 36.88%",
          "level10": "73.32% + 36.66%*2 + 73.32% + 73.32%"
        },
        {
          "name": "Basic Attack - Unfurled Canopy: Whirling Thunder Stage 2 DMG",
          "level1": "28.51%*5",
          "level10": "56.69%*5"
        }
      ],
      "descriptions": []
    },
    {
      "id": "furled-canopy-rift-cleaver",
      "category": "Resonance Skill",
      "name": "Furled Canopy: Rift Cleaver",
      "actions": [
        {
          "name": "Resonance Skill - Furled Canopy: Rift Cleaver DMG",
          "level1": "53.62%",
          "level10": "106.61%"
        },
        {
          "name": "Resonance Skill - Unfurled Canopy: Crimson Gleam DMG",
          "level1": "23.77% + 11.89%*2 + 31.69%",
          "level10": "47.25% + 23.63%*2 + 63.00%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "umbral-canopy-miasma-lock",
      "category": "Resonance Liberation",
      "name": "Umbral Canopy: Miasma Lock",
      "actions": [
        {
          "name": "Resonance Liberation - Umbral Canopy: Miasma Lock DMG",
          "level1": "30.63%*8 + 105.00%",
          "level10": "60.89%*8 + 208.76%"
        },
        {
          "name": "Resonance Liberation - Blight Rain&#44; Miasmic Thunder DMG",
          "level1": "30.00%",
          "level10": "59.65%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "bound-obsession-forged-mind",
      "category": "Forte Circuit",
      "name": "Bound Obsession, Forged Mind",
      "actions": [
        {
          "name": "Resonance Skill - Furled Canopy: Sealed Delusion DMG",
          "level1": "31.58%*2 + 15.79%*4",
          "level10": "62.78%*2 + 31.39%*4"
        },
        {
          "name": "Resonance Skill - Unfurled Canopy: Unforsaken Mind DMG",
          "level1": "76.79%",
          "level10": "152.67%"
        },
        {
          "name": "Basic Attack - Umbral Canopy: Engraved Heart DMG",
          "level1": "780.37%",
          "level10": "1551.41%"
        },
        {
          "name": "Basic Attack - Umbral Canopy: Engraved Heart DMG (Hold)",
          "level1": "9.76%*10 + 12.20%*8",
          "level10": "19.40%*10 + 24.24%*8"
        }
      ],
      "descriptions": []
    },
    {
      "id": "rain-soaked-covenant",
      "category": "Inherent Skill",
      "name": "Rain-Soaked Covenant",
      "actions": [],
      "descriptions": []
    },
    {
      "id": "sunken-seal-forged-lock",
      "category": "Inherent Skill",
      "name": "Sunken Seal, Forged Lock",
      "actions": [],
      "descriptions": []
    },
    {
      "id": "furled-canopy-flash-rift",
      "category": "Intro Skill",
      "name": "Furled Canopy: Flash Rift",
      "actions": [
        {
          "name": "Intro Skill - Furled Canopy: Flash Rift DMG",
          "level1": "55.78%*2 + 18.60%*4",
          "level10": "110.89%*2 + 36.97%*4"
        },
        {
          "name": "Intro Skill - Unfurled Canopy: Thunder Rending DMG",
          "level1": "66.11% + 33.06%*2 + 66.11% + 66.11%",
          "level10": "131.43% + 65.72%*2 + 131.43% + 131.43%"
        },
        {
          "name": "Intro Skill - Furled Canopy: Sealed Delusion (Unison) DMG",
          "level1": "55.78%*2 + 18.60%*4",
          "level10": "110.89%*2 + 36.97%*4"
        },
        {
          "name": "Intro Skill - Unfurled Canopy: Whirling Thunder (Unison) DMG",
          "level1": "66.11% + 33.06%*2 + 66.11% + 66.11%",
          "level10": "131.43% + 65.72%*2 + 131.43% + 131.43%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "canopy-rumble",
      "category": "Outro Skill",
      "name": "Canopy Rumble",
      "actions": [],
      "descriptions": []
    }
  ],
  "nodes": [
    {
      "id": "basic-attack-upper",
      "category": "Basic Attack",
      "position": "upper",
      "kind": "stat",
      "suppliedSymbol": "star"
    },
    {
      "id": "basic-attack-lower",
      "category": "Basic Attack",
      "position": "lower",
      "kind": "stat",
      "suppliedSymbol": "star"
    },
    {
      "id": "resonance-skill-upper",
      "category": "Resonance Skill",
      "position": "upper",
      "kind": "stat",
      "suppliedSymbol": "crossed-swords"
    },
    {
      "id": "resonance-skill-lower",
      "category": "Resonance Skill",
      "position": "lower",
      "kind": "stat",
      "suppliedSymbol": "crossed-swords"
    },
    {
      "id": "forte-circuit-upper",
      "category": "Forte Circuit",
      "position": "upper",
      "kind": "inherent",
      "skillId": "rain-soaked-covenant"
    },
    {
      "id": "forte-circuit-lower",
      "category": "Forte Circuit",
      "position": "lower",
      "kind": "inherent",
      "skillId": "sunken-seal-forged-lock"
    },
    {
      "id": "resonance-liberation-upper",
      "category": "Resonance Liberation",
      "position": "upper",
      "kind": "stat",
      "suppliedSymbol": "crossed-swords"
    },
    {
      "id": "resonance-liberation-lower",
      "category": "Resonance Liberation",
      "position": "lower",
      "kind": "stat",
      "suppliedSymbol": "crossed-swords"
    },
    {
      "id": "intro-skill-upper",
      "category": "Intro Skill",
      "position": "upper",
      "kind": "stat",
      "suppliedSymbol": "star"
    },
    {
      "id": "intro-skill-lower",
      "category": "Intro Skill",
      "position": "lower",
      "kind": "stat",
      "suppliedSymbol": "star"
    }
  ],
  "chain": [
    {
      "sequence": 1,
      "id": "into-the-blight-rain",
      "name": "Into the Blight Rain",
      "descriptions": [
        "Resonance Skill - Unfurled Canopy: Unforsaken Mind is immune to interruption. The DMG Multipliers of Intro Skill - Furled Canopy: Flash Rift, Intro Skill - Unfurled Canopy: Thunder Rending, Intro Skill - Furled Canopy: Sealed Delusion (Unison), and Intro Skill - Unfurled Canopy: Whirling Thunder (Unison) are increased by 60%."
      ]
    },
    {
      "sequence": 2,
      "id": "breaking-thunder-slaying-evil",
      "name": "Breaking Thunder, Slaying Evil",
      "descriptions": [
        "Crit. DMG is increased by 40%. Casting Outro Skill increases the incoming Resonator's Crit. DMG by 10%, plus an additional 6% for each stack of Unison BoonUnison BoonOnly the Resonators who can trigger Unison Response can gain this effect. Each stack of Unison Boon increases the total DMG dealt by Resonators in the team who can trigger Unison Response by 3%, stacking up to 2 times. they have, up to 24%. This effect lasts for 30s or until the Resonator is switched out."
      ]
    },
    {
      "sequence": 3,
      "id": "lone-canopy-solitary-road",
      "name": "Lone Canopy, Solitary Road",
      "descriptions": [
        "Casting Intro Skill - Furled Canopy: Flash Rift or Intro Skill - Unfurled Canopy: Thunder Rending grants 1 stacks of Unison BoonUnison BoonOnly the Resonators who can trigger Unison Response can gain this effect. Each stack of Unison Boon increases the total DMG dealt by Resonators in the team who can trigger Unison Response by 3%, stacking up to 2 times. for 30s. This effect can be triggered once every 25s. - If Suoming has already granted Unison Boon and it is still in effect, gaining it again only resets its duration. Casting Resonance Liberation grants Suoming 30% Basic Attack DMG Amplification for 25s."
      ]
    },
    {
      "sequence": 4,
      "id": "covenant-borne-upon-the-heart",
      "name": "Covenant Borne Upon the Heart",
      "descriptions": [
        "Suoming's ATK is increased by 20%."
      ]
    },
    {
      "sequence": 5,
      "id": "seal-deep-never-forgotten",
      "name": "Seal Deep, Never Forgotten",
      "descriptions": [
        "The DMG Multiplier of Resonance Liberation - Umbral Canopy: Miasma Lock is increased by 40%."
      ]
    },
    {
      "sequence": 6,
      "id": "nine-shadows-at-her-side",
      "name": "Nine Shadows at Her Side",
      "descriptions": [
        "The effect of each stack of Unison BoonUnison BoonOnly the Resonators who can trigger Unison Response can gain this effect. Each stack of Unison Boon increases the total DMG dealt by Resonators in the team who can trigger Unison Response by 3%, stacking up to 2 times. on all Resonators in the team is increased by 50%, up to 4 stacks of Unison Boon. The DMG Multiplier of Basic Attack - Umbral Canopy: Engraved Heart is increased by 50%. When Suoming has Seal MasterSeal MasterWhen Suoming has Unison, casting Resonance Skill - Furled Canopy: Rift Cleaver removes Unison and the Unison Boon on her, consumes 20 points of Concerto Energy, and clears all Delusion, granting the Seal Master effect: increases the DMG Multipliers of Basic Attack - Unfurled Canopy and Basic Attack - Unfurled Canopy: Whirling Thunder by 100%, makes each stage of the skills additionally restore 5 points of Concerto Energy on hit, and increases Suoming's Crit. DMG by 100%. This effect lasts for 12s or until the Resonator is switched out. - Gaining Unison ends this effect early. - Gaining the Aligned Seals effect ends this effect early. - The Seal Master effect cannot be gained while the Aligned Seals effect is active. - While the Seal Master effect is active, press or hold Normal Attack shortly after casting Basic Attack - Unfurled Canopy Stage 4 to chain into Basic Attack - Unfurled Canopy Stage 2., her Crit. DMG is further increased by 200%."
      ]
    }
  ]
} as const satisfies CharacterReference;
