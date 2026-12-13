const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const React = require('react'), { renderToStaticMarkup } = require('react-dom/server');
const load = require('./helpers/loadSource.cjs')();
const { galbrenaReference: character } = load('galbrenaReference');
const { luxUmbraReference: weapon } = load('luxUmbraReference');
const settings = load('buildSettings'), progression = load('weaponProgression');
const plain = value => JSON.parse(JSON.stringify(value));
const skill = id => character.skills.find(row => row.id === id);

test('Galbrena and Lux & Umbra extend single canonical records without auto-equipping or catalog changes', () => {
  const { charactersData } = load('data'), { weaponCatalog, getWeapon } = load('weaponData');
  const record = charactersData.find(row => row.id === 'galbrena');
  assert.equal(charactersData.filter(row => row.id === 'galbrena').length, 1);
  assert.equal(record.reference, character); assert.equal(record.element, 'Fusion'); assert.equal(record.rarity, 5);
  assert.equal(load('weaponSelection').characterWeaponType(record.weaponType), 'Pistols');
  assert.equal(weaponCatalog.length, 125); assert.equal(weaponCatalog.filter(row => row.id === 'lux-and-umbra').length, 1);
  assert.equal(getWeapon('lux-and-umbra').reference, weapon); assert.equal(getWeapon('lux-and-umbra').secondaryStat.statType, 'Crit DMG');
  assert.equal(settings.normalizeBuildSettings(undefined).weapon, null);
  assert.equal(character.provenance.verification, 'user-supplied'); assert.equal(weapon.provenance.verification, 'user-supplied');
});

test('all 14 Galbrena checkpoints and both material totals exactly preserve supplied values', () => {
  assert.deepEqual(plain(character.checkpoints.map(r => [r.ascension,r.level,r.baseHp,r.baseAtk,r.baseDef])), [
    [0,1,824,37,91],[0,20,2142.4,96.2,232.96],[1,20,2692.83,123.21,292.11],[1,40,4080.86,185,442.26],
    [2,40,4622.64,213.86,501.41],[2,50,5323.04,244.57,576.94],[3,50,5875.12,273.06,635.18],[3,60,6567.28,304.14,709.8],
    [4,60,7117.71,330.78,769.22],[4,70,7813,363.71,844.59],[5,70,8361.95,382.21,903.6],[5,80,9055.76,413.17,978.25],
    [6,80,9606.04,431.67,1037.26],[6,90,10300,462.5,1112.2],
  ]);
  const { totalUpgradeCosts } = load('referenceTypes');
  for (const r of [character,weapon]) assert.deepEqual(plain(totalUpgradeCosts(r.ascensionCosts)),plain(r.suppliedAscensionTotals));
  assert.equal(totalUpgradeCosts(weapon.passive.rankUpgradeCosts).shellCredit,100000);
});

test('all 26 supplied skill endpoint expressions remain literal; intermediate levels stay unavailable', () => {
  const expected = [
    ['29.77%','59.18%'],['13.23% + 12.23% + 39.69%','26.31%×2 + 78.91%'],['14.39%×2 + 21.58%×2','28.60%×2 + 42.89%×2'],['89.46%','177.86%'],
    ['20.65%×2 + 30.97%×2','41.05%×2 + 61.57%×2'],['72.00%','143.15%'],['13.50%','26.84%'],['26.81%×2','53.30%×2'],['17.40%×2','34.59%×2'],['8.44%×3 + 59.05%','16.77%×3 + 117.39%'],
    ['5.40% + 12.60%','10.74% + 25.04%'],['5.40% + 12.60%','10.74% + 25.04%'],['25.94%×2','51.57%×2'],
    ['29.67%','58.99%'],['14.00%×2 + 42.00%','27.84%×2 + 83.51%'],['12.23%×3 + 85.61%','24.32%×3 + 170.21%'],['9.13%×3 + 63.89%','18.15%×3 + 127.02%'],['33.84% + 78.96%','67.28% + 156.99%'],
    ['29.79%×2','59.22%×2'],['19.29%×2','38.35%×2'],['8.90%×3 + 62.26%','17.69%×3 + 123.77%'],['16.15%×3 + 113.03%','32.10%×3 + 224.70%'],['80.00%','159.05%'],['15.00%','29.83%'],
    ['55.79% + 45.64%×11','110.90% + 90.74%×11'],['47.34%','94.12%'],
  ];
  const actions = character.skills.flatMap(s => s.actions).filter(a => a.level1);
  assert.deepEqual(plain(actions.map(a => [a.level1,a.level10])), expected);
  for (const a of actions) { assert.equal(settings.scalingForLevel(a,2),undefined); assert.equal(settings.scalingForLevel(a,9),undefined); }
  assert.match(skill('slayers-trigger').actions[1].sourceNotes.join(' '), /correction is unverified/);
});

