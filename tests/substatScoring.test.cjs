const {test}=require('node:test'),assert=require('node:assert/strict');
const React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
const load=require('./helpers/loadSource.cjs')();
const ref=load('substatReference'),score=load('scoring'),drafts=load('echoDraft');
const {charactersData}=load('data'),history=load('buildHistory'),storage=load('buildStorage'),settings=load('buildSettings');
const {applyOfficialScan,emptyOfficialScan}=load('officialBuildScan');
const plain=x=>JSON.parse(JSON.stringify(x));
const weights={'Crit Rate':1,'Crit DMG':1,'ATK%':.75,'Energy Regen':.55,'Heavy Attack DMG Bonus':.65,'ATK':.25,'HP%':.01};
const echo=(subStats=[])=>({echoId:'mourning-aix',cost:4,setId:'celestial-light',mainStat:'Crit Rate',mainStatValue:22,flatAtk:150,subStats});
const max=type=>({type,value:ref.substatRanges[type].maximum});
const ideal=(profile=weights)=>echo(score.scoringProfile(profile).idealTypes.map(max));
const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
const characterById=id=>charactersData.find(c=>c.id===id);
const profile=id=>characterById(id).weights;

const approved={HP:[320,580],ATK:[30,60],DEF:[40,70],'HP%':[6.4,11.6],'ATK%':[6.4,11.6],'DEF%':[8.1,14.7],'Crit Rate':[6.3,10.5],'Crit DMG':[12.6,21],'Energy Regen':[6.8,12.4],'Basic Attack DMG Bonus':[6.4,11.6],'Heavy Attack DMG Bonus':[6.4,11.6],'Resonance Skill DMG Bonus':[6.4,11.6],'Resonance Liberation DMG Bonus':[6.4,11.6]};
for(const [type,[minimum,maximum]] of Object.entries(approved))test(`documented ${type} endpoints, range quality and useful minimum contribution`,()=>{
 assert.deepEqual(plain(ref.substatRanges[type]),{minimum,maximum});
 near(ref.rollQuality(type,minimum),0);near(ref.rollQuality(type,maximum),100);
 assert.equal(ref.rollQuality(type,minimum-.001),null);assert.equal(ref.rollQuality(type,maximum+.001),null);
 const result=score.scoreEchoSubstats(echo([{type,value:minimum}]),{[type]:1});
 assert(result.score>0);near(result.numerator,minimum/maximum);assert.equal(result.knownCount,1);assert.equal(result.status,'partial');
 near(score.calculateEchoScore(echo([{type,value:maximum}]),{[type]:1}),100);
});

