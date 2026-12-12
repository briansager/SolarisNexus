const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const load = require('./helpers/loadSource.cjs')();

const scoring = load('scoring');
const { charactersData } = load('data');
const { roverVariants } = load('roverData');
const EchoCard = load('components/EchoCard').default;

const char = id => charactersData.find(row => row.id === id);
const near = (a, b, eps = 1e-6) => assert(Math.abs(a - b) < eps, `${a} != ${b}`);

test('double-crit Aemeath Echo with matching Main Stat and relevant 3rd-5th substats grades A / S / SSS (not B)', () => {
  const aemeath = char('aemeath');
  const profile = scoring.resolveCharacterScoringProfile(aemeath);

  // Aemeath roles: Main Damage Dealer, Resonance Liberation DMG (Fusion, ATK scaler)
  assert.equal(profile.archetype, 'dps');
  assert.equal(profile.scalingStat, 'ATK');
  assert.equal(profile.weights['Crit Rate'], 1.0);
  assert.equal(profile.weights['Crit DMG'], 1.0);
  assert.equal(profile.weights['ATK%'], 0.75);
  assert.equal(profile.weights['Resonance Liberation DMG Bonus'], 0.65);
  assert.equal(profile.weights['Energy Regen'], 0.55);
  assert.equal(profile.weights.ATK, 0.25);
  near(profile.denominator, 3.95);

  // Mid-roll double-crit + ATK% + Liberation DMG + 1 dead stat -> Grade A
  const gradeAEcho = {
    echoId: 'reminiscence-kronaclaw',
    cost: 3,
    setId: 'trailblazing-star',
    mainStat: 'Fusion DMG Bonus',
    mainStatValue: 30,
    subStats: [
      { type: 'Crit Rate', value: 7.5 },
      { type: 'Crit DMG', value: 15.0 },
      { type: 'ATK%', value: 8.6 },
      { type: 'Resonance Liberation DMG Bonus', value: 8.6 },
      { type: 'DEF%', value: 10.9 },
    ],
  };
  const resA = scoring.scoreEchoSubstats(gradeAEcho, aemeath);
  assert.equal(resA.status, 'complete');
  assert.equal(resA.mainStat.fit, 'optimal');
  assert.equal(resA.mainStatMultiplier, 1.0);
  assert.equal(scoring.getScoreTier(resA.score, resA.mainStat.fit).label, 'A');

  // Strong 5-liner double-crit + ATK% + Liberation DMG + ER -> Grade S
  const gradeSEcho = {
    echoId: 'sigillum',
    cost: 4,
    setId: 'trailblazing-star',
    mainStat: 'Crit DMG',
    mainStatValue: 44,
    subStats: [
      { type: 'Crit Rate', value: 8.1 },
      { type: 'Crit DMG', value: 16.2 },
      { type: 'ATK%', value: 8.6 },
      { type: 'Resonance Liberation DMG Bonus', value: 8.6 },
      { type: 'Energy Regen', value: 9.2 },
    ],
  };
  const resS = scoring.scoreEchoSubstats(gradeSEcho, aemeath);
  assert.equal(resS.mainStat.fit, 'optimal');
  assert.equal(scoring.getScoreTier(resS.score, resS.mainStat.fit).label, 'S');
  assert.deepEqual(JSON.parse(JSON.stringify(resS.contributingStats)), [
    'Crit Rate',
    'Crit DMG',
    'ATK%',
    'Resonance Liberation DMG Bonus',
    'Energy Regen',
  ]);

  // High-roll 5-liner double-crit + ATK% + Liberation DMG + ER -> Grade SSS
  const gradeSSSEcho = {
    echoId: 'iceglint-dancer',
    cost: 1,
    setId: 'trailblazing-star',
    mainStat: 'ATK%',
    mainStatValue: 18,
    subStats: [
      { type: 'Crit Rate', value: 9.3 },
      { type: 'Crit DMG', value: 18.6 },
      { type: 'ATK%', value: 10.1 },
      { type: 'Resonance Liberation DMG Bonus', value: 10.1 },
      { type: 'Energy Regen', value: 10.8 },
    ],
  };
  const resSSS = scoring.scoreEchoSubstats(gradeSSSEcho, aemeath);
  assert.equal(resSSS.mainStat.fit, 'optimal');
  assert.equal(scoring.getScoreTier(resSSS.score, resSSS.mainStat.fit).label, 'SSS');
});

