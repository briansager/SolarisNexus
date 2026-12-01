const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const source = fs.readFileSync(path.join(__dirname, '../src/workspaceNavigation.ts'), 'utf8');
const exportsObject = {};
vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { exports: exportsObject });
const { workspaceReducer: reduce, initialWorkspace: initial, workspaceSections } = exportsObject;
const plain = value => JSON.parse(JSON.stringify(value));

test('switching sections closes transient overlays without changing the previous navigation state', () => {
  const scanning = reduce(initial, { type: 'open-scanner' });
  for (const section of workspaceSections) {
    const next = reduce(scanning, { type: 'section', section: section.id });
    assert.deepEqual(plain(next), { section: section.id, characterPicker: false, scanner: false });
  }
  assert.deepEqual(plain(scanning), { section: 'echoes', characterPicker: false, scanner: true });
  assert.equal(initial.section, 'overview');
});

test('scanner always opens in Echoes; character switching and scanner cannot leave competing overlays', () => {
  const picking = reduce({ ...initial, section: 'forte' }, { type: 'open-character' });
  const scanning = reduce(picking, { type: 'open-scanner' });
  assert.deepEqual(plain(scanning), { section: 'echoes', characterPicker: false, scanner: true });
  const next = reduce(scanning, { type: 'open-character' });
  assert.deepEqual(plain(next), { section: 'echoes', characterPicker: true, scanner: false });
});

test('character selection retains the section while closing transient UI; cancellation does not navigate', () => {
  const picking = reduce({ ...initial, section: 'chain' }, { type: 'open-character' });
  for (const type of ['character-changed', 'close-character']) {
    assert.deepEqual(plain(reduce(picking, { type })), { section: 'chain', characterPicker: false, scanner: false });
  }
  assert.deepEqual(plain(reduce(reduce(initial, { type: 'open-scanner' }), { type: 'close-scanner' })), { section: 'echoes', characterPicker: false, scanner: false });
});


test('fresh visits render character selection immediately, before any workspace section', () => {
  assert.equal(initial.characterPicker, true);
  assert.equal(initial.scanner, false);
  const chosen = reduce(initial, { type: 'character-changed' });
  assert.equal(chosen.characterPicker, false);
  assert.equal(reduce(chosen, { type: 'open-character' }).characterPicker, true);
});


test('entry scanning preserves the roster until a reviewed result is applied; cancellation stays on the roster',()=>{
  const scanning=reduce(initial,{type:'open-entry-scanner'});assert.equal(scanning.characterPicker,true);assert.equal(scanning.scanner,true);
  const cancelled=reduce(scanning,{type:'close-scanner'});assert.equal(cancelled.characterPicker,true);assert.equal(cancelled.scanner,false);
  const applied=reduce(scanning,{type:'section',section:'echoes'});assert.equal(applied.characterPicker,false);assert.equal(applied.section,'echoes');assert.equal(applied.scanner,false);
});
