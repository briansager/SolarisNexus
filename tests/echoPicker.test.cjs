const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), ts = require('typescript');
const React = require('react'), { renderToStaticMarkup } = require('react-dom/server');
const load = require('./helpers/loadSource.cjs')();
const { echoDatabase } = load('echoData'), { sonataData } = load('sonataData');
const model = load('echoPickerModel'), drafts = load('echoDraft');
const plain = value => JSON.parse(JSON.stringify(value));
const original = () => ({ echoId:'cruisewing',cost:1,setId:'celestial-light',mainStat:'ATK',mainStatValue:18,flatAtk:150,subStats:[{type:'Crit Rate',value:6.9},{type:'ATK%',value:0}] });

test('default browsing covers the complete canonical catalog, grouping repeated records without counting them as unique', () => {
  const all=model.filterEchoCatalog(model.emptyEchoPickerFilters),groups=model.groupEchoCatalog(all);
  assert.equal(all.length,echoDatabase.length);assert.equal(new Set(all.map(e=>e.id)).size,echoDatabase.length);
  for(const echo of echoDatabase) {
    assert(all.includes(echo));
    const appearances=groups.filter(g=>g.echoes.includes(echo));
    assert.equal(appearances.length,echo.sonataSets.length,echo.id);
    for(const group of appearances)assert.equal(group.echoes.find(e=>e.id===echo.id),echo);
  }
  assert.deepEqual(plain(model.echoCatalogIssues()),[]);
});

test('search, Sonata and cost filters intersect; whitespace/case, reset and no-results are predictable', () => {
  const f={query:'  CRUISEWING ',sonataId:'rejuvenating-glow',cost:1};
  assert.deepEqual(plain(model.filterEchoCatalog(f).map(e=>e.id)),['cruisewing']);
  assert.equal(model.filterEchoCatalog({...f,cost:4}).length,0);
  assert.equal(model.filterEchoCatalog({...f,sonataId:'void-thunder'}).length,0);
  assert.equal(model.filterEchoCatalog({...f,query:'no such echo xxxxx'}).length,0);
  assert.equal(model.filterEchoCatalog({...model.emptyEchoPickerFilters}).length,echoDatabase.length);
  for(const cost of [1,3,4])assert(model.filterEchoCatalog({...f,query:'',sonataId:'',cost}).every(e=>e.cost===cost));
  const variants=echoDatabase.filter(e=>/Nightmare|Reminiscence/.test(e.name));assert(variants.length>0);
  for(const echo of variants)assert(model.filterEchoCatalog({...f,query:echo.name,sonataId:'',cost:'all'}).includes(echo));
});

test('each multi-Sonata group assigns its exact context, with no implicit first-Sonata fallback', () => {
  const echo=echoDatabase.find(e=>e.id==='cruisewing'),before=original();
  for(const setId of echo.sonataSets) {
    assert.equal(model.validateEchoChoice(echo.id,setId),echo);
    const draft=drafts.chooseEchoForDraft(drafts.createEchoDraft(before),echo.id,setId);
    assert.equal(draft.setId,setId);
    const groups=model.groupEchoCatalog(model.filterEchoCatalog({query:'cruisewing',sonataId:setId,cost:'all'}),setId);
    assert.equal(groups.length,1);assert.equal(groups[0].sonata.id,setId);
  }
  assert.throws(()=>model.validateEchoChoice(echo.id,''),/compatible Sonata/);
  assert.throws(()=>model.validateEchoChoice(echo.id,'void-thunder'),/compatible Sonata/);
});

test('changed identity clears all old rolls even at the same cost; cancelling leaves saved and unsaved drafts untouched', () => {
  const before=original(),snapshot=plain(before),draft=drafts.createEchoDraft(before);draft.mainValue='19.25';draft.rows[0].value='-';
  const unsaved=plain(draft),next=drafts.chooseEchoForDraft(draft,'fission-junrock','rejuvenating-glow');
  assert.deepEqual(plain(draft),unsaved);assert.deepEqual(plain(before),snapshot);
  assert.equal(next.main,'');assert.equal(next.mainValue,'');assert.equal(next.secondaryType,'');assert.equal(next.secondaryValue,'');assert(next.rows.every(r=>!r.type&&!r.value));
  const saved=drafts.saveEchoDraft(next,before);
  assert.deepEqual(plain(saved),{echoId:'fission-junrock',cost:1,setId:'rejuvenating-glow',subStats:[]});
  assert.equal(load('scoring').calculateEchoScore(saved,{'Crit Rate':1,'ATK%':1}),0);
  assert(!('flatAtk' in saved));assert(drafts.echoDraftDirty(next,before));
});

