import type { CharacterReference } from './referenceTypes';

export const lucyReference = {
  "provenance": {
    "source": "Wuthering Waves Fandom Wiki (Lucy/Combat)",
    "verification": "user-supplied",
    "unresolved": [
      "Lv. 1–90 Base HP/ATK/DEF ascension checkpoints are not yet populated in Wuthering Waves Fandom Wiki Module:Resonator Ascensions and Stats/data.",
      "Intermediate skill levels (2–9) and exact Forte Stat-Bonus node statTypes/values are not published in Fandom Wiki tables; no values inferred."
    ]
  },
  "title": "Lucy, Xeno-Domain Hacking",
  "roles": [
    "Main Damage Dealer",
    "Heavy Attack Damage",
    "Basic Attack DMG Amplification",
    "Hack Response"
  ],
  "recommendedWeaponId": "spectral-trigger",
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
      "id": "locked-thread",
      "category": "Basic Attack",
      "name": "Locked Thread",
      "actions": [
        {
          "name": "Basic Attack Stage 1 DMG",
          "level1": "6.11%*6 + 24.44%",
          "level10": "12.15%*6 + 48.59%"
        },
        {
          "name": "Basic Attack Stage 2 DMG",
          "level1": "10.39% + 10.09%*2",
          "level10": "20.66% + 20.05%*2"
        },
        {
          "name": "Basic Attack Stage 3 DMG",
          "level1": "18.14% + 18.14% + 24.18%",
          "level10": "36.06% + 36.06% + 48.08%"
        },
        {
          "name": "Basic Attack Stage 4 DMG",
          "level1": "15.60% + 7.80%*3 + 19.50% + 19.50%",
          "level10": "31.02% + 15.51%*3 + 38.77% + 38.77%"
        },
        {
          "name": "Heavy Attack 1 DMG",
          "level1": "11.12% + 11.12% + 14.82%",
          "level10": "22.10% + 22.10% + 29.47%"
        },
        {
          "name": "Heavy Attack 2 DMG",
          "level1": "28.60%*2 + 9.54%*3 + 28.60% + 28.60%",
          "level10": "56.86%*2 + 18.96%*3 + 56.86% + 56.86%"
        },
        {
          "name": "Plunging Attack DMG",
          "level1": "29.25% + 29.25%",
          "level10": "58.16% + 58.16%"
        },
        {
          "name": "Dodge Counter DMG",
          "level1": "29.84% + 39.78% + 29.84%",
          "level10": "59.32% + 79.09% + 59.32%"
        },
        {
          "name": "Mid-air Attack - Algorithm Compaction DMG",
          "level1": "31.50% + 31.50%",
          "level10": "62.63% + 62.63%"
        },
        {
          "name": "Dodge Counter - Algorithm Compaction DMG",
          "level1": "19.60% + 19.60% + 19.60% + 19.60% + 19.60%",
          "level10": "38.97% + 38.97% + 38.97% + 38.97% + 38.97%"
        },
        {
          "name": "Basic Attack - Thread Shredding Stage 1 DMG",
          "level1": "9.80% + 9.80% + 9.80% + 9.80%",
          "level10": "19.49% + 19.49% + 19.49% + 19.49%"
        },
        {
          "name": "Basic Attack - Thread Shredding Stage 2 DMG",
          "level1": "11.20% + 11.20% + 11.20% + 11.20% + 11.20%",
          "level10": "22.27% + 22.27% + 22.27% + 22.27% + 22.27%"
        },
        {
          "name": "Basic Attack - Thread Shredding Stage 3 DMG",
          "level1": "14.14% + 14.14% + 14.14% + 14.14% + 14.14%",
          "level10": "28.12% + 28.12% + 28.12% + 28.12% + 28.12%"
        },
        {
          "name": "Basic Attack - Thread Shredding Stage 4 DMG",
          "level1": "12.60% + 12.60% + 12.60% + 12.60% + 12.60%",
          "level10": "25.06% + 25.06% + 25.06% + 25.06% + 25.06%"
        },
        {
          "name": "Heavy Attack - Single Threading DMG",
          "level1": "11.76% + 11.76% + 11.76% + 11.76% + 11.76%",
          "level10": "23.39% + 23.39% + 23.39% + 23.39% + 23.39%"
        },
        {
          "name": "Heavy Attack - Dual Threading DMG",
          "level1": "16.80% + 16.80% + 16.80% + 16.80% + 16.80%",
          "level10": "33.41% + 33.41% + 33.41% + 33.41% + 33.41%"
        },
        {
          "name": "Heavy Attack - Multithreading DMG",
          "level1": "30.00% + 30.00%*3",
          "level10": "59.65% + 59.65%*3"
        }
      ],
      "descriptions": []
    },
    {
      "id": "protocol-breach",
      "category": "Resonance Skill",
      "name": "Protocol Breach",
      "actions": [
        {
          "name": "Payload Charge DMG",
          "level1": "10.08% + 5.04%",
          "level10": "20.05% + 10.03%"
        },
        {
          "name": "Pulse Interference DMG",
          "level1": "15.52%*2 + 31.04%*3 + 31.04%",
          "level10": "30.86%*2 + 61.72%*3 + 61.72%"
        },
        {
          "name": "Deadlock DMG",
          "level1": "26.00% + 104.00%",
          "level10": "51.70% + 206.77%"
        },
        {
          "name": "Payload Follow-Up Attack DMG",
          "level1": "20.16% + 5.04% + 10.08%",
          "level10": "40.09% + 10.03% + 20.05%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "netrunner",
      "category": "Resonance Liberation",
      "name": "Netrunner",
      "actions": [
        {
          "name": "Resonance Liberation - Netrunner: Override DMG",
          "level1": "450.00%",
          "level10": "894.65%"
        },
        {
          "name": "Spoofing Program: Ping DMG",
          "level1": "40.00%",
          "level10": "79.53%"
        },
        {
          "name": "Spoofing Program: Synapse Burnout DMG",
          "level1": "40.00%",
          "level10": "79.53%"
        },
        {
          "name": "Spoofing Program: Cripple Movement DMG",
          "level1": "458.64%",
          "level10": "911.83%"
        },
        {
          "name": "Resonance Liberation - Old Net Deep Dive: Override DMG",
          "level1": "900.00%",
          "level10": "1789.29%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "depths-of-blackwall",
      "category": "Forte Circuit",
      "name": "Depths of Blackwall",
      "actions": [
        {
          "name": "Hack Response - Data Crash DMG",
          "level1": "550.37% + 34.40%*4",
          "level10": "1094.19% + 68.39%*4"
        }
      ],
      "descriptions": []
    },
    {
      "id": "ghost-cyberware",
      "category": "Inherent Skill",
      "name": "Ghost Cyberware",
      "actions": [],
      "descriptions": []
    },
    {
      "id": "function-cracking",
      "category": "Inherent Skill",
      "name": "Function Cracking",
      "actions": [],
      "descriptions": []
    },
    {
      "id": "outdated-hallucination",
      "category": "Intro Skill",
      "name": "Outdated Hallucination",
      "actions": [
        {
          "name": "Outdated Hallucination DMG",
          "level1": "34.78% + 34.78%",
          "level10": "69.14% + 69.14%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "countermeasure-program",
      "category": "Outro Skill",
      "name": "Countermeasure Program",
      "actions": [],
      "descriptions": []
    },
    {
      "id": "data-crash",
      "category": "Tune Break",
      "name": "Data Crash",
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
      "skillId": "ghost-cyberware"
    },
    {
      "id": "forte-circuit-lower",
      "category": "Forte Circuit",
      "position": "lower",
      "kind": "inherent",
      "skillId": "function-cracking"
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
      "id": "the-moon-a-ticket-and-a-dream",
      "name": "The Moon, a Ticket, and a Dream",
      "descriptions": [
        "Lucy is now immune to interruptions during Resonance Skill - Payload, Resonance Skill - Pulse Inteference, Heavy Attack - Dual Threading, and Heavy Attack - Multi-Threading Casting Intro Skill - Outdated Hallucination increases ATK by 20% for 14s. When a Resonator in the team defeats a target affected by Spoofing ProgramSpoofing ProgramWhen Lucy casts Resonance Liberation - Netrunner or Resonance Liberation - Old Net Deep Dive, she pulls up a Protocol Interface. She can choose up to 7 different Spoofing Program effects from the following list, each requiring different RAM costs. Lucy starts with 24 point of RAM: Spoofing Program: Ping, Spoofing Program: Cyberware Malfunction, Spoofing Program: Breach Protocol, Spoofing Program: Synapse Burnout, Spoofing Program: Cripple Movement, Spoofing Program: Weapon Glitch, and Spoofing Program: Cyberpsychosis. with direct damage, Lucy records the effect triggered and activates the corresponding Quick Action on that Resonator for 6s. The record expires when Lucy is knocked out. Quick Action: When activated, inflict the recorded Spoofing Program effects on targets within a certain distance from the active Resonator in the team, effective once only on each target. The following Spoofing Program effects can be recorded: Spoofing Program: Cyberware Malfunction, Spoofing Program: Breach Protocol, Spoofing Program: Cripple Movement, Spoofing Program: Weapon Glitch, and Spoofing Program: Cyberpsychosis. When applying Spoofing Program effects via Quick Action, only the continuous status effects are applied."
      ]
    },
    {
      "sequence": 2,
      "id": "the-blackwall-the-past-the-escape",
      "name": "The Blackwall, the Past, the Escape",
      "descriptions": [
        "While casting Resonance Liberation - Netrunner and Resonance Liberation - Old Net Deep Dive, Lucy's starting RAM is increased to 32. After casting Resonance Skill - Pulse Interference, deal 1 additional instance of Spectro DMG equal to 450% of Lucy's ATK, considered Heavy Attack DMG. When this instance of damage hits the target, apply all of the following Spoofing ProgramSpoofing ProgramWhen Lucy casts Resonance Liberation - Netrunner or Resonance Liberation - Old Net Deep Dive, she pulls up a Protocol Interface. She can choose up to 7 different Spoofing Program effects from the following list, each requiring different RAM costs. Lucy starts with 24 point of RAM: Spoofing Program: Ping, Spoofing Program: Cyberware Malfunction, Spoofing Program: Breach Protocol, Spoofing Program: Synapse Burnout, Spoofing Program: Cripple Movement, Spoofing Program: Weapon Glitch, and Spoofing Program: Cyberpsychosis. effects: Spoofing Program: Cyberware Malfunction, Spoofing Program: Breach Protocol, Spoofing Program: Cripple Movement, Spoofing Program: Weapon Glitch, and Spoofing Program: Cyberpsychosis. Only the continuous status effects are applied. Forte Circuit - Depths of Blackwall is enhanced: When casting Heavy Attack - Multi-threading, if Lucy has SQLSQLAfter casting Resonance Skill - Deadlock, Lucy enters Algorithm Compaction and gains 1 stacks of SQL. While in Algorithm Compaction, casting Resonance Skill - Deadlock will not grant SQL again. When casting Heavy Attack - Multi-threading, if Lucy has SQL, increase this attack's DMG Multiplier by 270% and remove SQL. When casting Heavy Attack - Multi-threading, if Lucy does not have SQL, she loses 20% of current HP. If Lucy's HP is below 1%, no HP is consumed., the DMG Multiplier increase is raised from 270% to 560%."
      ]
    },
    {
      "sequence": 3,
      "id": "cyberpunk",
      "name": "Cyberpunk",
      "descriptions": [
        "The DMG Multiplier of Override from Resonance Liberation - Netrunner and Resonance Liberation - Old Net Deep Dive is increased by 50%, and its Crit. DMG is increased by 100%. The DMG Multiplier of Spoofing Program: Cripple Movement is increased by 65%. The DMG Multiplier of Hack Response - Data Crash is increased by 65%."
      ]
    },
    {
      "sequence": 4,
      "id": "no-living-legends-in-night-city",
      "name": "No Living Legends in Night City",
      "descriptions": [
        "When Resonators in the team inflict Hack - ShiftingHack - ShiftingCertain Resonators can inflict Hack - Shifting on the target. During this state, if the affected target is hit by Tune Break, their Hack - Shifting state is replaced with Hack - Interfered., Resonators in the team gain 20% All-Attribute DMG Bonus for 20s."
      ]
    },
    {
      "sequence": 5,
      "id": "a-broken-path-to-hell",
      "name": "A Broken Path to Hell",
      "descriptions": [
        "The stack limit of Optical Illusion obtainable via Inherent Skill - Ghost Cyberware is increased to 2. Inherent Skill - Ghost Cyberware is now enhanced: When Lucy's HP falls below 50%, she immediately gains 1 stacks of Optical Illusion upon being hit. This effect has a Cooldown of 180s. When Optical Illusion is triggered, Lucy gains a Shield equal to 150% of ATK for 10s."
      ]
    },
    {
      "sequence": 6,
      "id": "i-really-want-to-stay-at-your-house",
      "name": "I Really Want to Stay At Your House",
      "descriptions": [
        "Targets with Hack - ShiftingHack - ShiftingCertain Resonators can inflict Hack - Shifting on the target. During this state, if the affected target is hit by Tune Break, their Hack - Shifting state is replaced with Hack - Interfered. or in the Hack - InterferedHack - InterferedA target enters this state when they are hit by Tune Break under the Hack - Shifting state. Resonators who can respond to Hack- Interfered cause additional effects when attacking targets in this state. Hack- Interfered lasts for 8s. state take 40% increased Heavy Attack DMG from Lucy. Targets with Hack - Shifting or in the Hack - Interfered state take 60% increased Hack DMG from Lucy. The Stagnation triggered by Hack Response - Data Crash now lasts for 1.5s."
      ]
    }
  ]
} as const satisfies CharacterReference;