test('upgrade tracks, damage classifications, fixed damage and source uncertainties stay distinct', () => {
  const normal = skill('slayers-trigger').actions, enhanced = skill('beyond-threshold').actions;
  assert(normal.slice(0,3).every(a => a.damageClassification === 'Heavy Attack DMG'));
  assert.equal(normal[3].damageClassification,'Echo Skill DMG'); assert.equal(normal[9].damageClassification,'Echo Skill DMG');
  assert(enhanced.slice(0,3).every(a => a.damageClassification === 'Heavy Attack DMG'));
  for (const index of [3,4,7]) assert.equal(enhanced[index].damageClassification,'Echo Skill DMG');
  assert.equal(skill('hellfire-absolution').category,'Resonance Liberation'); assert.equal(skill('hellfire-absolution').actions[0].damageClassification,'Echo Skill DMG');
  assert.equal(skill('hellfire-absolution').actions[0].energyCost,125); assert.equal(skill('hellfire-absolution').actions[0].concertoGain,20);
  assert.equal(skill('hellfire-absolution').actions[0].cooldownSeconds,25);
  const fixed = enhanced.find(a => a.name === 'Hellstride');
  assert.deepEqual(plain(fixed.fixedDamage),{amount:666,element:'Fusion',receivesDamageBuffs:false}); assert.equal(fixed.level1,undefined); assert.equal(fixed.fixedScaling,undefined);
  assert.equal(character.skills.filter(s => s.category === 'Inherent Skill').length,2);
  assert.equal(character.skills.some(s => s.category === 'Tune Break'),false);
  assert.equal(character.nodes.filter(n => n.kind === 'stat').length,8);
  const { getActiveForteStatBonuses, getForteStatNodeIds } = load('utils/forteStats');
  const offBonuses = getActiveForteStatBonuses(character, {});
  assert.equal(offBonuses.activeNodeCount, 0); assert.equal(offBonuses.critDmg, 0); assert.equal(offBonuses.atkPct, 0);
  const allOnMap = Object.fromEntries(getForteStatNodeIds(character).map(id => [id, true]));
  const onBonuses = getActiveForteStatBonuses(character, allOnMap);
  assert.equal(onBonuses.activeNodeCount, 8); assert.equal(onBonuses.critDmg, 16); assert.equal(onBonuses.atkPct, 12);
  assert.equal(character.chain[1].descriptions[0],'Burning Drive grants 350% more ATK Bonus.');
  assert.match(character.chain[2].descriptions[0],/DMG Multiplier \+130%/); assert.match(character.chain[4].descriptions[0],/DMG Multipliers \+150%/);
  assert.match(character.chain[5].unresolved[0],/duration is missing/);
});

test('Lux & Umbra uses all14 exact Crit DMG checkpoints and keeps shared pre/post ascension levels distinct', () => {
  assert.deepEqual(plain(weapon.checkpoints.map(r => [r.ascension,r.level,r.baseAtk,r.critDmgPercent])), [
    [0,1,47,10.8],[0,20,122,19.1],[1,20,153,19.1],[1,40,232,27.5],[2,40,264,27.5],[2,50,303,31.7],[3,50,335,31.7],
    [3,60,374,35.9],[4,60,406,35.9],[4,70,445,40.1],[5,70,476,40.1],[5,80,516,44.3],[6,80,547,44.3],[6,90,587,48.6],
  ]);
  assert(weapon.checkpoints.every(r => r.critRatePercent === undefined));
  assert.equal(progression.weaponCheckpoint('lux-and-umbra',20,0).baseAtk,122); assert.equal(progression.weaponCheckpoint('lux-and-umbra',20,1).baseAtk,153);
  const observed=progression.editWeaponObservation({weaponLevel:20,weaponAscension:1},'lux-and-umbra','weaponLevel',30);
  assert.equal(observed.weaponLevel,30); assert.equal(observed.weaponAscension,1); assert.equal(progression.weaponCheckpoint('lux-and-umbra',30,1),undefined);
  const {WeaponReferenceDetails}=load('components/ReferenceDetails');
  const markup=renderToStaticMarkup(React.createElement(WeaponReferenceDetails,{reference:weapon,name:'Lux & Umbra',selectedRank:1}));
  assert.match(markup,/Crit\. DMG/); assert.doesNotMatch(markup,/Crit Rate|Crit\. Rate/); assert.match(markup,/48\.6%/);
});