test('Sonata-only selection preserves unfinished input, typed zero/decimals and compatible legacy stats', () => {
  const before=original(),draft=drafts.createEchoDraft(before);draft.mainValue='19.250';draft.rows[0].value='-';
  const next=drafts.chooseEchoForDraft(draft,'cruisewing','moonlit-clouds');
  assert.equal(next.rows,draft.rows);assert.equal(next.rows[0].value,'-');assert.equal(next.mainValue,'19.250');
  next.rows[0]={type:'Crit Rate',value:'6.9'};next.secondaryType='HP';next.secondaryValue='0';next.rows[1]={type:'ATK%',value:'0'};
  const saved=drafts.saveEchoDraft(next,before);
  assert.equal(saved.mainStat,'ATK');assert.equal(saved.mainStatValue,19.25);assert.deepEqual(plain(saved.secondaryMainStat),{type:'HP',value:0});assert.equal(saved.subStats[1].value,0);
  const changed=drafts.chooseEchoForDraft(next,'fission-junrock','rejuvenating-glow');
  assert(!drafts.draftMainStatOptions(changed,before).includes('ATK'));
});

test('draft validation keeps unknowns empty and rejects incomplete, negative, nonnumeric and incompatible values', () => {
  const before=original();
  const draft=drafts.chooseEchoForDraft(drafts.createEchoDraft(before),'fission-junrock','rejuvenating-glow');
  for(const value of ['-1','NaN','Infinity','1.2.3'])assert.throws(()=>drafts.saveEchoDraft({...draft,main:'ATK%',mainValue:value},before),/positive decimal/);
  assert.throws(()=>drafts.saveEchoDraft({...draft,mainValue:'12'},before),/type and enter a value/);
  assert.throws(()=>drafts.saveEchoDraft({...draft,secondaryType:'HP'},before),/type and enter a value/);
  assert.throws(()=>drafts.saveEchoDraft({...draft,main:'Crit Rate',mainValue:'10'},before),/compatible/);
  assert.throws(()=>drafts.saveEchoDraft({...draft,setId:'celestial-light'},before),/compatible Sonata/);
  assert.throws(()=>drafts.saveEchoDraft({...draft,identity:''},before),/Choose an Echo/);
});

test('all five target-slot drafts save/reload independently, retaining other slots and other characters', () => {
  const {normalizeBuildLibrary}=load('buildStorage'),{normalizeBuildSettings}=load('buildSettings');
  for(let index=0;index<5;index++) {
    const echoes=Array.from({length:5},()=>original()),before=plain(echoes);
    let draft=drafts.chooseEchoForDraft(drafts.createEchoDraft(echoes[index]),'fission-junrock','rejuvenating-glow');
    draft={...draft,main:'ATK%',mainValue:'18.25',secondaryType:'ATK',secondaryValue:'150',rows:[{type:'Crit DMG',value:'19.8'},{type:'HP',value:'0'},...Array.from({length:3},()=>({type:'',value:''}))]};
    const updated=echoes.map((echo,i)=>i===index?drafts.saveEchoDraft(draft,echo):echo);
    const library={version:1,lastCharacterId:'aemeath',roverElements:{},settings:normalizeBuildSettings(undefined),builds:{aemeath:{echoes:updated,selectedIndex:index,weapon:null},galbrena:{echoes:before,selectedIndex:0,weapon:null}}};
    const loaded=normalizeBuildLibrary(plain(library));assert(loaded);
    assert.equal(loaded.builds.aemeath.echoes[index].mainStatValue,18.25);assert.equal(loaded.builds.aemeath.echoes[index].secondaryMainStat.value,150);assert.equal(loaded.builds.aemeath.echoes[index].subStats[1].value,0);
    for(let other=0;other<5;other++)if(other!==index)assert.deepEqual(plain(loaded.builds.aemeath.echoes[other]),before[other]);
    assert.deepEqual(plain(loaded.builds.galbrena.echoes),before);
  }
});

test('scanner-applied fields still edit, while unknown identity resolution preserves recognized fields from that card', () => {
  const {emptyOfficialScan,previewCardEcho,correctedCardEcho}=load('officialBuildScan');
  const row={index:2,setId:'rejuvenating-glow',mainStat:'ATK%',mainStatValue:18,secondaryMainStat:{type:'HP',value:2280},subStats:[{type:'Crit Rate',value:0},undefined],skip:true};
  const originalRow=plain(row),resolved=model.resolveUnknownCardEcho(row,'cruisewing','moonlit-clouds');
  assert.equal(resolved.echoId,'cruisewing');assert.equal(resolved.setId,'moonlit-clouds');assert.equal(resolved.mainStatValue,18);assert.equal(resolved.secondaryMainStat.value,2280);assert.equal(resolved.subStats,row.subStats);assert.equal(resolved.skip,true);assert.deepEqual(plain(row),originalRow);
  const echo=previewCardEcho(resolved),draft=drafts.createEchoDraft(echo);draft.rows[0].value='6.9';
  const saved=drafts.saveEchoDraft(draft,echo),corrected=correctedCardEcho(saved,2);assert.equal(corrected.corrected,true);assert.equal(corrected.subStats[0].value,6.9);assert.equal(corrected.secondaryMainStat.value,2280);
  assert.throws(()=>model.resolveUnknownCardEcho(resolved,'fission-junrock','rejuvenating-glow'),/draft editor/);
  assert.equal(emptyOfficialScan().echoes.length,0);
});

