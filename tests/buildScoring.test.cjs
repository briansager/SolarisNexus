const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const load = require('./helpers/loadSource.cjs')();

const scoring = load('scoring');
const iconAssets = load('iconAssets');
const buildScoring = load('utils/buildScoring');
const BuildScoreSummary = load('components/BuildScoreSummary').default;
const { charactersData } = load('data');

const char = id => charactersData.find(row => row.id === id);
const near = (a, b, eps = 0.15) => assert(Math.abs(a - b) <= eps, `${a} != ${b}`);

const strongAemeathEchoes = () => [
  {
    echoId: 'sigillum',
    cost: 4,
    setId: 'trailblazing-star',
    mainStat: 'Crit DMG',
    mainStatValue: 44,
    subStats: [
      { type: 'Crit Rate', value: 8.7 },
      { type: 'Crit DMG', value: 17.4 },
      { type: 'ATK%', value: 9.4 },
      { type: 'Resonance Liberation DMG Bonus', value: 9.4 },
      { type: 'Energy Regen', value: 10.0 },
    ],
  },
  {
    echoId: 'twin-nova-collapsar-blade',
    cost: 3,
    setId: 'trailblazing-star',
    mainStat: 'Fusion DMG Bonus',
    mainStatValue: 30,
    subStats: [
      { type: 'Crit Rate', value: 8.1 },
      { type: 'Crit DMG', value: 16.2 },
      { type: 'ATK%', value: 8.6 },
      { type: 'Resonance Liberation DMG Bonus', value: 9.4 },
      { type: 'Energy Regen', value: 9.2 },
    ],
  },
  {
    echoId: 'reminiscence-kronaclaw',
    cost: 3,
    setId: 'trailblazing-star',
    mainStat: 'Fusion DMG Bonus',
    mainStatValue: 30,
    subStats: [
      { type: 'Crit Rate', value: 8.7 },
      { type: 'Crit DMG', value: 17.4 },
      { type: 'ATK%', value: 9.4 },
      { type: 'Resonance Liberation DMG Bonus', value: 8.6 },
      { type: 'Energy Regen', value: 10.0 },
    ],
  },
  {
    echoId: 'iceglint-dancer',
    cost: 1,
    setId: 'trailblazing-star',
    mainStat: 'ATK%',
    mainStatValue: 18,
    subStats: [
      { type: 'Crit Rate', value: 9.3 },
      { type: 'Crit DMG', value: 18.6 },
      { type: 'ATK%', value: 10.1 },
      { type: 'Resonance Liberation DMG Bonus', value: 9.4 },
      { type: 'Energy Regen', value: 10.0 },
    ],
  },
  {
    echoId: 'geospider-s4',
    cost: 1,
    setId: 'trailblazing-star',
    mainStat: 'ATK%',
    mainStatValue: 18,
    subStats: [
      { type: 'Crit Rate', value: 8.7 },
      { type: 'Crit DMG', value: 17.4 },
      { type: 'ATK%', value: 9.4 },
      { type: 'Resonance Liberation DMG Bonus', value: 10.1 },
      { type: 'Energy Regen', value: 9.2 },
    ],
  },
];

test('complete endgame DPS build (BiS weapon, optimal Sonata, 5 strong Echoes, met stat targets) grades SS/SSS with zero bottlenecks', () => {
  const aemeath = char('aemeath');
  const result = buildScoring.scoreCharacterBuild({
    character: aemeath,
    echoes: strongAemeathEchoes(),
    weaponId: 'everbright-polestar',
    finalStats: { critRate: 74, critDmg: 272, energyRegen: 124, atk: 2260 },
  });

  assert.equal(result.available, true);
  assert.equal(result.pillars.sonata.score, 100);
  assert.equal(result.pillars.sonata.tier, 'optimal');
  assert.equal(result.pillars.weapon.score, 100);
  assert.equal(result.pillars.weapon.tier, 'optimal');
  assert.equal(result.pillars.stats.score, 100);
  assert(result.pillars.echoes.score >= 78);
  assert(result.totalScore >= 88);
  assert.equal(result.grade, 'SSS');
  assert.equal(result.bottlenecks.length, 0);

  // Also verify UI renders overall score, grade icon, 4 pillars, and omits bottlenecks when empty
  const html = renderToStaticMarkup(
    React.createElement(BuildScoreSummary, { characterName: aemeath.name, buildScore: result }),
  );
  assert(html.includes('Character Build Score'));
  assert(html.includes('Grade SSS'));
  assert(html.includes('Echoes'));
  assert(html.includes('Stats'));
  assert(html.includes('Sonata'));
  assert(html.includes('Weapon'));
  assert(!html.includes('Bottlenecks to fix'));
});

