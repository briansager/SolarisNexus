const { test } = require('node:test');
const assert = require('node:assert/strict');
const load = require('./helpers/loadSource.cjs')();
const { recognizeChainIndicators, chainLevelFromStates } = load('chainCardRecognition');
const plain = value => JSON.parse(JSON.stringify(value));

// Artificial glyphs exercise evidence rules without embedding private build cards.
function indicators(states) {
  const width = 480, height = 80, data = new Uint8ClampedArray(width * height * 4);
  const centers = [40, 114, 194, 274, 354, 434];
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const index = centers.findIndex(cx => Math.abs(x - cx) <= 25);
    const dx = index < 0 ? 100 : Math.abs(x - centers[index]), dy = Math.abs(y - 40);
    const state = states[index];
    let rgb = [25, 20, 35];
    if (dx + dy < 25) rgb = [185, 170, 100];
    // Dark four-point cutout, versus a pale plus glyph with gold showing through.
    if (state === 'inactive' && ((dx <= 2 && dy <= 8) || (dy <= 2 && dx <= 8))) rgb = [25, 25, 25];
    if (state === 'active' && ((dx >= 4 && dx <= 6 && dy <= 9) || (dy >= 4 && dy <= 6 && dx <= 9))) rgb = [240, 235, 220];
    if (state === 'obscured' && dx <= 14 && dy <= 14) rgb = [25, 25, 25];
    if (state === 'white-block' && dx <= 14 && dy <= 14) rgb = [240, 240, 240];
    const offset = (y * width + x) * 4; data.set([...rgb, 255], offset);
  }
  return data;
}
const read = states => recognizeChainIndicators(indicators(states), 480, 80);

test('all 64 binary patterns require an active prefix; S0 is explicit, not missing', () => {
  for (let bits = 0; bits < 64; bits++) {
    const states = Array.from({ length: 6 }, (_, i) => bits & (1 << i) ? 'active' : 'inactive');
    const prefix = states.indexOf('inactive') === -1 ? 6 : states.indexOf('inactive');
    const expected = states.slice(prefix).every(s => s === 'inactive') ? prefix : undefined;
    assert.equal(chainLevelFromStates(states), expected, states.join(','));
    assert.equal(read(states).level, expected, 'visual ' + states.join(','));
  }
  assert.equal(chainLevelFromStates(Array(5).fill('inactive')), undefined);
  assert.equal(chainLevelFromStates(['unknown', ...Array(5).fill('inactive')]), undefined);
});

test('gold frames and fill alone establish neither active nodes nor S0', () => {
  const result = read(Array(6).fill('frame-only'));
  assert.equal(result.level, undefined);
  assert(result.nodes.every(n => n.goldSupport >= .8 && n.state === 'unknown'));
});

test('one obscured or implausibly white interior rejects a chain without changing other nodes', () => {
  for (const damage of ['obscured', 'white-block', 'frame-only']) {
    const states = ['active', 'active', damage, 'inactive', 'inactive', 'inactive'];
    const result = read(states);
    assert.equal(result.level, undefined);
    assert.equal(result.nodes[2].state, 'unknown');
    assert.equal(result.nodes[0].state, 'active');
    assert.equal(result.nodes[5].state, 'inactive');
  }
});

test('missing, transparent, shifted and uniform pixels cannot be read as inactive', () => {
  assert.equal(recognizeChainIndicators(new Uint8ClampedArray(1), 480, 80).level, undefined);
  assert.equal(recognizeChainIndicators(new Uint8ClampedArray(480 * 80 * 4), 480, 80).level, undefined);
  for (const color of [[0, 0, 0, 255], [185, 170, 100, 255], [255, 255, 255, 255]]) {
    const data = new Uint8ClampedArray(480 * 80 * 4); for (let i = 0; i < data.length; i += 4) data.set(color, i);
    assert.equal(recognizeChainIndicators(data, 480, 80).level, undefined);
  }
  const original = indicators(Array(6).fill('inactive')), shifted = new Uint8ClampedArray(original.length);
  shifted.set(original.subarray(0, original.length - 12 * 4), 12 * 4);
  assert.equal(recognizeChainIndicators(shifted, 480, 80).level, undefined);
});