test('all five passive ranks render correct caps, crossed triggers and independent DEF effect', () => {
  const Passive=load('components/WeaponPassiveDetails').default;
  for (const [i,r] of weapon.passive.ranks.entries()) {
    assert.deepEqual(plain([r.atkBonusPercent,r.heavyAttackDmgAmplificationCapPercent,r.echoSkillDmgAmplificationCapPercent,r.defIgnoredPercent]),[[12,24,24,8],[15,30,30,10],[18,36,36,12],[21,42,42,14],[24,48,48,16]][i]);
    const html=renderToStaticMarkup(React.createElement(Passive,{reference:weapon,rank:r.rank}));
    assert.match(html,new RegExp(r.heavyAttackDmgAmplificationCapPercent+'%')); assert.match(html,/Duration: 6s/); assert.match(html,/Upon dealing Echo Skill DMG/); assert.match(html,/Upon dealing Heavy Attack DMG/);
    assert.match(html,/While both/); assert.match(html,/Unconditional grant/);
  }
});

test('all skill and chain mappings resolve exact source keys including literal encoded punctuation', () => {
  const assets=load('characterReferenceAssets');
  assert.equal(Object.keys(assets.galbrenaSkillIconPaths).length,7);assert.equal(Object.keys(assets.galbrenaChainIconPaths).length,6);
  for (const [id,p] of Object.entries({...assets.galbrenaSkillIconPaths,...assets.galbrenaChainIconPaths})) {
    assert(fs.existsSync(path.join(__dirname,'../src',p.slice(2))));
    assert.equal((id in assets.galbrenaChainIconPaths ? assets.getChainNodeIcon('galbrena',id) : assets.getCharacterSkillIcon('galbrena',id)),'opaque:'+path.join(__dirname,'../src',p.slice(2)));
  }
  assert.match(assets.galbrenaChainIconPaths[character.chain[2].id],/Hunter%27s/);
  assert.match(assets.galbrenaChainIconPaths[character.chain[4].id],/Fades%2C/);
  assert.match(assets.galbrenaChainIconPaths[character.chain[5].id],/am%2C/);
  assert(assets.getNormalAttackIcon('Pistols')); assert.equal(assets.getCharacterSkillIcon('galbrena','tune-break'),undefined);
});

test('Galbrena skill, chain and weapon settings survive normalization without leaking to existing builds', () => {
  let s=settings.normalizeBuildSettings({chainLevels:{aemeath:3,hsin:2}});
  s=settings.updateSkillLevel(s,'galbrena','forte-circuit',7);s=settings.updateChainLevel(s,'galbrena',4);s=settings.selectBuildWeapon(s,'lux-and-umbra','Pistols');s=settings.updateWeaponRank(s,5);
  const echoes=Array.from({length:5},()=>({echoId:'mourning-aix',cost:4,setId:'celestial-light',subStats:[]}));
  const library={version:1,lastCharacterId:'galbrena',roverElements:{},settings:s,builds:{galbrena:{echoes,selectedIndex:0,weapon:s.weapon,observed:{weaponLevel:30,weaponAscension:1}},aemeath:{echoes,selectedIndex:0,weapon:null}}};
  const result=load('buildStorage').normalizeBuildLibrary(plain(library));
  assert(result);assert.equal(result.settings.skillLevels.galbrena['forte-circuit'],7);assert.equal(result.settings.chainLevels.galbrena,4);assert.equal(result.settings.chainLevels.aemeath,3);assert.equal(result.settings.chainLevels.hsin,2);
  assert.deepEqual(plain(result.builds.galbrena.weapon),{weaponId:'lux-and-umbra',rank:5});assert.equal(result.builds.galbrena.observed.weaponLevel,30);
});

test('existing tree and chain components expose five tracks, two inherents, Outro and six inspection targets', () => {
  const SkillBar=load('components/SkillBar').default, Chain=load('components/ResonanceChain').default;
  const html=renderToStaticMarkup(React.createElement(SkillBar,{embedded:true,characterId:'galbrena',characterName:'Galbrena',weaponType:'Pistols',chainLevel:3,reference:character,levels:settings.getSkillLevels(settings.normalizeBuildSettings(undefined),'galbrena'),onLevelChange:()=>{}}));
  for (const label of ['Normal Attack details','Resonance Skill details','Forte Circuit details','Resonance Liberation details','Intro Skill details','Oathbound Hunt inherent details','Sin Feaster inherent details','Outro Skill details']) assert(html.includes(label),label);
  assert(html.includes('Standard Tune Break details'));
  assert(!html.includes('"Tune Break details"'));
  const chainHtml=renderToStaticMarkup(React.createElement(Chain,{compact:true,characterId:'galbrena',characterName:'Galbrena',reference:character,level:3,onChange:()=>{}}));
  for(const node of character.chain)assert(chainHtml.includes('Inspect S'+node.sequence+':'),node.name);
  assert.equal((chainHtml.match(/>Active</g)||[]).length,3);assert.equal((chainHtml.match(/>Inactive</g)||[]).length,3);
});