test('incomplete loadout (3/5 Echoes) divides Echo pillar by 5 and 5/5 loadout with Cost < 12 applies 0.95 penalty', () => {
  const aemeath = char('aemeath');
  const full = strongAemeathEchoes();

  // Only 3 of 5 slots filled
  const partial3 = buildScoring.scoreCharacterBuild({
    character: aemeath,
    echoes: full.slice(0, 3),
    weaponId: 'everbright-polestar',
    finalStats: { critRate: 70, critDmg: 260, energyRegen: 120, atk: 2200 },
  });
  const sumFirst3 = partial3.pillars.echoes.slotScores.slice(0, 3).reduce((a, b) => a + b, 0);
  near(partial3.pillars.echoes.score, sumFirst3 / 5);
  assert.equal(partial3.pillars.echoes.equippedCount, 3);
  assert.equal(partial3.pillars.echoes.costPenaltyApplied, false);
  assert(partial3.bottlenecks.some(b => /Only 3\/5 Echoes equipped/i.test(b)));

  // All 5 slots filled, but total cost = 10 (< 12) -> 0.95 multiplier on Echoes pillar
  const lowCostEchoes = full.map((e, i) => (i < 2 ? { ...e, cost: 3, mainStat: 'Fusion DMG Bonus' } : { ...e, cost: 1, mainStat: 'ATK%' }));
  const lowCost = buildScoring.scoreCharacterBuild({
    character: aemeath,
    echoes: lowCostEchoes,
    weaponId: 'everbright-polestar',
    finalStats: { critRate: 70, critDmg: 260, energyRegen: 120, atk: 2200 },
  });
  assert.equal(lowCost.pillars.echoes.equippedCount, 5);
  assert.equal(lowCost.pillars.echoes.totalCost, 9);
  assert.equal(lowCost.pillars.echoes.costPenaltyApplied, true);
  near(lowCost.pillars.echoes.score, lowCost.pillars.echoes.rawAverage * 0.95);
  assert(lowCost.bottlenecks.some(b => /Total Echo Cost is below 12/i.test(b)));
});

test('overcapped Energy Regen is clamped at 1.0 and cannot inflate the Stat pillar', () => {
  const aemeath = char('aemeath');
  const echoes = strongAemeathEchoes();

  const atTargetER = buildScoring.scoreCharacterBuild({
    character: aemeath,
    echoes,
    weaponId: 'everbright-polestar',
    finalStats: { critRate: 60, critDmg: 220, energyRegen: 120, atk: 1900 },
  });
  const overcappedER = buildScoring.scoreCharacterBuild({
    character: aemeath,
    echoes,
    weaponId: 'everbright-polestar',
    finalStats: { critRate: 60, critDmg: 220, energyRegen: 260, atk: 1900 },
  });

  const erItem = overcappedER.pillars.stats.items.find(i => i.key === 'energyRegen');
  assert.equal(erItem.clampedRatio, 1.0);
  assert.equal(overcappedER.pillars.stats.score, atTargetER.pillars.stats.score);

  // Crit/ATK overflow up to 1.10 can cover slight gaps, while overall Stat pillar clamps at 100
  const megaStats = buildScoring.scoreCharacterBuild({
    character: aemeath,
    echoes,
    weaponId: 'everbright-polestar',
    finalStats: { critRate: 100, critDmg: 350, energyRegen: 200, atk: 3500 },
  });
  assert.equal(megaStats.pillars.stats.score, 100);
  const crItem = megaStats.pillars.stats.items.find(i => i.key === 'critRate');
  near(crItem.clampedRatio, 1.1, 1e-6);
});

test('Support and Healer build (Baizhi) scores accurately without Crit targets', () => {
  const baizhi = char('baizhi');
  const targets = buildScoring.getEndgameStatTargets(baizhi);
  assert.equal(targets.critRate, undefined);
  assert.equal(targets.critDmg, undefined);
  assert.equal(targets.primaryStat, 'HP');
  assert(targets.energyRegen >= 140 && targets.energyRegen <= 150);

  const healerSubstats = [
    { type: 'Energy Regen', value: 11.6 },
    { type: 'HP%', value: 10.9 },
    { type: 'HP', value: 540 },
    { type: 'DEF%', value: 10.9 },
    { type: 'DEF', value: 50 },
  ];
  const baizhiEchoes = [
    { echoId: 'bell-borne-geochelone', cost: 4, setId: 'rejuvenating-glow', mainStat: 'Healing Bonus', mainStatValue: 26.4, subStats: healerSubstats },
    { echoId: 'rocksteady-guardian', cost: 3, setId: 'rejuvenating-glow', mainStat: 'Energy Regen', mainStatValue: 32, subStats: healerSubstats },
    { echoId: 'chasm-guardian', cost: 3, setId: 'rejuvenating-glow', mainStat: 'Energy Regen', mainStatValue: 32, subStats: healerSubstats },
    { echoId: 'whiff-whaff', cost: 1, setId: 'rejuvenating-glow', mainStat: 'HP%', mainStatValue: 22.8, subStats: healerSubstats },
    { echoId: 'cruisewing', cost: 1, setId: 'rejuvenating-glow', mainStat: 'HP%', mainStatValue: 22.8, subStats: healerSubstats },
  ];

  const result = buildScoring.scoreCharacterBuild({
    character: baizhi,
    echoes: baizhiEchoes,
    weaponId: 'variation',
    finalStats: { critRate: 5, critDmg: 150, energyRegen: 155, hp: 33000 },
  });

  assert.equal(result.pillars.stats.items.length, 2);
  assert.equal(result.pillars.stats.score, 100);
  assert.equal(result.pillars.sonata.score, 100);
  assert.equal(result.pillars.weapon.score, 100); // Variation is Baizhi's recommendedWeaponId
  assert(result.totalScore >= 80);
  assert(['SS', 'SSS'].includes(result.grade));
  assert.equal(result.bottlenecks.length, 0);

  const altWeapon = buildScoring.scoreCharacterBuild({
    character: baizhi,
    echoes: baizhiEchoes,
    weaponId: 'call-of-the-abyss',
    finalStats: { critRate: 5, critDmg: 150, energyRegen: 155, hp: 33000 },
  });
  assert.equal(altWeapon.pillars.weapon.score, 85); // Strong 4-star ER support alternative
});

