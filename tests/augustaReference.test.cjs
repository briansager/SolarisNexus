const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const React = require('react'), { renderToStaticMarkup } = require('react-dom/server');
const load = require('./helpers/loadSource.cjs')();
const { augustaReference: character } = load('augustaReference');
const { thunderflareDominionReference: weapon } = load('thunderflareDominionReference');
const settings = load('buildSettings'), progression = load('weaponProgression');
const plain = value => JSON.parse(JSON.stringify(value));
const skill = id => character.skills.find(row => row.id === id);

test('Augusta and Thunderflare extend unique compatible canonical records without auto-equipping', () => {
  const { charactersData }=load('data'), {weaponCatalog,getWeapon}=load('weaponData');
  const augusta=charactersData.find(r=>r.id==='augusta');
  assert.equal(charactersData.filter(r=>r.id==='augusta').length,1);
  assert.equal(augusta.reference,character); assert.equal(augusta.weaponType,'Broadblade');assert.equal(augusta.element,'Electro');assert.equal(augusta.rarity,5);
  assert.equal(weaponCatalog.length,125);assert.equal(weaponCatalog.filter(r=>r.id==='thunderflare-dominion').length,1);
  assert.equal(getWeapon('thunderflare-dominion').reference,weapon);assert.equal(getWeapon('thunderflare-dominion').secondaryStat.statType,'Crit Rate');
  assert(load('weaponSelection').filterWeapons('Broadblade','Thunderflare').some(r=>r.id==='thunderflare-dominion'));
  assert.equal(settings.normalizeBuildSettings(undefined).weapon,null);
  assert.equal(charactersData.find(r=>r.id==='galbrena').reference,load('galbrenaReference').galbrenaReference);
  assert.equal(getWeapon('lux-and-umbra').reference,load('luxUmbraReference').luxUmbraReference);
});

test('all14 supplied character checkpoints and independent cost totals retain decimals and source caveat', () => {
  assert.deepEqual(plain(character.checkpoints.map(r=>[r.ascension,r.level,r.baseHp,r.baseAtk,r.baseDef])),[
    [0,1,824,37,91],[0,20,2142.4,96.2,232.96],[1,20,2692.83,123.21,292.11],[1,40,4080.86,185,442.26],
    [2,40,4622.64,213.86,501.41],[2,50,5323.04,244.57,576.94],[3,50,5875.12,273.06,635.18],[3,60,6567.28,304.14,709.8],
    [4,60,7117.71,330.78,769.22],[4,70,7813,363.71,844.59],[5,70,8361.95,382.21,903.6],[5,80,9055.76,413.17,978.25],
    [6,80,9606.04,431.67,1037.26],[6,90,10300,462.5,1112.2],
  ]);
  assert.match(character.provenance.unresolved[0],/not independent verification/);
  const {totalUpgradeCosts}=load('referenceTypes');
  for(const r of [character,weapon])assert.deepEqual(plain(totalUpgradeCosts(r.ascensionCosts)),plain(r.suppliedAscensionTotals));
  assert.equal(character.suppliedAscensionTotals.materials['Luminous Calendula'],60);
  assert.equal(totalUpgradeCosts(weapon.passive.rankUpgradeCosts).shellCredit,100000);
  assert.equal(totalUpgradeCosts(weapon.ascensionCosts).shellCredit,330000);
});

test('all22 endpoint pairs remain literal including reconstructed and inconsistent source representations', () => {
  const expected=[
    ['28.90%','57.46%'],['33.70%×2','67.00%×2'],['33.00%×3','65.61%×3'],['32.51%×3','64.63%×3'],['23.34%×3','46.39%×3'],
    ['30.00%×2','59.65%×2'],['33.70%×2','67.00%×2'],['30.00%×2','59.65%×2'],['23.34%×3','46.39%×3'],['27.00%','53.68%'],['27.00%','53.68%'],['71.28%×3','141.72%×3'],['90.00%×2','178.93%×2'],
    ['110.00%×3','218.70%×3'],
    ['70.00%×2','139.17%×2'],['112.00% + 14.00%×2','222.67% + 27.84%×2'],['43.55% + 391.95%','86.59% + 779.24%'],['70.00%×2','139.17%×2'],
    ['16.59%×2 + 66.36%×3 + 16.59%×2 + 287.56%','32.99%×2 + 131.94%×3 + 32.99%×2 + 571.70%'],['60.00%','119.29%'],['20.00%×6 + 450.00% + 3.00%×10','39.76%×6 (238.58%) + 894.65% + 5.97%×10'],['50.00%×2','99.41%×2'],
  ];
  const actions=character.skills.flatMap(s=>s.actions).filter(a=>a.level1);
  assert.deepEqual(plain(actions.map(a=>[a.level1,a.level10])),expected);
  for(const a of actions)for(const level of [2,5,9])assert.equal(settings.scalingForLevel(a,level),undefined);
  const protector=skill('sunward-conquest').actions[2];
  assert.match(protector.sourceNotes[0],/reconstruction/);assert.match(protector.sourceNotes[1],/238\.58/);assert.match(protector.sourceNotes[1],/238\.56/);
});