test('inconsistent future catalog relationships are surfaced and not invented', () => {
  const orphan={id:'test-orphan',name:'Test orphan',cost:3,sonataSets:['unverified-set']};
  echoDatabase.push(orphan);
  try {
    assert(model.echoCatalogIssues().some(issue=>issue.includes('test-orphan')));
    const group=model.groupEchoCatalog(model.filterEchoCatalog(model.emptyEchoPickerFilters)).find(g=>!g.sonata);
    assert(group.echoes.includes(orphan));assert.throws(()=>model.validateEchoChoice(orphan.id,sonataData[0].id));
  } finally {echoDatabase.pop();}
});

test('picker renders all grouped artwork, compact filters and native selection buttons without nested buttons or ARIA grid', () => {
  const Picker=load('components/EchoPicker').default,Card=load('components/EchoCard').default;
  const html=renderToStaticMarkup(React.createElement(Picker,{slot:3,currentEchoId:'cruisewing',currentSonataId:'moonlit-clouds',onChoose:()=>{throw Error('Render must not select');},onClose:()=>{}}));
  assert.match(html,/Choose Echo/);assert.match(html,/Slot 4/);assert.match(html,/aria-modal="true"/);assert.match(html,/Search Echoes/);assert.match(html,/All Sonatas/);assert.match(html,/Reset filters/);
  assert.match(html,new RegExp(echoDatabase.length+' unique Echoes'));
  const placements=model.groupEchoCatalog(echoDatabase).reduce((n,g)=>n+g.echoes.length,0);assert.equal((html.match(/data-echo-id=/g)||[]).length,placements);
  assert.equal((html.match(/aria-pressed="true"/g)||[]).length,2); // All Sonatas filter plus exactly one selected pair.
  assert(!html.includes('role="grid"'));
  let depth=0;for(const token of html.match(/<\/?button\b[^>]*>/g)||[]){if(token.startsWith('</'))depth--;else{depth++;assert.equal(depth,1,'nested button');}}assert.equal(depth,0);
  for(let index=0;index<5;index++) {
    const card=renderToStaticMarkup(React.createElement(Card,{echo:original(),index,character:{weights:{}},onChange:()=>{throw Error('Render must not save');}}));
    assert(card.includes('Change Echo in slot '+(index+1)));assert(card.includes('Edit slot '+(index+1)+' primary main stat'));
  }
  const empty=renderToStaticMarkup(React.createElement(Card,{echo:{echoId:'',cost:1,setId:'',subStats:[]},index:0,character:{weights:{}},onChange:()=>{}}));assert.match(empty,/Choose Echo in slot 1/);assert.match(empty,/>Choose Echo</);
});

function modalHarness() {
  const jobs=[];
  const document={activeElement:null,body:{style:{overflow:'scroll'}}};
  class Element {
    constructor(owner=null){this.owner=owner;this.isConnected=true;}
    focus(){document.activeElement=this;}
    closest(){return this.owner;}
  }
  class Dialog extends Element {
    constructor(){super();this.open=false;this.input=new Element(this);}
    showModal(){this.open=true;}close(){this.open=false;}
    querySelector(){return this.input;}contains(target){return target===this||target.owner===this;}
  }
  const exports={};const source=fs.readFileSync(path.join(__dirname,'../src/useModalDialog.ts'),'utf8');
  const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  vm.runInNewContext(code,{exports,require,document,HTMLElement:Element,queueMicrotask:fn=>jobs.push(fn)});
  const launcher=new Element();launcher.focus();return{document,Element,Dialog,launcher,open:exports.openModalDialog,flush:()=>{while(jobs.length)jobs.shift()();}};
}

test('nested native-modal lifecycle restores editor focus and releases scroll lock only after the final close', () => {
  const h=modalHarness(),editor=new h.Dialog(),picker=new h.Dialog();
  const closeEditor=h.open(editor,'input'),closePicker=h.open(picker,'input');assert.equal(h.document.body.style.overflow,'hidden');assert.equal(h.document.activeElement,picker.input);
  closePicker();h.flush();assert.equal(h.document.activeElement,editor.input);assert.equal(h.document.body.style.overflow,'hidden');
  closeEditor();h.flush();assert.equal(h.document.activeElement,h.launcher);assert.equal(h.document.body.style.overflow,'scroll');
});

test('parent-first teardown and strict-mode reopen do not trap scroll or steal focus into a closed dialog', () => {
  const h=modalHarness(),editor=new h.Dialog(),picker=new h.Dialog();
  const closeEditor=h.open(editor,'input'),closePicker=h.open(picker,'input');closeEditor();closePicker();h.flush();
  assert.equal(h.document.activeElement,h.launcher);assert.equal(h.document.body.style.overflow,'scroll');
  const first=new h.Dialog(),closeFirst=h.open(first,'input');closeFirst();const next=new h.Dialog(),closeNext=h.open(next,'input');h.flush();assert.equal(h.document.activeElement,next.input);closeNext();h.flush();assert.equal(h.document.activeElement,h.launcher);
});
