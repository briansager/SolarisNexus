import type { CharacterReference } from './referenceTypes';

export const hsinReference = {
  "provenance": {
    "source": "User-supplied Hsin, The Moon Fox reference",
    "verification": "user-supplied",
    "unresolved": [
      "Only the 14 supplied level/ascension checkpoints are available; no intermediate levels or growth formula.",
      "Only skill levels 1 and 10 are supplied; levels 2–9 are unavailable.",
      "Baseline Crit Rate, Crit DMG, Energy Regen, stat-bonus nodes and Resonance Chains were not supplied.",
      "Damage classifications are only assigned where explicitly stated. Upgraded variants and other actions remain unspecified.",
      "Tides of Succession Electro DMG Bonus stack duration is not supplied; trigger and reset wording is retained.",
      "The source notes a Hisn typo for Illumining Heart; canonical Hsin is retained."
    ]
  },
  "title": "Hsin, The Moon Fox",
  "roles": [
    "Main Damage Dealer",
    "Resonance Skill DMG",
    "Unison",
    "Electro Flare",
    "Coordinated Attack"
  ],
  "recommendedWeaponId": "blooming-jadehaven",
  "checkpoints": [
    {
      "level": 1,
      "ascension": 0,
      "levelCap": 20,
      "baseHp": 824.0,
      "baseAtk": 37.0,
      "baseDef": 91.0
    },
    {
      "level": 20,
      "ascension": 0,
      "levelCap": 20,
      "baseHp": 2142.4,
      "baseAtk": 96.2,
      "baseDef": 232.96
    },
    {
      "level": 20,
      "ascension": 1,
      "levelCap": 40,
      "baseHp": 2692.83,
      "baseAtk": 123.21,
      "baseDef": 292.11
    },
    {
      "level": 40,
      "ascension": 1,
      "levelCap": 40,
      "baseHp": 4080.86,
      "baseAtk": 185.0,
      "baseDef": 442.26
    },
    {
      "level": 40,
      "ascension": 2,
      "levelCap": 50,
      "baseHp": 4622.64,
      "baseAtk": 213.86,
      "baseDef": 501.41
    },
    {
      "level": 50,
      "ascension": 2,
      "levelCap": 50,
      "baseHp": 5323.04,
      "baseAtk": 244.57,
      "baseDef": 576.94
    },
    {
      "level": 50,
      "ascension": 3,
      "levelCap": 60,
      "baseHp": 5875.12,
      "baseAtk": 273.06,
      "baseDef": 635.18
    },
    {
      "level": 60,
      "ascension": 3,
      "levelCap": 60,
      "baseHp": 6567.28,
      "baseAtk": 304.14,
      "baseDef": 709.8
    },
    {
      "level": 60,
      "ascension": 4,
      "levelCap": 70,
      "baseHp": 7117.71,
      "baseAtk": 330.78,
      "baseDef": 769.22
    },
    {
      "level": 70,
      "ascension": 4,
      "levelCap": 70,
      "baseHp": 7813.0,
      "baseAtk": 363.71,
      "baseDef": 844.59
    },
    {
      "level": 70,
      "ascension": 5,
      "levelCap": 80,
      "baseHp": 8361.95,
      "baseAtk": 382.21,
      "baseDef": 903.6
    },
    {
      "level": 80,
      "ascension": 5,
      "levelCap": 80,
      "baseHp": 9055.76,
      "baseAtk": 413.17,
      "baseDef": 978.25
    },
    {
      "level": 80,
      "ascension": 6,
      "levelCap": 90,
      "baseHp": 9606.04,
      "baseAtk": 431.67,
      "baseDef": 1037.26
    },
    {
      "level": 90,
      "ascension": 6,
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
        "LF Autopuppet Kernel": 4
      },
      "from": 0
    },
    {
      "to": 2,
      "shellCredit": 10000,
      "materials": {
        "Solidarity's Loneflame": 3,
        "Bloom of Hearkening": 4,
        "MF Autopuppet Kernel": 4
      },
      "from": 1
    },
    {
      "to": 3,
      "shellCredit": 15000,
      "materials": {
        "Solidarity's Loneflame": 6,
        "Bloom of Hearkening": 8,
        "MF Autopuppet Kernel": 8
      },
      "from": 2
    },
    {
      "to": 4,
      "shellCredit": 20000,
      "materials": {
        "Solidarity's Loneflame": 9,
        "Bloom of Hearkening": 12,
        "HF Autopuppet Kernel": 4
      },
      "from": 3
    },
    {
      "to": 5,
      "shellCredit": 40000,
      "materials": {
        "Solidarity's Loneflame": 12,
        "Bloom of Hearkening": 16,
        "HF Autopuppet Kernel": 8
      },
      "from": 4
    },
    {
      "to": 6,
      "shellCredit": 80000,
      "materials": {
        "Solidarity's Loneflame": 16,
        "Bloom of Hearkening": 20,
        "FF Autopuppet Kernel": 4
      },
      "from": 5
    }
  ],
  "suppliedAscensionTotals": {
    "shellCredit": 170000,
    "materials": {
      "Solidarity's Loneflame": 46,
      "Bloom of Hearkening": 60,
      "LF Autopuppet Kernel": 4,
      "MF Autopuppet Kernel": 12,
      "HF Autopuppet Kernel": 12,
      "FF Autopuppet Kernel": 4
    }
  },
  "mechanics": [
    "Hsin has two forms, Answering Form and Illumining Form, and switches between them with Formshift.",
    "Answering Form: gains Answering Heart, and 100 points unlocks Realm Wanderer/Protector.",
    "Illumining Form: gains Illumining Heart. 300 points unlocks Resonance Skill: Pillars Aligned, which starts the 13s Mechanism Dominion state.",
    "Moon Fox form: after Resonance Skill - Answering Form, moving on the ground turns her into the Moon Fox.",
    "Out of combat, she gains Dustless Tread and restores 6% Max HP every 3s.",
    "It ends on damage, a failed ground Dodge, a mid-air Dodge, switching out, or pressing Skill or Attack.",
    "Resonance Liberation is disabled while she is a Moon Fox.",
    "Resonance Modes: Unison and Electro Flare change how her kit works (see Forte Circuit)."
  ],
  "modes": [
    {
      "id": "Unison",
      "descriptions": [
        "Hsin can trigger Unison Response (not in Co-op).",
        "After an Answering Form Intro, the next Formshift grants Unison for 5s.",
        "Triggering Unison Response grants Source Intent, which upgrades the Intro Skill to Manifold Unison.",
        "Casting an Illumining Intro sends her straight into Mechanism Dominion with 300 Illumining Heart.",
        "Unison Response: grants 1 stack of Unison Boon to the team for 30s. Each stack gives +3% total DMG to Resonators who can trigger Unison Response, up to 2 stacks (3 with Gleaning Simple Joys)."
      ]
    },
    {
      "id": "Electro Flare",
      "descriptions": [
        "Targets in range don't lose Electro Flare stacks when it triggers.",
        "Each Electro Rage stack inflicted by the team grants 1 Heart of Thunder (max 100).",
        "At the last stage of Heartward by Moon, Hsin triggers Electro Flare DMG equal to 35% × Heart of Thunder stacks × the Electro Flare DMG multiplier for the target's current stacks.",
        "At 50 or more Heart of Thunder stacks, the Illumining Resonance Skill stagnates nearby targets.",
        "Formshift inflicts 5 Electro Flare stacks, and her Pillars Aligned attacks inflict Electro Flare up to 5 times.",
        "Pillars Aligned (Resonance Skill) and Stilling All Horizons inflict 5 Electro Flare stacks.",
        "Intro Skills and Realm Protector inflict 1 stack."
      ]
    }
  ],
  "skills": [
    {
      "id": "manifold-bloom",
      "category": "Basic Attack",
      "name": "Manifold Bloom",
      "actions": [
        {
          "name": "Stage 1",
          "level1": "14.00% + 21.00%",
          "level10": "27.84% + 41.76%",
          "form": "Answering"
        },
        {
          "name": "Stage 2",
          "level1": "7.62%×2 + 34.28% + 26.66%",
          "level10": "15.15%×2 + 68.14% + 53.00%",
          "form": "Answering"
        },
        {
          "name": "Stage 3",
          "level1": "15.85%×2 + 11.89%×2 + 23.78%",
          "level10": "31.51%×2 + 23.63%×2 + 47.26%",
          "form": "Answering"
        },
        {
          "name": "Stage 4",
          "level1": "19.98% + 19.98% + 59.93%",
          "level10": "39.72% + 39.72% + 119.15%",
          "form": "Answering"
        },
        {
          "name": "Heavy Attack (20 STA)",
          "level1": "5.17% + 10.34% + 5.17% + 10.34%×3",
          "level10": "10.28% + 20.55% + 10.28% + 20.55%×3",
          "form": "Answering"
        },
        {
          "name": "Mid-air Attack (30 STA)",
          "level1": "11.29%",
          "level10": "22.44%",
          "form": "Answering"
        },
        {
          "name": "Heavy: Reign at Ease (5 STA + 5 STA/s)",
          "level1": "14.00%×25",
          "level10": "27.84%×25",
          "form": "Answering"
        },
        {
          "name": "Mid-air: Reign at Ease (30 STA)",
          "level1": "11.29%",
          "level10": "22.44%",
          "form": "Answering"
        },
        {
          "name": "Dodge Counter",
          "level1": "22.63%×2 + 33.94% + 33.94%",
          "level10": "44.98%×2 + 67.47% + 67.47%",
          "form": "Answering"
        },
        {
          "name": "Stage 1",
          "level1": "6.32%×2 + 18.94%",
          "level10": "12.55%×2 + 37.65%",
          "form": "Illumining"
        },
        {
          "name": "Modular Heartlock",
          "level1": "10.52%×2",
          "level10": "20.92%×2",
          "form": "Illumining"
        },
        {
          "name": "Stage 2",
          "level1": "17.50%×2",
          "level10": "34.80%×2",
          "form": "Illumining"
        },
        {
          "name": "Stage 3",
          "level1": "4.58%×4 + 9.16%×2 + 13.74%×4",
          "level10": "9.11%×4 + 18.21%×2 + 27.31%×4",
          "form": "Illumining"
        },
        {
          "name": "Heavy Attack (20 STA)",
          "level1": "27.13%×2",
          "level10": "53.93%×2",
          "form": "Illumining"
        },
        {
          "name": "Upward Cut",
          "level1": "17.62% + 26.43%",
          "level10": "35.03% + 52.54%",
          "form": "Illumining"
        },
        {
          "name": "Mid-air Attack (30 STA)",
          "level1": "6.78% + 4.52%",
          "level10": "13.47% + 8.98%",
          "form": "Illumining"
        },
        {
          "name": "Dodge Counter",
          "level1": "48.13%×2",
          "level10": "95.68%×2",
          "form": "Illumining"
        },
        {
          "name": "Stage 1",
          "level1": "14.52%×3",
          "level10": "28.86%×3",
          "form": "Illumining",
          "state": "Mechanism Dominion"
        },
        {
          "name": "Stage 2",
          "level1": "19.23%×3",
          "level10": "38.23%×3",
          "form": "Illumining",
          "state": "Mechanism Dominion"
        },
        {
          "name": "Stage 3",
          "level1": "10.74%×5",
          "level10": "21.35%×5",
          "form": "Illumining",
          "state": "Mechanism Dominion"
        },
        {
          "name": "Stage 4",
          "level1": "8.37%×7 + 25.10%",
          "level10": "16.64%×7 + 49.90%",
          "form": "Illumining",
          "state": "Mechanism Dominion"
        },
        {
          "name": "Dodge Counter",
          "level1": "33.23%×3",
          "level10": "66.07%×3",
          "form": "Illumining",
          "state": "Mechanism Dominion"
        }
      ],
      "descriptions": [
        "Answering Form",
        "Illumining Form",
        "Illumining Form: Pillars Aligned (during Mechanism Dominion)",
        "Basic Attack - Illumining Form Stage 1 costs 5 STA when cast in mid-air."
      ]
    },
    {
      "id": "heartward-by-moon",
      "category": "Resonance Skill",
      "name": "Heartward by Moon",
      "actions": [
        {
          "name": "Answering Form",
          "level1": "12.60%×3 + 8.40%×2 + 29.40%",
          "level10": "25.06%×3 + 16.71%×2 + 58.46%",
          "form": "Answering",
          "cooldownSeconds": 12
        },
        {
          "name": "Illumining Form",
          "level1": "5.60%×4 + 89.60%",
          "level10": "11.14%×4 + 178.14%",
          "form": "Illumining",
          "cooldownSeconds": 20
        }
      ],
      "descriptions": []
    },
    {
      "id": "nexus-alight",
      "category": "Resonance Liberation",
      "name": "Nexus Alight",
      "actions": [
        {
          "name": "Pillars Across Heaven",
          "level1": "40.50% + 45.56% + 30.38% + 50.62% + 35.44% + 809.88%",
          "level10": "80.51% + 90.57% + 60.38% + 100.64% + 70.45% + 1610.12%",
          "damageClassification": "Resonance Skill DMG"
        },
        {
          "name": "Soaring Pillar",
          "level1": "5.72%",
          "level10": "11.37%"
        },
        {
          "name": "Formshift",
          "form": "Illumining",
          "cooldownSeconds": 25
        },
        {
          "name": "Invoked Form — Answering",
          "form": "Answering",
          "cooldownSeconds": 1.5
        },
        {
          "name": "Invoked Form — Illumining",
          "form": "Illumining",
          "cooldownSeconds": 1.5
        }
      ],
      "descriptions": [
        "Formshift: cooldown 25s, +20 Concerto. It switches Hsin to Illumining Form and gives the Heart Manifest state (45s, interruption resistance).",
        "Pillars Across Heaven: costs 125 Energy, +20 Concerto. It counts as Resonance Skill DMG, and Hsin returns to Answering Form afterward.",
        "Edict: Formshift grants 21 stacks for 45s. After a field Resonator deals damage, Hsin consumes 1 stack per second to trigger a Soaring Pillar Coordinated Attack.",
        "Invoked Form (Answering or Illumining): 1.5s cooldown. It swaps Hsin's form during Heart Manifest."
      ]
    },
    {
      "id": "forms-turn-heart-abides",
      "category": "Forte Circuit",
      "name": "Forms Turn, Heart Abides",
      "actions": [
        {
          "name": "Realm Wanderer (20 STA)",
          "level1": "22.96% + 5.74%×6 + 229.59%",
          "level10": "45.65% + 11.42%×6 + 456.45%",
          "damageClassification": "Resonance Skill DMG"
        },
        {
          "name": "Realm Protector (20 STA)",
          "level1": "49.96% + 12.49%×6 + 499.55%",
          "level10": "99.32% + 24.83%×6 + 993.15%"
        },
        {
          "name": "Beholding All Horizons (20 STA)",
          "level1": "5.17%×4 + 185.96%",
          "level10": "10.27%×4 + 369.70%",
          "damageClassification": "Resonance Skill DMG"
        },
        {
          "name": "Stilling All Horizons (20 STA)",
          "level1": "13.61%×4 + 489.66%",
          "level10": "27.05%×4 + 973.49%"
        },
        {
          "name": "Pillars Aligned (Resonance Skill, 12s CD)",
          "level1": "90.26%×4 + 9.03% + 18.06%×2 + 22.57%×2",
          "level10": "179.43%×4 + 17.95% + 35.89%×2 + 44.86%×2",
          "damageClassification": "Resonance Skill DMG",
          "form": "Illumining",
          "cooldownSeconds": 12
        }
      ],
      "descriptions": [
        "Realm Wanderer and Protector:",
        "Wanderer needs 100 Answering Heart and counts as Resonance Skill DMG.",
        "It grants Resolution of Wishes (once per 24s), which upgrades the next cast to Realm Protector.",
        "Either one unlocks Formshift.",
        "Beholding and Stilling All Horizons:",
        "Beholding becomes available when Illumining Heart hits 0 during Mechanism Dominion. It counts as Resonance Skill DMG.",
        "It grants Law of Heaven (once per 24s), which upgrades the next cast to Stilling.",
        "Either one ends Mechanism Dominion and unlocks Pillars Across Heaven.",
        "Mechanism Dominion: lasts 13s and replaces Basic and Dodge Counter with the Pillars Aligned versions. Illumining Heart is consumed on hit, and exiting clears it.",
        "Answering Heart: max 100, and Intro Skill grants 60.",
        "Illumining Heart: max 300."
      ]
    },
    {
      "id": "glance-on-a-whim",
      "category": "Intro Skill",
      "name": "Glance on a Whim",
      "actions": [
        {
          "name": "Answering (Electro Flare)",
          "level1": "3.97%×2 + 3.97%×2 + 63.39%",
          "level10": "7.88%×2 + 7.88%×2 + 126.02%",
          "form": "Answering",
          "mode": "Electro Flare"
        },
        {
          "name": "Answering (Unison)",
          "level1": "5.17% + 10.34% + 5.17% + 10.34%×3",
          "level10": "10.28% + 20.55% + 10.28% + 20.55%×3",
          "form": "Answering",
          "mode": "Unison"
        },
        {
          "name": "Answering: Manifold Unison",
          "level1": "30.48% + 60.95% + 30.48% + 60.95%×3",
          "level10": "60.59% + 121.18% + 60.59% + 121.18%×3",
          "form": "Answering",
          "mode": "Unison",
          "damageClassification": "Resonance Skill DMG"
        },
        {
          "name": "Illumining (Electro Flare)",
          "level1": "5.75%×4 + 5.75%×2 + 20.11%×4",
          "level10": "11.42%×4 + 11.42%×2 + 39.97%×4",
          "form": "Illumining",
          "mode": "Electro Flare"
        },
        {
          "name": "Illumining (Unison)",
          "level1": "28.47%×4 + 2.85% + 5.70%×2 + 7.12%×2",
          "level10": "56.59%×4 + 5.66% + 11.32%×2 + 14.15%×2",
          "form": "Illumining",
          "mode": "Unison"
        },
        {
          "name": "Illumining: Manifold Unison",
          "level1": "79.08%×4 + 7.91% + 15.82%×2 + 19.77%×2",
          "level10": "157.22%×4 + 15.73% + 31.45%×2 + 39.31%×2",
          "form": "Illumining",
          "mode": "Unison",
          "damageClassification": "Resonance Skill DMG"
        }
      ],
      "descriptions": [
        "Each Intro action grants +10 Concerto.",
        "Manifold Unison versions count as Resonance Skill DMG. After the Answering Intro, Normal Attack leads to Stage 3 (Unison) or Stage 4 (Electro Flare)."
      ]
    },
    {
      "id": "herself-a-thousand-lanterns",
      "category": "Outro Skill",
      "name": "Herself a Thousand Lanterns",
      "actions": [
        {
          "name": "Outro Electro DMG",
          "fixedScaling": "100% of Hsin's ATK"
        }
      ],
      "descriptions": [
        "Deals Electro DMG equal to 100% of Hsin's ATK. Hsin gains Nightglow on entering combat or casting Pillars Across Heaven, and Outro consumes it.",
        "Unison: other Resonators gain Shared Light when they gain Unison. After the Outro, those with Shared Light get +20% All DMG Amplification for 30s.",
        "Electro Flare: other Resonators gain +20% Electro DMG Amplification for 20s.",
        "These effects end early if Hsin switches Resonance Mode."
      ]
    },
    {
      "id": "tides-of-succession",
      "category": "Inherent Skill",
      "name": "Tides of Succession",
      "actions": [],
      "descriptions": [
        "Unison: after casting Intro Skill: Manifold Unison (Answering or Illumining), Hsin gets +50% ATK for 8s. It ends on switching out or changing mode.",
        "Electro Flare:",
        "After a team Resonator inflicts Electro Flare, Hsin gains +25% Electro DMG Bonus, up to 2 stacks. Each Resonator can trigger it once.",
        "If Rover: Electro is on the team, his Intro Skill - Thunderous Fury gives both of them +20% Electro DMG Bonus for 30s.",
        "It resets when a Resonator is added to the team or Hsin switches Resonance Mode."
      ]
    },
    {
      "id": "gleaning-simple-joys",
      "category": "Inherent Skill",
      "name": "Gleaning Simple Joys",
      "actions": [],
      "descriptions": [
        "Unison:",
        "The max Unison Boon stacks are increased by 1.",
        "When a team Resonator triggers Unison Response, all Resonators gain 1 stack for 30s (does not stack).",
        "Electro Flare, outside Heart Manifest: each Electro Flare stack inflicted by teammates grants Hsin 1 Thunderglow, up to 10 stacks.",
        "Electro Flare, in Heart Manifest:",
        "Targets with 0 Electro Flare stacks in range get 1 stack.",
        "At 10 Thunderglow, Hsin also inflicts Fleeting Thunder, which raises Electro Flare on the target to the stack limit (up to 16).",
        "If the stack limit increases while Fleeting Thunder is active, it refills to the limit again.",
        "Fleeting Thunder ends when the target leaves the range.",
        "Exiting Heart Manifest or switching Resonance Mode removes these effects."
      ]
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
      "skillId": "tides-of-succession"
    },
    {
      "id": "forte-circuit-lower",
      "category": "Forte Circuit",
      "position": "lower",
      "kind": "inherent",
      "skillId": "gleaning-simple-joys"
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
  ]
} as const satisfies CharacterReference;
