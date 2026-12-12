const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const createLoader = require('./helpers/loadSource.cjs');

const load = createLoader();
const iconAssets = load('iconAssets');
const forteStats = load('utils/forteStats');
const buildScoring = load('utils/buildScoring');
const settings = load('buildSettings');
const storage = load('buildStorage');
const { charactersData } = load('data');
const SkillBar = load('components/SkillBar').default;

const plain = value => JSON.parse(JSON.stringify(value));

test('normalized Forte stat IDs resolve to official shortLabel and lower/upper percentages', () => {
  const expected = [
    ['crit-rate', 'Crit Rate', '+Crit Rate', 1.2, 2.8],
    ['crit-dmg', 'Crit. DMG', '+Crit DMG', 2.4, 5.6],
    ['def', 'DEF%', '+DEF', 2.28, 5.32],
    ['atk', 'ATK%', '+ATK', 1.8, 4.2],
    ['hp', 'HP%', '+HP', 1.8, 4.2],
    ['healing-bonus', 'Healing Bonus', '+Heal', 1.8, 4.2],
    ['energy-regen', 'Energy Regen', '+ER', 1.8, 4.2],
    ['fusion-dmg-bonus', 'Fusion DMG Bonus', '+Fusion DMG', 1.8, 4.2],
    ['aero-dmg-bonus', 'Aero DMG Bonus', '+Aero DMG', 1.8, 4.2],
    ['glacio-dmg-bonus', 'Glacio DMG Bonus', '+Glacio DMG', 1.8, 4.2],
    ['electro-dmg-bonus', 'Electro DMG Bonus', '+Electro DMG', 1.8, 4.2],
    ['spectro-dmg-bonus', 'Spectro DMG Bonus', '+Spectro DMG', 1.8, 4.2],
    ['havoc-dmg-bonus', 'Havoc DMG Bonus', '+Havoc DMG', 1.8, 4.2],
  ];

  for (const [id, alias, shortLabel, lowerValue, upperValue] of expected) {
    assert.equal(iconAssets.normalizeForteStatId(id), id);
    assert.equal(iconAssets.normalizeForteStatId(alias), id);
    const meta = forteStats.getForteStatBonusMeta(alias);
    assert(meta, `Expected metadata for ${id}`);
    assert.equal(meta.shortLabel, shortLabel);
    assert.equal(meta.lowerValue, lowerValue);
    assert.equal(meta.upperValue, upperValue);

    const lowerNode = forteStats.resolveForteStatNode({
      id: `${id}-lower`,
      category: 'Basic Attack',
      position: 'lower',
      kind: 'stat',
      statType: alias,
    });
    const upperNode = forteStats.resolveForteStatNode({
      id: `${id}-upper`,
      category: 'Basic Attack',
      position: 'upper',
      kind: 'stat',
      statType: alias,
    });
    assert.equal(lowerNode.value, lowerValue);
    assert.equal(upperNode.value, upperValue);
    assert.equal(lowerNode.shortLabel, shortLabel);
  }

  // Legacy suppliedSymbol fallback ('star' -> crit-rate, 'crossed-swords' -> atk)
  assert.equal(iconAssets.normalizeForteStatId('star'), 'crit-rate');
  assert.equal(iconAssets.normalizeForteStatId('crossed-swords'), 'atk');

  // Optional label/value override on a stat node
  const custom = forteStats.resolveForteStatNode({
    id: 'custom-node',
    category: 'Intro Skill',
    position: 'upper',
    kind: 'stat',
    statType: 'crit-rate',
    label: '+Custom CR',
    value: 3.5,
  });
  assert.equal(custom.shortLabel, '+Custom CR');
  assert.equal(custom.value, 3.5);
  assert.equal(custom.formattedValue, '+3.5%');

  // Official elemental PNG icons resolve via getForteStatIcon
  assert(iconAssets.getForteStatIcon('fusion-dmg-bonus'));
  assert(iconAssets.getForteStatIcon('Aero DMG Bonus'));
});