test('unique 5-slot direct weights normalize rolls against official 5-star max values',()=>{
 const aemeath=characterById('aemeath');
 const result=score.scoreEchoSubstats(echo([{type:'Crit Rate',value:6.3},{type:'Crit DMG',value:12.6}]),aemeath);
 assert.equal(result.rows[0].weight,1);assert.equal(result.rows[1].weight,1);
 near(result.rows[0].contribution,6.3/10.5);near(result.rows[1].contribution,12.6/21);
 near(result.denominator,3.95);
 near(result.substatScore,100*(0.6+0.6)/3.95);
 near(result.score,result.substatScore);
 assert.equal(result.mainStat.fit,'optimal');
 assert.equal(result.rows[2].weight,null);
});
test('ideal five distinct maximums score 100; lower-priority maximums fall below full ideal',()=>{
 const top=ideal(),result=score.scoreEchoSubstats(top,weights);near(result.score,100);assert.equal(result.status,'complete');
 const low=echo([max('ATK'),max('HP%'),max('HP'),max('DEF'),max('DEF%')]);
 assert(score.calculateEchoScore(low,weights)<result.score);assert.equal(score.scoreEchoSubstats(low,weights).status,'complete');
 assert(!score.scoringProfile(weights).idealTypes.includes('ATK'));
});
test('increasing any valid positive-weight roll is monotonic; arbitrary in-range numbers do not assert legal ladders',()=>{
 for(const type of ref.substatTypes){let previous=-1;const {minimum,maximum}=ref.substatRanges[type];for(const fraction of [0,.01,.37,.5,1]){
  const value=minimum+(maximum-minimum)*fraction,result=score.scoreEchoSubstats(echo([{type,value}]),{[type]:1});assert(result.score>=previous);previous=result.score;
 }}
 assert.equal(ref.substatTypes.length,13);assert.equal(ref.isSubstatType('Healing Bonus'),false);assert.equal(ref.isSubstatType('Fusion DMG Bonus'),false);
});
test('sparse, absent, zero and invalid profiles remain explicit with finite metadata',()=>{
 for(const w of [{},{'Healing Bonus':1},{ATK:0},{ATK:-1},{ATK:Infinity},{ATK:NaN},{ATK:1e308},{ATK:5e307}]){
  const a=score.scoreEchoSubstats(ideal(),w),b=score.scoreBuildSubstats([],w);assert.equal(a.score,null);assert.equal(b.score,null);assert.equal(a.status,'unavailable');assert(Number.isFinite(b.denominator));
 }
 const sparse=score.scoreEchoSubstats(echo([max('Crit Rate'),max('Crit DMG'),max('HP'),max('DEF'),max('ATK')]),{'Crit Rate':1,'Crit DMG':1});near(sparse.score,100);assert.equal(sparse.profile.idealTypes.length,2);assert.equal(sparse.rows[2].weight,null);assert.equal(sparse.rows[2].contribution,null);
 assert.equal(score.scoringProfile({'Crit Rate':undefined,'ATK%':1}).available,true);
 const generic=score.scoreEchoSubstats(echo([max('HP')]),{});assert.equal(generic.rows[0].quality,100);assert.equal(generic.score,null);
});
test('unknown, zero, negative, nonfinite, out-of-range and duplicate rows are excluded without mutation',()=>{
 for(const value of [0,-1,NaN,Infinity,-Infinity,6.2,10.6,1e308]){
  const input=echo([{type:'Crit Rate',value}]);const result=score.scoreEchoSubstats(input,weights);
  assert.equal(result.numerator,0);assert.equal(result.status,'invalid');assert.equal(result.rows[0].quality,null);assert(Object.is(input.subStats[0].value,value));
 }
 const unknown=score.scoreEchoSubstats(echo([]),weights);assert.equal(unknown.status,'partial');assert.equal(unknown.knownCount,0);assert.equal(unknown.score,0);
 const d=echo([max('Crit Rate'),max('Crit Rate'),max('Crit DMG')]),before=plain(d),duplicate=score.scoreEchoSubstats(d,weights);
 assert.equal(duplicate.knownCount,1);near(duplicate.numerator,1);assert.match(duplicate.rows[0].issues.join(),/Duplicate/);assert.match(duplicate.rows[1].issues.join(),/Duplicate/);assert.deepEqual(plain(d),before);
 const extra=score.scoreEchoSubstats(echo([...ideal().subStats,max('HP')]),weights);assert.equal(extra.status,'invalid');assert.equal(extra.rows[5].contribution,null);
 const ineligible=score.scoreEchoSubstats(echo([{type:'Healing Bonus',value:12}]),weights);assert.equal(ineligible.status,'invalid');
});
test('representation tolerance caps normalizedRoll at 1 without mutating stored values',()=>{
 const value=10.5+1e-10,result=score.scoreEchoSubstats(echo([{type:'Crit Rate',value}]),weights);assert.equal(result.rows[0].valid,true);assert.equal(result.rows[0].value,value);assert.equal(result.rows[0].normalizedRoll,1);
 assert.equal(ref.rollQuality('Crit Rate',10.50001),null);
});
test('partial rows and absent build slots keep complete denominators; zero profile does not produce perfect scores',()=>{
 const top=ideal(),full=score.scoreEchoSubstats(top,weights),partial=score.scoreEchoSubstats(echo(top.subStats.slice(0,3)),weights);
 assert.equal(partial.denominator,full.denominator);assert.equal(partial.knownCount,3);assert(partial.score<100);assert.equal(partial.status,'partial');
 const build=score.scoreBuildSubstats([top],weights);near(build.score,20);near(build.denominator,5*full.denominator);assert.equal(build.knownCount,5);assert.equal(build.echoes.length,5);assert.equal(build.status,'partial');
 near(score.calculateBuildScore(Array.from({length:5},()=>top),weights),100);near(score.calculateBuildScore([],weights),0);
});
test('bare-weight substat calls stay independent of main stat while character calls evaluate main stat',()=>{
 const original=ideal(),altered={...original,cost:1,setId:'moonlit-clouds',mainStat:'HP%',mainStatValue:999,secondaryMainStat:{type:'ATK',value:150}};
 near(score.calculateEchoScore(original,weights),score.calculateEchoScore(altered,weights));
 assert.equal(score.scoreEchoSubstats(altered,weights).legacySecondaryScore,37.5);
 assert.equal(score.scoreEchoSubstats({...altered,secondaryMainStat:{type:'HP',value:2280}},weights).legacySecondaryScore,0);
 const separate=score.scoreEchoSubstats(echo([max('ATK'),max('ATK%')]),{ATK:.25,'ATK%':.75});assert.equal(separate.knownCount,2);near(separate.numerator,1);
 const overlapping=score.scoreEchoSubstats({...ideal({'Crit Rate':1}),mainStat:'Crit Rate'},{'Crit Rate':1});near(overlapping.score,100);
});
test('actual ATK, HP, DEF and support profiles resolve role-driven weights; missing Rover base weights unavailable',()=>{
 for(const id of ['aemeath','cartethyia','taoqi','mornye','verina','shorekeeper']){
  const char=characterById(id),p=score.resolveCharacterScoringProfile(char);assert(p.available,id);
  const selected=p.idealTypes.map(max);for(const type of ref.substatTypes)if(!selected.some(s=>s.type===type)&&selected.length<5)selected.push(max(type));
  const optimalMain=p.archetype==='support-healer'?'Healing Bonus':'Crit Rate';
  const result=score.scoreEchoSubstats({...echo(selected),cost:4,mainStat:optimalMain},char);
  near(result.score,100);
 }
 assert.equal(score.resolveCharacterScoringProfile(characterById('rover-m')).available,false);
 const rover=load('roverData').roverVariants['rover-m'].Aero;
 assert(score.resolveCharacterScoringProfile({...characterById('rover-m'),...rover,element:'Aero'}).available);
 for(const character of charactersData)for(const value of Object.values(character.weights))assert(Number.isFinite(value)&&value>=0);
});
test('percentage tiers use 5-tier SSS/SS/S/A/B mapping with B floor and cap mismatched main stats',()=>{
 assert.equal(score.getScoreTier(100).label,'SSS');assert.equal(score.getScoreTier(86).label,'SSS');
 assert.equal(score.getScoreTier(85.9).label,'SS');assert.equal(score.getScoreTier(76).label,'SS');
 assert.equal(score.getScoreTier(75.9).label,'S');assert.equal(score.getScoreTier(66).label,'S');
 assert.equal(score.getScoreTier(65.9).label,'A');assert.equal(score.getScoreTier(55).label,'A');
 assert.equal(score.getScoreTier(54.9).label,'B');assert.equal(score.getScoreTier(30).label,'B');
 assert.equal(score.getScoreTier(0).label,'B');
 assert.equal(score.getScoreTier(null).label,'Unavailable');assert.equal(score.getScoreTier(NaN).label,'Unavailable');
 assert.equal(score.getScoreTier(95,'mismatch').label,'B');
});
test('manual Save/Cancel, scanner application, reload, history restore and Undo derive scores without rewriting contents',()=>{
 const aemeath=characterById('aemeath'),initial=echo([{type:'Crit Rate',value:6.3}]),beforeScore=score.calculateEchoScore(initial,aemeath),draft=drafts.createEchoDraft(initial);
 draft.rows[0].value='10.5';assert.equal(score.calculateEchoScore(initial,aemeath),beforeScore);
 const saved=drafts.saveEchoDraft(draft,initial);assert(score.calculateEchoScore(saved,aemeath)>beforeScore);
 const library={version:1,lastCharacterId:'aemeath',roverElements:{'rover-m':'Aero','rover-f':'Aero'},settings:settings.normalizeBuildSettings(undefined),builds:{aemeath:{echoes:Array.from({length:5},()=>initial),selectedIndex:0,weapon:null}}};
 const original=plain(library),scan={...emptyOfficialScan(),characterId:'aemeath',echoes:[{index:0,echoId:'mourning-aix',corrected:true,subStats:saved.subStats}]};
 const applied=applyOfficialScan(library,scan,[]),afterScore=score.calculateBuildScore(applied.builds.aemeath.echoes,aemeath);assert(afterScore>score.calculateBuildScore(library.builds.aemeath.echoes,aemeath));assert.deepEqual(plain(library),original);
 const doc=history.commitBuildDocument(history.createBuildDocument(library),applied,'screenshot-import','aemeath',library),reloaded=history.normalizeBuildDocument(plain(doc));
 near(score.calculateBuildScore(reloaded.library.builds.aemeath.echoes,aemeath),afterScore);
 const undo=history.undoLatestImport(reloaded);near(score.calculateBuildScore(undo.library.builds.aemeath.echoes,aemeath),score.calculateBuildScore(library.builds.aemeath.echoes,aemeath));
 const restored=history.restoreRevision(undo,doc.history.at(-1).id);near(score.calculateBuildScore(restored.library.builds.aemeath.echoes,aemeath),afterScore);
 const invalid=plain(library);invalid.builds.aemeath.echoes[0].subStats=[{type:'ATK%',value:0},{type:'Crit Rate',value:999}];
 const normalized=storage.normalizeBuildLibrary(invalid);assert.deepEqual(plain(normalized.builds.aemeath.echoes[0].subStats),invalid.builds.aemeath.echoes[0].subStats);
 assert.equal(score.scoreEchoSubstats(normalized.builds.aemeath.echoes[0],aemeath).status,'invalid');
 assert(!JSON.stringify(doc).includes(score.scoringVersion));
});
test('rendered Score details expose formula, Main Stat fit, coverage, source links, missing weights and correction path',()=>{
 const Card=load('components/EchoCard').default;
 const html=renderToStaticMarkup(React.createElement(Card,{echo:echo([{type:'Crit Rate',value:0}]),index:0,character:characterById('aemeath'),onChange:()=>{}}));
 for(const text of ['Echo score','Main: Optimal','Partial / invalid','Score details for Echo slot 1','Known valid coverage: 0/5','6.3–10.5%','Below documented minimum','Edit substats',score.scoringVersion,'prydwen.gg','fandom.com','not probability'])assert(html.includes(text),text);
 const unavailable=renderToStaticMarkup(React.createElement(Card,{echo:echo([max('Crit Rate')]),index:0,character:{weights:{}},onChange:()=>{}}));assert(unavailable.includes('Scoring unavailable'));assert(unavailable.includes('100.0%'));assert(!unavailable.includes('NaN'));
});

