const { test }=require('node:test'); const assert=require('node:assert/strict');
const React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
const load=require('./helpers/loadSource.cjs')();
const history=load('buildHistory'), storage=load('buildStorage'), settings=load('buildSettings');
const {planDirectImport}=load('directImport'),{applyOfficialScan,emptyOfficialScan}=load('officialBuildScan');
const {GuestBuildProvider,SupabaseBuildProvider,RevisionConflict,SessionChanged,documentStorageKey}=load('buildProvider');
const progression=load('weaponProgression');
const plain=value=>JSON.parse(JSON.stringify(value));
function fixture(){const echoes=Array.from({length:5},()=>({echoId:'mourning-aix',cost:4,setId:'celestial-light',mainStat:'Crit Rate',mainStatValue:22,flatAtk:150,subStats:[{type:'ATK%',value:0}]}));return{version:1,lastCharacterId:'hsin',roverElements:{'rover-m':'Aero','rover-f':'Aero'},settings:settings.updateChainLevel(settings.normalizeBuildSettings(undefined),'aemeath',4),builds:{hsin:{echoes:plain(echoes),selectedIndex:0,weapon:{weaponId:'blooming-jadehaven',rank:4}},aemeath:{echoes,selectedIndex:0,weapon:{weaponId:'everbright-polestar',rank:5}}}};}
const recognized=()=>({...emptyOfficialScan(),characterId:'aemeath',characterCandidates:['aemeath'],weaponId:'everbright-polestar',observed:{characterLevel:90,weaponLevel:90},echoes:[{index:0,echoId:'sigillum',cost:4,setId:'trailblazing-star',mainStat:'Crit DMG',mainStatValue:44,secondaryMainStat:{type:'ATK',value:150},subStats:[{type:'Crit Rate',value:6.9}]}]});
function memory(){const data=new Map();return{getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)};}
function locks(){let queue=Promise.resolve();return{request:(_name,fn)=>{const result=queue.then(fn);queue=result.catch(()=>{});return result;}};}

