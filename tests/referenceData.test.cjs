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
  let source = fs.readFileSync(path.join(root, 'src', name + '.ts'), 'utf8');
  if (name === 'characterReferenceAssets') {
    const folders = ['assets/characters/5star/Hsin','assets/characters/5star/Aemeath','assets/characters/5star/Galbrena','assets/characters/5star/Augusta','assets/characters/normal attacks'];
    const modules = Object.fromEntries(folders.flatMap(folder => fs.readdirSync(path.join(root, 'src', folder)).map(file => ['./' + folder + '/' + file, 'opaque:' + file])));
    source = source.replace(/import\.meta\.glob<string>\([\s\S]*?\}\)/g, JSON.stringify(modules)).replaceAll('import.meta.env.DEV', 'false');
  }
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(code, { exports, console, require: request => load(request.replace('./', '')) });
  return exports;
}
const plain = value => JSON.parse(JSON.stringify(value));
const { hsinReference: hsin } = load('hsinReference');
const { bloomingJadehavenReference: weapon } = load('bloomingJadehavenReference');

test('references attach to existing canonical records without replacing recommendations or auto-equipping', () => {
  const { charactersData } = load('data');
  const { weaponCatalog, getWeapon } = load('weaponData');
  assert.equal(charactersData.filter(character => character.id === 'hsin').length, 1);
  assert.equal(charactersData.find(character => character.id === 'hsin').reference, hsin);
  assert.equal(getWeapon('blooming-jadehaven').reference, weapon);
  assert.equal(hsin.recommendedWeaponId, 'blooming-jadehaven');
  assert.equal(weapon.associatedCharacterId, 'hsin');
  assert.equal(weaponCatalog.length, 125);
  assert.equal(hsin.provenance.verification, 'user-supplied');
  assert.equal(weapon.provenance.verification, 'user-supplied');
});

test('all 14 character checkpoints retain supplied decimals and distinct ascension boundaries', () => {
  const expected = [
    [0,1,824,37,91],[0,20,2142.40,96.20,232.96],[1,20,2692.83,123.21,292.11],
    [1,40,4080.86,185,442.26],[2,40,4622.64,213.86,501.41],[2,50,5323.04,244.57,576.94],
    [3,50,5875.12,273.06,635.18],[3,60,6567.28,304.14,709.80],[4,60,7117.71,330.78,769.22],
    [4,70,7813,363.71,844.59],[5,70,8361.95,382.21,903.60],[5,80,9055.76,413.17,978.25],
    [6,80,9606.04,431.67,1037.26],[6,90,10300,462.50,1112.20],
  ];
  assert.deepEqual(plain(hsin.checkpoints.map(row => [row.ascension,row.level,row.baseHp,row.baseAtk,row.baseDef])), expected);
  assert.equal(new Set(hsin.checkpoints.map(row => `${row.ascension}-${row.level}`)).size, 14);
  assert.equal(hsin.checkpoints.some(row => row.level === 30), false);
  for (const row of hsin.checkpoints) for (const key of ['critRate','critDmg','energyRegen']) assert.equal(row[key], undefined);
});

test('weapon checkpoints and five passive ranks preserve percentage points and independent modifiers', () => {
  assert.deepEqual(plain(weapon.checkpoints.map(row => [row.ascension,row.level,row.baseAtk,row.critRatePercent])), [
    [0,1,47,5.4],[0,20,122,9.5],[1,20,153,9.5],[1,40,232,13.7],[2,40,264,13.7],[2,50,303,15.8],
    [3,50,335,15.8],[3,60,374,17.9],[4,60,406,17.9],[4,70,445,20],[5,70,476,20],[5,80,516,22.1],[6,80,547,22.1],[6,90,587,24.3],
  ]);
  assert.deepEqual(plain(weapon.passive.ranks.map(row => [row.rank,row.allAttributeDmgBonusPercent,row.resonanceSkillDmgAmplificationPercent,row.electroResIgnoredPercent,row.electroFlareDmgTakenAmplificationPercent])), [
    [1,12,36,10,30],[2,15,45,13.5,37.5],[3,18,54,17,45],[4,21,63,20.5,52.5],[5,24,72,24,60],
  ]);
  assert.equal(new Set(weapon.passive.effects.map(effect => effect.kind)).size, 4);
  for (const effect of weapon.passive.effects) {
    if (effect.kind === 'damage-taken-amplification') { assert.equal(effect.durationSeconds, 30); assert.equal(effect.triggerIntervalSeconds, 0.1); }
    else assert.equal(effect.durationSeconds, undefined);
  }
});

