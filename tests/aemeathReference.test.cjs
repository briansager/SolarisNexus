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
    const folders = ['assets/characters/5star/Hsin','assets/characters/5star/Aemeath','assets/characters/5star/Galbrena','assets/characters/5star/Augusta','assets/characters/normal attacks'];
    const modules = Object.fromEntries(folders.flatMap(folder => fs.readdirSync(path.join(root, 'src', folder)).map(file => ['./' + folder + '/' + file, 'opaque:' + folder + '/' + file])));
    source = source.replace(/import\.meta\.glob<string>\([\s\S]*?\}\)/g, JSON.stringify(modules)).replaceAll('import.meta.env.DEV', 'false');
  }
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(code, { exports, console, require: request => load(request.replace('./', '')) });
  return exports;
}
const plain = value => JSON.parse(JSON.stringify(value));
const { aemeathReference: reference } = load('aemeathReference');
const { everbrightPolestarReference: weapon } = load('everbrightPolestarReference');
const settings = load('buildSettings');

test('new references attach to existing canonical records without adding characters or weapons', () => {
  const { charactersData } = load('data');
  const { weaponCatalog, getWeapon } = load('weaponData');
  assert.equal(charactersData.filter(row => row.id === 'aemeath').length, 1);
  assert.equal(charactersData.find(row => row.id === 'aemeath').reference, reference);
  assert.equal(getWeapon('everbright-polestar').reference, weapon);
  assert.equal(weaponCatalog.length, 125);
  assert.equal(reference.recommendedWeaponId, 'everbright-polestar');
  assert.equal(reference.provenance.verification, 'user-supplied');
  assert.equal(weapon.provenance.verification, 'user-supplied');
});

test('all 14 supplied Aemeath checkpoints preserve decimals and equal-level ascension boundaries', () => {
  const expected = [
    [0,1,882,34,94],[0,20,2293.20,88.40,240.64],[1,20,2882.38,113.22,301.74],
    [1,40,4368.10,170,456.84],[2,40,4948.02,196.52,517.94],[2,50,5697.72,224.74,595.96],
    [3,50,6288.66,250.92,656.12],[3,60,7029.54,279.48,733.20],[4,60,7618.72,303.96,794.58],
    [4,70,8362.95,334.22,872.44],[5,70,8950.54,351.22,933.39],[5,80,9693.18,379.67,1010.50],
    [6,80,10282.20,396.67,1071.45],[6,90,11025,425,1148.87],
  ];
  assert.deepEqual(plain(reference.checkpoints.map(row => [row.ascension,row.level,row.baseHp,row.baseAtk,row.baseDef])), expected);
  assert.equal(new Set(reference.checkpoints.map(row => `${row.ascension}-${row.level}`)).size, 14);
});

test('forms, Tune AMP and actual Liberation damage remain distinct from skill category and missing scaling', () => {
  const basic = settings.getTrackReference(reference, 'basic-attack');
  assert.equal(basic.actions.filter(row => row.form === 'Aemeath').length, 8);
  assert.equal(basic.actions.filter(row => row.form === 'Mech').length, 8);
  assert(basic.actions.filter(row => row.name.startsWith('Heavy:')).every(row => row.damageClassification === 'Resonance Liberation DMG'));
  assert(basic.actions.find(row => row.name.startsWith('Heavy: Charged II') && row.form === 'Aemeath').sourceNotes[0].includes('Reconstructed'));
  const forte = settings.getTrackReference(reference, 'forte-circuit');
  assert.equal(forte.category, 'Forte Circuit');
  assert(forte.actions.filter(row => row.name.startsWith('Seraphic Duet:')).every(row => row.damageClassification === 'Resonance Liberation DMG'));
  const tune = forte.actions.filter(row => row.scalingBase === 'Tune AMP');
  assert.equal(tune.length, 2);
  assert.deepEqual(plain(tune.map(row => [row.level1,row.level10])), [['300.00% Tune AMP','596.43% Tune AMP'],['55.00% Tune AMP','109.35% Tune AMP']]);
  const liberation = settings.getTrackReference(reference, 'resonance-liberation');
  assert.equal(liberation.actions.length, 2);
  for (const row of liberation.actions) for (const key of ['level1','level10','cooldownSeconds']) assert.equal(row[key], undefined);
  for (const skill of reference.skills) for (const action of skill.actions) for (let level = 2; level <= 9; level++) assert.equal(settings.scalingForLevel(action, level), undefined);
  assert(reference.skills.some(skill => skill.category === 'Tune Break' && skill.id === 'unlanded-melody'));
});

