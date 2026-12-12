const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const root = path.resolve(__dirname, '..');
const cache = new Map();
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
function load(name) {
  if (cache.has(name)) return cache.get(name);
  const exports = {}; cache.set(name, exports);
  const file = path.join(root, 'src', name + (fs.existsSync(path.join(root, 'src', name + '.ts')) ? '.ts' : '.tsx'));
  let source = fs.readFileSync(file, 'utf8');
  source = source.replace(/import\.meta\.glob<string>\(([\s\S]*?)\}\)/g, (_, pattern) => JSON.stringify(Object.fromEntries(walk(path.join(root, 'src/assets', pattern.includes('echoes') ? 'echoes' : pattern.includes('gameicons') ? 'gameicons' : 'sonata')).map(file => ['./' + path.relative(path.join(root, 'src'), file).replaceAll('\\', '/'), 'test:' + file])))).replaceAll('import.meta.env.DEV', 'false');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(code, { exports, console, require: request => request.startsWith('.') ? load(path.posix.normalize(path.posix.join(path.posix.dirname(name), request))) : require(request) });
  return exports;
}
const scan = load('officialBuildScan');
const model = load('echoModel');
const storage = load('buildStorage');
const settings = load('buildSettings');
const scoring = load('scoring');
const { charactersData } = load('data');
const EchoCard = load('components/EchoCard').default;
const plain = value => JSON.parse(JSON.stringify(value));
const stat = ([type, value]) => ({ type, value });
// Manually transcribed from the supplied real card. No personal image/UID is stored here.
function fixture() {
  const rows = [
    [['DEF%',10.9],['Crit Rate',6.9],['Crit DMG',19.8],['Resonance Skill DMG Bonus',7.1],['Basic Attack DMG Bonus',10.1]],
    [['Energy Regen',9.2],['Crit DMG',12.6],['Crit Rate',7.5],['Resonance Skill DMG Bonus',10.9],['ATK',40]],
    [['Heavy Attack DMG Bonus',7.1],['ATK%',10.1],['Crit DMG',12.6],['Crit Rate',6.3],['Resonance Liberation DMG Bonus',9.4]],
    [['DEF',40],['Resonance Liberation DMG Bonus',8.6],['Energy Regen',9.2],['Crit Rate',6.9],['Crit DMG',19.8]],
    [['Heavy Attack DMG Bonus',10.1],['Crit DMG',15],['Crit Rate',7.5],['DEF',40],['DEF%',10.9]],
  ];
  return { characterId:'aemeath', characterCandidates:['aemeath'], weaponId:'everbright-polestar', observed:{characterLevel:90,weaponLevel:90}, skills:Object.fromEntries(settings.skillTracks.map(track => [track.id,10])), notes:[], echoes:['sigillum','twin-nova-collapsar-blade','reminiscence-kronaclaw','iceglint-dancer','geospider-s4'].map((echoId,index)=>({index,echoId,cost:[4,3,3,1,1][index],setId:'trailblazing-star',mainStat:['Crit DMG','Fusion DMG Bonus','Fusion DMG Bonus','ATK%','ATK%'][index],mainStatValue:[44,30,30,18,18][index],secondaryMainStat:{type:index<3?'ATK':'HP',value:[150,100,100,2280,2280][index]},subStats:rows[index].map(stat)})) };
}
const fallback = () => Array.from({length:5},()=>({echoId:'mourning-aix',cost:4,setId:'celestial-light',mainStat:'Crit Rate',flatAtk:150,subStats:[{type:'Crit Rate',value:6.3}]}));
function library() { return {version:1,lastCharacterId:'hsin',roverElements:{'rover-m':'Aero','rover-f':'Aero'},settings:settings.updateSkillLevel(settings.normalizeBuildSettings(undefined),'hsin','resonance-skill',2),builds:{hsin:{echoes:fallback(),selectedIndex:2,weapon:{weaponId:'blooming-jadehaven',rank:4}}}}; }
module.exports = { fixture, load, library, fallback };