test('classifications, resource corrections, shield formulas and S6 chain damage retain their categories', () => {
  const liberation=skill('sunward-conquest'),forte=skill('call-me-by-the-sun');
  assert.equal(liberation.category,'Resonance Liberation');
  assert.equal(liberation.actions[0].damageClassification,'Heavy Attack DMG');assert.equal(liberation.actions[2].damageClassification,'Heavy Attack DMG');
  assert.equal(liberation.actions[1].damageClassification,undefined);
  assert.equal(liberation.actions[0].energyCost,125);assert.equal(liberation.actions[0].concertoGain,20);assert.equal(liberation.actions[0].cooldownSeconds,25);
  assert.equal(liberation.actions[2].cooldownSeconds,3);
  assert.equal(forte.actions[2].damageClassification,'Heavy Attack DMG');assert.equal(forte.actions[3].damageClassification,'Resonance Skill DMG');
  assert.equal(forte.actions.length,4);assert.equal(forte.actions[2].concertoGain,7);
  assert.equal(skill('warriors-blade').actions[0].concertoGain,10);assert.match(skill('warriors-blade').actions[0].sourceNotes[0],/10s/);
  assert.match(skill('hunters-path').actions[10].sourceNotes[0],/full Ascendancy/);assert.match(skill('hunters-path').actions[10].sourceNotes[0],/Prowess/);
  assert.match(character.mechanics.join(' '),/650 \+ 5%/);assert.match(skill('glorys-favor').descriptions.join(' '),/350 \+ 2.5%/);
  assert.equal(character.chain[5].actions[0].damageClassification,'Heavy Attack DMG');assert.match(character.chain[5].actions[0].fixedScaling,/each 100%/);
  const inherents=character.nodes.filter(n=>n.kind==='inherent');
  assert.equal(inherents[0].skillId,'blazing-valor');assert.equal(inherents[1].skillId,'glorys-favor');
  assert.equal(character.nodes.filter(n=>n.kind==='stat').length,8);
});

test('existing tree exposes both inherents and five tracks while Outro stays in details without a tree position', () => {
  const SkillBar=load('components/SkillBar').default;
  const html=renderToStaticMarkup(React.createElement(SkillBar,{embedded:true,characterId:'augusta',characterName:'Augusta',weaponType:'Broadblade',chainLevel:0,reference:character,levels:settings.getSkillLevels(settings.normalizeBuildSettings(undefined),'augusta'),onLevelChange:()=>{}}));
  for(const name of ['Normal Attack details','Resonance Skill details','Forte Circuit details','Resonance Liberation details','Intro Skill details','Blazing Valor inherent details','Glory&#x27;s Favor inherent details','Additional skill details','Stat nodes 0/8','All On','All Off','+Crit Rate','+ATK','+1.2%','+2.8%','+1.8%','+4.2%'])assert(html.includes(name),name);
  const { getActiveForteStatBonuses, getForteStatNodeIds } = load('utils/forteStats');
  const offBonuses = getActiveForteStatBonuses(character, {});
  assert.equal(offBonuses.activeNodeCount, 0); assert.equal(offBonuses.critRate, 0); assert.equal(offBonuses.atkPct, 0);
  const allOnMap = Object.fromEntries(getForteStatNodeIds(character).map(id => [id, true]));
  const onBonuses = getActiveForteStatBonuses(character, allOnMap);
  assert.equal(onBonuses.activeNodeCount, 8); assert.equal(onBonuses.critRate, 8); assert.equal(onBonuses.atkPct, 12);
  assert.equal(skill('battlesong-of-the-unyielding').treeVisibility, undefined);
  assert(html.includes('Outro Skill details'));
  assert(html.includes('Standard Tune Break details'));
  assert(!html.includes('"Tune Break details"'));
  assert(character.skills.some(s=>s.category==='Outro Skill'));
});

test('all14 Thunderflare checkpoints use the distinct high-ATK Crit Rate table and retain boundary ambiguity', () => {
  assert.deepEqual(plain(weapon.checkpoints.map(r=>[r.ascension,r.level,r.baseAtk,r.critRatePercent])),[
    [0,1,54,2.7],[0,20,140,4.7],[1,20,176,4.7],[1,40,267,6.8],[2,40,303,6.8],[2,50,348,7.9],[3,50,384,7.9],
    [3,60,430,8.9],[4,60,466,8.9],[4,70,511,10],[5,70,547,10],[5,80,593,11],[6,80,629,11],[6,90,675,12.1],
  ]);
  assert.equal(progression.weaponCheckpoint('thunderflare-dominion',20,0).baseAtk,140);assert.equal(progression.weaponCheckpoint('thunderflare-dominion',20,1).baseAtk,176);
  assert.equal(progression.weaponCheckpoint('thunderflare-dominion',20,undefined),undefined);
  const observed=progression.editWeaponObservation({weaponLevel:20,weaponAscension:1},'thunderflare-dominion','weaponLevel',30);assert.equal(observed.weaponAscension,1);
  assert.equal(progression.weaponCheckpoint('thunderflare-dominion',30,1),undefined);
  const Details=load('components/ReferenceDetails').WeaponReferenceDetails;
  const html=renderToStaticMarkup(React.createElement(Details,{reference:weapon,name:'Thunderflare Dominion',selectedRank:1}));
  assert.match(html,/12\.1%/);assert.match(html,/675/);assert.doesNotMatch(html,/Crit\. DMG/);
});

