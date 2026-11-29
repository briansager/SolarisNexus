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
  let source = fs.readFileSync(path.join(root, 'src', `${name}.ts`), 'utf8');
  if (name === 'characterReferenceAssets') {
    const modules = Object.fromEntries(fs.readdirSync(path.join(root, 'src/assets/characters/5star/Hsin')).map(file => ['./assets/characters/5star/Hsin/' + file, 'opaque:' + file]));
    source = source.replace(/import\.meta\.glob<string>\([\s\S]*?\}\)/g, JSON.stringify(modules)).replaceAll('import.meta.env.DEV', 'false');
  }
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(code, { exports, console, require: request => load(request.replace('./', '')) });
  return exports;
}
const settings = load('buildSettings');
const { hsinReference } = load('hsinReference');
const { weaponCatalog, getWeapon } = load('weaponData');
const plain = value => JSON.parse(JSON.stringify(value));

test('five stable tracks have integer defaults at 1, with invalid persisted levels/ranks safely reset', () => {
  assert.deepEqual(plain(settings.skillTracks.map(track => track.id)), ['basic-attack','resonance-skill','forte-circuit','resonance-liberation','intro-skill']);
  for (const invalid of [undefined, null, {}, [], '', '10', 0, -1, 11, 1.5, NaN, Infinity]) assert.equal(settings.normalizeSkillLevel(invalid), 1);
  for (let level = 1; level <= 10; level++) assert.equal(settings.normalizeSkillLevel(level), level);
  for (const invalid of [undefined, null, '', '5', 0, -1, 6, 2.5, NaN, Infinity]) assert.equal(settings.normalizeWeaponRank(invalid), 1);
  for (let rank = 1; rank <= 5; rank++) assert.equal(settings.normalizeWeaponRank(rank), rank);
  assert.deepEqual(Object.values(settings.getSkillLevels(settings.normalizeBuildSettings(undefined), 'hsin')), [1,1,1,1,1]);
});

test('independent character and Rover form tracks survive switching without mutating earlier state or weapon rank', () => {
  const initial = settings.selectBuildWeapon(settings.normalizeBuildSettings(undefined), 'blooming-jadehaven', 'Rectifier');
  const ranked = settings.updateWeaponRank(initial, 4);
  let next = settings.updateSkillLevel(ranked, 'hsin', 'forte-circuit', 10);
  next = settings.updateSkillLevel(next, 'hsin', 'basic-attack', 3);
  next = settings.updateSkillLevel(next, 'shorekeeper', 'forte-circuit', 2);
  next = settings.updateSkillLevel(next, 'rover-m-aero', 'resonance-skill', 7);
  next = settings.updateSkillLevel(next, 'rover-m-havoc', 'resonance-skill', 5);
  assert.deepEqual(plain(settings.getSkillLevels(next, 'hsin')), { 'basic-attack':3,'resonance-skill':1,'forte-circuit':10,'resonance-liberation':1,'intro-skill':1 });
  assert.equal(settings.getSkillLevels(next, 'shorekeeper')['forte-circuit'], 2);
  assert.equal(settings.getSkillLevels(next, 'rover-m-aero')['resonance-skill'], 7);
  assert.equal(settings.getSkillLevels(next, 'rover-m-havoc')['resonance-skill'], 5);
  assert.equal(settings.getSkillLevels(next, 'rover-f-aero')['resonance-skill'], 1);
  assert.equal(settings.getSkillLevels(initial, 'hsin')['forte-circuit'], 1);
  assert.equal(next.weapon.rank, 4);
});

test('backward-compatible normalization preserves valid saved settings, defaults missing fields, and rejects obsolete weapons', () => {
  const saved = { skillLevels: { hsin: { 'basic-attack': 8, 'forte-circuit': 10, 'intro-skill': 11 }, 'rover-m-aero': { 'intro-skill': 6 } }, weapon: { weaponId:'blooming-jadehaven', rank:5 } };
  const restored = settings.normalizeBuildSettings(saved);
  assert.equal(settings.getSkillLevels(restored, 'hsin')['basic-attack'], 8);
  assert.equal(settings.getSkillLevels(restored, 'hsin')['forte-circuit'], 10);
  assert.equal(settings.getSkillLevels(restored, 'hsin')['intro-skill'], 1);
  assert.equal(settings.getSkillLevels(restored, 'rover-m-aero')['intro-skill'], 6);
  assert.equal(restored.weapon.rank, 5);
  assert.equal(settings.normalizeBuildSettings({ weapon:{weaponId:'blooming-jadehaven'} }).weapon.rank, 1);
  assert.equal(settings.normalizeBuildSettings({ weapon:{weaponId:'obsolete',rank:5} }).weapon, null);
  assert.equal(settings.normalizeBuildSettings({ echoes:[],selectedCharId:'hsin' }).weapon, null);
  assert.deepEqual(plain(settings.normalizeBuildSettings(JSON.parse(JSON.stringify(restored)))), plain(restored));
  assert.equal(saved.skillLevels.hsin['intro-skill'], 11);
});