test('stat parsing handles separate value lines, wrapped labels, punctuation, percentage families, decimal commas and zero',()=>{
  for (const [text,expected] of [
    ['Fusion DMG Bonus\nQo, 30%',['Fusion DMG Bonus',30]],['Electro DMG Bonus\n9%. 30%',['Electro DMG Bonus',30]],['ATK\nX 18%',['ATK%',18]],
    ['Resonance Skill DMG 7.1%\nBonus',['Resonance Skill DMG Bonus',7.1]],
    ['Resonance Liberation 9.4%\nDMG Bonus',['Resonance Liberation DMG Bonus',9.4]],
    ['DEF 40',['DEF',40]],['DEF 10.9%',['DEF%',10.9]],['Crit. Rate 0.0%',['Crit Rate',0]],['ATK% 10,5%',['ATK%',10.5]],
  ]) assert.deepEqual(plain(scan.parseCardStat(text)),stat(expected));
  for(const text of ['DEF -1','ATK','unknown 90','Infinity','']) assert.equal(scan.parseCardStat(text),undefined);
});

test('canonical identities use full name phrases and explicit Rover form candidates; arbitrary text never returns the fixture',()=>{
  assert.deepEqual(plain(scan.resolveCharacterText('© Aemeath LV.90')),['aemeath']);
  assert.deepEqual(plain(scan.resolveCharacterText('Yangyang Xuanling')),['yangyang-xuanling']);
  assert.deepEqual(plain(scan.resolveCharacterText('The Shorekeeper')),['shorekeeper']);
  assert.equal(scan.resolveCharacterText('Rover').length,8);
  assert.deepEqual(plain(scan.resolveCharacterText('Aemeathish random text')),[]);
  assert.equal(scan.resolveWeaponText('Everbright Polestar'), 'everbright-polestar');
  assert.equal(scan.resolveWeaponText('Lux & Umbra'), 'lux-and-umbra');
  assert.equal(scan.resolveWeaponText('unknown weapon'),undefined);
});

test('skill-level OCR tolerates truncated Lv prefixes and never uses a level above the track range',()=>{
  for(const text of ['Lv.10/10','1V.10/10','.10/10']) assert.equal(scan.readDisplayedLevel(text,10),10);
  assert.equal(scan.readDisplayedLevel('LV.90'),90);
  assert.equal(scan.readDisplayedLevel('LV.90',10),undefined);
  assert.equal(scan.readDisplayedLevel('nothing'),undefined);
});

test('reviewed full build applies to the detected character in one immutable snapshot, preserving another saved build',()=>{
  const before=library(), copy=plain(before), result=fixture();
  const next=scan.applyOfficialScan(before,result,fallback());
  assert.equal(next.lastCharacterId,'aemeath');
  assert.equal(next.builds.hsin,before.builds.hsin);
  assert.deepEqual(plain(before),copy);
  assert.deepEqual(plain(next.builds.aemeath.echoes.map(row=>row.echoId)),result.echoes.map(row=>row.echoId));
  assert.deepEqual(plain(next.builds.aemeath.echoes.map(row=>row.secondaryMainStat)),result.echoes.map(row=>row.secondaryMainStat));
  assert.equal(next.builds.aemeath.weapon.rank,null); // An unrecognized new rank stays unknown.
  assert.equal(settings.getSkillLevels(next.settings,'hsin')['resonance-skill'],2);
  assert.deepEqual(Object.values(settings.getSkillLevels(next.settings,'aemeath')),[10,10,10,10,10]);
  assert.equal(settings.getChainLevel(next.settings,'aemeath'),0); // Unset default, never inferred from six decorations.
  assert.equal(next.builds.aemeath.observed.weaponAscension,undefined);
  // Role-driven v3 scoring: all 5 Echoes have Optimal main stats and top-5 unique denominator = 3.95.
  const aemeath = charactersData.find(row => row.id === 'aemeath');
  const buildScore = scoring.scoreBuildSubstats(next.builds.aemeath.echoes, aemeath);
  assert.equal(buildScore.status, 'complete');
  assert.ok(buildScore.echoes.every(slot => slot.mainStat?.fit === 'optimal'));
  assert.ok(buildScore.score > 45 && buildScore.score < 60);
});

test('the actual Echo-card component renders all five imported cards with prominent main values and correctly typed flat HP',()=>{
  const next=scan.applyOfficialScan(library(),fixture(),fallback());
  const character=charactersData.find(row=>row.id==='aemeath');
  const html=next.builds.aemeath.echoes.map((echo,index)=>renderToStaticMarkup(React.createElement(EchoCard,{echo,index,character,onChange:()=>{throw Error('Rendering must never edit state');}})));
  assert.ok(html[0].includes('44%')); assert.ok(html[1].includes('30%'));
  assert.ok(html[3].includes('18%')); assert.ok(html[3].includes('2280')); assert.equal(html[3].includes('2280%'),false);
  assert.ok(html[4].includes('DEF'));assert.ok(html[4].includes('10.9%'));
  assert.equal(html.reduce((n,text)=>n+(text.match(/class="echo-field"/g)||[]).length,0),25);
});