test('Support and Healer Echo (Baizhi with Healing Bonus / ER / HP%) scores accurately without needing Crit', () => {
  const baizhi = char('baizhi');
  const profile = scoring.resolveCharacterScoringProfile(baizhi);

  assert.equal(profile.archetype, 'support-healer');
  assert.equal(profile.scalingStat, 'HP');
  assert.equal(profile.weights['Energy Regen'], 1.0);
  assert.equal(profile.weights['HP%'], 0.9);
  assert.equal(profile.weights.HP, 0.35);
  assert(profile.weights['Crit Rate'] >= 0.25 && profile.weights['Crit Rate'] <= 0.4);
  assert(profile.weights['Crit DMG'] >= 0.25 && profile.weights['Crit DMG'] <= 0.4);

  // Zero Crit substats, strong ER + HP% + Flat HP on Healing Bonus 4-Cost
  const healerEcho = {
    echoId: 'bell-borne-geochelone',
    cost: 4,
    setId: 'rejuvenating-glow',
    mainStat: 'Healing Bonus',
    mainStatValue: 26.4,
    subStats: [
      { type: 'Energy Regen', value: 10.8 },
      { type: 'HP%', value: 10.1 },
      { type: 'HP', value: 500 },
      { type: 'DEF%', value: 10.9 },
      { type: 'ATK%', value: 8.6 },
    ],
  };
  const res = scoring.scoreEchoSubstats(healerEcho, baizhi);
  assert.equal(res.status, 'complete');
  assert.equal(res.mainStat.fit, 'optimal');
  assert.equal(res.mainStatMultiplier, 1.0);
  assert.equal(scoring.getScoreTier(res.score, res.mainStat.fit).label, 'S');
  assert.deepEqual(JSON.parse(JSON.stringify(res.contributingStats)), ['Energy Regen', 'HP%', 'HP']);

  // Compare with a Crit-only Echo lacking ER and HP%: scores poorly for Baizhi
  const critOnlyEcho = {
    ...healerEcho,
    subStats: [
      { type: 'Crit Rate', value: 8.7 },
      { type: 'Crit DMG', value: 17.4 },
      { type: 'ATK%', value: 8.6 },
      { type: 'DEF%', value: 10.9 },
      { type: 'ATK', value: 40 },
    ],
  };
  const critRes = scoring.scoreEchoSubstats(critOnlyEcho, baizhi);
  assert(critRes.score < 30);
  assert.equal(scoring.getScoreTier(critRes.score, critRes.mainStat.fit).label, 'B');

  // 3-Cost ER / HP% = Optimal, matching Glacio DMG = Acceptable (0.8), off-element = Mismatch (0.45)
  assert.equal(scoring.evaluateMainStat({ cost: 3, mainStat: 'Energy Regen' }, profile).fit, 'optimal');
  assert.equal(scoring.evaluateMainStat({ cost: 3, mainStat: 'HP%' }, profile).fit, 'optimal');
  const glacio3 = scoring.evaluateMainStat({ cost: 3, mainStat: 'Glacio DMG Bonus' }, profile);
  assert.equal(glacio3.fit, 'acceptable');
  assert.equal(glacio3.multiplier, 0.8);
  assert.equal(scoring.evaluateMainStat({ cost: 3, mainStat: 'Fusion DMG Bonus' }, profile).fit, 'mismatch');

  // Shorekeeper allows Crit DMG as Optimal on 4-Cost, Mornye scales off DEF%
  const skProfile = scoring.resolveCharacterScoringProfile(char('shorekeeper'));
  assert.equal(scoring.evaluateMainStat({ cost: 4, mainStat: 'Crit DMG' }, skProfile).fit, 'optimal');
  assert.equal(scoring.evaluateMainStat({ cost: 4, mainStat: 'Healing Bonus' }, skProfile).fit, 'optimal');
  assert.equal(scoring.evaluateMainStat({ cost: 4, mainStat: 'Crit Rate' }, skProfile).fit, 'acceptable');

  const mornyeProfile = scoring.resolveCharacterScoringProfile(char('mornye'));
  assert.equal(mornyeProfile.scalingStat, 'DEF');
  assert.equal(mornyeProfile.archetype, 'support-healer');
  assert.equal(scoring.evaluateMainStat({ cost: 1, mainStat: 'DEF%' }, mornyeProfile).fit, 'optimal');
  assert.equal(scoring.evaluateMainStat({ cost: 1, mainStat: 'ATK%' }, mornyeProfile).fit, 'mismatch');
});