test('missing intermediate scaling never displays endpoint values or changes form/mode metadata', () => {
  const before = JSON.stringify(hsinReference);
  const basic = settings.getTrackReference(hsinReference, 'basic-attack');
  assert.equal(basic.id, 'manifold-bloom');
  for (const skill of hsinReference.skills) for (const action of skill.actions) {
    assert.equal(settings.scalingForLevel(action, 1), action.level1);
    assert.equal(settings.scalingForLevel(action, 10), action.level10);
    for (let level = 2; level <= 9; level++) assert.equal(settings.scalingForLevel(action, level), undefined);
  }
  assert.equal(settings.getTrackReference(undefined, 'basic-attack'), undefined);
  const liberation = settings.getTrackReference(hsinReference, 'resonance-liberation');
  assert.equal(liberation.category, 'Resonance Liberation');
  assert.equal(liberation.actions.find(action => action.name === 'Pillars Across Heaven').damageClassification, 'Resonance Skill DMG');
  assert.equal(JSON.stringify(hsinReference), before);
});

test('build rank updates all five supplied passive parameter sets without mutating shared catalogs', () => {
  const before = JSON.stringify(weaponCatalog);
  let current = settings.selectBuildWeapon(settings.normalizeBuildSettings(undefined), 'blooming-jadehaven', 'Rectifier');
  assert.equal(current.weapon.rank, 1);
  const expected = [[12,36,10,30],[15,45,13.5,37.5],[18,54,17,45],[21,63,20.5,52.5],[24,72,24,60]];
  for (let rank = 1; rank <= 5; rank++) {
    current = settings.updateWeaponRank(current, rank);
    const passive = settings.passiveForRank(getWeapon(current.weapon.weaponId).reference, current.weapon.rank);
    assert.deepEqual(plain([passive.allAttributeDmgBonusPercent,passive.resonanceSkillDmgAmplificationPercent,passive.electroResIgnoredPercent,passive.electroFlareDmgTakenAmplificationPercent]), expected[rank - 1]);
  }
  assert.equal(JSON.stringify(weaponCatalog), before);
  assert.equal(getWeapon('blooming-jadehaven').rank, undefined);
});

test('compatible changes preserve selection/rank; new, cleared or incompatible selections reset rank independently of skills', () => {
  let current = settings.updateSkillLevel(settings.normalizeBuildSettings(undefined), 'hsin', 'intro-skill', 6);
  current = settings.updateWeaponRank(settings.selectBuildWeapon(current, 'blooming-jadehaven', 'Rectifier'), 5);
  assert.equal(settings.reconcileBuildWeapon(current, 'Rectifier').weapon.rank, 5);
  assert.equal(settings.reconcileBuildWeapon(current, undefined).weapon.rank, 5);
  const changed = settings.selectBuildWeapon(current, 'augment', 'Rectifier');
  assert.equal(changed.weapon.rank, 1);
  assert.equal(settings.passiveForRank(getWeapon('augment').reference, 5), undefined);
  assert.equal(settings.updateWeaponRank(changed, 4).weapon.rank, 4);
  const cleared = settings.selectBuildWeapon(current, null, 'Rectifier');
  assert.equal(cleared.weapon, null);
  assert.equal(settings.updateWeaponRank(cleared, 5), cleared);
  assert.equal(settings.reconcileBuildWeapon(current, 'Sword').weapon, null);
  const reselected = settings.selectBuildWeapon(cleared, 'blooming-jadehaven', 'Rectifier');
  assert.equal(reselected.weapon.rank, 1);
  assert.equal(settings.getSkillLevels(reselected, 'hsin')['intro-skill'], 6);
});

test('missing icons never borrow Hsin artwork for unrelated characters or Rover forms', () => {
  const { getCharacterSkillIcon } = load('characterReferenceAssets');
  assert(getCharacterSkillIcon('hsin', 'nexus-alight'));
  assert.equal(getCharacterSkillIcon('hsin', 'manifold-bloom'), undefined);
  for (const id of ['shorekeeper','rover-m-aero','rover-f-aero','unverified']) assert.equal(getCharacterSkillIcon(id, 'nexus-alight'), undefined);
});