test('new Echo identities cannot silently inherit old main/substats; same identities preserve only unrecognized compatible fields',()=>{
  const before=library(); before.builds.aemeath={echoes:fallback(),selectedIndex:0,weapon:null};
  const result={...scan.emptyOfficialScan(),characterId:'aemeath',echoes:[{index:0,echoId:'sigillum',subStats:[]}]};
  let next=scan.applyOfficialScan(before,result,fallback());
  assert.equal(next.builds.aemeath.echoes[0].mainStat,undefined);
  assert.equal(next.builds.aemeath.echoes[0].flatAtk,undefined);
  assert.equal(next.builds.aemeath.echoes[0].subStats.length,0);
  result.echoes[0]={index:0,echoId:'mourning-aix',subStats:[{type:'Crit Rate',value:0}]};
  next=scan.applyOfficialScan(before,result,fallback());
  assert.equal(next.builds.aemeath.echoes[0].flatAtk,150);
  assert.equal(next.builds.aemeath.echoes[0].subStats[0].value,0);
});

test('empty, invalid and incompatible results do not mutate or clear saved builds',()=>{
  const before=library(),copy=plain(before);
  assert.throws(()=>scan.applyOfficialScan(before,{...scan.emptyOfficialScan(),characterId:'aemeath'},fallback()));
  assert.throws(()=>scan.applyOfficialScan(before,{...scan.emptyOfficialScan(),characterId:'aemeath',echoes:[{index:0,echoId:'invented',subStats:[]}]},fallback()));
  assert.throws(()=>scan.applyOfficialScan(before,{...fixture(),characterId:'hsin'},fallback()));
  const wrong=fixture();wrong.echoes[0].cost=1;assert.throws(()=>scan.applyOfficialScan(before,wrong,fallback()));
  assert.deepEqual(plain(before),copy);
});

test('unknown rank/chain remain unknown in scan data; the same weapon rank survives partial application',()=>{
  const before=library();before.builds.aemeath={echoes:fallback(),selectedIndex:0,weapon:{weaponId:'everbright-polestar',rank:5}};
  let configured=settings.updateChainLevel(before.settings,'aemeath',4);before.settings=configured;
  const result=fixture();const next=scan.applyOfficialScan(before,result,fallback());
  assert.equal(result.weaponRank,undefined); assert.equal(result.chainLevel,undefined);
  assert.equal(next.builds.aemeath.weapon.rank,5);assert.equal(settings.getChainLevel(next.settings,'aemeath'),4);
});

test('typed main/secondary data and imported levels survive storage round-trip; legacy flatAtk remains ATK',()=>{
  const next=scan.applyOfficialScan(library(),fixture(),fallback());
  const restored=storage.normalizeBuildLibrary(plain(next));
  assert.deepEqual(plain(restored.builds.aemeath),plain(next.builds.aemeath));
  assert.deepEqual(plain(model.secondaryMainStat(restored.builds.hsin.echoes[0])),{type:'ATK',value:150});
  const unknown=fixture();delete unknown.echoes[0].mainStat;delete unknown.echoes[0].mainStatValue;
  assert.ok(storage.normalizeBuildLibrary(plain(scan.applyOfficialScan(library(),unknown,fallback()))).builds.aemeath);
});

test('typed flat ATK preserves the separate legacy component; main stats never enter the substat percentage',()=>{
  const old=fallback()[0],weights={'ATK':.4,'HP':1,'Crit Rate':1};
  const typed={...old,flatAtk:undefined,secondaryMainStat:{type:'ATK',value:150}};
  assert.equal(scoring.calculateEchoScore(old,weights),scoring.calculateEchoScore(typed,weights));
  assert.equal(scoring.scoreEchoSubstats(typed,weights).legacySecondaryScore,60);
  const hp={...typed,secondaryMainStat:{type:'HP',value:2280},mainStatValue:44};
  assert.equal(scoring.calculateEchoScore(hp,weights),scoring.calculateEchoScore(typed,weights));
  assert.equal(scoring.scoreEchoSubstats(hp,weights).legacySecondaryScore,0);
});