test('off-element and wrong-scaling Main Stat Echoes are penalized and cannot hit A / S / SSS', () => {
  const aemeath = char('aemeath'); // Fusion, ATK scaler, DPS
  const perfectSubstats = [
    { type: 'Crit Rate', value: 10.5 },
    { type: 'Crit DMG', value: 21.0 },
    { type: 'ATK%', value: 11.6 },
    { type: 'Resonance Liberation DMG Bonus', value: 11.6 },
    { type: 'Energy Regen', value: 12.4 },
  ];

  // Off-element 3-Cost (Glacio DMG on Fusion Aemeath)
  const offElement = scoring.scoreEchoSubstats(
    { echoId: 'twin-nova-collapsar-blade', cost: 3, setId: 'trailblazing-star', mainStat: 'Glacio DMG Bonus', mainStatValue: 30, subStats: perfectSubstats },
    aemeath,
  );
  assert.equal(offElement.mainStat.fit, 'mismatch');
  assert.equal(offElement.mainStatMultiplier, 0.45);
  near(offElement.substatScore, 100);
  near(offElement.score, 45);
  const offTier = scoring.getScoreTier(offElement.score, offElement.mainStat.fit);
  assert(!['SSS', 'S', 'A'].includes(offTier.label));

  // Wrong-scaling 1-Cost (HP% on ATK scaler Aemeath)
  const wrongScaling1 = scoring.scoreEchoSubstats(
    { echoId: 'iceglint-dancer', cost: 1, setId: 'trailblazing-star', mainStat: 'HP%', mainStatValue: 22.8, subStats: perfectSubstats },
    aemeath,
  );
  assert.equal(wrongScaling1.mainStat.fit, 'mismatch');
  assert.equal(wrongScaling1.mainStatMultiplier, 0.45);
  near(wrongScaling1.score, 45);

  // Wrong 4-Cost (Healing Bonus on DPS Aemeath)
  const wrong4 = scoring.scoreEchoSubstats(
    { echoId: 'sigillum', cost: 4, setId: 'trailblazing-star', mainStat: 'Healing Bonus', mainStatValue: 26.4, subStats: perfectSubstats },
    aemeath,
  );
  assert.equal(wrong4.mainStat.fit, 'mismatch');
  near(wrong4.score, 45);

  // Acceptable 3-Cost (ATK% on Aemeath = 0.85) and Acceptable 4-Cost (ATK% = 0.75)
  const acceptable3 = scoring.scoreEchoSubstats(
    { echoId: 'twin-nova-collapsar-blade', cost: 3, setId: 'trailblazing-star', mainStat: 'ATK%', mainStatValue: 30, subStats: perfectSubstats },
    aemeath,
  );
  assert.equal(acceptable3.mainStat.fit, 'acceptable');
  assert.equal(acceptable3.mainStatMultiplier, 0.85);
  near(acceptable3.score, 85);

  const acceptable4 = scoring.scoreEchoSubstats(
    { echoId: 'sigillum', cost: 4, setId: 'trailblazing-star', mainStat: 'ATK%', mainStatValue: 33, subStats: perfectSubstats },
    aemeath,
  );
  assert.equal(acceptable4.mainStat.fit, 'acceptable');
  assert.equal(acceptable4.mainStatMultiplier, 0.75);
  near(acceptable4.score, 75);
});

