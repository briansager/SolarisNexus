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
for (const name of ['Sword', 'Broadblade', 'Pistols', 'Gauntlets', 'Rectifier']) {
  const key = `./assets/gameicons/${name}_Icon.png`;
  assert(fs.existsSync(path.join(root, 'src', key.slice(2))));
  modules[key] = 'opaque:image/' + key;
}
function load(name) {
  if (cache.has(name)) return cache.get(name);
  const exports = {};
  cache.set(name, exports);
  let source = fs.readFileSync(path.join(root, 'src', `${name}.ts`), 'utf8');
  if (name === 'weaponAssets') source = source.replace(/import\.meta\.glob<string>\([\s\S]*?\}\)/g, JSON.stringify(modules)).replaceAll('import.meta.env.DEV', 'false');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(code, { exports, console, require: request => load(request.replace('./', '')) });
  return exports;
}
const { weaponCatalog, getWeapon, weaponTypeIconPaths } = load('weaponData');
const { buildWeaponAssetIndex, weaponAssets, getWeaponIcon, getWeaponTypeIcon } = load('weaponAssets');
const { swordResonatorAssociations, broadbladeResonatorAssociations, pistolResonatorAssociations, gauntletResonatorAssociations, rectifierResonatorAssociations, weaponTypeAssociations, getAssociatedWeaponType } = load('weaponAssociations');
const { charactersData } = load('data');
const { roverVariants } = load('roverData');
const plain = value => JSON.parse(JSON.stringify(value));