test('explicit review corrections can clear fields; unknown numeric values cannot attach to an old main-stat type',()=>{
  const before=library();before.builds.aemeath={echoes:fallback(),selectedIndex:0,weapon:null};
  before.builds.aemeath.echoes[0].mainStatValue=22;
  const partial={...scan.emptyOfficialScan(),characterId:'aemeath',echoes:[{index:0,echoId:'mourning-aix',mainStatValue:44,subStats:[]}]};
  let next=scan.applyOfficialScan(before,partial,fallback());assert.equal(next.builds.aemeath.echoes[0].mainStatValue,22);
  partial.echoes[0]=scan.correctedCardEcho({echoId:'mourning-aix',cost:4,setId:'',subStats:[]},0);
  next=scan.applyOfficialScan(before,partial,fallback());assert.equal(next.builds.aemeath.echoes[0].mainStat,undefined);assert.equal(next.builds.aemeath.echoes[0].setId,'');assert.equal(next.builds.aemeath.echoes[0].subStats.length,0);
});

test('a cost-1 percentage primary is valid, while a mismatched primary cannot enter a new Echo',()=>{
  const result=fixture();result.echoes[3].mainStat='Crit Rate';
  assert.throws(()=>scan.applyOfficialScan(library(),result,fallback()),/compatible/);
  result.echoes[3].mainStat='ATK%';assert.equal(scan.applyOfficialScan(library(),result,fallback()).builds.aemeath.echoes[3].mainStat,'ATK%');
});

test('weapon-only observed levels require a confirmed weapon; invalid metadata fails before returning any new state',()=>{
  const before=library();const partial={...scan.emptyOfficialScan(),characterId:'hsin',observed:{weaponLevel:90}};
  assert.equal(scan.hasUsableOfficialScan(partial),false);assert.throws(()=>scan.applyOfficialScan(before,partial,fallback()));
  partial.observed.characterLevel=90;const next=scan.applyOfficialScan(before,partial,fallback());assert.equal(next.builds.hsin.observed.weaponLevel,undefined);assert.equal(next.builds.hsin.weapon.rank,4);
  partial.observed.characterLevel=100;assert.throws(()=>scan.applyOfficialScan(before,partial,fallback()));
});


test('alpha-masked artwork comparison tolerates lighting while rejecting blank templates and ambiguous candidates',()=>{
  const imageMath=load('scannerImageMath');const template=new Uint8ClampedArray(64*64*4),source=new Uint8ClampedArray(template.length);
  for(let i=0;i<template.length;i+=4){for(let c=0;c<3;c++){template[i+c]=80+((i+c*17)%120);source[i+c]=Math.round(template[i+c]*.7+20);}template[i+3]=source[i+3]=255;}
  assert.ok(imageMath.artworkCorrelation(source,template)>.99);
  assert.equal(imageMath.artworkCorrelation(source,new Uint8ClampedArray(template.length)),-1);
  assert.equal(imageMath.confidentImageMatch([{id:'a',score:.8},{id:'b',score:.8}],.45,.07),undefined);
  assert.equal(imageMath.confidentImageMatch([{id:'b',score:.7},{id:'a',score:.9}],.45,.07),'a');
  assert.equal(imageMath.confidentImageMatch([{id:'a',score:.4}],.45,.07),undefined);
});


test('unchecked Echo slots remain untouched while usable partial fields apply; all-unknown results cannot clear a build',()=>{
  const before=library();before.builds.aemeath={echoes:fallback(),selectedIndex:0,weapon:null};
  const result=fixture();result.echoes[0].skip=true;
  const next=scan.applyOfficialScan(before,result,fallback());assert.deepEqual(plain(next.builds.aemeath.echoes[0]),plain(before.builds.aemeath.echoes[0]));assert.equal(next.builds.aemeath.echoes[1].echoId,'twin-nova-collapsar-blade');
  const skipped={...scan.emptyOfficialScan(),characterId:'aemeath',echoes:result.echoes.map(row=>({...row,skip:true}))};assert.equal(scan.hasUsableOfficialScan(skipped),false);assert.throws(()=>scan.applyOfficialScan(before,skipped,fallback()));
});