test('recognized S0/S3/S6 apply atomically, reload and Undo with canonical character/form isolation', () => {
  const { emptyOfficialScan, applyOfficialScan } = load('officialBuildScan');
  const { planDirectImport } = load('directImport');
  const { normalizeBuildSettings, skillPresentation } = load('buildSettings');
  const history = load('buildHistory');
  const ids = ['aemeath', 'verina', 'rover-m-aero', 'rover-f-aero', 'rover-m-havoc'];
  const reference = load('aemeathReference').aemeathReference;
  const replacedId = reference.chain.find(n => n.sequence === 3).replacesSkillId;
  for (const [id, level] of [['aemeath', 0], ['verina', 3], ['rover-m-aero', 6]]) {
    const before = { version: 1, lastCharacterId: 'verina', roverElements: { 'rover-m': 'Aero', 'rover-f': 'Aero' },
      settings: normalizeBuildSettings({ chainLevels: Object.fromEntries(ids.map(key => [key, key === id ? 6 : 2])) }),
      builds: Object.fromEntries(ids.map(key => [key, { echoes: Array.from({ length: 5 }, () => ({ echoId: 'mourning-aix', cost: 4, setId: 'celestial-light', subStats: [] })), selectedIndex: 0, weapon: null }])) };
    const original = plain(before);
    const result = read(Array.from({ length: 6 }, (_, i) => i < level ? 'active' : 'inactive'));
    const scan = { ...emptyOfficialScan(), characterId: id, characterCandidates: [id], chainLevel: result.level };
    const plan = planDirectImport(scan, before);
    assert.equal(plan.usable, true); assert.equal(plan.requiresIdentity, false);
    const next = applyOfficialScan(before, plan.scan, []);
    assert.equal(next.settings.chainLevels[id], level);
    for (const other of ids.filter(key => key !== id)) {
      assert.equal(next.settings.chainLevels[other], 2);
      assert.deepEqual(plain(next.builds[other]), original.builds[other]);
    }
    const committed = history.commitBuildDocument(history.createBuildDocument(before), next, 'screenshot-import', id, before);
    const reloaded = history.normalizeBuildDocument(plain(committed));
    assert.equal(reloaded.library.settings.chainLevels[id], level);
    assert.equal(reloaded.history.at(-1).snapshot.chain, level);
    const undone = history.undoLatestImport(reloaded);
    assert.equal(undone.library.settings.chainLevels[id], 6);
    assert.deepEqual(plain(before), original);
    if (id === 'aemeath') {
      assert.equal(skillPresentation(reference, replacedId, 6).replacement.sequence, 3);
      assert.equal(skillPresentation(reference, replacedId, next.settings.chainLevels[id]).replacement, undefined);
      assert.equal(skillPresentation(reference, replacedId, undone.library.settings.chainLevels[id]).replacement.sequence, 3);
    }
  }
});

test('unknown chain preserves saved activation and ambiguous Rover still needs confirmation', () => {
  const { emptyOfficialScan, applyOfficialScan } = load('officialBuildScan');
  const { planDirectImport } = load('directImport');
  const { normalizeBuildSettings } = load('buildSettings');
  const before = { version: 1, lastCharacterId: 'aemeath', roverElements: {}, settings: normalizeBuildSettings({ chainLevels: { aemeath: 5 } }), builds: { aemeath: { echoes: [], selectedIndex: 0, weapon: null } } };
  const unknown = read(['active', 'inactive', 'active', 'inactive', 'inactive', 'inactive']).level;
  const scan = { ...emptyOfficialScan(), characterId: 'aemeath', characterCandidates: ['aemeath'], chainLevel: unknown, observed: { characterLevel: 90 } };
  const next = applyOfficialScan(before, planDirectImport(scan, before).scan, []);
  assert.equal(next.settings.chainLevels.aemeath, 5);
  const ambiguous = { ...scan, characterId: undefined, characterCandidates: ['rover-m-aero', 'rover-f-aero'], chainLevel: 6 };
  assert.equal(planDirectImport(ambiguous, before).requiresIdentity, true);
  assert.throws(() => applyOfficialScan(before, ambiguous, []), /character|form/i);
});