test('direct canonical import preserves unknown fields, other builds and exact pre-import Undo snapshot',()=>{
 const before=fixture(),original=plain(before),plan=planDirectImport(recognized(),before);assert.equal(plan.requiresIdentity,false);assert.equal(plan.usable,true);
 const after=applyOfficialScan(before,plan.scan,[]);assert.equal(after.lastCharacterId,'aemeath');assert.equal(after.builds.aemeath.echoes[0].mainStatValue,44);assert.equal(after.builds.aemeath.echoes[0].subStats.length,1);assert.equal(after.builds.aemeath.weapon.rank,5);assert.equal(after.settings.chainLevels.aemeath,4);assert.deepEqual(plain(before),original);
 const doc=history.commitBuildDocument(history.createBuildDocument(before),after,'screenshot-import','aemeath',before);assert.deepEqual(plain(doc.history.map(row=>row.source)),['before-import','screenshot-import']);
 const undone=history.undoLatestImport(doc);assert.deepEqual(plain(undone.library.builds.aemeath),original.builds.aemeath);assert.deepEqual(plain(undone.library.builds.hsin),original.builds.hsin);assert.equal(undone.undo,undefined);
 const restored=history.restoreRevision(undone,doc.history[1].id);assert.equal(restored.library.builds.aemeath.echoes[0].echoId,'sigillum');assert.equal(restored.history.at(-1).source,'restore');
});
test('ambiguous identity requires confirmation; partial fields skip conflicts and keep usable independent data',()=>{
 const before=fixture(),ambiguous=recognized();ambiguous.characterCandidates=['aemeath','hsin'];assert.equal(planDirectImport(ambiguous,before).requiresIdentity,true);
 const partial=recognized();partial.weaponId='blooming-jadehaven';partial.echoes[0].cost=1;partial.skills={'resonance-skill':10};const plan=planDirectImport(partial,before);assert.equal(plan.scan.weaponId,undefined);assert.equal(plan.scan.echoes[0].skip,true);assert.equal(plan.usable,true);assert.ok(plan.attention.length);
 const after=applyOfficialScan(before,plan.scan,[]);assert.equal(after.builds.aemeath.echoes[0].echoId,'mourning-aix');assert.equal(after.settings.skillLevels.aemeath['resonance-skill'],10);
 assert.equal(planDirectImport({...emptyOfficialScan(),characterId:'aemeath',characterCandidates:['aemeath']},before).usable,false);
});
test('Undo of a newly created build removes only that build and retains later edits to another character',()=>{
 const before=fixture();delete before.builds.aemeath;const after=applyOfficialScan(before,recognized(),before.builds.hsin.echoes);let doc=history.commitBuildDocument(history.createBuildDocument(before),after,'screenshot-import','aemeath',before);
 const edited=plain(doc.library);edited.builds.hsin.echoes[0].subStats[0].value=9.9;doc=history.commitBuildDocument(doc,edited,'manual','hsin');const undone=history.undoLatestImport(doc);assert.equal(undone.library.builds.aemeath,undefined);assert.equal(undone.library.builds.hsin.echoes[0].subStats[0].value,9.9);assert.equal(undone.library.lastCharacterId,'hsin');
});
test('history is bounded, IDs stable, revisions unique and snapshots survive normalized reload',()=>{
 let doc=history.createBuildDocument(fixture());for(let i=0;i<40;i++){const lib=plain(doc.library);lib.builds.aemeath.echoes[0].mainStatValue=i;doc=history.commitBuildDocument(doc,lib,'manual','aemeath');}
 assert.equal(doc.history.length,20);assert.equal(new Set(doc.history.map(row=>row.id)).size,20);assert.equal(new Set(doc.history.map(row=>row.buildId)).size,1);assert.equal(doc.history[0].buildId,'character:aemeath');assert.deepEqual(plain(history.normalizeBuildDocument(plain(doc))),plain(doc));
});
test('guest/account migration requires every conflict choice and backs up the replaced account revision',()=>{
 const guest=fixture(),account=fixture();guest.builds.aemeath.echoes[0].mainStatValue=44;const doc=history.createBuildDocument(account);assert.deepEqual(plain(history.guestMigrationConflicts(guest,account)),['aemeath']);assert.throws(()=>history.migrateGuestBuilds(doc,guest,{}),/every/);assert.throws(()=>history.migrateGuestBuilds(doc,guest,{aemeath:'later'}),/every/);
 const kept=history.migrateGuestBuilds(doc,guest,{aemeath:'account'});assert.equal(kept.library.builds.aemeath.echoes[0].mainStatValue,22);
 const migrated=history.migrateGuestBuilds(doc,guest,{aemeath:'guest'});assert.equal(migrated.library.builds.aemeath.echoes[0].mainStatValue,44);assert.equal(migrated.history[0].snapshot.build.echoes[0].mainStatValue,22);assert.equal(migrated.history.at(-1).source,'guest-migration');
});
test('two guest providers cannot silently overwrite the same revision; lack of locks and write failure are honest errors',async()=>{
 const data=memory(),lock=locks(),a=new GuestBuildProvider(data,lock),b=new GuestBuildProvider(data,lock);const base=fixture(),first=history.commitBuildDocument(history.createBuildDocument(base),base,'manual','hsin');const second=history.commitBuildDocument(history.createBuildDocument(base),base,'manual','hsin');
 const results=await Promise.allSettled([a.save(first,null),b.save(second,null)]);assert.equal(results.filter(r=>r.status==='fulfilled').length,1);assert.ok(results.find(r=>r.status==='rejected').reason instanceof RevisionConflict);assert.equal((await a.load()).revision,first.revision);
 await assert.rejects(new GuestBuildProvider(data,undefined).save(second,first.revision),/locks/);
 const failed=new GuestBuildProvider({getItem:()=>null,setItem:()=>{throw Error('quota');}},lock);await assert.rejects(failed.save(first,null),/quota/);assert.equal(JSON.parse(data.getItem(documentStorageKey)).revision,first.revision);
});
test('account saves use backend revision confirmation and reject stale sessions before/after requests',async()=>{
 let session={userId:'user-a',accessToken:'test-token-a',generation:1},release,calls=0;const deferred=new Promise(resolve=>release=resolve);const doc=history.commitBuildDocument(history.createBuildDocument(fixture()),fixture(),'manual','hsin');
 const provider=new SupabaseBuildProvider('https://example.supabase.co','sb_publishable_example',session,()=>session,async(_url,init)=>{calls++;assert.equal(init.headers.Authorization,'Bearer test-token-a');const body=JSON.parse(init.body);assert.equal(body.expected_revision,null);await deferred;return{ok:true,status:200,json:async()=>doc.revision};});
 const pending=provider.save(doc,null);session={userId:'user-b',accessToken:'test-token-b',generation:2};release();await assert.rejects(pending,SessionChanged);await assert.rejects(provider.load(),SessionChanged);assert.equal(calls,1);
 const conflict=new SupabaseBuildProvider('https://example.supabase.co','sb_publishable_example',session,()=>session,async()=>({ok:false,status:409}));await assert.rejects(conflict.save(doc,null),RevisionConflict);
 assert.throws(()=>new SupabaseBuildProvider('https://example.supabase.co','service_role_secret',session,()=>session),/publishable/);
});
test('signed out or re-signed-in sessions cannot consume a late account result',async()=>{
 let session={userId:'same-user',accessToken:'token',generation:1},release;const old=session;const provider=new SupabaseBuildProvider('https://example.supabase.co','sb_publishable_example',old,()=>session,()=>new Promise(resolve=>release=resolve));const pending=provider.load();session=null;release({ok:true,status:200,json:async()=>[]});await assert.rejects(pending,SessionChanged);
 session={...old,generation:2};await assert.rejects(provider.load(),SessionChanged);
});
test('level/phase checkpoints distinguish pre/post ascension without altering rank, and arbitrary pairs are rejected',()=>{
 for(const id of ['blooming-jadehaven','everbright-polestar']){const pre=progression.weaponCheckpoint(id,20,0),post=progression.weaponCheckpoint(id,20,1);assert.equal(pre.baseAtk,122);assert.equal(post.baseAtk,153);assert.equal(pre.critRatePercent,9.5);assert.equal(post.critRatePercent,9.5);assert.equal(progression.weaponCheckpoint(id,20,undefined),undefined);assert.equal(progression.weaponCheckpoint(id,30,1),undefined);assert.throws(()=>progression.setWeaponCheckpoint({},id,'30:1'));assert.throws(()=>progression.validateWeaponObservation(id,{weaponLevel:40,weaponAscension:0}));assert.deepEqual(plain(progression.setWeaponCheckpoint({characterLevel:90},id,'20:1')),{characterLevel:90,weaponLevel:20,weaponAscension:1});}
 const lib=fixture();lib.builds.aemeath.observed={weaponLevel:20,weaponAscension:1};const next=settings.updateWeaponRank(lib.settings,5);assert.equal(lib.builds.aemeath.observed.weaponAscension,1);assert.equal(next.chainLevels.aemeath,4);
});
test('new scanned rank stays unknown through reload, while rank-specific passive values stay independent',()=>{
 const before=fixture();before.builds.aemeath.weapon=null;const next=applyOfficialScan(before,recognized(),[]);assert.equal(next.builds.aemeath.weapon.rank,null);assert.equal(storage.normalizeBuildLibrary(plain(next)).builds.aemeath.weapon.rank,null);assert.equal(settings.passiveForRank(load('everbrightPolestarReference').everbrightPolestarReference,null),undefined);
 for(const [name,key,expected]of [['everbrightPolestarReference','defIgnoredPercent',[32,40,48,56,64]],['bloomingJadehavenReference','resonanceSkillDmgAmplificationPercent',[36,45,54,63,72]]]){const reference=load(name)[name];for(let rank=1;rank<=5;rank++)assert.equal(settings.passiveForRank(reference,rank)[key],expected[rank-1]);}
});
test('S0–S6 activates exactly the prefix, exact forms keep separate state, and missing descriptions never borrow Aemeath data',()=>{
 for(let level=0;level<=6;level++)assert.deepEqual(plain(settings.activeChainSequences(level)),Array.from({length:level},(_,i)=>i+1));
 let state=settings.updateChainLevel(settings.normalizeBuildSettings(undefined),'rover-m-aero',3);state=settings.updateChainLevel(state,'rover-m-havoc',1);assert.equal(settings.getChainLevel(state,'rover-m-aero'),3);assert.equal(settings.getChainLevel(state,'rover-m-havoc'),1);assert.equal(settings.getChainLevel(state,'hsin'),0);
 const Chain=load('components/ResonanceChain').default;const html=renderToStaticMarkup(React.createElement(Chain,{characterId:'hsin',characterName:'Hsin',level:0,onChange:()=>{throw Error('Inspection/render must not activate');}}));assert.ok(html.includes('S0 — no active nodes.'));assert.equal((html.match(/Description unavailable/g)||[]).length,6);assert.equal(html.includes('Aemeath'),false);
 const reference=load('aemeathReference').aemeathReference,replace=reference.chain.find(n=>n.sequence===3);const view=settings.skillPresentation(reference,replace.replacesSkillId,3);assert.deepEqual(plain(view.descriptions),plain(replace.replacementDescriptions));assert.notDeepEqual(plain(view.descriptions),plain(view.base.descriptions));
});