test('chain state defaults S0, validates S0–S6, remains character-specific and preserves skills/rank', () => {
  let current = settings.normalizeBuildSettings(undefined);
  assert.equal(settings.getChainLevel(current, 'aemeath'), 0);
  for (const invalid of [-1,7,1.5,'3',null,undefined,NaN]) assert.equal(settings.normalizeChainLevel(invalid), 0);
  current = settings.updateSkillLevel(current, 'aemeath', 'forte-circuit', 7);
  current = settings.selectBuildWeapon(current, 'everbright-polestar', 'Sword');
  current = settings.updateWeaponRank(current, 4);
  for (let level = 0; level <= 6; level++) {
    current = settings.updateChainLevel(current, 'aemeath', level);
    const selected = settings.getChainLevel(current, 'aemeath');
    assert.deepEqual(plain(reference.chain.filter(node => node.sequence <= selected).map(node => node.sequence)), Array.from({length:level}, (_, index) => index + 1));
    assert.equal(settings.getChainLevel(current, 'hsin'), 0);
    assert.equal(settings.getSkillLevels(current, 'aemeath')['forte-circuit'], 7);
    assert.equal(current.weapon.rank, 4);
  }
  assert.equal(settings.getChainLevel(settings.normalizeBuildSettings(JSON.parse(JSON.stringify(current))), 'aemeath'), 6);
  assert.equal(settings.getChainLevel(settings.normalizeBuildSettings({skillLevels:current.skillLevels,weapon:current.weapon}), 'aemeath'), 0);
});

test('S3 replaces Between the Stars rather than stacking it, retaining inactive base text and source uncertainties', () => {
  const base = reference.skills.find(row => row.id === 'between-the-stars');
  for (const level of [0,1,2]) {
    const view = settings.skillPresentation(reference, base.id, level);
    assert.equal(view.replacement, undefined);
    assert.equal(view.descriptions, base.descriptions);
  }
  for (const level of [3,4,5,6]) {
    const view = settings.skillPresentation(reference, base.id, level);
    assert.equal(view.replacement.sequence, 3);
    assert.equal(view.base, base);
    assert(view.descriptions.some(line => line.includes('+60% Crit. DMG')));
    assert(!view.descriptions.some(line => line.includes('+20% Crit. DMG')));
    assert(base.descriptions.some(line => line.includes('+20% Crit. DMG')));
  }
  assert(reference.chain[0].unresolved[0].includes('{3}s'));
  assert(reference.chain[1].unresolved[0].includes('interpretation'));
  assert.deepEqual(plain(reference.nodes.filter(row => row.kind === 'inherent').map(row => [row.position,row.skillId])), [['upper','between-the-stars'],['lower','before-all-sounds']]);
  assert(reference.nodes.filter(row => row.kind === 'stat').every(row => row.effects === undefined));
});

test('Starchaser ranks preserve separate DEF/RES categories and 8s triggered duration without changing Blooming Jadehaven', () => {
  const expected = [[12,32,10],[15,40,15],[18,48,20],[21,56,25],[24,64,30]];
  for (let rank = 1; rank <= 5; rank++) {
    const row = settings.passiveForRank(weapon, rank);
    assert.deepEqual(plain([row.allAttributeDmgBonusPercent,row.defIgnoredPercent,row.fusionResIgnoredPercent]), expected[rank - 1]);
  }
  assert.deepEqual(plain(weapon.passive.effects.map(row => row.kind)), ['attribute-dmg-bonus','defense-ignored','resistance-ignored']);
  assert.equal(weapon.passive.effects[0].durationSeconds, undefined);
  for (const row of weapon.passive.effects.slice(1)) { assert.equal(row.durationSeconds, 8); assert(row.trigger.includes('Tune Rupture - Shifting or Fusion Burst')); assert(row.recipient.includes('Resonance Liberation DMG')); }
  const { bloomingJadehavenReference } = load('bloomingJadehavenReference');
  const bloom = settings.passiveForRank(bloomingJadehavenReference, 5);
  assert.equal(bloom.resonanceSkillDmgAmplificationPercent, 72);
  assert.equal(bloom.defIgnoredPercent, undefined);
});

test('weapon checkpoints and separate character/weapon/rank cost totals match the supplied references', () => {
  assert.deepEqual(plain(weapon.checkpoints.map(row => [row.ascension,row.level,row.baseAtk,row.critRatePercent])), [
    [0,1,47,5.4],[0,20,122,9.5],[1,20,153,9.5],[1,40,232,13.7],[2,40,264,13.7],[2,50,303,15.8],
    [3,50,335,15.8],[3,60,374,17.9],[4,60,406,17.9],[4,70,445,20],[5,70,476,20],[5,80,516,22.1],[6,80,547,22.1],[6,90,587,24.3],
  ]);
  const { totalUpgradeCosts } = load('referenceTypes');
  for (const row of [reference,weapon]) assert.deepEqual(plain(totalUpgradeCosts(row.ascensionCosts)), plain(row.suppliedAscensionTotals));
  assert.equal(totalUpgradeCosts(weapon.passive.rankUpgradeCosts).shellCredit, 100000);
  assert.equal(weapon.passive.rankUpgradeCosts.some(row => row.from === 5), false);
});