test('SUBSTAT_ROLL_TABLE ceilings, roll tiers, role-accurate scoring, and TBD unavailable handling', () => {
 assert.equal(score.SUBSTAT_ROLL_TABLE['Crit Rate'].max, 10.5);
 assert.equal(score.SUBSTAT_ROLL_TABLE['Crit DMG'].max, 21.0);
 assert.equal(score.SUBSTAT_ROLL_TABLE['ATK%'].max, 11.6);
 assert.equal(score.SUBSTAT_ROLL_TABLE['Energy Regen'].max, 12.4);
 assert.equal(score.SUBSTAT_ROLL_TABLE['DEF%'].max, 14.7);
 assert.equal(score.SUBSTAT_ROLL_TABLE.HP.max, 580);
 assert.equal(score.SUBSTAT_ROLL_TABLE.ATK.max, 70);
 assert.equal(score.SUBSTAT_ROLL_TABLE.DEF.max, 70);

 near(score.getSubstatCeilingRatio('Crit Rate', 10.5), 1);
 near(score.getSubstatCeilingRatio('Crit DMG', 21.0), 1);
 near(score.getSubstatCeilingRatio('ATK%', 11.6), 1);
 near(score.getSubstatCeilingRatio('Energy Regen', 12.4), 1);

 assert.equal(score.getSubstatRollTier('Crit Rate', 10.5).label, 'Max');
 assert.equal(score.getSubstatRollTier('Crit Rate', 9.3).label, 'High');
 assert.equal(score.getSubstatRollTier('Crit Rate', 7.5).label, 'Mid');
 assert.equal(score.getSubstatRollTier('Crit Rate', 6.3).label, 'Low');

 // Role-accurate profiles: Basic ATK DPS vs HP/ER Support vs DEF-scaler
 const camellya = score.resolveCharacterScoringProfile(characterById('camellya'));
 assert.equal(camellya.scalingStat, 'ATK');
 assert(camellya.weights['Basic Attack DMG Bonus'] >= 0.65);

 const shorekeeper = score.resolveCharacterScoringProfile(characterById('shorekeeper'));
 assert.equal(shorekeeper.archetype, 'support-healer');
 assert.equal(shorekeeper.scalingStat, 'HP');
 assert.equal(shorekeeper.weights['Energy Regen'], 1.0);
 const skEcho = { ...echo([{ type: 'Energy Regen', value: 12.4 }, { type: 'HP%', value: 11.6 }, { type: 'Crit DMG', value: 21.0 }, { type: 'HP', value: 580 }, { type: 'Crit Rate', value: 10.5 }]), cost: 4, mainStat: 'Healing Bonus' };
 near(score.scoreEchoSubstats(skEcho, characterById('shorekeeper')).score, 100);

 const taoqi = score.resolveCharacterScoringProfile(characterById('taoqi'));
 assert.equal(taoqi.scalingStat, 'DEF');
 assert(taoqi.weights['DEF%'] >= 0.75);

 // Upcoming TBD characters remain Unavailable rather than receiving fabricated weights
 for (const id of ['anna', 'luciel']) {
  const c = characterById(id);
  const p = score.resolveCharacterScoringProfile(c);
  assert.equal(p.available, false, `${id} should be unavailable`);
  const res = score.scoreEchoSubstats(echo([max('Crit Rate')]), c);
  assert.equal(res.status, 'unavailable');
  assert.equal(res.score, null);
  assert.equal(score.getScoreTier(res.score).label, 'Unavailable');
 }
});