test('transition costs exactly match both supplied material totals; rank costs are separate and stop at rank 5', () => {
  const { totalUpgradeCosts } = load('referenceTypes');
  for (const reference of [hsin, weapon]) assert.deepEqual(plain(totalUpgradeCosts(reference.ascensionCosts)), plain(reference.suppliedAscensionTotals));
  const costs = weapon.passive.rankUpgradeCosts;
  assert.deepEqual(plain(costs.map(row => [row.from,row.to,row.shellCredit])), [[1,2,10000],[2,3,20000],[3,4,30000],[4,5,40000]]);
  assert.equal(totalUpgradeCosts(costs).shellCredit, 100000);
  assert.equal(costs.find(row => row.from === 5), undefined);
  assert.equal(totalUpgradeCosts(weapon.ascensionCosts).shellCredit, 330000);
});

test('forms, modes, exact multi-hit expressions and actual damage classifications remain distinct from upgrade categories', () => {
  const skill = id => hsin.skills.find(row => row.id === id);
  assert.equal(hsin.skills.length, 8);
  assert.equal(hsin.skills.filter(row => row.category === 'Inherent Skill').length, 2);
  assert.deepEqual(plain(hsin.modes.map(row => row.id)), ['Unison','Electro Flare']);
  const basic = skill('manifold-bloom').actions;
  assert.equal(basic.filter(row => row.form === 'Answering').length, 9);
  assert.equal(basic.filter(row => row.form === 'Illumining' && !row.state).length, 8);
  assert.equal(basic.filter(row => row.state === 'Mechanism Dominion').length, 5);
  assert.equal(basic.find(row => row.name.startsWith('Heavy: Reign')).level1, '14.00%×25');
  assert.equal(basic.find(row => row.name === 'Stage 2' && row.form === 'Answering').level10, '15.15%×2 + 68.14% + 53.00%');
  const liberation = skill('nexus-alight');
  assert.equal(liberation.category, 'Resonance Liberation');
  assert.equal(liberation.actions.find(row => row.name === 'Pillars Across Heaven').damageClassification, 'Resonance Skill DMG');
  assert.equal(liberation.actions.find(row => row.name === 'Soaring Pillar').damageClassification, undefined);
  assert.equal(liberation.actions.find(row => row.name === 'Invoked Form — Answering').cooldownSeconds, 1.5);
  const intro = skill('glance-on-a-whim');
  assert.equal(intro.actions.filter(row => row.name.includes('Manifold Unison')).every(row => row.damageClassification === 'Resonance Skill DMG' && row.mode === 'Unison'), true);
  const actions = hsin.skills.flatMap(row => row.actions);
  assert.equal(actions.filter(row => row.level1).length, 37);
  assert(actions.every(row => row.level2 === undefined && row.level9 === undefined));
  assert.equal(skill('herself-a-thousand-lanterns').actions[0].fixedScaling, "100% of Hsin's ATK");
});

test('seven Hsin-specific icons remain mapped while shared Normal Attack art is resolved separately', () => {
  const { hsinSkillIconPaths, hsinSkillAssetDiagnostics, getHsinSkillIcon } = load('characterReferenceAssets');
  assert.equal(Object.keys(hsinSkillIconPaths).length, 7);
  assert.equal(hsinSkillAssetDiagnostics.missing.length, 0);
  assert.deepEqual(plain(hsinSkillAssetDiagnostics.unmapped), []);
  assert.equal(getHsinSkillIcon('manifold-bloom'), undefined);
  assert.equal(getHsinSkillIcon('forms-turn-heart-abides'), 'opaque:Skill_Forms_Turn%2C_Heart_Abides.png');
});


