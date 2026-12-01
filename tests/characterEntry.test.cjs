const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const cache = new Map();
function load(name) {
  if (cache.has(name)) return cache.get(name);
  const exports = {}; cache.set(name, exports);
  const source = fs.readFileSync(path.join(__dirname, '../src', name + '.ts'), 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(code, { exports, console, require: request => load(request.replace('./', '')) });
  return exports;
}
const roster = load('characterRoster');
const storage = load('buildStorage');
const settings = load('buildSettings');
const { charactersData } = load('data');
const { echoDatabase } = load('echoData');
const { baseCharacterId } = load('characterIdentity');
const plain = value => JSON.parse(JSON.stringify(value));
const elements = { 'rover-m': 'Electro', 'rover-f': 'Aero' };
function fixture() {
  const echo = echoDatabase.find(row => row.id === 'mourning-aix');
  const echoes = Array.from({ length: 5 }, () => ({ echoId: echo.id, cost: echo.cost, setId: echo.sonataSets[0], mainStat: 'Crit Rate', flatAtk: 0, subStats: [{ type: 'Crit Rate', value: 10.5 }, { type: 'ATK%', value: 0 }] }));
  return { version: 1, lastCharacterId: 'aemeath', roverElements: elements, settings: settings.updateChainLevel(settings.updateSkillLevel(settings.normalizeBuildSettings(undefined), 'aemeath', 'forte-circuit', 8), 'aemeath', 3), builds: { aemeath: { echoes, selectedIndex: 3, weapon: { weaponId: 'everbright-polestar', rank: 5 } }, hsin: { echoes: plain(echoes), selectedIndex: 0, weapon: { weaponId: 'blooming-jadehaven', rank: 4 } } } };
}

test('default roster includes every existing record exactly once, sorted by rarity then name', () => {
  const result = roster.filterCharacters('', 'All', elements);
  assert.equal(result.length, charactersData.length);
  assert.equal(new Set(result.map(row => row.id)).size, charactersData.length);
  assert.deepEqual(plain(result.map(row => row.id)).sort(), plain(charactersData.map(row => row.id)).sort());
  assert.equal(result[0].rarity, 5);
});

test('search and element filters combine; All clears only the element condition, not search', () => {
  assert.deepEqual(plain(roster.filterCharacters('  hSIN ', 'Electro', elements).map(row => row.id)), ['hsin']);
  assert.equal(roster.filterCharacters('hsin', 'Fusion', elements).length, 0);
  assert.deepEqual(plain(roster.filterCharacters('hsin', 'All', elements).map(row => row.id)), ['hsin']);
  assert.equal(roster.filterCharacters('no-such-resonator', 'All', elements).length, 0);
});

test('Rover filter uses the current form, while canonical virtual IDs and named characters remain distinct', () => {
  assert.deepEqual(plain(roster.filterCharacters('Rover', 'Electro', elements).map(row => row.id)), ['rover-m']);
  assert.deepEqual(plain(roster.filterCharacters('Rover', 'Aero', elements).map(row => row.id)), ['rover-f']);
  for (const id of ['rover-m-aero', 'rover-m-electro', 'rover-f-havoc', 'rover-f-spectro', 'aemeath', 'hsin']) assert.equal(roster.isSelectableCharacterId(id), true);
  for (const id of ['rover-m', 'rover-f-fusion', 'Aemeath', 'no-such-character', null]) assert.equal(roster.isSelectableCharacterId(id), false);
  assert.equal(baseCharacterId('rover-m-electro'), 'rover-m');
  assert.equal(baseCharacterId('aemeath'), 'aemeath');
});

test('saved builds round-trip through storage with decimals, zero, Echo slot, per-character weapons, rank and skill/chain settings intact', () => {
  let text;
  const memory = { setItem: (key, value) => { assert.equal(key, storage.buildStorageKey); text = value; }, getItem: key => { assert.equal(key, storage.buildStorageKey); return text; } };
  const original = fixture();
  assert.equal(storage.saveBuildLibrary(original, memory), true);
  const restored = storage.loadBuildLibrary(memory);
  assert.deepEqual(plain(restored), plain(original));
  assert.equal(restored.builds.aemeath.echoes[0].flatAtk, 0);
  assert.equal(restored.builds.aemeath.echoes[0].subStats[0].value, 10.5);
  assert.equal(restored.builds.hsin.weapon.rank, 4);
});

test('saved Rover forms retain independent Echo/weapon/skill/chain state across reload', () => {
  const saved = fixture();
  saved.builds['rover-m-aero'] = plain(saved.builds.aemeath);
  saved.builds['rover-m-havoc'] = { ...plain(saved.builds.aemeath), weapon: null, selectedIndex: 1 };
  saved.settings = settings.updateSkillLevel(settings.updateSkillLevel(saved.settings, 'rover-m-aero', 'resonance-skill', 7), 'rover-m-havoc', 'resonance-skill', 4);
  const result = storage.normalizeBuildLibrary(plain(saved));
  assert.equal(result.builds['rover-m-aero'].weapon.rank, 5);
  assert.equal(result.builds['rover-m-havoc'].weapon, null);
  assert.equal(settings.getSkillLevels(result.settings, 'rover-m-aero')['resonance-skill'], 7);
  assert.equal(settings.getSkillLevels(result.settings, 'rover-m-havoc')['resonance-skill'], 4);
});

test('malformed storage, unknown versions, invalid IDs and inaccessible storage are safe and never throw', () => {
  for (const text of [null, '', '{bad-json', '{}', '{"version":2}']) assert.equal(storage.loadBuildLibrary({ getItem: () => text }), undefined);
  assert.equal(storage.loadBuildLibrary({ getItem: () => { throw Error('blocked'); } }), undefined);
  assert.equal(storage.saveBuildLibrary(fixture(), { setItem: () => { throw Error('full'); } }), false);
  const saved = fixture(); saved.lastCharacterId = 'obsolete'; saved.builds.obsolete = plain(saved.builds.aemeath);
  const result = storage.normalizeBuildLibrary(saved);
  assert.equal(result.lastCharacterId, null);
  assert.equal(result.builds.obsolete, undefined);
  assert.ok(result.builds.aemeath);
});

test('obsolete/incompatible weapons reset safely; invalid Echo records do not destroy other saved builds', () => {
  const saved = fixture(); saved.builds.aemeath.weapon.weaponId = 'blooming-jadehaven';
  saved.builds.hsin.weapon.weaponId = 'obsolete-weapon';
  let result = storage.normalizeBuildLibrary(saved);
  assert.equal(result.builds.aemeath.weapon, null);
  assert.equal(result.builds.hsin.weapon, null);
  saved.builds.aemeath.echoes[0].echoId = 'missing';
  result = storage.normalizeBuildLibrary(saved);
  assert.equal(result.builds.aemeath, undefined);
  assert.ok(result.builds.hsin);
  assert.equal(saved.builds.aemeath.echoes[0].echoId, 'missing');
});