test('getActiveForteStatBonuses sums only toggled-on nodes and returns 0 when all off', () => {
  const mockReference = {
    nodes: [
      { id: 'ba-lower', category: 'Basic Attack', position: 'lower', kind: 'stat', statType: 'crit-rate' },
      { id: 'ba-upper', category: 'Basic Attack', position: 'upper', kind: 'stat', statType: 'crit-rate' },
      { id: 'rs-lower', category: 'Resonance Skill', position: 'lower', kind: 'stat', statType: 'atk' },
      { id: 'rs-upper', category: 'Resonance Skill', position: 'upper', kind: 'stat', statType: 'atk' },
      { id: 'fc-lower', category: 'Forte Circuit', position: 'lower', kind: 'inherent', skillId: 'inh-1' },
      { id: 'rl-lower', category: 'Resonance Liberation', position: 'lower', kind: 'stat', statType: 'def' },
      { id: 'rl-upper', category: 'Resonance Liberation', position: 'upper', kind: 'stat', statType: 'fusion-dmg-bonus' },
    ],
  };

  // All off / undefined -> strictly 0
  const allOff = forteStats.getActiveForteStatBonuses(mockReference, {});
  assert.equal(allOff.critRate, 0);
  assert.equal(allOff.critDmg, 0);
  assert.equal(allOff.atkPct, 0);
  assert.equal(allOff.hpPct, 0);
  assert.equal(allOff.defPct, 0);
  assert.equal(allOff.healingBonus, 0);
  assert.equal(allOff.energyRegen, 0);
  assert.equal(allOff.activeNodeCount, 0);
  assert.equal(allOff.totalNodeCount, 6);

  // Partial selection -> sums only enabled nodes
  const partial = forteStats.getActiveForteStatBonuses(mockReference, {
    'ba-lower': true,
    'ba-upper': false,
    'rs-upper': true,
    'rl-lower': true,
    'rl-upper': true,
  });
  assert.equal(partial.critRate, 1.2);
  assert.equal(partial.atkPct, 4.2);
  assert.equal(partial.defPct, 2.28);
  assert.equal(partial.elementDmgBonus.Fusion, 4.2);
  assert.equal(partial.activeNodeCount, 4);

  // Full Crit Rate + ATK branches enabled -> 1.2 + 2.8 = 4.0 CR, 1.8 + 4.2 = 6.0 ATK%
  const allCrAtk = forteStats.getActiveForteStatBonuses(mockReference, {
    'ba-lower': true,
    'ba-upper': true,
    'rs-lower': true,
    'rs-upper': true,
  });
  assert.equal(allCrAtk.critRate, 4);
  assert.equal(allCrAtk.atkPct, 6);
  assert.equal(allCrAtk.activeNodeCount, 4);
});