test('all 37 supplied skill expressions retain exact hit counts and decimal text', () => {
  const expected = [
  [
    "Stage 1",
    "14.00% + 21.00%",
    "27.84% + 41.76%"
  ],
  [
    "Stage 2",
    "7.62%×2 + 34.28% + 26.66%",
    "15.15%×2 + 68.14% + 53.00%"
  ],
  [
    "Stage 3",
    "15.85%×2 + 11.89%×2 + 23.78%",
    "31.51%×2 + 23.63%×2 + 47.26%"
  ],
  [
    "Stage 4",
    "19.98% + 19.98% + 59.93%",
    "39.72% + 39.72% + 119.15%"
  ],
  [
    "Heavy Attack (20 STA)",
    "5.17% + 10.34% + 5.17% + 10.34%×3",
    "10.28% + 20.55% + 10.28% + 20.55%×3"
  ],
  [
    "Mid-air Attack (30 STA)",
    "11.29%",
    "22.44%"
  ],
  [
    "Heavy: Reign at Ease (5 STA + 5 STA/s)",
    "14.00%×25",
    "27.84%×25"
  ],
  [
    "Mid-air: Reign at Ease (30 STA)",
    "11.29%",
    "22.44%"
  ],
  [
    "Dodge Counter",
    "22.63%×2 + 33.94% + 33.94%",
    "44.98%×2 + 67.47% + 67.47%"
  ],
  [
    "Stage 1",
    "6.32%×2 + 18.94%",
    "12.55%×2 + 37.65%"
  ],
  [
    "Modular Heartlock",
    "10.52%×2",
    "20.92%×2"
  ],
  [
    "Stage 2",
    "17.50%×2",
    "34.80%×2"
  ],
  [
    "Stage 3",
    "4.58%×4 + 9.16%×2 + 13.74%×4",
    "9.11%×4 + 18.21%×2 + 27.31%×4"
  ],
  [
    "Heavy Attack (20 STA)",
    "27.13%×2",
    "53.93%×2"
  ],
  [
    "Upward Cut",
    "17.62% + 26.43%",
    "35.03% + 52.54%"
  ],
  [
    "Mid-air Attack (30 STA)",
    "6.78% + 4.52%",
    "13.47% + 8.98%"
  ],
  [
    "Dodge Counter",
    "48.13%×2",
    "95.68%×2"
  ],
  [
    "Stage 1",
    "14.52%×3",
    "28.86%×3"
  ],
  [
    "Stage 2",
    "19.23%×3",
    "38.23%×3"
  ],
  [
    "Stage 3",
    "10.74%×5",
    "21.35%×5"
  ],
  [
    "Stage 4",
    "8.37%×7 + 25.10%",
    "16.64%×7 + 49.90%"
  ],
  [
    "Dodge Counter",
    "33.23%×3",
    "66.07%×3"
  ],
  [
    "Answering Form",
    "12.60%×3 + 8.40%×2 + 29.40%",
    "25.06%×3 + 16.71%×2 + 58.46%"
  ],
  [
    "Illumining Form",
    "5.60%×4 + 89.60%",
    "11.14%×4 + 178.14%"
  ],
  [
    "Pillars Across Heaven",
    "40.50% + 45.56% + 30.38% + 50.62% + 35.44% + 809.88%",
    "80.51% + 90.57% + 60.38% + 100.64% + 70.45% + 1610.12%"
  ],
  [
    "Soaring Pillar",
    "5.72%",
    "11.37%"
  ],
  [
    "Realm Wanderer (20 STA)",
    "22.96% + 5.74%×6 + 229.59%",
    "45.65% + 11.42%×6 + 456.45%"
  ],
  [
    "Realm Protector (20 STA)",
    "49.96% + 12.49%×6 + 499.55%",
    "99.32% + 24.83%×6 + 993.15%"
  ],
  [
    "Beholding All Horizons (20 STA)",
    "5.17%×4 + 185.96%",
    "10.27%×4 + 369.70%"
  ],
  [
    "Stilling All Horizons (20 STA)",
    "13.61%×4 + 489.66%",
    "27.05%×4 + 973.49%"
  ],
  [
    "Pillars Aligned (Resonance Skill, 12s CD)",
    "90.26%×4 + 9.03% + 18.06%×2 + 22.57%×2",
    "179.43%×4 + 17.95% + 35.89%×2 + 44.86%×2"
  ],
  [
    "Answering (Electro Flare)",
    "3.97%×2 + 3.97%×2 + 63.39%",
    "7.88%×2 + 7.88%×2 + 126.02%"
  ],
  [
    "Answering (Unison)",
    "5.17% + 10.34% + 5.17% + 10.34%×3",
    "10.28% + 20.55% + 10.28% + 20.55%×3"
  ],
  [
    "Answering: Manifold Unison",
    "30.48% + 60.95% + 30.48% + 60.95%×3",
    "60.59% + 121.18% + 60.59% + 121.18%×3"
  ],
  [
    "Illumining (Electro Flare)",
    "5.75%×4 + 5.75%×2 + 20.11%×4",
    "11.42%×4 + 11.42%×2 + 39.97%×4"
  ],
  [
    "Illumining (Unison)",
    "28.47%×4 + 2.85% + 5.70%×2 + 7.12%×2",
    "56.59%×4 + 5.66% + 11.32%×2 + 14.15%×2"
  ],
  [
    "Illumining: Manifold Unison",
    "79.08%×4 + 7.91% + 15.82%×2 + 19.77%×2",
    "157.22%×4 + 15.73% + 31.45%×2 + 39.31%×2"
  ]
];
  assert.deepEqual(plain(hsin.skills.flatMap(skill => skill.actions.filter(action => action.level1).map(action => [action.name, action.level1, action.level10]))), expected);
});