test('bottlenecks fire for missing ER, broken/wrong-element Sonata, and mismatched weapon; B is the lowest possible grade (no C or D)', () => {
  const aemeath = char('aemeath');
  const brokenEchoes = [
    {
      echoId: 'mourning-aix',
      cost: 4,
      setId: 'freezing-frost', // wrong element (Glacio on Fusion Aemeath)
      mainStat: 'Healing Bonus',
      subStats: [{ type: 'DEF', value: 40 }, { type: 'HP', value: 320 }, { type: 'DEF%', value: 8.1 }, { type: 'HP%', value: 6.4 }, { type: 'ATK', value: 30 }],
    },
    {
      echoId: 'cyan-feathered-heron',
      cost: 3,
      setId: 'freezing-frost',
      mainStat: 'Glacio DMG Bonus',
      subStats: [{ type: 'DEF', value: 40 }, { type: 'HP', value: 320 }, { type: 'DEF%', value: 8.1 }, { type: 'HP%', value: 6.4 }, { type: 'ATK', value: 30 }],
    },
  ];

  const result = buildScoring.scoreCharacterBuild({
    character: aemeath,
    echoes: brokenEchoes,
    weaponId: 'guardian-sword', // 3-star HP sword mismatch on ATK Fusion DPS
    finalStats: { critRate: 32, critDmg: 165, energyRegen: 105, atk: 1400 },
  });

  assert.equal(result.pillars.sonata.tier, 'none');
  assert.equal(result.pillars.sonata.score, 0);
  assert.equal(result.pillars.weapon.tier, 'mismatch');
  assert.equal(result.pillars.weapon.score, 30);
  assert(result.totalScore < 40);
  // Floor is strictly B (never C or D)
  assert.equal(result.grade, 'B');
  assert.equal(scoring.getBuildGradeTier(0).label, 'B');
  assert.equal(scoring.getBuildGradeTier(59.9).label, 'B');
  assert.equal(scoring.getBuildGradeTier(60).label, 'A');
  assert.equal(scoring.getBuildGradeTier(71).label, 'S');
  assert.equal(scoring.getBuildGradeTier(80).label, 'SS');
  assert.equal(scoring.getBuildGradeTier(88).label, 'SSS');

  // Verify actionable bottlenecks
  assert(result.bottlenecks.some(b => /Only 2\/5 Echoes equipped/i.test(b)));
  assert(result.bottlenecks.some(b => /Energy Regen is below target/i.test(b)));
  assert(result.bottlenecks.some(b => /attribute|Sonata/i.test(b)));
  assert(result.bottlenecks.some(b => /Guardian Sword/i.test(b)));

  // Verify iconAssets maps only SSS, SS, S, A, B, and Unavailable (no C or D)
  assert.deepEqual(Object.keys(iconAssets.scoreGradeIconPaths).sort(), ['A', 'B', 'S', 'SS', 'SSS', 'Unavailable']);
  for (const grade of ['SSS', 'SS', 'S', 'A', 'B', 'Unavailable']) {
    assert(typeof iconAssets.getScoreGradeIcon(grade) === 'string' && iconAssets.getScoreGradeIcon(grade).length > 0, grade);
  }

  // Verify BuildScoreSummary renders bottlenecks when present
  const html = renderToStaticMarkup(
    React.createElement(BuildScoreSummary, { characterName: aemeath.name, buildScore: result }),
  );
  assert(html.includes('Bottlenecks to fix'));
  assert(html.includes('Energy Regen is below target'));
  assert(html.includes('Grade B'));
});