test('toggling Forte stat nodes updates estimated build stats and score without double-counting when off', () => {
  const aemeath = charactersData.find(c => c.id === 'aemeath');
  assert(aemeath && aemeath.reference);

  const statIds = forteStats.getForteStatNodeIds(aemeath.reference);
  assert.equal(statIds.length, 8);

  // Per-character toggle state & persistence through BuildLibrary normalization
  let state = settings.normalizeBuildSettings(undefined);
  state = settings.setAllForteStatNodes(state, 'aemeath', statIds, true);
  state = settings.toggleForteStatNode(state, 'aemeath', statIds[0], false);
  assert.equal(settings.getUnlockedForteNodes(state, 'aemeath')[statIds[0]], false);
  assert.equal(settings.getUnlockedForteNodes(state, 'aemeath')[statIds[1]], true);
  assert.deepEqual(plain(settings.getUnlockedForteNodes(state, 'baizhi')), {});

  const echoes = Array.from({ length: 5 }, () => ({
    echoId: 'sigillum',
    cost: 4,
    setId: 'trailblazing-star',
    mainStat: 'Crit Rate',
    mainStatValue: 22,
    subStats: [
      { type: 'Crit Rate', value: 7.5 },
      { type: 'Crit DMG', value: 15 },
      { type: 'ATK%', value: 8.6 },
      { type: 'Energy Regen', value: 8.4 },
      { type: 'Resonance Liberation DMG Bonus', value: 8.6 },
    ],
  }));
  const restored = storage.normalizeBuildLibrary(
    plain({
      version: 1,
      lastCharacterId: 'aemeath',
      roverElements: { 'rover-m': 'Aero', 'rover-f': 'Aero' },
      settings: state,
      builds: { aemeath: { echoes, selectedIndex: 0, weapon: { weaponId: 'everbright-polestar', rank: 1 } } },
    }),
  );
  assert(restored);
  assert.equal(settings.getUnlockedForteNodes(restored.settings, 'aemeath')[statIds[1]], true);

  // Compare estimated stats and score with all nodes OFF vs all nodes ON
  const allOffState = settings.setAllForteStatNodes(state, 'aemeath', statIds, false);
  const allOnState = settings.setAllForteStatNodes(state, 'aemeath', statIds, true);

  const statsOff = buildScoring.estimateFinalBuildStats(
    aemeath,
    echoes,
    'everbright-polestar',
    { characterLevel: 90, weaponLevel: 90 },
    settings.getUnlockedForteNodes(allOffState, 'aemeath'),
  );
  const statsDefault = buildScoring.estimateFinalBuildStats(
    aemeath,
    echoes,
    'everbright-polestar',
    { characterLevel: 90, weaponLevel: 90 },
  );
  assert.deepEqual(plain(statsOff), plain(statsDefault));

  const statsOn = buildScoring.estimateFinalBuildStats(
    aemeath,
    echoes,
    'everbright-polestar',
    { characterLevel: 90, weaponLevel: 90 },
    settings.getUnlockedForteNodes(allOnState, 'aemeath'),
  );
  // Aemeath has 4 star (Crit Rate: 2×1.2 + 2×2.8 = +8.0%) and 4 crossed-swords (ATK%: 2×1.8 + 2×4.2 = +12.0%)
  assert.equal(Math.round((statsOn.critRate - statsOff.critRate) * 10) / 10, 8.0);
  assert(statsOn.atk > statsOff.atk);

  // Explicit manual finalStats are never double-counted even if nodes are toggled on
  const manualScore = buildScoring.scoreCharacterBuild({
    character: aemeath,
    echoes,
    weaponId: 'everbright-polestar',
    finalStats: { critRate: 70, critDmg: 260, energyRegen: 125, atk: 2200 },
    unlockedForteNodes: settings.getUnlockedForteNodes(allOnState, 'aemeath'),
  });
  assert.equal(manualScore.pillars.stats.actual.critRate, 70);
  assert.equal(manualScore.pillars.stats.actual.atk, 2200);
});

test('SkillBar renders accessible toggle buttons, short labels, percentages, and All On / All Off controls', () => {
  const aemeath = charactersData.find(c => c.id === 'aemeath');
  const html = renderToStaticMarkup(
    React.createElement(SkillBar, {
      embedded: true,
      characterId: 'aemeath',
      characterName: 'Aemeath',
      weaponType: 'Sword',
      chainLevel: 0,
      reference: aemeath.reference,
      levels: settings.getSkillLevels(settings.normalizeBuildSettings(undefined), 'aemeath'),
      unlockedForteNodes: { 'basic-attack-upper': true },
      onLevelChange: () => {},
      onToggleForteNode: () => {},
      onToggleAllForteNodes: () => {},
    }),
  );

  assert(html.includes('aria-pressed="true"'));
  assert(html.includes('aria-pressed="false"'));
  assert(html.includes('+Crit Rate'));
  assert(html.includes('+2.8%'));
  assert(html.includes('+1.2%'));
  assert(html.includes('+ATK'));
  assert(html.includes('+4.2%'));
  assert(html.includes('All On'));
  assert(html.includes('All Off'));
  assert(html.includes('Stat nodes 1/8'));
});