test('role derivation handles Outro amplification exclusions, DEF/HP DPS, hybrid kits, and Concerto Efficiency', () => {
  // Changli has Resonance Skill DMG + Resonance Liberation DMG Amplification (Outro buff, not personal Liberation role)
  const changli = scoring.resolveCharacterScoringProfile(char('changli'));
  assert.equal(changli.weights['Resonance Skill DMG Bonus'], 0.65);
  assert.equal(changli.weights['Resonance Liberation DMG Bonus'], undefined);

  // Sanhua has Concerto Efficiency -> bumped ER (0.8) and excludes Basic Attack DMG Amplification
  const sanhua = scoring.resolveCharacterScoringProfile(char('sanhua'));
  assert.equal(sanhua.weights['Energy Regen'], 0.8);
  assert.equal(sanhua.weights['Basic Attack DMG Bonus'], undefined);

  // Brant hybrid: Basic Attack DMG + high ER (0.85) + 3-Cost ER Optimal
  const brant = scoring.resolveCharacterScoringProfile(char('brant'));
  assert.equal(brant.archetype, 'dps');
  assert.equal(brant.weights['Energy Regen'], 0.85);
  assert.equal(brant.weights['Basic Attack DMG Bonus'], 0.65);
  assert.equal(scoring.evaluateMainStat({ cost: 3, mainStat: 'Energy Regen' }, brant).fit, 'optimal');

  // Cartethyia (HP DPS) and Yuanwu (DEF Sub-DPS)
  const cartethyia = scoring.resolveCharacterScoringProfile(char('cartethyia'));
  assert.equal(cartethyia.scalingStat, 'HP');
  assert.equal(cartethyia.weights['HP%'], 0.75);
  assert.equal(cartethyia.weights['Basic Attack DMG Bonus'], 0.65);
  assert.equal(scoring.evaluateMainStat({ cost: 1, mainStat: 'HP%' }, cartethyia).fit, 'optimal');
  assert.equal(scoring.evaluateMainStat({ cost: 1, mainStat: 'ATK%' }, cartethyia).fit, 'mismatch');

  const yuanwu = scoring.resolveCharacterScoringProfile(char('yuanwu'));
  assert.equal(yuanwu.scalingStat, 'DEF');
  assert.equal(yuanwu.weights['DEF%'], 0.75);
  assert.equal(scoring.evaluateMainStat({ cost: 1, mainStat: 'DEF%' }, yuanwu).fit, 'optimal');

  // Rover Electro: Concerto Efficiency + Resonance Skill DMG
  const roverElectro = scoring.resolveCharacterScoringProfile({
    ...char('rover-m'),
    ...roverVariants['rover-m'].Electro,
    element: 'Electro',
  });
  assert.equal(roverElectro.weights['Energy Regen'], 0.8);
  assert.equal(roverElectro.weights['Resonance Skill DMG Bonus'], 0.65);
  assert.equal(scoring.evaluateMainStat({ cost: 3, mainStat: 'Electro DMG Bonus' }, roverElectro).fit, 'optimal');
});

test('EchoCard UI renders concise Main Stat fit and contributing substats breakdown', () => {
  const aemeath = char('aemeath');
  const mismatchedCard = renderToStaticMarkup(React.createElement(EchoCard, {
    echo: {
      echoId: 'twin-nova-collapsar-blade',
      cost: 3,
      setId: 'trailblazing-star',
      mainStat: 'Glacio DMG Bonus',
      mainStatValue: 30,
      subStats: [
        { type: 'Crit Rate', value: 8.7 },
        { type: 'Crit DMG', value: 17.4 },
        { type: 'ATK%', value: 9.4 },
        { type: 'DEF', value: 50 },
        { type: 'HP', value: 430 },
      ],
    },
    index: 1,
    character: aemeath,
    onChange: () => {},
  }));

  assert(mismatchedCard.includes('Main: Mismatch'));
  assert(mismatchedCard.includes('Scored: CR, CD, ATK%'));
  assert(mismatchedCard.includes('Main Stat fit:'));
  assert(mismatchedCard.includes('data-contributing="true"'));
});