test('a newly observed level cannot silently keep an incompatible old phase, while an explicit invalid checkpoint fails',()=>{
 const before=fixture();before.builds.aemeath.observed={weaponLevel:20,weaponAscension:1};const result=recognized();const next=applyOfficialScan(before,result,[]);assert.equal(next.builds.aemeath.observed.weaponLevel,90);assert.equal(next.builds.aemeath.observed.weaponAscension,undefined);assert.equal(next.builds.aemeath.weapon.rank,5);
 result.observed.weaponAscension=1;assert.throws(()=>applyOfficialScan(before,result,[]),/supplied checkpoint/);
 const plan=planDirectImport(result,before);assert.equal(plan.scan.observed.weaponAscension,undefined);assert.equal(applyOfficialScan(before,plan.scan,[]).builds.aemeath.observed.weaponLevel,90);
});
test('account session identity is captured immutably even if the auth object is mutated in place',async()=>{
 const session={userId:'same',accessToken:'token',generation:1};const provider=new SupabaseBuildProvider('https://example.supabase.co','sb_publishable_example',session,()=>session,async()=>{throw Error('Must not send');});session.generation=2;await assert.rejects(provider.load(),SessionChanged);
});

test('an unverified weapon phase is not discarded merely because its catalog has no progression reference',()=>{
 const before=fixture();before.builds.aemeath.weapon={weaponId:'azure-oath',rank:3};before.builds.aemeath.observed={weaponLevel:20,weaponAscension:1};const result=recognized();result.weaponId='azure-oath';const next=applyOfficialScan(before,result,[]);assert.equal(next.builds.aemeath.observed.weaponAscension,1);assert.equal(next.builds.aemeath.weapon.rank,3);assert.equal(progression.weaponCheckpoint('azure-oath',90,1),undefined);
});