test('exact source-key artwork maps five shared defaults, Aemeath skills and all six chains without assigning the duplicate', () => {
  const assets = load('characterReferenceAssets');
  for (const type of ['Sword','Broadblade','Gauntlets','Pistols','Rectifier']) assert(assets.getNormalAttackIcon(type).endsWith(`normal attacks/Skill_${type}.png`));
  for (const skill of reference.skills.filter(row => row.category !== 'Basic Attack')) assert(assets.getCharacterSkillIcon('aemeath',skill.id), skill.id);
  for (const node of reference.chain) assert(assets.getChainNodeIcon('aemeath',node.id), node.id);
  assert.equal(assets.referenceAssetDiagnostics.missing.length, 0);
  assert.deepEqual(plain(assets.referenceAssetDiagnostics.unmapped), ['./assets/characters/5star/Aemeath/Skill_Between_the_Stars (1).png']);
  assert(assets.getCharacterSkillIcon('hsin','nexus-alight'));
  assert.equal(assets.getCharacterSkillIcon('hsin','to-sculpt-the-silence'), undefined);
});


test('all 24 supplied endpoint expressions retain exact hit counts, decimals and Tune AMP text', () => {
 const expected = [
  [
    "Stage 1",
    "23.31%",
    "46.35%"
  ],
  [
    "Stage 2",
    "6.99% + 10.48% + 17.47%",
    "13.89% + 20.84% + 34.73%"
  ],
  [
    "Stage 3",
    "4.69%×3 + 9.37% + 23.42%",
    "9.32%×3 + 18.63% + 46.56%"
  ],
  [
    "Stage 4",
    "3.39%×5 + 50.77%",
    "6.73%×5 + 100.94%"
  ],
  [
    "Heavy: Charged I (20 STA)",
    "9.34% + 37.36%",
    "18.57% + 74.26%"
  ],
  [
    "Heavy: Charged II (20 STA)",
    "5.84%×4 + 93.36%",
    "11.60%×4 + 185.60%"
  ],
  [
    "Mid-air Attack (30 STA)",
    "43.40%",
    "86.29%"
  ],
  [
    "Dodge Counter",
    "13.09%×3 + 26.17% + 65.42%",
    "26.02%×3 + 52.03% + 130.06%"
  ],
  [
    "Stage 1",
    "11.67%×3",
    "23.20%×3"
  ],
  [
    "Stage 2",
    "9.34% + 37.36%",
    "18.57% + 74.26%"
  ],
  [
    "Stage 3",
    "1.96%×6 + 41.02% + 5.86%",
    "3.89%×6 + 81.54% + 11.65%"
  ],
  [
    "Stage 4",
    "20.31% + 47.39%",
    "40.38% + 94.21%"
  ],
  [
    "Heavy: Charged I (20 STA)",
    "46.69%",
    "92.83%"
  ],
  [
    "Heavy: Charged II (20 STA)",
    "116.69%",
    "232.00%"
  ],
  [
    "Mid-air Attack (30 STA)",
    "36.89% + 2.17%×3",
    "73.35% + 4.32%×3"
  ],
  [
    "Dodge Counter",
    "4.76%×6 + 99.82% + 14.26%",
    "9.45%×6 + 198.44% + 28.35%"
  ],
  [
    "Sync Strike: Armament Merge",
    "13.54% + 20.31% + 33.85%",
    "26.92% + 40.38% + 67.29%"
  ],
  [
    "Sync Strike: Call of Dawn",
    "8.22%×3 + 57.48%",
    "16.33%×3 + 114.28%"
  ],
  [
    "Seraphic Duet: Overture",
    "9.00% + 7.50%×6 + 12.00%×3 + 30.00%×3",
    "17.90% + 14.92%×6 + 23.86%×3 + 59.65%×3"
  ],
  [
    "Seraphic Duet: Encore",
    "9.00%×4 + 18.00%×3 + 90.00%",
    "17.90%×4 + 35.79%×3 + 178.93%"
  ],
  [
    "Tune Rupture Response: Starburst",
    "300.00% Tune AMP",
    "596.43% Tune AMP"
  ],
  [
    "Seraphic Duet Bonus DMG (per instance)",
    "55.00% Tune AMP",
    "109.35% Tune AMP"
  ],
  [
    "Songs Across the Universe",
    "6.77%×2 + 54.16%",
    "13.46%×2 + 107.66%"
  ],
  [
    "Debut of Meteoric Radiance (Mech)",
    "32.85% + 49.27%",
    "65.30% + 97.95%"
  ]
];
 assert.deepEqual(plain(reference.skills.flatMap(skill => skill.actions.filter(action => action.level1).map(action => [action.name,action.level1,action.level10]))), expected);
});
