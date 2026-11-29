const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const cache = new Map();
const weaponFiles = fs.readdirSync(path.join(root, 'src/assets/weapons'), { recursive: true })
  .filter(file => /\.(png|webp|jpe?g)$/.test(file));
const modules = Object.fromEntries(weaponFiles.map(file => {
  const key = './assets/weapons/' + file.replaceAll('\\', '/');
  return [key, 'opaque:image/' + key + '#hash%2527'];
}));
function load(name) {
  if (cache.has(name)) return cache.get(name);
  const exports = {};
  cache.set(name, exports);
  let source = fs.readFileSync(path.join(root, 'src', `${name}.ts`), 'utf8');
  if (name === 'weaponAssets') source = source.replace(/import\.meta\.glob<string>\([\s\S]*?\}\)/, JSON.stringify(modules)).replaceAll('import.meta.env.DEV', 'false');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(code, { exports, console, require: request => load(request.replace('./', '')) });
  return exports;
}
const { weaponCatalog, getWeapon, weaponTypeIconPaths } = load('weaponData');
const { buildWeaponAssetIndex, weaponAssets, getWeaponIcon, getWeaponTypeIcon } = load('weaponAssets');
const { swordResonatorAssociations, getAssociatedWeaponType } = load('weaponAssociations');
const { charactersData } = load('data');
const { roverVariants } = load('roverData');
const plain = value => JSON.parse(JSON.stringify(value));

test('28 distinct Sword records resolve exact case-sensitive source keys; generic icon is separate', () => {
  assert.equal(weaponCatalog.length, 28);
  assert.equal(new Set(weaponCatalog.map(weapon => weapon.id)).size, 28);
  for (const weapon of weaponCatalog) {
    assert.equal(weapon.type, 'Sword');
    assert(weapon.rarity >= 1 && weapon.rarity <= 5);
    assert.equal(getWeapon(weapon.id), weapon);
    assert.equal(getWeaponIcon(weapon.id), modules[`./assets/weapons/${weapon.iconPath}`]);
    assert.notEqual(weapon.iconPath, weaponTypeIconPaths.Sword);
  }
  assert.equal(getWeaponTypeIcon('Sword'), modules['./assets/weapons/sword/Sword_Icon.png']);
  assert.equal(getWeaponIcon('Sword_Icon'), undefined);
  assert.equal(getWeaponIcon('missing'), undefined);
  assert.equal(getWeaponTypeIcon('Broadblade'), undefined);
  for (const key of ['missingWeaponIds', 'missingTypeIcons', 'duplicateIds', 'sharedIconPaths', 'genericIconWeaponIds', 'invalidAssetPaths']) assert.equal(weaponAssets[key].length, 0, key);
  // Other weapon batches may already have source files without catalog records.
  assert.equal(weaponAssets.unusedAssetPaths.filter(path => path.includes('/sword/')).length, 0);
});

test('literal %27, colon and # exceptions resolve without decoding or rebuilding imported URLs', () => {
  for (const [id, filename] of [
    ['bloodpacts-pledge', 'Weapon_Bloodpact%27s_Pledge.png'],
    ['defiers-thorn', 'Weapon_Defier%27s_Thorn.png'],
    ['originite-type-ii', 'Weapon_Originite_Type_II.png'],
    ['sword-18', 'Weapon_Sword18.png'],
  ]) {
    const key = `./assets/weapons/sword/${filename}`;
    assert.equal(getWeaponIcon(id), modules[key]);
    assert(getWeaponIcon(id).endsWith('#hash%2527'));
  }
  const weapon = getWeapon('bloodpacts-pledge');
  const url = '/assets/a-completely-different-name-X12%2527.png';
  const index = buildWeaponAssetIndex([weapon], { './assets/weapons/sword/Weapon_Bloodpact%27s_Pledge.png': url }, {});
  assert.equal(index.icons[weapon.id], url);
});

test('ATK and HP representation stays unresolved; absent numeric data is not invented', () => {
  for (const weapon of weaponCatalog) {
    if (['ATK', 'HP'].includes(weapon.secondaryStat.suppliedLabel)) {
      assert.equal(weapon.secondaryStat.statType, null);
      assert.equal(weapon.secondaryStat.representation, 'unknown');
    } else assert(['Crit Rate', 'Crit DMG', 'Energy Regen'].includes(weapon.secondaryStat.statType));
    for (const key of ['value', 'baseAttack', 'level', 'rank', 'passive', 'ascension']) assert.equal(weapon[key], undefined);
  }
});

test('duplicates, shared paths, missing/invalid imports and generic-icon misuse are diagnosed deterministically', () => {
  const first = getWeapon('azure-oath');
  const duplicate = { ...getWeapon('red-spring'), id: first.id };
  const result = buildWeaponAssetIndex([first, duplicate, { ...first, id: 'shared' }], modules, {});
  assert.deepEqual(plain(result.duplicateIds), [first.id]);
  assert.equal(result.icons[first.id], modules[`./assets/weapons/${first.iconPath}`]);
  assert.equal(result.sharedIconPaths.length, 1);
  const missing = buildWeaponAssetIndex([first], { [`./assets/weapons/${first.iconPath}`]: {} }, {});
  assert.deepEqual(plain(missing.missingWeaponIds), [first.id]);
  assert.equal(missing.invalidAssetPaths.length, 1);
  const generic = buildWeaponAssetIndex([{ ...first, iconPath: 'sword/Sword_Icon.png' }], modules, weaponTypeIconPaths);
  assert.deepEqual(plain(generic.genericIconWeaponIds), [first.id]);
  assert.equal(generic.icons[first.id], undefined);
});

test('17 supplied resonator associations resolve to 21 existing character/form IDs without merging named forms', () => {
  assert.equal(swordResonatorAssociations.length, 17);
  const ids = swordResonatorAssociations.flatMap(association => association.characterIds);
  assert.equal(new Set(ids).size, 21);
  for (const association of swordResonatorAssociations) {
    assert.equal(association.weaponType, 'Sword');
    for (const id of association.characterIds) {
      const rover = id.match(/^(rover-[mf])-(aero|electro|havoc|spectro)$/);
      const character = charactersData.find(character => character.id === (rover ? rover[1] : id));
      assert(character, id);
      assert.equal(character.weaponType, 'Sword');
      if (rover) assert(roverVariants[rover[1]][rover[2][0].toUpperCase() + rover[2].slice(1)]);
      assert.equal(getAssociatedWeaponType(id), 'Sword');
    }
  }
  assert.equal(getAssociatedWeaponType('yangyang'), 'Sword');
  assert.equal(getAssociatedWeaponType('yangyang-xuanling'), 'Sword');
  assert.equal(getAssociatedWeaponType('rover-m-fusion'), undefined);
  assert.equal(getAssociatedWeaponType('invented-character'), undefined);
});

test('weapon files and the generic type icon are outside Echo resolver and scanner template candidates', () => {
  const resolver = fs.readFileSync(path.join(root, 'src/iconAssets.ts'), 'utf8');
  const scanner = fs.readFileSync(path.join(root, 'src/scannerTemplates.ts'), 'utf8');
  assert(resolver.includes("'./assets/echoes/**/*.{webp,png,jpg,jpeg}'"));
  assert(!resolver.includes('assets/weapons'));
  assert(!scanner.includes('weaponAssets'));
  assert(scanner.includes('echoDatabase.map'));
});
