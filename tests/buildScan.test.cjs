const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const cache = new Map();
function load(name) {
  if (cache.has(name)) return cache.get(name);
  const exports = {};
  cache.set(name, exports);
  const source = fs.readFileSync(path.join(root, 'src', `${name}.ts`), 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(code, { exports, require: request => load(request.replace('./', '')) });
  return exports;
}
const { parseEchoLines, getScanColumns, hasRecognizedFields, applyScanResult, validScanPatches } = load('buildScan');
const plain = value => JSON.parse(JSON.stringify(value));
const current = () => [
  { echoId: 'mourning-aix', cost: 4, setId: 'celestial-light', mainStat: 'Crit Rate', flatAtk: 150,
    subStats: [{ type: 'Crit Rate', value: 6.3 }, { type: 'ATK%', value: 9 }, { type: 'HP%', value: 7 }, { type: 'Energy Regen', value: 8 }, { type: 'Crit DMG', value: 12.6 }] },
  { echoId: 'abyssal-mercator', cost: 3, setId: 'eternal-radiance', mainStat: 'Spectro DMG Bonus', flatAtk: 100, subStats: [] },
];

test('capitalized multiword labels remain intact instead of splitting into letter fragments', () => {
  const result = parseEchoLines(['Crit DMG 44.0%', 'ATK 150', 'Crit Rate 10.5%', 'ATK% 9.0%'], 0, 4);
  assert.deepEqual(plain(result), { index: 0, mainStat: 'Crit DMG', flatAtk: 150, subStats: [{ type: 'Crit Rate', value: 10.5 }, { type: 'ATK%', value: 9 }] });
});
test('empty or unrelated text does not invent IDs, main stats, ATK, or zero-filled substats', () => {
  for (const lines of [[], ['garbage', 'Level 90', 'ATK'], ['12345', 'UID 12345']]) {
    const patch = parseEchoLines(lines, 0, 4);
    assert.equal(hasRecognizedFields(patch), false);
    assert.deepEqual(plain(patch), { index: 0 });
  }
});
test('zeroes, decimal values and decimal commas survive parsing and application', () => {
  const patch = parseEchoLines(['Crit DMG 0%', 'ATK 0', 'Crit Rate 0.0%', 'ATK% 10,5%'], 0, 4);
  const next = applyScanResult(current(), { echoes: [patch] });
  assert.equal(next[0].flatAtk, 0);
  assert.equal(next[0].subStats.find(stat => stat.type === 'Crit Rate').value, 0);
  assert.equal(next[0].subStats.find(stat => stat.type === 'ATK%').value, 10.5);
});
test('cost-1 ATK substat is not treated as base ATK', () => {
  const patch = parseEchoLines(['HP 2280', 'ATK 40'], 3, 1);
  assert.equal(patch.flatAtk, undefined);
  assert.deepEqual(plain(patch.subStats), [{ type: 'ATK', value: 40 }]);
});
test('spatial grouping preserves row labels, numeric values and slot indexes', () => {
  const word = (text, x, y) => ({ text, bbox: { x0: x, x1: x + 12, y0: y, y1: y + 10 } });
  const columns = getScanColumns([word('44.0%', 45, 0), word('DMG', 20, 0), word('Crit', 0, 0), word('ATK', 0, 20), word('0', 45, 20), word('HP', 205, 0), word('2280', 240, 0)], 500);
  assert.deepEqual(plain(columns[0]), ['Crit DMG 44.0%', 'ATK 0']);
  assert.deepEqual(plain(columns[2]), ['HP 2280']);
});
test('empty and invalid patches leave the current build untouched', () => {
  const before = current();
  assert.equal(applyScanResult(before, { echoes: [] }), before);
  assert.equal(applyScanResult(before, { echoes: [{ index: 0, echoId: 'invented', flatAtk: NaN }] }), before);
  assert.equal(validScanPatches({ echoes: [{ index: -1, mainStat: 'Crit DMG' }] }).length, 0);
});
test('partial updates preserve unrelated slots, manual fields and compatible Sonata selections', () => {
  const before = current();
  const snapshot = plain(before);
  const next = applyScanResult(before, { echoes: [{ index: 0, subStats: [{ type: 'Crit Rate', value: 10.5 }] }] });
  assert.equal(next[0].subStats[0].value, 10.5);
  assert.equal(next[0].setId, 'celestial-light');
  assert.equal(next[0].mainStat, 'Crit Rate');
  assert.equal(next[0].flatAtk, 150);
  assert.deepEqual(plain(next[0].subStats.slice(1)), snapshot[0].subStats.slice(1));
  assert.equal(next[1], before[1]);
  assert.deepEqual(plain(before), snapshot);
});
test('a matched Echo uses canonical database cost and clears an incompatible Sonata instead of guessing', () => {
  const next = applyScanResult(current(), { echoes: [{ index: 0, echoId: 'crownless' }] });
  assert.equal(next[0].echoId, 'crownless');
  assert.equal(next[0].iconId, 'crownless');
  assert.equal(next[0].cost, 4);
  assert.equal(next[0].setId, '');
});
test('full substat recognition replaces five rows without fabricated padding', () => {
  const stats = ['Crit Rate', 'Crit DMG', 'ATK%', 'Energy Regen', 'HP%'].map((type, i) => ({ type, value: i + 0.5 }));
  const next = applyScanResult(current(), { echoes: [{ index: 0, subStats: stats }] });
  assert.deepEqual(plain(next[0].subStats), stats);
});

test('an icon alone cannot introduce an incompatible required main stat or guessed defaults', () => {
  const before = current();
  assert.equal(applyScanResult(before, { echoes: [{ index: 0, echoId: 'aero-drake' }] }), before);
  const next = applyScanResult(before, { echoes: [{ index: 0, echoId: 'aero-drake', mainStat: 'ATK' }] });
  assert.equal(next[0].echoId, 'aero-drake');
  assert.equal(next[0].cost, 1);
  assert.equal(next[0].mainStat, 'ATK');
  assert.equal(next[0].flatAtk, undefined);
});

test('invalid main stats for the current cost do not reach editor state', () => {
  const before = current();
  assert.equal(applyScanResult(before, { echoes: [{ index: 0, mainStat: 'HP' }] }), before);
});
