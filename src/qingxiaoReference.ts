import type { CharacterReference } from './referenceTypes';

export const qingxiaoReference = {
  "provenance": {
    "source": "Wuthering Waves Fandom Wiki (Qingxiao/Combat)",
    "verification": "user-supplied",
    "unresolved": [
      "Intermediate skill levels (2–9) and exact Forte Stat-Bonus node statTypes/values are not published in Fandom Wiki tables; no values inferred."
    ]
  },
  "title": "Qingxiao, Heart Sword",
  "roles": [
    "Main Damage Dealer",
    "Tune Strain Response"
  ],
  "recommendedWeaponId": "glint-of-clouds",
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
      "id": "strings-to-steel",
      "category": "Basic Attack",
      "name": "Strings to Steel",
      "actions": [
        {
          "name": "Basic Attack - Stringblade Stage 1 DMG",
          "level1": "15.16%*2",
          "level10": "30.13%*2"
        },
        {
          "name": "Basic Attack - Stringblade Stage 2 DMG",
          "level1": "18.66%*2",
          "level10": "37.09%*2"
        },
        {
          "name": "Basic Attack - Stringblade Stage 3 DMG",
          "level1": "12.25%*4",
          "level10": "24.36%*4"
        },
        {
          "name": "Basic Attack - Stringblade Stage 4 DMG",
          "level1": "43.63% + 2.73%*4",
          "level10": "86.73% + 5.43%*4"
        },
        {
          "name": "Heavy Attack - Stringblade DMG",
          "level1": "7.35%*3 + 11.03%*6 + 132.30%",
          "level10": "14.62%*3 + 21.92%*6 + 263.03%"
        },
        {
          "name": "Mid-air Attack - Stringblade Stage 1 DMG",
          "level1": "3.64%*5 + 27.30%",
          "level10": "7.24%*5 + 54.28%"
        },
        {
          "name": "Mid-air Attack - Stringblade Stage 2 DMG",
          "level1": "22.58% + 11.29%*2",
          "level10": "44.89% + 22.45%*2"
        },
        {
          "name": "Mid-air Attack - Stringblade Stage 3 DMG",
          "level1": "5.60%*5 + 42.00%",
          "level10": "11.14%*5 + 83.51%"
        },
        {
          "name": "Plunging Attack DMG",
          "level1": "43.40%",
          "level10": "86.29%"
        },
        {
          "name": "Dodge Counter - Stringblade DMG",
          "level1": "22.75%*4",
          "level10": "45.23%*4"
        }
      ],
      "descriptions": []
    },
    {
      "id": "severing-note",
      "category": "Resonance Skill",
      "name": "Severing Note",
      "actions": [
        {
          "name": "Severing Note: Judgement DMG",
          "level1": "10.50%*2 + 49.00%",
          "level10": "20.88%*2 + 97.42%"
        },
        {
          "name": "Severing Note: Ascendant DMG",
          "level1": "14.28% + 16.66%*2",
          "level10": "28.40% + 33.13%*2"
        }
      ],
      "descriptions": []
    },
    {
      "id": "billows-beneath-heaven",
      "category": "Resonance Liberation",
      "name": "Billows Beneath Heaven",
      "actions": [
        {
          "name": "Skill DMG",
          "level1": "16.80%*10 + 672.00%",
          "level10": "33.41%*10 + 1336.01%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "formless-heart-sword",
      "category": "Forte Circuit",
      "name": "Formless Heart Sword",
      "actions": [
        {
          "name": "Basic Attack - Ephemeral Transcendence Stage 1 DMG",
          "level1": "22.58% + 11.29%*2",
          "level10": "44.89% + 22.45%*2"
        },
        {
          "name": "Basic Attack - Ephemeral Transcendence Stage 2 DMG",
          "level1": "11.62%*5",
          "level10": "23.11%*5"
        },
        {
          "name": "Basic Attack - Ephemeral Transcendence Stage 3 DMG",
          "level1": "10.50%*3 + 15.75%*2",
          "level10": "20.88%*3 + 31.32%*2"
        },
        {
          "name": "Basic Attack - Ephemeral Transcendence Stage 4 DMG",
          "level1": "9.10%*4 + 54.60%",
          "level10": "18.10%*4 + 108.56%"
        },
        {
          "name": "Dodge Counter - Ephemeral Transcendence DMG",
          "level1": "13.30%*4 + 79.80%",
          "level10": "26.45%*4 + 158.66%"
        },
        {
          "name": "Heaven's Reckoning: Ephemeral Transcendence DMG",
          "level1": "14.00%*9 + 224.00%",
          "level10": "27.84%*9 + 445.34%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "sea-of-thought-world-of-dust",
      "category": "Inherent Skill",
      "name": "Sea of Thought, World of Dust",
      "actions": [],
      "descriptions": []
    },
    {
      "id": "to-know-to-banish",
      "category": "Inherent Skill",
      "name": "To Know, To Banish",
      "actions": [],
      "descriptions": []
    },
    {
      "id": "tonality-shift",
      "category": "Intro Skill",
      "name": "Tonality Shift",
      "actions": [
        {
          "name": "Skill DMG",
          "level1": "20.02% + 23.35%*2",
          "level10": "39.79% + 46.42%*2"
        }
      ],
      "descriptions": []
    },
    {
      "id": "lingering-song",
      "category": "Outro Skill",
      "name": "Lingering Song",
      "actions": [],
      "descriptions": []
    },
    {
      "id": "draw-and-sunder",
      "category": "Tune Break",
      "name": "Draw and Sunder",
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
      "skillId": "sea-of-thought-world-of-dust"
    },
    {
      "id": "forte-circuit-lower",
      "category": "Forte Circuit",
      "position": "lower",
      "kind": "inherent",
      "skillId": "to-know-to-banish"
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
      "id": "like-clouds-that-meet-and-drift-apart",
      "name": "Like Clouds That Meet and Drift Apart",
      "descriptions": [
        "Crit. Rate is increased by 16%. The max stack limit of Swordlight WardSwordlight WardCasting Intro Skill - Tonality Shift or Heavy Attack - Stringblade grants 1 stacks of Swordlight Ward. Swordlight Ward stacks up to 1 times. When taking DMG from an enemy's attack, 1 stacks of Swordlight Ward can be consumed to grant immunity to interruption and reduce DMG taken by 60% for 1s. This effect can be triggered once per second. is increased to 2. Casting Heavy Attack - Stringblade additionally grants 1 stacks of Swordlight Ward. Upon entering combat, gain 25 stacks of Exorcising Seal. After Basic Attack - Stringblade, Mid-air Attack - Stringblade, or Basic Attack - Ephemeral Transcendence deals damage, if Qingxiao has Exorcising Seal, remove Exorcising Seal and trigger Juque Perdition, dealing Aero DMG equal to 400% of Qingxiao's ATK, considered Basic Attack DMG. This effect can be triggered up to once per second. For each stack of Exorcising Seal removed, the target takes 4% more DMG from Juque Perdition for 2s. Exorcising Seal stacks up to 25 times."
      ]
    },
    {
      "sequence": 2,
      "id": "like-petals-that-fall-without-a-sound",
      "name": "Like Petals That Fall Without a Sound",
      "descriptions": [
        "The DMG Multiplier of Heavy Attack - Stringblade is increased by 40%. After entering combat, the max stack limit of MindlockMindlockMindlock stacks up to 15 times. For each stack of Mindlock on the target, DMG taken from Qingxiao's following skills are Amplified by 2%, with an additional 5% per stack for the first 7 stacks. After unlocking Inherent Skill - To Know, To Banish, Qingxiao's following skills deal 2% more DMG per stack of Mindlock on the target, with an additional 5% per stack for the first 7 stacks. - Heavy Attack - Stringblade, Basic Attack - Ephemeral Transcendence, Dodge Counter - Ephemeral Transcendence, Heavy Attack - Heaven's Reckoning: Ephemeral Transcendence, Resonance Liberation - Billows Beneath Heaven. on nearby enemies is increased to 25. The max stack limit of Gathered Mind from Inherent Skill - Sea of Thought, World of Dust is increased to 25. Heaven's ClarityHeaven's ClarityUpon entering combat or casting Resonance Liberation Billows Beneath Heaven, gain Heaven's Clarity. When Sheathed Stance/Drawn Stance moves deal damage, the rates at which Qin Heart/Sword Cadence are obtained increase by 100%. When casting Heavy Attack - Stringblade, inflict 3 stacks of Mindlock on nearby targets, and enhance the next Heavy Attack - Heaven's Reckoning: Ephemeral Transcendence: its DMG Multiplier is increased by 100% and it builds additional Off-Tune Level on the target. Switching to another Resonator ends the Heavy Attack - Heaven's Reckoning: Ephemeral Transcendence enhancement. Casting Heavy Attack - Heaven's Reckoning: Ephemeral Transcendence removes Heaven's Clarity. is enhanced: Casting Heavy Attack - Stringblade now inflicts 6 stacks of Mindlock on nearby targets."
      ]
    },
    {
      "sequence": 3,
      "id": "dreams-fade-sword-abides",
      "name": "Dreams Fade, Sword Abides",
      "descriptions": [
        "The Crit. DMG of Resonance Liberation - Billows Beneath Heaven is increased by 100%. During Heavy Attack - Stringblade, gain World in Chorus stacks equal to the highest MindlockMindlockMindlock stacks up to 15 times. For each stack of Mindlock on the target, DMG taken from Qingxiao's following skills are Amplified by 2%, with an additional 5% per stack for the first 7 stacks. After unlocking Inherent Skill - To Know, To Banish, Qingxiao's following skills deal 2% more DMG per stack of Mindlock on the target, with an additional 5% per stack for the first 7 stacks. - Heavy Attack - Stringblade, Basic Attack - Ephemeral Transcendence, Dodge Counter - Ephemeral Transcendence, Heavy Attack - Heaven's Reckoning: Ephemeral Transcendence, Resonance Liberation - Billows Beneath Heaven. stack count present among nearby enemies. World in Chorus: Each stack increases the DMG Multiplier of Heavy Attack - Heaven's Reckoning: Ephemeral Transcendence by 3%. World in Chorus is removed after casting Heavy Attack - Heaven's Reckoning: Ephemeral Transcendence. The Gathered Mind effect of Inherent Skill - Sea of Thought, World of Dust now inflicts 2 stacks of Tune Strain - InterferedTune Strain - InterferedA target enters this state when they are hit by Tune Break under the Tune Strain - Shifting state. Resonators who can respond to Tune Strain - Interfered cause additional effects when attacking targets in this state. Tune Strain - Interfered lasts for 30s.."
      ]
    },
    {
      "sequence": 4,
      "id": "wherever-the-road-leads-side-by-side",
      "name": "Wherever the Road Leads, Side by Side",
      "descriptions": [
        "After a Resonator in the team inflicts Tune Strain - ShiftingTune Strain - ShiftingCertain Resonators can inflict Tune Strain - Shifting on the target. During this state, if the affected target is hit by Tune Break, their Tune Strain - Shifting state is replaced with Tune Strain - Interfered., their ATK is increased by 20% for 8s."
      ]
    },
    {
      "sequence": 5,
      "id": "cold-steel-that-longs-to-warm-the-snow",
      "name": "Cold Steel That Longs to Warm the Snow",
      "descriptions": [
        "The DMG Multiplier of Resonance Skill - Severing Note: Judgement is increased by 100%. While moving in Sword FlightSword FlightWhile in the Sword Flight state, Qingxiao moves with a special animation. Moving in Sword Flight continuously consumes Flight Qi. - Casting the following skills sends Qingxiao into the Sword Flight state. Sword Dodge, Heavy Attack - Stringblade, Mid-air Attack - Stringblade Stage 1, Mid-air Attack - Stringblade Stage 2, Severing Note: Ascendant, Basic Attack - Ephemeral Transcendence, Dodge Counter - Ephemeral Transcendence, Heavy Attack - Heaven's Reckoning: Ephemeral Transcendence, and Intro Skill - Tonality Shift. - Exit the Sword Flight state by: 1. Casting Mid-air Attack - Stringblade Stage 3 or Plunging Attack. 2. Triggering certain environmental interactions or Utilities. 3. Returning to the ground. 4. Switching to another Resonator. 5. Depleting all Flight Qi., Flight Qi cost is reduced by 30%."
      ]
    },
    {
      "sequence": 6,
      "id": "cleanse-this-tarnished-age-till-all-runs-clear",
      "name": "Cleanse This Tarnished Age, Till All Runs Clear",
      "descriptions": [
        "Targets take 40% more DMG from Qingxiao's Heavy Attack - Stringblade, Heavy Attack - Heaven's Reckoning: Ephemeral Transcendence, Resonance Liberation - Billows Beneath Heaven, and Juque Perdition. During Heavy Attack - Stringblade, gain Exorcising SealExorcising SealAfter Basic Attack - Stringblade, Mid-air Attack - Stringblade, or Basic Attack - Ephemeral Transcendence deals damage, if Qingxiao has Exorcising Seal, remove Exorcising Seal and trigger Juque Perdition, dealing Aero DMG equal to 400% of Qingxiao's ATK, considered Basic Attack DMG. This effect can be triggered up to once per second. For each stack of Exorcising Seal removed, the target takes 4% more DMG from Juque Perdition for 1s. Exorcising Seal stacks up to 25 times. stacks equal to the highest MindlockMindlockMindlock stacks up to 15 times. For each stack of Mindlock on the target, DMG taken from Qingxiao's following skills are Amplified by 2%, with an additional 5% per stack for the first 7 stacks. After unlocking Inherent Skill - To Know, To Banish, Qingxiao's following skills deal 2% more DMG per stack of Mindlock on the target, with an additional 5% per stack for the first 7 stacks. - Heavy Attack - Stringblade, Basic Attack - Ephemeral Transcendence, Dodge Counter - Ephemeral Transcendence, Heavy Attack - Heaven's Reckoning: Ephemeral Transcendence, Resonance Liberation - Billows Beneath Heaven. stack count present among nearby enemies. For each stack of Mindlock on the target, the DMG of Juque Perdition taken by the target is Amplified by 2%. The first 7 stacks additionally grant 5% DMG Amplification. When Inherent Skill - To Know, To Banish is unlocked, the DMG of Juque Perdition on targets with Mindlock is increased by 2% for each stack of Mindlock. The first 7 stacks additionally grant 5% DMG increase. The effect of Qingxiao's response to Tune Strain - InterferedTune Strain - InterferedA target enters this state when they are hit by Tune Break under the Tune Strain - Shifting state. Resonators who can respond to Tune Strain - Interfered cause additional effects when attacking targets in this state. Tune Strain - Interfered lasts for 30s. is increased by 20%."
      ]
    }
  ]
} as const satisfies CharacterReference;
