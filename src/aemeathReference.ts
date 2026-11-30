import type { CharacterReference } from './referenceTypes';

export const aemeathReference = {
  "provenance": {
    "source": "User-supplied Aemeath character, chain and icon handoffs",
    "verification": "user-supplied",
    "unresolved": [
      "Only 14 character checkpoints and skill levels 1/10 are supplied; intermediate values and baseline Crit/ER, stat-node effects and unlock requirements remain unknown.",
      "S1 status name help/help and Sealed Trail duration {3}s are unresolved placeholders.",
      "S2 Fusion Trail → Fusion Burst is a supplied interpretation, not a confirmed correction.",
      "Charged Attack source repairs are reconstructed supplied values requiring verification, including 5.84%×4 and the stray digit at Lv. 10.",
      "Overdrive and Finale multipliers and cooldowns are absent; no values inferred.",
      "The duplicate Between the Stars icon has identical pixels to the base icon and does not establish S3-specific artwork.",
      "The supplied tree example says default Lv. 10; build defaults remain Lv. 1 per user requirement."
    ]
  },
  "title": "Aemeath, Guiding Starlance",
  "roles": [
    "Main Damage Dealer",
    "Resonance Liberation DMG",
    "Tune Rupture Response",
    "Fusion Burst",
    "DMG Amplification"
  ],
  "recommendedWeaponId": "everbright-polestar",
  "checkpoints": [
    {
      "level": 1,
      "ascension": 0,
      "levelCap": 20,
      "baseHp": 882.0,
      "baseAtk": 34.0,
      "baseDef": 94.0
    },
    {
      "level": 20,
      "ascension": 0,
      "levelCap": 20,
      "baseHp": 2293.2,
      "baseAtk": 88.4,
      "baseDef": 240.64
    },
    {
      "level": 20,
      "ascension": 1,
      "levelCap": 40,
      "baseHp": 2882.38,
      "baseAtk": 113.22,
      "baseDef": 301.74
    },
    {
      "level": 40,
      "ascension": 1,
      "levelCap": 40,
      "baseHp": 4368.1,
      "baseAtk": 170.0,
      "baseDef": 456.84
    },
    {
      "level": 40,
      "ascension": 2,
      "levelCap": 50,
      "baseHp": 4948.02,
      "baseAtk": 196.52,
      "baseDef": 517.94
    },
    {
      "level": 50,
      "ascension": 2,
      "levelCap": 50,
      "baseHp": 5697.72,
      "baseAtk": 224.74,
      "baseDef": 595.96
    },
    {
      "level": 50,
      "ascension": 3,
      "levelCap": 60,
      "baseHp": 6288.66,
      "baseAtk": 250.92,
      "baseDef": 656.12
    },
    {
      "level": 60,
      "ascension": 3,
      "levelCap": 60,
      "baseHp": 7029.54,
      "baseAtk": 279.48,
      "baseDef": 733.2
    },
    {
      "level": 60,
      "ascension": 4,
      "levelCap": 70,
      "baseHp": 7618.72,
      "baseAtk": 303.96,
      "baseDef": 794.58
    },
    {
      "level": 70,
      "ascension": 4,
      "levelCap": 70,
      "baseHp": 8362.95,
      "baseAtk": 334.22,
      "baseDef": 872.44
    },
    {
      "level": 70,
      "ascension": 5,
      "levelCap": 80,
      "baseHp": 8950.54,
      "baseAtk": 351.22,
      "baseDef": 933.39
    },
    {
      "level": 80,
      "ascension": 5,
      "levelCap": 80,
      "baseHp": 9693.18,
      "baseAtk": 379.67,
      "baseDef": 1010.5
    },
    {
      "level": 80,
      "ascension": 6,
      "levelCap": 90,
      "baseHp": 10282.2,
      "baseAtk": 396.67,
      "baseDef": 1071.45
    },
    {
      "level": 90,
      "ascension": 6,
      "levelCap": 90,
      "baseHp": 11025.0,
      "baseAtk": 425.0,
      "baseDef": 1148.87
    }
  ],
  "ascensionCosts": [
    {
      "from": 0,
      "to": 1,
      "shellCredit": 5000,
      "materials": {
        "LF Exoswarm Core": 4
      }
    },
    {
      "from": 1,
      "to": 2,
      "shellCredit": 10000,
      "materials": {
        "Our Choice": 3,
        "Moss Amber": 4,
        "MF Exoswarm Core": 4
      }
    },
    {
      "from": 2,
      "to": 3,
      "shellCredit": 15000,
      "materials": {
        "Our Choice": 6,
        "Moss Amber": 8,
        "MF Exoswarm Core": 8
      }
    },
    {
      "from": 3,
      "to": 4,
      "shellCredit": 20000,
      "materials": {
        "Our Choice": 9,
        "Moss Amber": 12,
        "HF Exoswarm Core": 4
      }
    },
    {
      "from": 4,
      "to": 5,
      "shellCredit": 40000,
      "materials": {
        "Our Choice": 12,
        "Moss Amber": 16,
        "HF Exoswarm Core": 8
      }
    },
    {
      "from": 5,
      "to": 6,
      "shellCredit": 80000,
      "materials": {
        "Our Choice": 16,
        "Moss Amber": 20,
        "FF Exoswarm Core": 4
      }
    }
  ],
  "suppliedAscensionTotals": {
    "shellCredit": 170000,
    "materials": {
      "Our Choice": 46,
      "Moss Amber": 60,
      "LF Exoswarm Core": 4,
      "MF Exoswarm Core": 12,
      "HF Exoswarm Core": 12,
      "FF Exoswarm Core": 4
    }
  },
  "mechanics": [
    "Aemeath switches between herself and her Mech with Form Switch. The Mech inherits her stats and has its own moveset.",
    "Seraphic Duo: entered for 5s by casting Basic Attack Stage 4 (either form). It enables Seraphic Duet.",
    "Synchronization Rate: capped at 200. It is gained from basic attacks, dodge counters, Sync Strikes, intros and Overdrive. Seraphic Duet costs 100.",
    "Resonance Rate: capped at 4. Seraphic Duet and Overdrive each give 1.",
    "Starflux: capped at 600 and recovers over time. In Mech form with more than 200, the Utility button casts Starflux Thrust to fly.",
    "Heavy Attacks: they count as Resonance Liberation DMG.",
    "Tune Break: when a target's Off-Tune Level is full, Aemeath can cast Tune Break, then press Normal Attack for Basic Attack Stage 3."
  ],
  "modes": [
    {
      "id": "Tune Rupture",
      "descriptions": [
        "When team Resonators respond to Tune Rupture - Interfered, 10 stacks of Rupturous Trail are inflicted for 30s (max 30).",
        "Seraphic Duet removes the stacks and deals 5 extra instances of Tune Rupture DMG to random targets in range.",
        "Each stack removed adds 4% to the multiplier of those instances for 1s.",
        "Off-Tune Level doesn't affect triggering.",
        "With Stardust Resonance, it deals 10 additional instances."
      ]
    },
    {
      "id": "Fusion Burst",
      "descriptions": [
        "When team Resonators inflict Fusion Burst, 1 stack of Fusion Trail is inflicted for 30s (max 30).",
        "In combat, when Fusion Burst on targets near the active Resonator reaches 0 stacks, 1 stack is inflicted. With more than 5 stacks, Fusion Burst triggers at the max stack limit and removes all stacks.",
        "Seraphic Duet removes Fusion Trail and triggers Fusion Burst at the max stack limit without removing its stacks. Each Fusion Trail stack removed adds +10% to the main target's Fusion Burst multiplier.",
        "With Stardust Resonance, the multiplier increases by a further +200% (stacks with Fusion Trail)."
      ]
    }
  ],
  "skills": [
    {
      "id": "infinity-calibration",
      "category": "Basic Attack",
      "name": "Infinity Calibration",
      "actions": [
        {
          "name": "Stage 1",
          "level1": "23.31%",
          "level10": "46.35%",
          "form": "Aemeath"
        },
        {
          "name": "Stage 2",
          "level1": "6.99% + 10.48% + 17.47%",
          "level10": "13.89% + 20.84% + 34.73%",
          "form": "Aemeath"
        },
        {
          "name": "Stage 3",
          "level1": "4.69%×3 + 9.37% + 23.42%",
          "level10": "9.32%×3 + 18.63% + 46.56%",
          "form": "Aemeath"
        },
        {
          "name": "Stage 4",
          "level1": "3.39%×5 + 50.77%",
          "level10": "6.73%×5 + 100.94%",
          "form": "Aemeath"
        },
        {
          "name": "Heavy: Charged I (20 STA)",
          "level1": "9.34% + 37.36%",
          "level10": "18.57% + 74.26%",
          "form": "Aemeath",
          "damageClassification": "Resonance Liberation DMG",
          "sourceNotes": [
            "Reconstructed source values supplied by the user; verify against an authoritative table. Charged II Lv. 1 (5.84%×4) and Charged I Lv. 10 were repaired from garbled text, not independently confirmed."
          ]
        },
        {
          "name": "Heavy: Charged II (20 STA)",
          "level1": "5.84%×4 + 93.36%",
          "level10": "11.60%×4 + 185.60%",
          "form": "Aemeath",
          "damageClassification": "Resonance Liberation DMG",
          "sourceNotes": [
            "Reconstructed source values supplied by the user; verify against an authoritative table. Charged II Lv. 1 (5.84%×4) and Charged I Lv. 10 were repaired from garbled text, not independently confirmed."
          ]
        },
        {
          "name": "Mid-air Attack (30 STA)",
          "level1": "43.40%",
          "level10": "86.29%",
          "form": "Aemeath"
        },
        {
          "name": "Dodge Counter",
          "level1": "13.09%×3 + 26.17% + 65.42%",
          "level10": "26.02%×3 + 52.03% + 130.06%",
          "form": "Aemeath"
        },
        {
          "name": "Stage 1",
          "level1": "11.67%×3",
          "level10": "23.20%×3",
          "form": "Mech"
        },
        {
          "name": "Stage 2",
          "level1": "9.34% + 37.36%",
          "level10": "18.57% + 74.26%",
          "form": "Mech"
        },
        {
          "name": "Stage 3",
          "level1": "1.96%×6 + 41.02% + 5.86%",
          "level10": "3.89%×6 + 81.54% + 11.65%",
          "form": "Mech"
        },
        {
          "name": "Stage 4",
          "level1": "20.31% + 47.39%",
          "level10": "40.38% + 94.21%",
          "form": "Mech"
        },
        {
          "name": "Heavy: Charged I (20 STA)",
          "level1": "46.69%",
          "level10": "92.83%",
          "form": "Mech",
          "damageClassification": "Resonance Liberation DMG"
        },
        {
          "name": "Heavy: Charged II (20 STA)",
          "level1": "116.69%",
          "level10": "232.00%",
          "form": "Mech",
          "damageClassification": "Resonance Liberation DMG"
        },
        {
          "name": "Mid-air Attack (30 STA)",
          "level1": "36.89% + 2.17%×3",
          "level10": "73.35% + 4.32%×3",
          "form": "Mech"
        },
        {
          "name": "Dodge Counter",
          "level1": "4.76%×6 + 99.82% + 14.26%",
          "level10": "9.45%×6 + 198.44% + 28.35%",
          "form": "Mech"
        }
      ],
      "descriptions": [
        "Aemeath form",
        "Mech form (cast through Sync Strike: Armament Merge or Heavenfall Edict)",
        "Heavy Attacks hold to charge, and release gives Charged I. Holding longer gives Charged II.",
        "In Instant Response, Charged II charges faster. Casting Charged II or Finale ends Instant Response.",
        "Mech Heavy and Dodge Counter can be cast in mid-air close to the ground."
      ]
    },
    {
      "id": "shared-voyage",
      "category": "Resonance Skill",
      "name": "Shared Voyage",
      "actions": [
        {
          "name": "Sync Strike: Armament Merge",
          "level1": "13.54% + 20.31% + 33.85%",
          "level10": "26.92% + 40.38% + 67.29%",
          "form": "Aemeath"
        },
        {
          "name": "Sync Strike: Call of Dawn",
          "level1": "8.22%×3 + 57.48%",
          "level10": "16.33%×3 + 114.28%",
          "form": "Mech"
        },
        {
          "name": "Form Switch → Mech",
          "form": "Aemeath",
          "cooldownSeconds": 1
        },
        {
          "name": "Form Switch → Aemeath",
          "form": "Mech",
          "cooldownSeconds": 1
        }
      ],
      "descriptions": [
        "Form Switch: cooldown 1s. It automatically casts Basic Attack Stage 1, or a Mid-air Attack if used in mid-air as the Mech.",
        "Armament Merge: cast it by pressing Resonance Skill shortly after Aemeath Stage 2, 3 or 4, Heavy or Dodge Counter. It switches to Mech and leads into Mech Stage 2.",
        "Call of Dawn: cast it by pressing Resonance Skill shortly after the Mech equivalents. It can be cast in mid-air, switches back to Aemeath and leads into Aemeath Stage 2."
      ]
    },
    {
      "id": "towards-the-daybreak",
      "category": "Resonance Liberation",
      "name": "Towards the Daybreak",
      "actions": [
        {
          "name": "Heavenfall Edict: Overdrive"
        },
        {
          "name": "Heavenfall Edict: Finale"
        }
      ],
      "descriptions": [
        "Heavenfall Edict: Overdrive",
        "Deals Fusion DMG and switches to Mech form. It can be cast in mid-air close to the ground.",
        "It grants Stardust Resonance (30s) and Heavenfall Edict: Unbound (60s).",
        "It recovers 30 Synchronization Rate and 1 Resonance Rate (+1 more in Starlume Acceleration, which it then ends).",
        "The next Seraphic Duet within 30s doesn't consume Rupturous Trail or Fusion Trail.",
        "Stardust Resonance",
        "It enhances Seraphic Duet and ends after 2 casts.",
        "Heavenfall Edict: Unbound",
        "It replaces Overdrive with Finale.",
        "When Resonance Rate hits its limit, you enter Instant Response.",
        "Heavenfall Edict: Finale",
        "Press Resonance Skill or Liberation to cast it.",
        "Requirements: Unbound active, and Synchronization Rate and Resonance Rate both at their limit.",
        "It depletes both rates and deals Fusion DMG. It also ends Unbound and Seraphic Duo, then switches back to Aemeath. It can be cast in mid-air close to the ground.",
        "The source table doesn't list multipliers or a cooldown for Overdrive or Finale."
      ]
    },
    {
      "id": "to-sculpt-the-silence",
      "category": "Forte Circuit",
      "name": "To Sculpt the Silence",
      "actions": [
        {
          "name": "Seraphic Duet: Overture",
          "level1": "9.00% + 7.50%×6 + 12.00%×3 + 30.00%×3",
          "level10": "17.90% + 14.92%×6 + 23.86%×3 + 59.65%×3",
          "damageClassification": "Resonance Liberation DMG",
          "form": "Aemeath"
        },
        {
          "name": "Seraphic Duet: Encore",
          "level1": "9.00%×4 + 18.00%×3 + 90.00%",
          "level10": "17.90%×4 + 35.79%×3 + 178.93%",
          "damageClassification": "Resonance Liberation DMG",
          "form": "Mech"
        },
        {
          "name": "Tune Rupture Response: Starburst",
          "level1": "300.00% Tune AMP",
          "level10": "596.43% Tune AMP",
          "scalingBase": "Tune AMP",
          "mode": "Tune Rupture",
          "damageClassification": "Tune Rupture DMG"
        },
        {
          "name": "Seraphic Duet Bonus DMG (per instance)",
          "level1": "55.00% Tune AMP",
          "level10": "109.35% Tune AMP",
          "scalingBase": "Tune AMP",
          "mode": "Tune Rupture",
          "damageClassification": "Tune Rupture DMG"
        }
      ],
      "descriptions": [
        "Seraphic Duet: it costs 100 Synchronization Rate and counts as Resonance Liberation DMG. It can be cast in mid-air close to the ground and exits Seraphic Duo.",
        "Overture is cast from Aemeath form and switches to Mech.",
        "Encore is cast from Mech form and switches back to Aemeath.",
        "Starburst: it is active in Resonance Mode - Tune Rupture. When a team Resonator triggers Tune Break and causes Tune Rupture - Interfered, Aemeath deals Fusion DMG as Tune Rupture DMG. It hits the same target only once every 8s.",
        "Tune Rupture - Shifting and Fusion Burst triggers",
        "In the matching mode, these skills inflict the effect on hit, once per skill per target every 3s:",
        "Basic Attack Stage 3 and 4 (both forms)",
        "Sync Strikes (Armament Merge, Call of Dawn)",
        "Both Intro Skills"
      ]
    },
    {
      "id": "overture-of-departure",
      "category": "Intro Skill",
      "name": "Overture of Departure",
      "actions": [
        {
          "name": "Songs Across the Universe",
          "level1": "6.77%×2 + 54.16%",
          "level10": "13.46%×2 + 107.66%",
          "form": "Aemeath"
        },
        {
          "name": "Debut of Meteoric Radiance (Mech)",
          "level1": "32.85% + 49.27%",
          "level10": "65.30% + 97.95%",
          "form": "Mech"
        }
      ],
      "descriptions": [
        "Each Intro grants +10 Concerto.",
        "Each one grants Starlume Acceleration (15s) and 40 Synchronization Rate.",
        "Songs: Normal Attack leads to Aemeath Stage 3. Pressing Resonance Skill (Form Switch) leads to Mech Stage 3.",
        "Debut: Normal Attack leads to Mech Stage 3. Pressing Resonance Skill (Form Switch) leads to Aemeath Stage 3."
      ]
    },
    {
      "id": "silent-protection",
      "category": "Outro Skill",
      "name": "Silent Protection",
      "actions": [],
      "descriptions": [
        "Tune Rupture: the rest of the team gains 10% All-DMG Amplification for 20s. It is 20% for Resonators who inflict Tune Rupture - Shifting.",
        "Fusion Burst: the rest of the team gains 10% All-DMG Amplification for 20s. It is 20% for Resonators who inflict Fusion Burst."
      ]
    },
    {
      "id": "before-all-sounds",
      "category": "Inherent Skill",
      "name": "Before All Sounds",
      "actions": [],
      "descriptions": [
        "In Instant Response, Heavy Attacks (Aemeath and Mech) gain 200% DMG Amplification."
      ]
    },
    {
      "id": "between-the-stars",
      "category": "Inherent Skill",
      "name": "Between the Stars",
      "actions": [],
      "descriptions": [
        "Tune Rupture:",
        "Aemeath gains +20% Crit. DMG, up to 3 stacks, whenever a team Resonator inflicts Tune Rupture - Shifting or deals Tune Rupture DMG. Each Resonator triggers it once.",
        "With 3 stacks, Finale DMG is Amplified by 25%.",
        "Fusion Burst:",
        "Aemeath gains +30% Crit. DMG, up to 2 stacks, whenever a team Resonator inflicts Fusion Burst. Each Resonator triggers it once.",
        "With 2 stacks, Finale DMG is Amplified by 25%.",
        "Resonators joining the team or switching Resonance Mode resets both."
      ]
    },
    {
      "id": "unlanded-melody",
      "category": "Tune Break",
      "name": "Unlanded Melody",
      "actions": [],
      "descriptions": [
        "When a target's Off-Tune Level is full, Aemeath can cast Tune Break, then press Normal Attack for Basic Attack Stage 3.",
        "Multiplier and cooldown not supplied."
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
      "skillId": "between-the-stars"
    },
    {
      "id": "forte-circuit-lower",
      "category": "Forte Circuit",
      "position": "lower",
      "kind": "inherent",
      "skillId": "before-all-sounds"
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
      "id": "gilded-glimmer-of-the-first-dawn",
      "name": "Gilded Glimmer of the First Dawn",
      "descriptions": [
        "Instant Response: Heavy Attacks (Aemeath and Mech) gain +300% Crit. DMG and continuously pull in nearby targets while charging.",
        "Instant Response - Brilliance:",
        "She enters it after 4s or more in a state that is out of combat and not performing a Heavy Attack (either form) or Finale.",
        "It inherits all Instant Response effects and stays active outside the Heavenfall Edict: Unbound duration.",
        "While in Brilliance and not in Unbound, casting Charged II (either form) grants 100 Synchronization Rate.",
        "Sealed Trail (Tune Rupture / Fusion Burst):",
        "When Aemeath defeats a target affected by [unresolved text in source], she enters Sealed Trail for [unresolved value] s.",
        "It records the highest Rupturous Trail / Fusion Trail stack count among the defeated targets.",
        "Her next skill that directly damages a target inflicts those recorded stacks immediately, up to the current max limit.",
        "That ends Sealed Trail, and she can't re-enter it for 1s."
      ],
      "unresolved": [
        "Source status name help/help and Sealed Trail duration {3}s are unresolved. No replacement value inferred."
      ]
    },
    {
      "sequence": 2,
      "id": "downy-notes-of-snowfluff",
      "name": "Downy Notes of Snowfluff",
      "descriptions": [
        "Seraphic Duet: Overture DMG Multiplier +100%.",
        "Seraphic Duet: Encore DMG Multiplier +100%.",
        "Tune Rupture: when the additional Tune Rupture DMG instances from Seraphic Duet hit the same target, their multiplier against that target rises +20% for 1s, up to 5 stacks.",
        "Fusion Burst:",
        "In Stardust Resonance, the Fusion Burst multiplier from Seraphic Duet on the main target rises from +200% to +400%.",
        "Each Fusion Trail stack removed now gives +15% (up from 10%) to the main target's Fusion Burst multiplier.",
        "In combat, when a target near the active Resonator is defeated, Fusion Burst triggers immediately at that target's current stack limit."
      ],
      "unresolved": [
        "Fusion Trail → Fusion Burst wording is a supplied interpretation of a suspected source typo; not independently verified."
      ]
    },
    {
      "sequence": 3,
      "id": "fervor-sightly-burns-bright-as-new",
      "name": "Fervor Sightly Burns Bright as New",
      "descriptions": [
        "Finale DMG Multiplier +100%.",
        "Overdrive DMG Multiplier +40%.",
        "In Instant Response, casting a Heavy Attack (either form) inflicts Tune Rupture - Shifting or Fusion Burst on nearby targets, depending on her Resonance Mode.",
        "Between the Stars is replaced:",
        "Tune Rupture: when team Resonators inflict Tune Rupture - Shifting or deal Tune Rupture DMG, Aemeath gains +60% Crit. DMG, and Finale DMG is Amplified by 25%.",
        "Fusion Burst: when team Resonators inflict Fusion Burst, Aemeath gains +60% Crit. DMG, and Finale DMG is Amplified by 25%.",
        "It resets when a Resonator joins the team or she switches Resonance Mode."
      ],
      "replacesSkillId": "between-the-stars",
      "replacementDescriptions": [
        "Tune Rupture: when team Resonators inflict Tune Rupture - Shifting or deal Tune Rupture DMG, Aemeath gains +60% Crit. DMG, and Finale DMG is Amplified by 25%.",
        "Fusion Burst: when team Resonators inflict Fusion Burst, Aemeath gains +60% Crit. DMG, and Finale DMG is Amplified by 25%.",
        "It resets when a Resonator joins the team or she switches Resonance Mode."
      ]
    },
    {
      "sequence": 4,
      "id": "ethereal-waltz-on-binary-tides",
      "name": "Ethereal Waltz on Binary Tides",
      "descriptions": [
        "Casting an Intro Skill (both), Sync Strike, or Seraphic Duet gives all team Resonators +20% All-Attribute DMG Bonus for 30s."
      ]
    },
    {
      "sequence": 5,
      "id": "voyage-to-the-astral-shore",
      "name": "Voyage to the Astral Shore",
      "descriptions": [
        "When Aemeath directly defeats a target with her skills, Starflux resets to 100%.",
        "On fatal damage, she is knocked out and becomes a 2D Digital Ghost for 5s.",
        "During the state, the team gets a Shield equal to 360% of her ATK for 5s.",
        "On exit she revives with 100% Max HP and 30 Resonance Energy.",
        "It can trigger once every 10 min.",
        "Reviving ends the state and removes the Shield."
      ]
    },
    {
      "sequence": 6,
      "id": "a-zephyr-kissed-journey-to-you",
      "name": "A Zephyr-Kissed Journey to You",
      "descriptions": [
        "Targets take 40% more Resonance Liberation DMG from Aemeath.",
        "Tune Rupture: her Tune Rupture DMG can crit, with fixed 80% Crit. Rate and 275% Crit. DMG.",
        "Fusion Burst (in combat): Fusion Burst DMG on targets near the active Resonator can crit with the same fixed values.",
        "Rupturous Trail / Fusion Trail stacks inflicted through the Forte Circuit are doubled.",
        "In the matching mode and in combat, the max stack limit of Rupturous Trail / Fusion Trail on targets near the active Resonator is raised to 60. Seraphic Duet also inflicts 10 stacks on targets in range for 30s."
      ]
    }
  ]
} as const satisfies CharacterReference;