test('rank1–5 separates DMG Bonus from amplification and labels calculated five-stack DEF maximums', () => {
  const Passive=load('components/WeaponPassiveDetails').default;
  const expected=[[12,20,7.2,36],[15,25,8.4,42],[18,30,9.6,48],[21,35,10.8,54],[24,40,12,60]];
  for(const [i,rank] of weapon.passive.ranks.entries()) {
    const [atk,bonus,perStack,max]=expected[i];assert.deepEqual(plain([rank.atkBonusPercent,rank.heavyAttackDmgBonusPercent,rank.heavyAttackDefIgnoredPerStackPercent]),[atk,bonus,perStack]);
    const html=renderToStaticMarkup(React.createElement(Passive,{reference:weapon,rank:rank.rank}));
    assert.match(html,new RegExp('Calculated maximum: '+max+'%'));assert.match(html,/requires 5 active stacks, not always active/);
    assert.match(html,/Heavy Attack DMG Bonus/);assert.doesNotMatch(html,/DMG Amplification|RES ignored/);
    assert.match(html,/Intro Skill OR Resonance Skill/);assert.match(html,/Obtaining a Shield/);assert.match(html,/Duration: 15s/);assert.match(html,/Duration: 7s/);assert.match(html,/Trigger interval: 0\.5s/);
  }
});

test('exact icon mappings preserve encoded filenames and explicit chain sequence order', () => {
  const a=load('characterReferenceAssets');
  assert.equal(Object.keys(a.augustaSkillIconPaths).length,7);assert.equal(Object.keys(a.augustaChainIconPaths).length,6);
  const expected=['Stained_in_Scorched_Earth','Cleansed_in_Crimson_War','Forged_in_Rot_and_Ruin','Ascent_in_Sun_and_Glory','Unshaken_in_Wrathful_Tides','Engraved_in_Radiant_Light'];
  character.chain.forEach((node,i)=>assert(a.augustaChainIconPaths[node.id].endsWith('Sequence_Node_'+expected[i]+'.png')));
  for(const [id,p] of Object.entries({...a.augustaSkillIconPaths,...a.augustaChainIconPaths})) {
    assert(fs.existsSync(path.join(__dirname,'../src',p.slice(2))));
    assert.equal(id in a.augustaChainIconPaths ? a.getChainNodeIcon('augusta',id) : a.getCharacterSkillIcon('augusta',id),'opaque:'+path.join(__dirname,'../src',p.slice(2)));
  }
  assert.match(a.augustaSkillIconPaths['warriors-blade'],/%27/);assert.match(a.augustaSkillIconPaths['glorys-favor'],/%27/);assert(a.getNormalAttackIcon('Broadblade'));
});

test('skill, chain and weapon settings persist independently and all S0–S6 activation prefixes remain correct', () => {
  const echoes=Array.from({length:5},()=>({echoId:'mourning-aix',cost:4,setId:'celestial-light',subStats:[]}));
  for(let level=0;level<=6;level++) {
    let s=settings.normalizeBuildSettings({chainLevels:{galbrena:4,aemeath:3,hsin:2}});
    s=settings.updateChainLevel(s,'augusta',level);s=settings.updateSkillLevel(s,'augusta','resonance-liberation',7);s=settings.selectBuildWeapon(s,'thunderflare-dominion','Broadblade');s=settings.updateWeaponRank(s,4);
    const doc={version:1,lastCharacterId:'augusta',roverElements:{},settings:s,builds:{augusta:{echoes,selectedIndex:0,weapon:s.weapon,observed:{weaponLevel:30,weaponAscension:1}},galbrena:{echoes,selectedIndex:0,weapon:null}}};
    const loaded=load('buildStorage').normalizeBuildLibrary(plain(doc));assert(loaded);assert.equal(loaded.settings.chainLevels.augusta,level);assert.equal(loaded.settings.chainLevels.galbrena,4);assert.equal(loaded.settings.chainLevels.aemeath,3);
    assert.equal(loaded.settings.skillLevels.augusta['resonance-liberation'],7);assert.equal(loaded.builds.augusta.weapon.rank,4);assert.equal(loaded.builds.augusta.observed.weaponLevel,30);
    assert.deepEqual(plain(settings.activeChainSequences(level)),Array.from({length:level},(_,i)=>i+1));
  }
});