test('125 distinct records resolve exact source keys; all five generic icons are separate', () => {
  assert.equal(weaponCatalog.length, 125);
  assert.equal(weaponCatalog.filter(weapon => weapon.type === 'Sword').length, 28);
  assert.equal(weaponCatalog.filter(weapon => weapon.type === 'Broadblade').length, 24);
  assert.equal(weaponCatalog.filter(weapon => weapon.type === 'Pistols').length, 23);
  assert.equal(weaponCatalog.filter(weapon => weapon.type === 'Gauntlets').length, 22);
  assert.equal(weaponCatalog.filter(weapon => weapon.type === 'Rectifier').length, 28);
  assert.equal(new Set(weaponCatalog.map(weapon => weapon.id)).size, 125);
  for (const weapon of weaponCatalog) {
    assert(['Sword', 'Broadblade', 'Pistols', 'Gauntlets', 'Rectifier'].includes(weapon.type));
    assert(weapon.rarity >= 1 && weapon.rarity <= 5);
    assert.equal(getWeapon(weapon.id), weapon);
    assert.equal(getWeaponIcon(weapon.id), modules[`./assets/weapons/${weapon.iconPath}`]);
    assert.notEqual(weapon.iconPath, weaponTypeIconPaths.Sword);
    assert.notEqual(weapon.iconPath, weaponTypeIconPaths.Broadblade);
  }
  assert.equal(getWeaponTypeIcon('Sword'), modules['./assets/gameicons/Sword_Icon.png']);
  assert.equal(getWeaponIcon('Sword_Icon'), undefined);
  assert.equal(getWeaponIcon('missing'), undefined);
  assert.equal(getWeaponTypeIcon('Broadblade'), modules['./assets/gameicons/Broadblade_Icon.png']);
  assert.equal(getWeaponIcon('Broadblade_Icon'), undefined);
  for (const type of Object.keys(weaponTypeIconPaths)) assert.equal(getWeaponTypeIcon(type), modules[weaponTypeIconPaths[type]]);
  for (const key of ['missingWeaponIds', 'missingTypeIcons', 'duplicateIds', 'sharedIconPaths', 'genericIconWeaponIds', 'invalidAssetPaths']) assert.equal(weaponAssets[key].length, 0, key);
  // Other weapon batches may already have source files without catalog records.
  assert.equal(weaponAssets.unusedAssetPaths.filter(path => /\/(sword|broadblade|pistol|gauntlet|rectifier)\//.test(path)).length, 0);
});

test('literal %27, colon and # exceptions resolve without decoding or rebuilding imported URLs', () => {
  for (const [id, filename] of [
    ['bloodpacts-pledge', 'Weapon_Bloodpact%27s_Pledge.png'],
    ['defiers-thorn', 'Weapon_Defier%27s_Thorn.png'],
    ['originite-type-ii', 'Weapon_Originite_Type_II.png'],
    ['sword-18', 'Weapon_Sword18.png'],
    ['broadblade-41', 'Weapon_Broadblade41.png'],
    ['originite-type-i', 'Weapon_Originite_Type_I.png'],
    ['autumntrace', 'Weapon_Autumntrace.png'],
  ]) {
    const folder = getWeapon(id).type === 'Sword' ? 'sword' : 'broadblade';
    const key = `./assets/weapons/${folder}/${filename}`;
    assert.equal(getWeaponIcon(id), modules[key]);
    assert(getWeaponIcon(id).endsWith('#hash%2527'));
  }
  const weapon = getWeapon('bloodpacts-pledge');
  const url = '/assets/a-completely-different-name-X12%2527.png';
  const index = buildWeaponAssetIndex([weapon], { './assets/weapons/sword/Weapon_Bloodpact%27s_Pledge.png': url }, {});
  assert.equal(index.icons[weapon.id], url);
});

test('ATK, HP and DEF representation stays unresolved; absent numeric data is not invented', () => {
  for (const weapon of weaponCatalog) {
    if (['ATK', 'HP', 'DEF'].includes(weapon.secondaryStat.suppliedLabel)) {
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

test('10 Broadblade associations match existing canonical characters without affecting Sword forms', () => {
  assert.equal(broadbladeResonatorAssociations.length, 10);
  assert.equal(weaponTypeAssociations.length, 61);
  const ids = weaponTypeAssociations.flatMap(association => association.characterIds);
  assert.equal(new Set(ids).size, 65);
  for (const association of broadbladeResonatorAssociations) {
    assert.equal(association.weaponType, 'Broadblade');
    assert.equal(association.characterIds.length, 1);
    const id = association.characterIds[0];
    const character = charactersData.find(character => character.id === id);
    assert(character, id);
    assert.equal(character.name, association.suppliedName);
    assert.equal(character.weaponType, 'Broadblade');
    assert.equal(getAssociatedWeaponType(id), 'Broadblade');
  }
  assert.equal(getWeapon('autumntrace').name, 'Autumntrace');
  assert.equal(getWeapon('broadblade-41').name, 'Broadblade#41');
  assert(weaponCatalog.every(weapon => !weapon.name.includes('\u00ad')));
});

test('weapon files and the generic type icon are outside Echo resolver and scanner template candidates', () => {
  const resolver = fs.readFileSync(path.join(root, 'src/iconAssets.ts'), 'utf8');
  const scanner = fs.readFileSync(path.join(root, 'src/scannerTemplates.ts'), 'utf8');
  assert(resolver.includes("'./assets/echoes/**/*.{webp,png,jpg,jpeg}'"));
  assert(!resolver.includes('assets/weapons'));
  assert(!scanner.includes('weaponAssets'));
  assert(scanner.includes('echoDatabase.map'));
});


test('selection uses explicit model types, preserves compatible forms, and clears incompatible or obsolete IDs', () => {
  const { characterWeaponType, compatibleWeaponId, filterWeapons } = load('weaponSelection');
  for (const [model, expected] of [['Pistol', 'Pistols'], ['Gauntlet', 'Gauntlets'], ['Sword', 'Sword'], ['Broadblade', 'Broadblade'], ['Rectifier', 'Rectifier']]) assert.equal(characterWeaponType(model), expected);
  assert.equal(characterWeaponType('Fusion'), undefined);
  assert.equal(characterWeaponType('invented'), undefined);
  assert.equal(compatibleWeaponId('azure-oath', 'Sword'), 'azure-oath');
  assert.equal(compatibleWeaponId('azure-oath', 'Broadblade'), null);
  assert.equal(compatibleWeaponId('azure-oath', undefined), 'azure-oath');
  for (const id of [null, undefined, '', 'obsolete', 42]) assert.equal(compatibleWeaponId(id, 'Sword'), null);
  assert.equal(filterWeapons('Pistols', '').length, 23);
  assert.equal(filterWeapons('Gauntlets', '').length, 22);
  assert.equal(filterWeapons('Rectifier', '').length, 28);
  assert.equal(filterWeapons('Sword', "  Bloodpact's  ")[0].id, 'bloodpacts-pledge');
  assert.equal(filterWeapons('Broadblade', 'Broadblade#41')[0].id, 'broadblade-41');
  assert.equal(filterWeapons('Sword', 'no-such-weapon').length, 0);
  for (const association of swordResonatorAssociations) for (const id of association.characterIds) {
    assert.equal(compatibleWeaponId('azure-oath', getAssociatedWeaponType(id)), 'azure-oath');
  }
});


test('Pistols inventory and punctuation use exact singular-folder source keys and opaque imported URLs', () => {
  const { filterWeapons, compatibleWeaponId } = load('weaponSelection');
  const expected = [
    ['lux-and-umbra', 'Lux & Umbra', 'Weapon_Lux_%26_Umbra.png'],
    ['originite-type-iii', 'Originite: Type III', 'Weapon_Originite_Type_III.png'],
    ['pistols-26', 'Pistols#26', 'Weapon_Pistols26.png'],
  ];
  for (const [id, name, filename] of expected) {
    const weapon = getWeapon(id);
    assert.equal(weapon.name, name);
    assert.equal(weapon.type, 'Pistols');
    assert.equal(weapon.iconPath, `pistol/${filename}`);
    assert.equal(getWeaponIcon(id), modules[`./assets/weapons/pistol/${filename}`]);
    assert.equal(filterWeapons('Pistols', name)[0].id, id);
  }
  const weapon = getWeapon('lux-and-umbra');
  const url = '/assets/opaque-hash%2526.png';
  const index = buildWeaponAssetIndex([weapon], { './assets/weapons/pistol/Weapon_Lux_%26_Umbra.png': url }, {});
  assert.equal(index.icons[weapon.id], url);
  const files = weaponFiles.filter(file => file.replaceAll('\\', '/').startsWith('pistol/'));
  assert.equal(files.length, 23);
  assert.equal(new Set(weaponCatalog.filter(weapon => weapon.type === 'Pistols').map(weapon => weapon.id)).size, 23);
  assert.equal(compatibleWeaponId(weapon.id, 'Pistols'), weapon.id);
  for (const type of ['Sword', 'Broadblade', 'Gauntlets', 'Rectifier']) assert.equal(compatibleWeaponId(weapon.id, type), null);
  assert.equal(getWeaponIcon('Pistols_Icon'), undefined);
  assert.equal(weaponAssets.unusedAssetPaths.filter(path => path.includes('/pistol/')).length, 0);
});

test('all 10 supplied Pistols resonators match canonical IDs and existing explicit model types', () => {
  const { characterWeaponType, compatibleWeaponId } = load('weaponSelection');
  const names = ['Aalto', 'Carlotta', 'Chixia', 'Ciaccona', 'Galbrena', 'Lily', 'Lucy', 'Lynae', 'Mortefi', 'Rebecca'];
  assert.equal(pistolResonatorAssociations.length, 10);
  for (const name of names) {
    const association = pistolResonatorAssociations.find(row => row.suppliedName === name);
    assert(association, name);
    assert.equal(association.characterIds.length, 1);
    const id = association.characterIds[0];
    const character = charactersData.find(character => character.id === id);
    assert(character, id);
    assert.equal(character.name, name);
    assert.equal(characterWeaponType(character.weaponType), 'Pistols');
    assert.equal(getAssociatedWeaponType(id), 'Pistols');
    assert.equal(compatibleWeaponId('lux-and-umbra', characterWeaponType(character.weaponType)), 'lux-and-umbra');
  }
});


test('Gauntlets use exact singular-folder source keys, preserve apostrophes, and consume opaque imported URLs', () => {
  const { filterWeapons, compatibleWeaponId } = load('weaponSelection');
  const expected = [
    ['daybreakers-spine', "Daybreaker's Spine", 'Weapon_Daybreaker%27s_Spine.png'],
    ['moongazers-sigil', "Moongazer's Sigil", 'Weapon_Moongazer%27s_Sigil.png'],
    ['veritys-handle', "Verity's Handle", 'Weapon_Verity%27s_Handle.png'],
    ['originite-type-iv', 'Originite: Type IV', 'Weapon_Originite_Type_IV.png'],
    ['gauntlets-21d', 'Gauntlets#21D', 'Weapon_Gauntlets21D.png'],
  ];
  for (const [id, name, filename] of expected) {
    const weapon = getWeapon(id);
    assert.equal(weapon.name, name);
    assert.equal(weapon.type, 'Gauntlets');
    assert.equal(weapon.iconPath, `gauntlet/${filename}`);
    assert.equal(getWeaponIcon(id), modules[`./assets/weapons/gauntlet/${filename}`]);
    assert.equal(filterWeapons('Gauntlets', name)[0].id, id);
  }
  const weapon = getWeapon('daybreakers-spine');
  const url = '/assets/opaque-hash%2527.png';
  const index = buildWeaponAssetIndex([weapon], { './assets/weapons/gauntlet/Weapon_Daybreaker%27s_Spine.png': url }, {});
  assert.equal(index.icons[weapon.id], url);
  assert.equal(weaponFiles.filter(file => file.replaceAll('\\', '/').startsWith('gauntlet/')).length, 22);
  assert.equal(new Set(weaponCatalog.filter(weapon => weapon.type === 'Gauntlets').map(weapon => weapon.id)).size, 22);
  assert.equal(compatibleWeaponId(weapon.id, 'Gauntlets'), weapon.id);
  for (const type of ['Sword', 'Broadblade', 'Pistols', 'Rectifier']) assert.equal(compatibleWeaponId(weapon.id, type), null);
  assert.equal(getWeaponIcon('Gauntlets_Icon'), undefined);
  assert.equal(weaponAssets.unusedAssetPaths.filter(path => path.includes('/gauntlet/')).length, 0);
});

test('all 10 supplied Gauntlets resonators match distinct existing canonical IDs and explicit model types', () => {
  const { characterWeaponType, compatibleWeaponId } = load('weaponSelection');
  const names = ['Iuno', 'Jianxin', 'Lingyang', 'Luuk Herssen', 'Roccia', 'Sigrika', 'Xiangli Yao', 'Youhu', 'Yuanwu', 'Zani'];
  assert.equal(gauntletResonatorAssociations.length, 10);
  assert.equal(new Set(gauntletResonatorAssociations.flatMap(row => row.characterIds)).size, 10);
  for (const name of names) {
    const association = gauntletResonatorAssociations.find(row => row.suppliedName === name);
    assert(association, name);
    assert.equal(association.characterIds.length, 1);
    const id = association.characterIds[0];
    const character = charactersData.find(character => character.id === id);
    assert(character, id);
    assert.equal(character.name, name);
    assert.equal(characterWeaponType(character.weaponType), 'Gauntlets');
    assert.equal(getAssociatedWeaponType(id), 'Gauntlets');
    assert.equal(compatibleWeaponId('daybreakers-spine', characterWeaponType(character.weaponType)), 'daybreakers-spine');
  }
});


test('Rectifier exceptions resolve literal source filenames, including actual Firstlight apostrophe and Rime-Draped hyphen', () => {
  const { filterWeapons, compatibleWeaponId } = load('weaponSelection');
  const expected = [
    ['firstlights-herald', "Firstlight's Herald", "Weapon_Firstlight's_Herald.png"],
    ['oceans-gift', "Ocean's Gift", 'Weapon_Ocean%27s_Gift.png'],
    ['originite-type-v', 'Originite: Type V', 'Weapon_Originite_Type_V.png'],
    ['rectifier-25', 'Rectifier#25', 'Weapon_Rectifier25.png'],
    ['rime-draped-sprouts', 'Rime-Draped Sprouts', 'Weapon_Rime-Draped_Sprouts.png'],
  ];
  for (const [id, name, filename] of expected) {
    const weapon = getWeapon(id);
    assert.equal(weapon.name, name);
    assert.equal(weapon.type, 'Rectifier');
    assert.equal(weapon.iconPath, `rectifier/${filename}`);
    assert.equal(getWeaponIcon(id), modules[`./assets/weapons/rectifier/${filename}`]);
    assert.equal(filterWeapons('Rectifier', name)[0].id, id);
    const url = '/assets/opaque-hash%2527.png';
    const index = buildWeaponAssetIndex([weapon], { [`./assets/weapons/rectifier/${filename}`]: url }, {});
    assert.equal(index.icons[id], url);
    assert.equal(compatibleWeaponId(id, 'Rectifier'), id);
    for (const type of ['Sword', 'Broadblade', 'Pistols', 'Gauntlets']) assert.equal(compatibleWeaponId(id, type), null);
  }
  assert.equal(weaponFiles.filter(file => file.replaceAll('\\', '/').startsWith('rectifier/')).length, 28);
  assert.equal(new Set(weaponCatalog.filter(weapon => weapon.type === 'Rectifier').map(weapon => weapon.id)).size, 28);
  assert.equal(getWeaponIcon('Rectifier_Icon'), undefined);
  assert.equal(weaponAssets.unusedAssetPaths.length, 0);
});

test('14 supplied Rectifier resonators, including existing Shorekeeper, match canonical IDs without aliases or new characters', () => {
  const { characterWeaponType, compatibleWeaponId } = load('weaponSelection');
  const names = ['Baizhi', 'Buling', 'Cantarella', 'Denia', 'Encore', 'Hsin', 'Lucilla', 'Phoebe', 'Phrolova', 'Shorekeeper', 'Suisui', 'Verina', 'Yinlin', 'Zhezhi'];
  assert.equal(rectifierResonatorAssociations.length, 14);
  assert.equal(new Set(rectifierResonatorAssociations.flatMap(row => row.characterIds)).size, 14);
  for (const name of names) {
    const association = rectifierResonatorAssociations.find(row => row.suppliedName === name);
    assert(association, name);
    assert.equal(association.characterIds.length, 1);
    const id = association.characterIds[0];
    const character = charactersData.find(character => character.id === id);
    assert(character, id);
    assert.equal(character.name, name);
    assert.equal(characterWeaponType(character.weaponType), 'Rectifier');
    assert.equal(getAssociatedWeaponType(id), 'Rectifier');
    assert.equal(compatibleWeaponId('rime-draped-sprouts', characterWeaponType(character.weaponType)), 'rime-draped-sprouts');
  }
  assert.equal(charactersData.find(character => character.id === 'shorekeeper').name, 'Shorekeeper');
});
