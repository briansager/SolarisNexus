import type { CharacterReference } from './referenceTypes';

export const suisuiReference = {
  "provenance": {
    "source": "Wuthering Waves Fandom Wiki (Suisui/Combat)",
    "verification": "user-supplied",
    "unresolved": [
      "Intermediate skill levels (2–9) and exact Forte Stat-Bonus node statTypes/values are not published in Fandom Wiki tables; no values inferred."
    ]
  },
  "title": "Suisui, Host of Harmony",
  "roles": [
    "Support and Healer",
    "DMG Amplification",
    "Glacio Chafe"
  ],
  "recommendedWeaponId": "unspoken-rue",
  "checkpoints": [
    {
      "ascension": 0,
      "level": 1,
      "levelCap": 20,
      "baseHp": 1337,
      "baseAtk": 23,
      "baseDef": 90
    },
    {
      "ascension": 0,
      "level": 20,
      "levelCap": 20,
      "baseHp": 3476.2,
      "baseAtk": 59.8,
      "baseDef": 230.4
    },
    {
      "ascension": 1,
      "level": 20,
      "levelCap": 40,
      "baseHp": 4369.32,
      "baseAtk": 76.59,
      "baseDef": 288.9
    },
    {
      "ascension": 1,
      "level": 40,
      "levelCap": 40,
      "baseHp": 6621.49,
      "baseAtk": 115,
      "baseDef": 437.4
    },
    {
      "ascension": 2,
      "level": 40,
      "levelCap": 50,
      "baseHp": 7500.57,
      "baseAtk": 132.94,
      "baseDef": 495.9
    },
    {
      "ascension": 2,
      "level": 50,
      "levelCap": 50,
      "baseHp": 8637.02,
      "baseAtk": 152.03,
      "baseDef": 570.6
    },
    {
      "ascension": 3,
      "level": 50,
      "levelCap": 60,
      "baseHp": 9532.81,
      "baseAtk": 169.74,
      "baseDef": 628.2
    },
    {
      "ascension": 3,
      "level": 60,
      "levelCap": 60,
      "baseHp": 10655.89,
      "baseAtk": 189.06,
      "baseDef": 702
    },
    {
      "ascension": 4,
      "level": 60,
      "levelCap": 70,
      "baseHp": 11549.01,
      "baseAtk": 205.62,
      "baseDef": 760.77
    },
    {
      "ascension": 4,
      "level": 70,
      "levelCap": 70,
      "baseHp": 12677.17,
      "baseAtk": 226.09,
      "baseDef": 835.31
    },
    {
      "ascension": 5,
      "level": 70,
      "levelCap": 80,
      "baseHp": 13567.88,
      "baseAtk": 237.59,
      "baseDef": 893.67
    },
    {
      "ascension": 5,
      "level": 80,
      "levelCap": 80,
      "baseHp": 14693.63,
      "baseAtk": 256.83,
      "baseDef": 967.5
    },
    {
      "ascension": 6,
      "level": 80,
      "levelCap": 90,
      "baseHp": 15586.51,
      "baseAtk": 268.33,
      "baseDef": 1025.86
    },
    {
      "ascension": 6,
      "level": 90,
      "levelCap": 90,
      "baseHp": 16712.5,
      "baseAtk": 287.5,
      "baseDef": 1099.98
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
      "id": "unraveled-spring",
      "category": "Basic Attack",
      "name": "Unraveled Spring",
      "actions": [
        {
          "name": "Basic Attack - Zephyr Stance Stage 1 DMG",
          "level1": "31.76%",
          "level10": "63.15%"
        },
        {
          "name": "Basic Attack - Zephyr StanceStage 2 DMG",
          "level1": "30.68% + 30.68%",
          "level10": "61.00% + 61.00%"
        },
        {
          "name": "Basic Attack - Zephyr Stance Stage 3 DMG",
          "level1": "21.03% + 21.03% + 28.04%",
          "level10": "41.80% + 41.80% + 55.74%"
        },
        {
          "name": "Basic Attack - Zephyr Stance Stage 4 DMG",
          "level1": "40.00% + 8.00%*5",
          "level10": "79.53% + 15.91%*5"
        },
        {
          "name": "Mid-air Attack - Zephyr Stance DMG",
          "level1": "35.57%",
          "level10": "70.72%"
        },
        {
          "name": "Dodge Counter - Zephyr Stance DMG",
          "level1": "25.76% + 25.76% + 34.34%",
          "level10": "51.20% + 51.20% + 68.27%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "vernal-screen",
      "category": "Resonance Skill",
      "name": "Vernal Screen",
      "actions": [
        {
          "name": "Resonance Skill - Zephyr Stance DMG",
          "level1": "12.00%*6",
          "level10": "23.86%*6"
        },
        {
          "name": "Awakening Spring DMG",
          "level1": "14.40% HP",
          "level10": "28.63% HP"
        },
        {
          "name": "Resonance Skill - Drizzle Stance DMG",
          "level1": "6.00%*6 + 36.00%",
          "level10": "11.93%*6 + 71.58%"
        },
        {
          "name": "Enrichment Healing",
          "level1": "330 + 1.62% HP",
          "level10": "627 + 3.42% HP"
        }
      ],
      "descriptions": []
    },
    {
      "id": "song-of-thoroughfare",
      "category": "Resonance Liberation",
      "name": "Song of Thoroughfare",
      "actions": [
        {
          "name": "Healing per Plume Step",
          "level1": "550 + 2.71% HP",
          "level10": "1045 + 5.70% HP"
        }
      ],
      "descriptions": []
    },
    {
      "id": "lambent-gold",
      "category": "Forte Circuit",
      "name": "Lambent Gold",
      "actions": [
        {
          "name": "Basic Attack - Drizzle Stance Stage 1 DMG",
          "level1": "9.84%*2 + 9.84%*2",
          "level10": "19.57%*2 + 19.57%*2"
        },
        {
          "name": "Basic Attack - Drizzle Stance Stage 2 DMG",
          "level1": "16.00% + 8.00%*2 + 8.00%*2 + 16.00% + 16.00%",
          "level10": "31.81% + 15.91%*2 + 15.91%*2 + 31.81% + 31.81%"
        },
        {
          "name": "Basic Attack - Drizzle Stance Stage 3 DMG",
          "level1": "6.92%*3 + 6.92%*3 + 6.92%*3 + 6.92%*3",
          "level10": "13.76%*3 + 13.76%*3 + 13.76%*3 + 13.76%*3"
        },
        {
          "name": "Basic Attack - Drizzle Stance Stage 4 DMG",
          "level1": "80.00%",
          "level10": "159.05%"
        },
        {
          "name": "Heavy Attack - Drizzle Stance",
          "level1": "6.00%*10 + 60.00%",
          "level10": "11.93%*10 + 119.29%"
        },
        {
          "name": "Illuminating Dew DMG",
          "level1": "52.80%",
          "level10": "104.98%"
        },
        {
          "name": "Swallow's Cut DMG",
          "level1": "54.15%",
          "level10": "107.65%"
        }
      ],
      "descriptions": []
    },
    {
      "id": "sky-over-water",
      "category": "Inherent Skill",
      "name": "Sky Over Water",
      "actions": [],
      "descriptions": []
    },
    {
      "id": "glimmering-gold",
      "category": "Inherent Skill",
      "name": "Glimmering Gold",
      "actions": [],
      "descriptions": []
    },
    {
      "id": "tinkling-jade",
      "category": "Intro Skill",
      "name": "Tinkling Jade",
      "actions": [
        {
          "name": "Skill DMG",
          "level1": "14.40% HP",
          "level10": "28.63% HP"
        }
      ],
      "descriptions": []
    },
    {
      "id": "rippling-water",
      "category": "Outro Skill",
      "name": "Rippling Water",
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
      "skillId": "sky-over-water"
    },
    {
      "id": "forte-circuit-lower",
      "category": "Forte Circuit",
      "position": "lower",
      "kind": "inherent",
      "skillId": "glimmering-gold"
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
      "id": "mountains-washed-into-paintings",
      "name": "Mountains Washed Into Paintings",
      "descriptions": [
        "Resonators with Undulating MistUndulating MistLasts for 14s. If at least 600 point of Floral Epistle is consumed by Outro Skill - Rippling Waters, when Suisui performs the first Plume Step, all nearby active Resonators in the team within the Ceaseless Landscape gain the following effects for the duration of this Roaming Transcendent: - When they cast Outro Skill, Suisui grants the incoming Resonator Undulating Mist. After Resonators with Undulating Mist consume Negative Status or Electro Rage stacks on the target, they gain an ATK increase: For every 0.12% of Suisui's Energy Regen over 200%, the Resonator's ATK is increased by 0.1% for 6s, up to 50%. Undulating Mist ends when the Resonator is switched off the field. When Undulating Mist is removed, the ATK increase effect is also removed. also gain ATK increase after inflicting Negative StatusNegative StatusIncludes Spectro Frazzle, Havoc Bane, Fusion Burst, Glacio Chafe, Electro Flare and Aero Erosion. or dealing Negative Status DMGNegative Status DMGIncludes Spectro Frazzle DMG, Havoc Bane DMG, Fusion Burst DMG, Glacio Chafe DMG, Electro Flare DMG, and Aero Erosion DMG.. The duration of Reflecting ShadowReflecting ShadowSuisui grants Reflecting Shadows to all nearby Resonators in the team upon casting Outro Skill - Rippling Waters or when in Roaming Transcendent, increasing their resistance to interruption and granting extra bonuses of Roaming Transcendent. obtained through the third Plume StepPlume StepWhen in Roaming Transcendent, Suisui periodically performs Plume Step based on the Floral Epistle consumed from casting Outro Skill - Rippling Waters. Performing Plume Step grants Reflecting Shadows to all nearby Resonators in the team for 6s, inflicts 1 stack of Glacio Chafe on all enemies within the Ceaseless Landscape, and heals the nearby active Resonators in the team within the Ceaseless Landscape. is extended by 100%. Basic Attack - Drizzle Stance, Heavy Attack - Drizzle Stance, Plunging Attack - Illuminating Dew and Plunging Attack - Swallow's Cut are immune to interruption."
      ]
    },
    {
      "sequence": 2,
      "id": "clouds-pour-like-molten-gold",
      "name": "Clouds Pour Like Molten Gold",
      "descriptions": [
        "All nearby Resonators in the team within the Ceaseless Landscape have their Crit. DMG increased by 50% for 30s after performing the following actions: - Inflicting Spectro FrazzleSpectro Frazzle- While Spectro Frazzle lasts, it deals periodic Spectro DMG to the target. The target loses 1 stack of the effect with each instance of damage. - The DMG of Spectro Frazzle scales with its stacks., Fusion BurstFusion Burst- When Fusion Burst is stacked to its max, all stacks will be removed to trigger an explosion, dealing Fusion DMG to the target and nearby enemies. - Fusion Burst stacks up to 10 times by default. The higher the stacks, the more DMG dealt., Glacio ChafeGlacio Chafe- Glacio Chafe deals Glacio DMG when being inflicted on the target. - Each stack of Glacio Chafe reduces the target's movement speed. - When Glacio Chafe is stacked to its max, the target will be frozen, and all stacks of Glacio Chafe will be removed. Struggle to accelerate your recovery from the frozen state. - Glacio Chafe stacks up to 10 times by default. The higher the stacks, the more DMG dealt, and the longer the frozen duration., Aero ErosionAero Erosion- While Aero Erosion lasts, it deals periodic Aero DMG to the target. - The DMG of Aero Erosion scales with its stacks., and Electro FlareElectro Flare- While Electro Flare lasts, it deals periodic Electro DMG to the target. The target loses half of the effect stacks with each instance of damage. - At maximum stacks of Electro Flare, any new stack inflicted becomes stackable Electro Rage. - Electro Rage increases the DMG dealt by the next Electro Flare trigger. This effect is removed once triggered. - Electro Flare and Electro Rage stack up to 10 times by default. The higher the stacks, the more DMG dealt., or dealing the corresponding Negative Status DMG. - Consuming Havoc BaneHavoc Bane- While Havoc Bane lasts, the DEF of the inflicted target is reduced. - Havoc Bane stacks up to 3 times by default. Each stack reduces the target's DEF by 2%. stacks on the target. When the active Resonator is not in the Ceaseless Landscape, this Crit. DMG bonus effect is disabled."
      ]
    },
    {
      "sequence": 3,
      "id": "sparse-curtains-invite-evening-glow",
      "name": "Sparse Curtains Invite Evening Glow",
      "descriptions": [
        "Press Normal Attack shortly after casting Resonance Skill - Drizzle Stance to cast Basic Attack - Drizzle Stance Stage 4. Casting Resonance Skill - Drizzle Stance grants Kingfisher. Switching to another Resonator ends this effect. Casting Basic Attack - Drizzle Stance Stage 4 consumes Kingfisher to restore 20 points of Concerto Energy and 350 points of Floral EpistleFloral EpistleMax 600 points. When in Drizzle Stance: - Basic Attack - Drizzle Stance and Heavy Attack - Drizzle Stance restore Floral Epistle on hit. - Casting Resonance Skill - Drizzle Stance restores 100 points of Floral Epistle when Suisui is the active Resonator in the team. - Triggering a successful Dodge while casting Dodge - Parting Mist restores 102 points of Floral Epistle. Both entering and exiting Drizzle Stance clear all the Floral Epistle.. Kingfisher can be consumed up to once every 25s."
      ]
    },
    {
      "sequence": 4,
      "id": "autumn-mountains-in-choir-sing",
      "name": "Autumn Mountains in Choir Sing",
      "descriptions": [
        "Healing provided by EnrichmentEnrichmentCasting Resonance Skill - Awakening Spring and Intro Skill - Tinkling Jade grants all nearby Resonators in the team 1 stack of Enrichment. This effect can be triggered once every 25s. Incoming Resonators receive healing from Suisui at the cost of Enrichment. and Spring's BirthSpring's BirthAfter unlocking Inherent Skill - Sky Over Water, consuming Enrichment grants the Resonator 10 stacks of Spring's Birth, up to 10 stacks. When the Resonator with Spring's Birth is not at full HP, restore their HP by 62 + 0.34% of Suisui's Max HP at the cost of 1 stack of Spring's Birth every 2s. are increased by 50%."
      ]
    },
    {
      "sequence": 5,
      "id": "i-long-to-ride-the-eastern-wind",
      "name": "I Long To Ride The Eastern Wind",
      "descriptions": [
        "The DMG Multipliers of Basic Attack - Drizzle Stance and Heavy Attack - Drizzle Stance are increased by 100%."
      ]
    },
    {
      "sequence": 6,
      "id": "staying-true-to-this-splendid-realm",
      "name": "Staying True To This Splendid Realm",
      "descriptions": [
        "The Crit. DMG of Intro Skill - Tinkling Jade and Resonance Skill - Awakening Spring is increased by 500%."
      ]
    }
  ]
} as const satisfies CharacterReference;
