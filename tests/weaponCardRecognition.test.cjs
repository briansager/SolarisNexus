const {test}=require('node:test');const assert=require('node:assert/strict');
const load=require('./helpers/loadSource.cjs')();
const {parseWeaponLevelText,agreedWeaponLevel,recognizeWeaponAscension}=load('weaponCardRecognition');
const {editWeaponObservation}=load('weaponProgression');
const plain=x=>JSON.parse(JSON.stringify(x));
test('weapon levels are parsed only in their localized LV/value context, including single digits and OCR substitutions',()=>{
 for(const [text,n] of [['LV.90',90],['lv.1',1],['IV.9O',90],['LV.I',1]])assert.equal(parseWeaponLevelText(text),n);
 for(const text of ['90','Ascension Level 6','LV.90 / 90','Character 90','LV.99','LV.0','LV.90 Rank 5','6 diamonds'])assert.equal(parseWeaponLevelText(text),undefined);
 assert.equal(parseWeaponLevelText('.1',true),1);assert.equal(parseWeaponLevelText('90',true),90);
});
test('localized candidates require agreement and preserve uncertainty instead of voting away disagreement',()=>{
 assert.equal(agreedWeaponLevel([90,90,undefined]),90);assert.equal(agreedWeaponLevel([1,1,1]),1);
 for(const candidates of [[90,1,90],[90,undefined,undefined],[],[undefined,undefined]])assert.equal(agreedWeaponLevel(candidates),undefined);
});
test('ascension needs six spatial filled diamonds; empty, partial, outline-only and gold blocks are not phase zero or six',()=>{
 const width=165,height=31;
 const image=mode=>{const d=new Uint8ClampedArray(width*height*4);for(let y=0;y<height;y++)for(let x=0;x<width;x++){let gold=mode==='block';for(let i=0;i<(mode==='partial'?5:6);i++){const dist=Math.abs(x-(14.3+25*i))+Math.abs(y-14.2);if(mode==='filled'||mode==='partial')gold||=dist<6; if(mode==='outline')gold||=dist>7&&dist<9;}let p=(y*width+x)*4;d[p]=gold?185:20;d[p+1]=gold?170:20;d[p+2]=gold?100:30;d[p+3]=255;}return d;};
 assert.equal(recognizeWeaponAscension(image('filled'),width,height),6);
 for(const mode of ['empty','partial','outline','block'])assert.equal(recognizeWeaponAscension(image(mode),width,height),undefined);
});
test('weapon observations do not require catalog statistics and supported old phases do not attach to conflicting level edits',()=>{
 assert.deepEqual(plain(editWeaponObservation({characterLevel:90},'bloodpacts-pledge','weaponLevel',90)),{characterLevel:90,weaponLevel:90});
 assert.deepEqual(plain(editWeaponObservation({weaponLevel:90},'bloodpacts-pledge','weaponAscension',6)),{weaponLevel:90,weaponAscension:6});
 assert.deepEqual(plain(editWeaponObservation({weaponLevel:20,weaponAscension:0},'everbright-polestar','weaponLevel',90)),{weaponLevel:90});
 assert.deepEqual(plain(editWeaponObservation({weaponLevel:90},'everbright-polestar','weaponAscension',6)),{weaponLevel:90,weaponAscension:6});
 assert.throws(()=>editWeaponObservation({},'training-rectifier','weaponLevel',91));
});
test('valid in-phase levels remain settings even when no numerical checkpoint exists',()=>{
 const {weaponCheckpoint}=load('weaponProgression');
 assert.deepEqual(plain(editWeaponObservation({weaponLevel:20,weaponAscension:1},'everbright-polestar','weaponLevel',30)),{weaponLevel:30,weaponAscension:1});
 assert.equal(weaponCheckpoint('everbright-polestar',30,1),undefined);
});
test('partial phase scans validate against a retained level; unknown and changed-weapon ranks are isolated',()=>{
 const {emptyOfficialScan,applyOfficialScan}=load('officialBuildScan');const {planDirectImport}=load('directImport');const {normalizeBuildSettings}=load('buildSettings');
 const echoes=Array.from({length:5},()=>({echoId:'mourning-aix',cost:4,setId:'celestial-light',subStats:[]}));
 const before={version:1,lastCharacterId:'aemeath',roverElements:{'rover-m':'Aero','rover-f':'Aero'},settings:normalizeBuildSettings(undefined),builds:{aemeath:{echoes,selectedIndex:0,weapon:{weaponId:'everbright-polestar',rank:5},observed:{weaponLevel:20,weaponAscension:1}}}};
 const scan={...emptyOfficialScan(),characterId:'aemeath',characterCandidates:['aemeath'],weaponId:'everbright-polestar',observed:{weaponAscension:6}};
 const plan=planDirectImport(scan,before);assert.equal(plan.scan.observed.weaponAscension,undefined);
 let next=applyOfficialScan(before,plan.scan,echoes);assert.equal(next.builds.aemeath.weapon.rank,5);assert.deepEqual(plain(next.builds.aemeath.observed),{weaponLevel:20,weaponAscension:1});
 scan.weaponId='bloodpacts-pledge';scan.observed={weaponLevel:90,weaponAscension:6};next=applyOfficialScan(before,scan,echoes);assert.equal(next.builds.aemeath.weapon.rank,null);assert.equal(next.builds.aemeath.observed.weaponLevel,90);assert.equal(next.builds.aemeath.observed.weaponAscension,6);
});
