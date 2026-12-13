import type { CharacterReference } from './referenceTypes';

export const augustaReference = {
  "provenance": {
    "source": "User-supplied Augusta character reference and local icon handoff",
    "verification": "user-supplied",
    "unresolved": [
      "The supplied 14 character checkpoints match the supplied Galbrena table. Preserved as supplied; matching data is not independent verification.",
      "Only skill levels 1/10 and supplied character checkpoints are available. No interpolation or baseline attributes inferred.",
      "Everbright Protector Lv.1 20.00%×6 is reconstructed from 20.00%. Lv.10 retains 39.76%×6 and source aggregate 238.58%; displayed-precision product is 238.56. Neither hit structure nor aggregate is silently corrected.",
      "Dodge Counter: Thunderoar: Backstep retains the supplied full Ascendancy condition despite the possible discrepancy with broader Prowess mechanics.",
      "Warrior’s Blade source Concerto text reportedly says “10s”; +10 Concerto is a supplied interpretation.",
      "Blazing Valor upper / Glory’s Favor lower is supplied, unconfirmed placement. No stat-node effects, bonuses, baseline attributes or unlock requirements were supplied.",
      "No separate ground Dodge Counter: Undying Sunlight: Strike damage row was supplied; the mid-air row is not copied into a new ground row.",
      "Outro has no asserted tree position and remains available in details. No Augusta-specific Tune Break was supplied."
    ]
  },
  "title": "Augusta, Magnetism Before Light",
  "roles": [
    "Main Damage Dealer",
    "Heavy Attack DMG",
    "DMG Amplification"
  ],
  "recommendedWeaponId": "thunderflare-dominion",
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
      "from": 0,
      "to": 1,
      "shellCredit": 5000,
      "materials": {
        "LF Tidal Residuum": 4
      }
    },
    {
      "from": 1,
      "to": 2,
      "shellCredit": 10000,
      "materials": {
        "Blighted Crown of Puppet King": 3,
        "Luminous Calendula": 4,
        "MF Tidal Residuum": 4
      }
    },
    {
      "from": 2,
      "to": 3,
      "shellCredit": 15000,
      "materials": {
        "Blighted Crown of Puppet King": 6,
        "Luminous Calendula": 8,
        "MF Tidal Residuum": 8
      }
    },
    {
      "from": 3,
      "to": 4,
      "shellCredit": 20000,
      "materials": {
        "Blighted Crown of Puppet King": 9,
        "Luminous Calendula": 12,
        "HF Tidal Residuum": 4
      }
    },
    {
      "from": 4,
      "to": 5,
      "shellCredit": 40000,
      "materials": {
        "Blighted Crown of Puppet King": 12,
        "Luminous Calendula": 16,
        "HF Tidal Residuum": 8
      }
    },
    {
      "from": 5,
      "to": 6,
      "shellCredit": 80000,
      "materials": {
        "Blighted Crown of Puppet King": 16,
        "Luminous Calendula": 20,
        "FF Tidal Residuum": 4
      }
    }
  ],
  "suppliedAscensionTotals": {
    "shellCredit": 170000,
    "materials": {
      "Blighted Crown of Puppet King": 46,
      "Luminous Calendula": 60,
      "LF Tidal Residuum": 4,
      "MF Tidal Residuum": 12,
      "HF Tidal Residuum": 12,
      "FF Tidal Residuum": 4
    }
  },
  "mechanics": [
    "Prowess: max 100.",
    "It is gained when Basic Attack, Heavy Attack: Steelclash, Mid-air Attack, Mid-air Dodge Counter, Warrior's Blade, Dodge Counter or Dodge Counter: Heavy Attack: Steelclash deals damage.",
    "Casting the Intro Skill fully restores it.",
    "At full Prowess, Steelclash becomes Thunderoar: Backstep, and Dodge Counter becomes Dodge Counter - Heavy Attack: Steelclash.",
    "Pressing Jump at full Prowess casts Thunderoar: Uppercut.",
    "Backstep can lead into Thunderoar: Spinslash.",
    "Ascendancy: max 100.",
    "It is gained when Normal Attacks deal damage.",
    "Intro Skill restores 20%, Warrior's Blade restores 10%, and Sword of Eternal Oath restores 40%.",
    "At full Ascendancy, Warrior's Blade becomes the Undying Sunlight chain (Strike → Leap → Plunge).",
    "Majesty: max 2.",
    "Plunge grants 1 stack.",
    "Other Resonators casting their Outro under Augusta's Outro buff also grant her 1 stack each.",
    "At 2 stacks, holding Resonance Liberation casts Sublime is the Sun, costing 2 stacks instead of Energy.",
    "Crown of Wills: each stack gives +15% Electro DMG Bonus, max 1 stack at base. It is removed when Everbright Protector ends.",
    "Sworn Allegiance: a 7s state from Sublime is the Sun in which time stops and Resonator switching is disabled.",
    "Only Sunborne, Everbright Protector and Dodge can be used (plus Mid-air Attack while airborne).",
    "Augusta can walk on water without using STA.",
    "Environmental or gameplay interactions end it without triggering Everbright Protector.",
    "Ruler's Realm: lasts 30s.",
    "Resonators casting an Intro Skill inside it gain a Shield of 650 + 5% of Augusta's Max HP for 10s.",
    "The Shield doesn't stack and isn't passed to the incoming Resonator."
  ],
  "modes": [],
  "skills": [
    {
      "id": "hunters-path",
      "category": "Basic Attack",
      "name": "Hunter's Path",
      "actions": [
        {
          "name": "Stage 1",
          "level1": "28.90%",
          "level10": "57.46%"
        },
        {
          "name": "Stage 2",
          "level1": "33.70%×2",
          "level10": "67.00%×2"
        },
        {
          "name": "Stage 3",
          "level1": "33.00%×3",
          "level10": "65.61%×3"
        },
        {
          "name": "Stage 4",
          "level1": "32.51%×3",
          "level10": "64.63%×3"
        },
        {
          "name": "Heavy: Steelclash (20 STA)",
          "level1": "23.34%×3",
          "level10": "46.39%×3",
          "staminaCost": 20
        },
        {
          "name": "Mid-air Attack (30 STA)",
          "level1": "30.00%×2",
          "level10": "59.65%×2",
          "staminaCost": 30
        },
        {
          "name": "Dodge Counter",
          "level1": "33.70%×2",
          "level10": "67.00%×2"
        },
        {
          "name": "Mid-air Dodge Counter (30 STA)",
          "level1": "30.00%×2",
          "level10": "59.65%×2",
          "staminaCost": 30
        },
        {
          "name": "Dodge Counter: Heavy Attack: Steelclash",
          "level1": "23.34%×3",
          "level10": "46.39%×3",
          "damageClassification": "Heavy Attack DMG"
        },
        {
          "name": "Heavy: Thunderoar: Backstep",
          "level1": "27.00%",
          "level10": "53.68%"
        },
        {
          "name": "Dodge Counter: Thunderoar: Backstep",
          "level1": "27.00%",
          "level10": "53.68%",
          "damageClassification": "Heavy Attack DMG",
          "sourceNotes": [
            "Requires full Ascendancy as the attachment states. Broader Prowess mechanics suggest a possible resource-name discrepancy; no correction inferred."
          ]
        },
        {
          "name": "Heavy: Thunderoar: Spinslash (20 STA)",
          "level1": "71.28%×3",
          "level10": "141.72%×3",
          "staminaCost": 20
        },
        {
          "name": "Heavy: Thunderoar: Uppercut (20 STA)",
          "level1": "90.00%×2",
          "level10": "178.93%×2",
          "staminaCost": 20
        }
      ],
      "descriptions": [
        "Dodge Counter: Heavy Attack: Steelclash and Dodge Counter: Thunderoar: Backstep count as Heavy Attack DMG.",
        "Dodge Counter: Thunderoar: Backstep needs full Ascendancy, as the source describes it.",
        "Pressing Normal Attack after Steelclash leads to Stage 2."
      ]
    },
    {
      "id": "warriors-blade",
      "category": "Resonance Skill",
      "name": "Warrior's Blade",
      "actions": [
        {
          "name": "Warrior's Blade",
          "level1": "110.00%×3",
          "level10": "218.70%×3",
          "cooldownSeconds": 15,
          "concertoGain": 10,
          "sourceNotes": [
            "Source Concerto text reportedly says “10s”; +10 Concerto is the supplied interpretation, not independently confirmed."
          ]
        }
      ],
      "descriptions": [
        "Source Concerto interpretation: +10; see action source note."
      ]
    },
    {
      "id": "call-me-by-the-sun",
      "category": "Forte Circuit",
      "name": "Call Me By the Sun",
      "actions": [
        {
          "name": "Undying Sunlight: Strike (10 STA)",
          "level1": "70.00%×2",
          "level10": "139.17%×2",
          "staminaCost": 10
        },
        {
          "name": "Undying Sunlight: Leap (10 STA)",
          "level1": "112.00% + 14.00%×2",
          "level10": "222.67% + 27.84%×2",
          "staminaCost": 10
        },
        {
          "name": "Undying Sunlight: Plunge",
          "level1": "43.55% + 391.95%",
          "level10": "86.59% + 779.24%",
          "damageClassification": "Heavy Attack DMG",
          "concertoGain": 7
        },
        {
          "name": "Mid-air Dodge Counter: Undying Sunlight: Strike",
          "level1": "70.00%×2",
          "level10": "139.17%×2",
          "damageClassification": "Resonance Skill DMG",
          "sourceNotes": [
            "Only this mid-air damage row was supplied. No separate ground Dodge Counter: Undying Sunlight: Strike row is inferred."
          ]
        }
      ],
      "descriptions": [
        "Strike: it replaces Warrior's Blade at full Ascendancy and can be cast mid-air. Pressing Normal Attack or Resonance Skill leads to Leap.",
        "Leap: it can only be cast mid-air, and leads to Plunge.",
        "Plunge: it can only be cast mid-air.",
        "It consumes all Ascendancy and counts as Heavy Attack DMG.",
        "It grants 1 Majesty and +7 Concerto.",
        "Dodge Counter: Undying Sunlight: Strike:",
        "It needs full Ascendancy.",
        "After a ground Dodge, press Resonance Skill. After a mid-air Dodge, press Normal Attack or Resonance Skill.",
        "It counts as Resonance Skill DMG.",
        "Strike, Leap and Plunge can each be re-cast after an interruption."
      ]
    },
    {
      "id": "sunward-conquest",
      "category": "Resonance Liberation",
      "name": "Sunward Conquest",
      "actions": [
        {
          "name": "Sword of Eternal Oath",
          "level1": "16.59%×2 + 66.36%×3 + 16.59%×2 + 287.56%",
          "level10": "32.99%×2 + 131.94%×3 + 32.99%×2 + 571.70%",
          "damageClassification": "Heavy Attack DMG",
          "cooldownSeconds": 25,
          "energyCost": 125,
          "concertoGain": 20,
          "sourceNotes": [
            "The supplied source’s 571.7% is formatted as 571.70%; no numerical change."
          ]
        },
        {
          "name": "Sublime is the Sun: Sunborne",
          "level1": "60.00%",
          "level10": "119.29%",
          "state": "Sworn Allegiance",
          "sourceNotes": [
            "Sublime is the Sun has a supplied 25s cooldown. No separate per-Sunborne-attack cooldown was supplied."
          ]
        },
        {
          "name": "Sublime is the Sun: Everbright Protector",
          "level1": "20.00%×6 + 450.00% + 3.00%×10",
          "level10": "39.76%×6 (238.58%) + 894.65% + 5.97%×10",
          "damageClassification": "Heavy Attack DMG",
          "state": "Sworn Allegiance",
          "cooldownSeconds": 3,
          "sourceNotes": [
            "Lv.1 20.00%×6 is a supplied reconstruction from a source showing 20.00%; hit structure is not independently confirmed.",
            "Lv.10 source represents the first group as 39.76%×6 with displayed aggregate 238.58%. At displayed precision 39.76×6 = 238.56; both source representations are retained without forcing agreement."
          ]
        }
      ],
      "descriptions": [
        "Sword of Eternal Oath:",
        "Press and release to cast it.",
        "It counts as Heavy Attack DMG.",
        "It costs 125 Energy, gives +20 Concerto and has a 25s cooldown.",
        "Sublime is the Sun: 25s cooldown.",
        "Sunborne: press or hold Normal Attack. After 9 casts, Normal Attack or Resonance Liberation triggers Everbright Protector.",
        "Everbright Protector: 3s cooldown.",
        "It counts as Heavy Attack DMG.",
        "It ends Sworn Allegiance, removes all Crown of Wills stacks afterward, and makes all other Resonators leave the field.",
        "It is cast automatically when Sworn Allegiance ends, or early by holding Resonance Liberation."
      ]
    },
    {
      "id": "stride-of-goldenflare",
      "category": "Intro Skill",
      "name": "Stride of Goldenflare",
      "actions": [
        {
          "name": "Stride of Goldenflare",
          "level1": "50.00%×2",
          "level10": "99.41%×2",
          "concertoGain": 10
        }
      ],
      "descriptions": [
        "It gives +10 Concerto."
      ]
    },
    {
      "id": "battlesong-of-the-unyielding",
      "category": "Outro Skill",
      "name": "Battlesong of the Unyielding",
      "actions": [],
      "descriptions": [
        "The next Resonator switched in gets the following for 14s, ending if they are switched out:",
        "+15% DMG Amplification for all Attributes.",
        "When they cast their Outro Skill, Augusta gains 1 Majesty and 1 Crown of Wills."
      ],
      "treeVisibility": "details-only"
    },
    {
      "id": "blazing-valor",
      "category": "Inherent Skill",
      "name": "Blazing Valor",
      "actions": [],
      "descriptions": [
        "After more than 4s out of combat, she gets these effects, each triggerable once every 4s:",
        "If Majesty is below 1 stack, restore 1 stack.",
        "Fully restore Crown of Wills."
      ]
    },
    {
      "id": "glorys-favor",
      "category": "Inherent Skill",
      "name": "Glory's Favor",
      "actions": [],
      "descriptions": [
        "When Augusta deals damage, she gains a Shield of 350 + 2.5% of her Max HP for 5s, triggered once every 0.5s.",
        "It doesn't stack and isn't passed to the incoming Resonator."
      ]
    }
  ],
  "chain": [
    {
      "sequence": 1,
      "id": "stained-in-scorched-earth",
      "name": "Stained in Scorched Earth",
      "descriptions": [
        "Each Crown of Wills stack also gives +15% Crit. DMG.",
        "Max Crown of Wills stacks rise to 2.",
        "Intro Skill now grants 1 stack.",
        "Strike, Leap and Plunge are immune to interruption."
      ]
    },
    {
      "sequence": 2,
      "id": "cleansed-in-crimson-war",
      "name": "Cleansed in Crimson War",
      "descriptions": [
        "Each Crown of Wills stack gives +20% Crit. Rate.",
        "Every 1% Crit. Rate over 100% gives +2% Crit. DMG, up to 100%."
      ]
    },
    {
      "sequence": 3,
      "id": "forged-in-rot-and-ruin",
      "name": "Forged in Rot and Ruin",
      "descriptions": [
        "DMG Multiplier +25% for Thunderoar: Backstep (both versions), Spinslash, Uppercut, Plunge, Sunborne and Everbright Protector."
      ]
    },
    {
      "sequence": 4,
      "id": "ascent-in-sun-and-glory",
      "name": "Ascent in Sun and Glory",
      "descriptions": [
        "Intro Skill gives all team Resonators +20% ATK for 30s."
      ]
    },
    {
      "sequence": 5,
      "id": "unshaken-in-wrathful-tides",
      "name": "Unshaken in Wrathful Tides",
      "descriptions": [
        "Glory's Favor Shield +50%."
      ]
    },
    {
      "sequence": 6,
      "id": "engraved-in-radiant-light",
      "name": "Engraved in Radiant Light",
      "descriptions": [
        "Max Crown of Wills stacks rise to 4.",
        "Every 1% Crit. Rate over 150% gives +2% Crit. DMG, up to 50%.",
        "Spinslash or Uppercut grants 2 Crown of Wills stacks, at most once every 1s.",
        "Spinslash or Uppercut also triggers Thunder Rage at the spot: two Electro DMG instances, each 100% of her ATK, counted as Heavy Attack DMG."
      ],
      "actions": [
        {
          "name": "Thunder Rage (S6)",
          "fixedScaling": "Two Electro DMG instances, each 100% of Augusta’s ATK (100% ATK ×2).",
          "damageClassification": "Heavy Attack DMG"
        }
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
      "statType": "crit-rate"
    },
    {
      "id": "basic-attack-lower",
      "category": "Basic Attack",
      "position": "lower",
      "kind": "stat",
      "suppliedSymbol": "star",
      "statType": "crit-rate"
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
      "skillId": "blazing-valor"
    },
    {
      "id": "forte-circuit-lower",
      "category": "Forte Circuit",
      "position": "lower",
      "kind": "inherent",
      "skillId": "glorys-favor"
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
      "statType": "crit-rate"
    },
    {
      "id": "intro-skill-lower",
      "category": "Intro Skill",
      "position": "lower",
      "kind": "stat",
      "suppliedSymbol": "star",
      "statType": "crit-rate"
    }
  ]
} as const satisfies CharacterReference;
