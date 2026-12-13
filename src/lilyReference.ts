import type { CharacterReference } from './referenceTypes';

export const lilyReference = {
  "provenance": {
    "source": "Wuthering Waves Fandom Wiki (Lily/Combat)",
    "verification": "user-supplied",
    "unresolved": [
      "Lv. 1–90 Base HP/ATK/DEF ascension checkpoints are not yet populated in Wuthering Waves Fandom Wiki Module:Resonator Ascensions and Stats/data.",
      "Intermediate skill levels (2–9) and exact Forte Stat-Bonus node statTypes/values are not published in Fandom Wiki tables; no values inferred."
    ]
  },
  "title": "Lily, Dream Weaving",
  "roles": [
    "Support and Healer",
    "Traction",
    "DMG Amplification"
  ],
  "recommendedWeaponId": "lullaby",
  "checkpoints": [],
  "ascensionCosts": [],
  "suppliedAscensionTotals": {
    "shellCredit": 0,
    "materials": {}
  },
  "mechanics": [],
  "modes": [],
  "skills": [
    {
      "id": "mend-and-cleanse",
      "category": "Basic Attack",
      "name": "Mend and Cleanse",
      "actions": [
        {
          "name": "Basic Attack Stage 1 DMG",
          "level1": "32.00%",
          "level10": "63.62%"
        },
        {
          "name": "Basic Attack Stage 2 DMG",
          "level1": "14.66% + 14.66%*3",
          "level10": "29.15% + 29.15%*3"
        },
        {
          "name": "Basic Attack Stage 3 DMG",
          "level1": "48.00%",
          "level10": "95.43%"
        },
        {
          "name": "Basic Attack Stage 4 DMG",
          "level1": "19.34%*3 + 19.34%",
          "level10": "38.45%*3 + 38.45%"
        },
        {
          "name": "Plunging Attack DMG",
          "level1": "57.60%",
          "level10": "114.52%"
        },
        {
          "name": "Dodge Counter DMG",
          "level1": "120.00%",
          "level10": "238.58%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "dream-blend",
      "category": "Resonance Skill",
      "name": "Dream Blend",
      "actions": [
        {
          "name": "Resonance Skill - Reverie Blend DMG",
          "level1": "80.00%",
          "level10": "159.05%"
        },
        {
          "name": "Resonance Skill - Nightmare Blend DMG",
          "level1": "80.00%",
          "level10": "159.05%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "into-the-dream-cradle",
      "category": "Resonance Liberation",
      "name": "Into the Dream Cradle",
      "actions": [
        {
          "name": "Slumberland Healing",
          "level1": "287 + 0.52%",
          "level10": "546 + 1.09%"
        },
        {
          "name": "Dreambind Continuous DMG",
          "level1": "10.00%",
          "level10": "19.89%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "dreamland-of-flowers",
      "category": "Forte Circuit",
      "name": "Dreamland of Flowers",
      "actions": [
        {
          "name": "Heavy Attack - Woven Fairytale Healing",
          "level1": "185 + 0.33%",
          "level10": "351 + 0.70%"
        },
        {
          "name": "Heavy Attack - Woven Phantasm Healing",
          "level1": "185 + 0.33%",
          "level10": "351 + 0.70%"
        },
        {
          "name": "Heavy Attack - Woven Fairytale DMG",
          "level1": "12.50% + 12.50%*19",
          "level10": "24.86% + 24.86%*19"
        },
        {
          "name": "Heavy Attack - Woven Phantasm DMG",
          "level1": "10.87%*23",
          "level10": "21.61%*23"
        },
        {
          "name": "Heavy Attack - Fairytale's Finale DMG",
          "level1": "18.00%",
          "level10": "35.79%"
        },
        {
          "name": "Heavy Attack - Phantasm's End DMG",
          "level1": "18.00%",
          "level10": "35.79%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "woven-scent",
      "category": "Inherent Skill",
      "name": "Woven Scent",
      "actions": [],
      "descriptions": []
    },
    {
      "id": "flowers-for-you",
      "category": "Inherent Skill",
      "name": "Flowers for You",
      "actions": [],
      "descriptions": []
    },
    {
      "id": "blooming-dream",
      "category": "Intro Skill",
      "name": "Blooming Dream",
      "actions": [
        {
          "name": "Intro Skill - First Bloom DMG",
          "level1": "27.34% + 27.34%*3",
          "level10": "54.36% + 54.36%*3"
        },
        {
          "name": "Intro Skill - Eternal Bloom DMG",
          "level1": "18.16%",
          "level10": "36.10%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "blooming-fragrance",
      "category": "Outro Skill",
      "name": "Blooming Fragrance",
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
      "suppliedSymbol": "star",
      "statType": "healing-bonus"
    },
    {
      "id": "basic-attack-lower",
      "category": "Basic Attack",
      "position": "lower",
      "kind": "stat",
      "suppliedSymbol": "star",
      "statType": "healing-bonus"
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
      "skillId": "woven-scent"
    },
    {
      "id": "forte-circuit-lower",
      "category": "Forte Circuit",
      "position": "lower",
      "kind": "inherent",
      "skillId": "flowers-for-you"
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
      "statType": "healing-bonus"
    },
    {
      "id": "intro-skill-lower",
      "category": "Intro Skill",
      "position": "lower",
      "kind": "stat",
      "suppliedSymbol": "star",
      "statType": "healing-bonus"
    }
  ],
  "chain": [
    {
      "sequence": 1,
      "id": "look-white-flowers-from-the-ruins-of-dreams",
      "name": "Look, White Flowers from the Ruins of Dreams",
      "descriptions": [
        "Lily is immune to interruption while casting Heavy Attack - Woven Fairytale, Heavy Attack - Woven Phantasm, Heavy Attack - Fairytale's Finale, or Heavy Attack - Phantasm's End. While Cradle LullabyCradle LullabyLasts for 25s. While this effect is active, each Intro Skill cast by a Resonator in the team other than Lily grants 1 stack of Dream Aroma. Cradle Lullaby is removed when Lily is the incoming Resonator. is active, each Intro Skill cast by a Resonator in the team other than Lily now grants 2 stacks of Dream AromaDream AromaStacks up to 4 times. Each stack increases the ATK of all Resonators in the team by 0.1% for every 1% of Lily's Energy Regen exceeding 190%, up to 7%. This effect is removed when Lily is the incoming Resonator or when Cradle Lullaby ends.."
      ]
    },
    {
      "sequence": 2,
      "id": "listen-a-requiem-from-the-dream-cradle",
      "name": "Listen, a Requiem from the Dream Cradle",
      "descriptions": [
        "While Cradle LullabyCradle LullabyLasts for 25s. While this effect is active, each Intro Skill cast by a Resonator in the team other than Lily grants 1 stack of Dream Aroma. Cradle Lullaby is removed when Lily is the incoming Resonator. is active, when a Resonator in the team other than Lily casts an Intro Skill, each stack of Dream AromaDream AromaStacks up to 4 times. Each stack increases the ATK of all Resonators in the team by 0.1% for every 1% of Lily's Energy Regen exceeding 190%, up to 7%. This effect is removed when Lily is the incoming Resonator or when Cradle Lullaby ends. additionally increases Crit. Rate by 2% and Crit. DMG by 6%."
      ]
    },
    {
      "sequence": 3,
      "id": "may-your-soul-wander-no-more",
      "name": "May Your Soul Wander No More",
      "descriptions": [
        "Lily additionally gains 170 points of Dream PerfumeDream PerfumeCan hold up to 300 points. Basic Attack, Mid-air Attack, and Dodge Counter restore Dream Perfume when dealing damage. Casting Resonance Skill - Reverie Blend or Resonance Skill - Nightmare Blend restores Dream Perfume. Casting Intro Skill - Eternal Bloom restores Dream Perfume. Casting Heavy Attack - Woven Fairytale or Heavy Attack - Woven Phantasm consumes all Dream Perfume. upon entering combat, triggered once every 12s. After Lily casts Intro Skill - Eternal Bloom, she additionally gains 170 points of Dream Perfume. Casting Resonance Liberation - Into the Dream Cradle additionally restores 10 points of Concerto Energy. Dealing DMG with Heavy Attack - Fairytale's Finale or Heavy Attack - Phantasm's End additionally restores 10 points of Resonance Energy. During Heavy Attack - Woven Fairytale or Heavy Attack - Woven Phantasm, Lily gains Dreambell Chime faster."
      ]
    },
    {
      "sequence": 4,
      "id": "may-your-past-sink-into-silence",
      "name": "May Your Past Sink into Silence",
      "descriptions": [
        "Slumberland's healing is increased by 30%."
      ]
    },
    {
      "sequence": 5,
      "id": "may-you-find-peace-in-endless-light",
      "name": "May You Find Peace in Endless Light",
      "descriptions": [
        "While Lily is in Slumberland, the pull-in effect range is increased by 50% when a Resonator in the team other than Lily casts Intro Skill."
      ]
    },
    {
      "sequence": 6,
      "id": "may-my-reverie-never-end",
      "name": "May My Reverie Never End",
      "descriptions": [
        "The Spectro DMG dealt by Heavy Attack - Fairytale's Finale and Heavy Attack - Phantasm's End is increased by 100%. The Spectro DMG dealt by Intro Skill - Eternal Bloom is increased by 700%."
      ]
    }
  ]
} as const satisfies CharacterReference;
