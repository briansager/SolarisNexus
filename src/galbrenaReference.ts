import type { CharacterReference } from './referenceTypes';

export const galbrenaReference = {
  "provenance": {
    "source": "User-supplied Galbrena character reference and local icon handoff",
    "verification": "user-supplied",
    "unresolved": [
      "Only the 14 supplied level/ascension checkpoints and skill level1/10 endpoints are available; no interpolation.",
      "Basic Attack Stage 2 Lv.1 original: 13.23% + 12.23% + 39.69%. Proposed 13.23%×2 + 39.69% correction is unverified.",
      "Threshold State source was blank and Ascent of Malice had a dangling “Sinflame.” fragment. Missing text is not reconstructed; separately supplied mechanics are preserved.",
      "Eternal Hypostasis (S6) duration is unresolved; neither unlimited duration nor a number is established.",
      "Burning Drive grants 350% more ATK Bonus (S2) retains its supplied wording. S3 +130% and S5 +150% retain the DMG Multiplier modifier category.",
      "Oathbound Hunt upper / Sin Feaster lower is a presentation choice, not verified inherent-node ordering. No stat-node bonuses or unlock data were supplied.",
      "No Galbrena-specific Tune Break reference or artwork was supplied."
    ]
  },
  "title": "Galbrena, Infernal Descent",
  "roles": [
    "Main Damage Dealer",
    "Heavy Attack DMG"
  ],
  "recommendedWeaponId": "lux-and-umbra",
  "checkpoints": [
    {
      "ascension": 0,
      "level": 1,
      "levelCap": 20,
      "baseHp": 824.0,
      "baseAtk": 37.0,
      "baseDef": 91.0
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
      "baseAtk": 185.0,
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
      "baseHp": 7813.0,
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
      "baseHp": 10300.0,
      "baseAtk": 462.5,
      "baseDef": 1112.2
    }
  ],
  "ascensionCosts": [
    {
      "to": 1,
      "shellCredit": 5000,
      "materials": {
        "LF Tidal Residuum": 4
      },
      "from": 0
    },
    {
      "to": 2,
      "shellCredit": 10000,
      "materials": {
        "Blighted Crown of Puppet King": 3,
        "Stone Rose": 4,
        "MF Tidal Residuum": 4
      },
      "from": 1
    },
    {
      "to": 3,
      "shellCredit": 15000,
      "materials": {
        "Blighted Crown of Puppet King": 6,
        "Stone Rose": 8,
        "MF Tidal Residuum": 8
      },
      "from": 2
    },
    {
      "to": 4,
      "shellCredit": 20000,
      "materials": {
        "Blighted Crown of Puppet King": 9,
        "Stone Rose": 12,
        "HF Tidal Residuum": 4
      },
      "from": 3
    },
    {
      "to": 5,
      "shellCredit": 40000,
      "materials": {
        "Blighted Crown of Puppet King": 12,
        "Stone Rose": 16,
        "HF Tidal Residuum": 8
      },
      "from": 4
    },
    {
      "to": 6,
      "shellCredit": 80000,
      "materials": {
        "Blighted Crown of Puppet King": 16,
        "Stone Rose": 20,
        "FF Tidal Residuum": 4
      },
      "from": 5
    }
  ],
  "suppliedAscensionTotals": {
    "shellCredit": 170000,
    "materials": {
      "Blighted Crown of Puppet King": 46,
      "Stone Rose": 60,
      "LF Tidal Residuum": 4,
      "MF Tidal Residuum": 12,
      "HF Tidal Residuum": 12,
      "FF Tidal Residuum": 4
    }
  },
  "mechanics": [
    "She has two states: Threshold State (default) and Demon Hypostasis (enhanced).",
    "Threshold State: she builds Afterflame and Sinflame.",
    "Sinflame: max 100.",
    "Basic Attack, Volley of Death, Ashfall Barrage, Encroach and Intro Skill restore it on hit.",
    "At 100, Resonance Skill becomes Ascent of Malice.",
    "Ascent of Malice converts Sinflame into an equal amount of Purging Flame.",
    "Afterflame: max 40.",
    "She gains 8 whenever a nearby team Resonator casts an Echo Skill. Echoes with the same name only trigger it once.",
    "It resets when she exits Demon Hypostasis.",
    "Demon Hypostasis:",
    "It replaces her kit with the Seraphic Execution moveset, and these moves consume Purging Flame on hit.",
    "Each Afterflame point gives +1.5% DMG to those moves, up to 60%.",
    "It ends when Purging Flame runs out or after 50s.",
    "Hellstride: press Dodge on the ground while casting her own skills.",
    "It deals a fixed 666 Fusion DMG, counted as Basic Attack DMG, and no DMG buffs apply.",
    "It can trigger successful Dodges, can't be cast twice in a row, and doesn't reset attack cycles.",
    "Burning Drive: casting Intro Skill, Hellstride, Seraphic Execution Stage 4, Encroach, Ascent of Malice or Ravage gives +20% ATK and interruption resistance for 4s.",
    "Skill types: Basic Attack Stages 1 to 3 count as Heavy Attack DMG, and Stage 4 counts as Echo Skill DMG."
  ],
  "modes": [],
  "skills": [
    {
      "id": "slayers-trigger",
      "category": "Basic Attack",
      "name": "Slayer's Trigger",
      "actions": [
        {
          "name": "Stage 1",
          "level1": "29.77%",
          "level10": "59.18%",
          "form": "Threshold State",
          "damageClassification": "Heavy Attack DMG"
        },
        {
          "name": "Stage 2",
          "level1": "13.23% + 12.23% + 39.69%",
          "level10": "26.31%×2 + 78.91%",
          "form": "Threshold State",
          "damageClassification": "Heavy Attack DMG",
          "sourceNotes": [
            "Original supplied expression: 13.23% + 12.23% + 39.69%. Attachment proposes 13.23%×2 + 39.69%; this correction is unverified."
          ]
        },
        {
          "name": "Stage 3",
          "level1": "14.39%×2 + 21.58%×2",
          "level10": "28.60%×2 + 42.89%×2",
          "form": "Threshold State",
          "damageClassification": "Heavy Attack DMG"
        },
        {
          "name": "Stage 4",
          "level1": "89.46%",
          "level10": "177.86%",
          "form": "Threshold State",
          "damageClassification": "Echo Skill DMG"
        },
        {
          "name": "Dodge Counter: Blood for Blood",
          "level1": "20.65%×2 + 30.97%×2",
          "level10": "41.05%×2 + 61.57%×2",
          "form": "Threshold State"
        },
        {
          "name": "Mid-air: Ashfall Barrage (Plunge, 30 STA)",
          "level1": "72.00%",
          "level10": "143.15%",
          "form": "Threshold State",
          "staminaCost": 30
        },
        {
          "name": "Mid-air: Ashfall Barrage (Sustained, 20 STA/s)",
          "level1": "13.50%",
          "level10": "26.84%",
          "form": "Threshold State",
          "staminaPerSecond": 20
        },
        {
          "name": "Heavy: Volley of Death Stage 1 (10 STA)",
          "level1": "26.81%×2",
          "level10": "53.30%×2",
          "form": "Threshold State",
          "staminaCost": 10
        },
        {
          "name": "Heavy: Volley of Death Stage 2 (10 STA)",
          "level1": "17.40%×2",
          "level10": "34.59%×2",
          "form": "Threshold State",
          "staminaCost": 10
        },
        {
          "name": "Heavy: Volley of Death Stage 3 (10 STA)",
          "level1": "8.44%×3 + 59.05%",
          "level10": "16.77%×3 + 117.39%",
          "form": "Threshold State",
          "damageClassification": "Echo Skill DMG",
          "staminaCost": 10
        }
      ],
      "descriptions": [
        "(Threshold State)",
        "Volley of Death Stage 3 counts as Echo Skill DMG.",
        "Releasing Normal Attack during Ashfall Barrage casts a Plunging Attack.",
        "If she is interrupted mid-barrage and doesn't land, she can't cast it again right away."
      ]
    },
    {
      "id": "edge-transcended",
      "category": "Resonance Skill",
      "name": "Edge Transcended",
      "actions": [
        {
          "name": "Encroach",
          "level1": "5.40% + 12.60%",
          "level10": "10.74% + 25.04%",
          "form": "Threshold State",
          "damageClassification": "Heavy Attack DMG",
          "cooldownSeconds": 5
        },
        {
          "name": "Ravage (Hypostasis)",
          "level1": "5.40% + 12.60%",
          "level10": "10.74% + 25.04%",
          "form": "Demon Hypostasis",
          "cooldownSeconds": 5
        },
        {
          "name": "Ascent of Malice",
          "level1": "25.94%×2",
          "level10": "51.57%×2",
          "form": "Threshold State",
          "damageClassification": "Heavy Attack DMG",
          "cooldownSeconds": 13,
          "concertoGain": 10
        }
      ],
      "descriptions": [
        "Edge Transcended",
        "Encroach is a dash and leap that flips backward on hit. It counts as Heavy Attack DMG.",
        "Ascent of Malice needs 100 Sinflame and gives +10 Concerto.",
        "It slashes with her wings, counted as Heavy Attack DMG.",
        "It puts her in Demon Hypostasis."
      ]
    },
    {
      "id": "beyond-threshold",
      "category": "Forte Circuit",
      "name": "Beyond Threshold",
      "actions": [
        {
          "name": "Seraphic Execution Stage 1",
          "level1": "29.67%",
          "level10": "58.99%",
          "form": "Demon Hypostasis",
          "damageClassification": "Heavy Attack DMG"
        },
        {
          "name": "Seraphic Execution Stage 2",
          "level1": "14.00%×2 + 42.00%",
          "level10": "27.84%×2 + 83.51%",
          "form": "Demon Hypostasis",
          "damageClassification": "Heavy Attack DMG"
        },
        {
          "name": "Seraphic Execution Stage 3",
          "level1": "12.23%×3 + 85.61%",
          "level10": "24.32%×3 + 170.21%",
          "form": "Demon Hypostasis",
          "damageClassification": "Heavy Attack DMG"
        },
        {
          "name": "Seraphic Execution Stage 4",
          "level1": "9.13%×3 + 63.89%",
          "level10": "18.15%×3 + 127.02%",
          "form": "Demon Hypostasis",
          "damageClassification": "Echo Skill DMG"
        },
        {
          "name": "Seraphic Execution Stage 5",
          "level1": "33.84% + 78.96%",
          "level10": "67.28% + 156.99%",
          "form": "Demon Hypostasis",
          "damageClassification": "Echo Skill DMG"
        },
        {
          "name": "Flamewing Verdict Stage 1 (10 STA)",
          "level1": "29.79%×2",
          "level10": "59.22%×2",
          "form": "Demon Hypostasis",
          "staminaCost": 10
        },
        {
          "name": "Flamewing Verdict Stage 2 (10 STA)",
          "level1": "19.29%×2",
          "level10": "38.35%×2",
          "form": "Demon Hypostasis",
          "staminaCost": 10
        },
        {
          "name": "Flamewing Verdict Stage 3 (10 STA)",
          "level1": "8.90%×3 + 62.26%",
          "level10": "17.69%×3 + 123.77%",
          "form": "Demon Hypostasis",
          "damageClassification": "Echo Skill DMG",
          "staminaCost": 10
        },
        {
          "name": "Dodge Counter: Purgatory Scourge",
          "level1": "16.15%×3 + 113.03%",
          "level10": "32.10%×3 + 224.70%",
          "form": "Demon Hypostasis"
        },
        {
          "name": "Hellsent Barrage (Plunge, 30 STA)",
          "level1": "80.00%",
          "level10": "159.05%",
          "form": "Demon Hypostasis",
          "staminaCost": 30
        },
        {
          "name": "Hellsent Barrage (Sustained, 20 STA/s)",
          "level1": "15.00%",
          "level10": "29.83%",
          "form": "Demon Hypostasis",
          "staminaPerSecond": 20
        },
        {
          "name": "Hellstride",
          "damageClassification": "Basic Attack DMG",
          "fixedDamage": {
            "amount": 666,
            "element": "Fusion",
            "receivesDamageBuffs": false
          }
        }
      ],
      "descriptions": [
        "She has two states: Threshold State (default) and Demon Hypostasis (enhanced).",
        "Threshold State: she builds Afterflame and Sinflame.",
        "Sinflame: max 100.",
        "Basic Attack, Volley of Death, Ashfall Barrage, Encroach and Intro Skill restore it on hit.",
        "At 100, Resonance Skill becomes Ascent of Malice.",
        "Ascent of Malice converts Sinflame into an equal amount of Purging Flame.",
        "Afterflame: max 40.",
        "She gains 8 whenever a nearby team Resonator casts an Echo Skill. Echoes with the same name only trigger it once.",
        "It resets when she exits Demon Hypostasis.",
        "Demon Hypostasis:",
        "It replaces her kit with the Seraphic Execution moveset, and these moves consume Purging Flame on hit.",
        "Each Afterflame point gives +1.5% DMG to those moves, up to 60%.",
        "It ends when Purging Flame runs out or after 50s.",
        "Hellstride: press Dodge on the ground while casting her own skills.",
        "It deals a fixed 666 Fusion DMG, counted as Basic Attack DMG, and no DMG buffs apply.",
        "It can trigger successful Dodges, can't be cast twice in a row, and doesn't reset attack cycles.",
        "Burning Drive: casting Intro Skill, Hellstride, Seraphic Execution Stage 4, Encroach, Ascent of Malice or Ravage gives +20% ATK and interruption resistance for 4s.",
        "Skill types: Basic Attack Stages 1 to 3 count as Heavy Attack DMG, and Stage 4 counts as Echo Skill DMG.",
        "versions (Beyond Threshold)",
        "Seraphic Execution Stages 1 to 3 count as Heavy Attack DMG, and Stages 4 and 5 as Echo Skill DMG.",
        "Flamewing Verdict Stage 3 counts as Echo Skill DMG.",
        "Seraphic Execution Stage 5 can lead back into Stage 3."
      ]
    },
    {
      "id": "hellfire-absolution",
      "category": "Resonance Liberation",
      "name": "Hellfire Absolution",
      "actions": [
        {
          "name": "Hellfire Absolution",
          "level1": "55.79% + 45.64%×11",
          "level10": "110.90% + 90.74%×11",
          "damageClassification": "Echo Skill DMG",
          "energyCost": 125,
          "concertoGain": 20,
          "cooldownSeconds": 25
        }
      ],
      "descriptions": [
        "Hellfire Absolution",
        "It costs 125 Energy, gives +20 Concerto and has a 25s cooldown.",
        "It counts as Echo Skill DMG and can be cast in mid-air close to the ground.",
        "In Demon Hypostasis, it gives +85% DMG Multiplier for 14s to Seraphic Execution, Flamewing Verdict, Hellsent Barrage and Purgatory Scourge.",
        "Pressing Normal Attack afterward casts Stage 2, or Seraphic Execution Stage 2 in Demon Hypostasis."
      ]
    },
    {
      "id": "hellflare-overload",
      "category": "Intro Skill",
      "name": "Hellflare Overload",
      "actions": [
        {
          "name": "Hellflare Overload",
          "level1": "47.34%",
          "level10": "94.12%",
          "concertoGain": 10
        }
      ],
      "descriptions": [
        "Hellflare Overload (+10 Concerto)",
        "Holding Normal Attack leads to Volley of Death Stage 2, or Flamewing Verdict Stage 2 in Demon Hypostasis.",
        "Pressing Normal Attack leads to Stage 2, or Seraphic Execution Stage 2 in Demon Hypostasis."
      ]
    },
    {
      "id": "ashen-pursuit",
      "category": "Outro Skill",
      "name": "Ashen Pursuit",
      "actions": [
        {
          "name": "Ashen Pursuit",
          "fixedScaling": "79.5%×3 + 556.5% of Galbrena's ATK"
        }
      ],
      "descriptions": [
        "Deals Fusion DMG equal to 79.5%×3 + 556.5% of Galbrena’s ATK."
      ]
    },
    {
      "id": "oathbound-hunt",
      "category": "Inherent Skill",
      "name": "Oathbound Hunt",
      "actions": [],
      "descriptions": [
        "Her skills inflict Fated End on hit, up to 4 stacks.",
        "Triggers: Intro, Basic Attack, Seraphic Execution, Dodge Counter, Volley of Death, Flamewing Verdict, Mid-air, Hellstride, Encroach, Ascent of Malice, Ravage and Resonance Liberation.",
        "Each stack gives +5% DMG Amplification to her Normal Attack, Resonance Skill, Forte Circuit, Resonance Liberation, Intro Skill and Outro Skill for 5.5s.",
        "The same skill type can trigger it on the same target once every 5s. Encroach and Ravage count as the same type."
      ]
    },
    {
      "id": "sin-feaster",
      "category": "Inherent Skill",
      "name": "Sin Feaster",
      "actions": [],
      "descriptions": [
        "Basic Attack Stage 4, Seraphic Execution Stage 5, Volley of Death Stage 3 and Flamewing Verdict Stage 3 each recover 10 STA."
      ]
    }
  ],
  "chain": [
    {
      "sequence": 1,
      "id": "heart-of-defiance-ever-ablaze",
      "name": "Heart of Defiance Ever Ablaze",
      "descriptions": [
        "When casting Ascent of Malice, each Afterflame point also grants +2% Crit. DMG, up to 80%, to Seraphic Execution, Flamewing Verdict, Hellsent Barrage, Ravage and Purgatory Scourge.",
        "The bonus is removed when she exits Demon Hypostasis.",
        "In Demon Hypostasis, Seraphic Execution Stage 5, Flamewing Verdict Stage 3 and Hellsent Barrage are immune to interruption."
      ]
    },
    {
      "sequence": 2,
      "id": "hellbound-dive-of-fire-and-abyss",
      "name": "Hellbound Dive of Fire and Abyss",
      "descriptions": [
        "Burning Drive grants 350% more ATK Bonus."
      ],
      "unresolved": [
        "“Burning Drive grants 350% more ATK Bonus” is preserved as supplied; not reinterpreted as flat +350 percentage points."
      ]
    },
    {
      "sequence": 3,
      "id": "hunters-blood-oath-rekindled",
      "name": "Hunter’s Blood Oath Rekindled",
      "descriptions": [
        "Resonance Liberation DMG Multiplier +130%."
      ]
    },
    {
      "sequence": 4,
      "id": "carry-forth-this-fading-spark",
      "name": "Carry Forth This Fading Spark",
      "descriptions": [
        "When any team Resonator casts an Echo Skill, all team Resonators gain +20% All-Attribute DMG Bonus for 20s."
      ]
    },
    {
      "sequence": 5,
      "id": "though-light-fades-torment-consumes",
      "name": "Though Light Fades, Torment Consumes",
      "descriptions": [
        "Encroach, Ascent of Malice and Ravage DMG Multipliers +150%."
      ]
    },
    {
      "sequence": 6,
      "id": "i-remain-who-i-am-eternal-my-flame",
      "name": "I Remain Who I am, Eternal My Flame",
      "descriptions": [
        "Demon Hypostasis becomes Eternal Hypostasis, which keeps all Demon Hypostasis effects.",
        "Seraphic Execution, Flamewing Verdict, Hellsent Barrage and Purgatory Scourge gain an additional +60% DMG Multiplier.",
        "When casting Ascent of Malice, each Afterflame point consumed gives those moves and Ravage +0.875% Fusion DMG Amplification, up to 35%. This is removed when she exits Eternal Hypostasis."
      ],
      "unresolved": [
        "Eternal Hypostasis duration is missing from the garbled source. No duration or unlimited-duration claim is inferred."
      ]
    }
  ],
  "nodes": [
    {
      "id": "basic-attack-upper",
      "category": "Basic Attack",
      "position": "upper",
      "kind": "stat",
      "suppliedSymbol": "star",
      "statType": "crit-dmg"
    },
    {
      "id": "basic-attack-lower",
      "category": "Basic Attack",
      "position": "lower",
      "kind": "stat",
      "suppliedSymbol": "star",
      "statType": "crit-dmg"
    },
    {
      "id": "resonance-skill-upper",
      "category": "Resonance Skill",
      "position": "upper",
      "kind": "stat",
      "suppliedSymbol": "crossed-swords",
      "statType": "atk"
    },
    {
      "id": "resonance-skill-lower",
      "category": "Resonance Skill",
      "position": "lower",
      "kind": "stat",
      "suppliedSymbol": "crossed-swords",
      "statType": "atk"
    },
    {
      "id": "forte-circuit-upper",
      "category": "Forte Circuit",
      "position": "upper",
      "kind": "inherent",
      "skillId": "oathbound-hunt"
    },
    {
      "id": "forte-circuit-lower",
      "category": "Forte Circuit",
      "position": "lower",
      "kind": "inherent",
      "skillId": "sin-feaster"
    },
    {
      "id": "resonance-liberation-upper",
      "category": "Resonance Liberation",
      "position": "upper",
      "kind": "stat",
      "suppliedSymbol": "crossed-swords",
      "statType": "atk"
    },
    {
      "id": "resonance-liberation-lower",
      "category": "Resonance Liberation",
      "position": "lower",
      "kind": "stat",
      "suppliedSymbol": "crossed-swords",
      "statType": "atk"
    },
    {
      "id": "intro-skill-upper",
      "category": "Intro Skill",
      "position": "upper",
      "kind": "stat",
      "suppliedSymbol": "star",
      "statType": "crit-dmg"
    },
    {
      "id": "intro-skill-lower",
      "category": "Intro Skill",
      "position": "lower",
      "kind": "stat",
      "suppliedSymbol": "star",
      "statType": "crit-dmg"
    }
  ]
} as const satisfies CharacterReference;
