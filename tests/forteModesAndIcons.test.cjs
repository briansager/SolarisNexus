const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const load = require('./helpers/loadSource.cjs')();

const { charactersData } = load('data');
const { roverVariants } = load('roverData');
const { filterCharacters } = load('characterRoster');
const { getCharacterSkillIcon, getTuneBreakIcon } = load('characterReferenceAssets');
const settings = load('buildSettings');
const SkillBar = load('components/SkillBar').default;

test('all 61 published kits render Outro Skill and Tune Break (8 specific + 53 standard), and preliminary Anna/Luciel render cleanly', () => {
  const preliminaryIds = new Set(['anna', 'luciel']);
  const all = [
    ...charactersData.filter(c => c.reference && !preliminaryIds.has(c.id)),
    ...Object.entries(roverVariants['rover-m']).map(([el, data]) => ({
      id: `rover-m-${el.toLowerCase()}`,
      name: `Rover (${el})`,
      weaponType: 'Sword',
      reference: data.reference,
    })),
  ];
  assert.equal(all.length, 61);

  // Verify Vite's import.meta.glob literally includes the shared tune breaks directory
  const assetsSource = fs.readFileSync(path.join(__dirname, '../src/characterReferenceAssets.ts'), 'utf8');
  assert(
    assetsSource.includes("'./assets/characters/tune breaks/*.{png,webp,jpg,jpeg}'"),
    'characterReferenceAssets.ts import.meta.glob must include ./assets/characters/tune breaks/',
  );

  for (const prelimId of ['anna', 'luciel']) {
    const c = charactersData.find(row => row.id === prelimId);
    assert(c, `Missing preliminary character ${prelimId}`);
    assert.equal(c.reference.checkpoints.length, 0);
    assert(c.reference.provenance.unresolved.length > 0);
    assert.equal(c.reference.nodes.filter(n => n.kind === 'stat').length, 8);
    const html = renderToStaticMarkup(
      React.createElement(SkillBar, {
        embedded: true,
        characterId: c.id,
        characterName: c.name,
        weaponType: c.weaponType === 'Rectifier' ? 'Rectifier' : c.weaponType === 'Pistol' ? 'Pistols' : undefined,
        chainLevel: 0,
        reference: c.reference,
        levels: settings.getSkillLevels(settings.normalizeBuildSettings(undefined), c.id),
        onLevelChange: () => {},
      }),
    );
    assert(html.includes('Stat nodes 0/8'), `${c.id} should render 8 Forte stat nodes`);
    assert(html.includes('Standard Tune Break details'), `${c.id} should render Standard Tune Break utility node`);
    if (prelimId === 'anna') {
      assert(html.includes('Skill_Tune_Break_Rectifier.png'), 'Anna should render her Rectifier Tune Break PNG');
    }
    if (prelimId === 'luciel') {
      assert.equal(c.name, 'Lucielle');
      assert.equal(c.element, 'Spectro');
      assert(html.includes('Skill_Tune_Break_Pistols.png'), 'Lucielle should render her Pistols Tune Break PNG');
    }
  }

  for (const weaponType of ['Broadblade', 'Pistols', 'Rectifier', 'Sword']) {
    assert(getTuneBreakIcon(weaponType), `Missing shared Tune Break icon for ${weaponType}`);
  }

  const expectedTuneBreakIds = new Set([
    'aemeath',
    'denia',
    'lucy',
    'luuk-herssen',
    'lynae',
    'mornye',
    'qingxiao',
    'rebecca',
  ]);

  for (const c of all) {
    const outro = c.reference.skills.find(s => s.category === 'Outro Skill');
    assert(outro, `${c.id} missing Outro Skill`);
    assert(getCharacterSkillIcon(c.id, outro.id), `${c.id} missing Outro Skill icon (${outro.id})`);

    const html = renderToStaticMarkup(
      React.createElement(SkillBar, {
        embedded: true,
        characterId: c.id,
        characterName: c.name,
        weaponType: c.weaponType,
        chainLevel: 0,
        reference: c.reference,
        levels: settings.getSkillLevels(settings.normalizeBuildSettings(undefined), c.id),
        onLevelChange: () => {},
      }),
    );
    assert(html.includes('Outro Skill details'), `${c.id} should render Outro Skill utility node`);
    if (expectedTuneBreakIds.has(c.id)) {
      const tb = c.reference.skills.find(s => s.category === 'Tune Break');
      assert(tb, `${c.id} missing Tune Break skill`);
      assert(getCharacterSkillIcon(c.id, tb.id), `${c.id} missing Tune Break icon (${tb.id})`);
      assert(html.includes('"Tune Break details"'), `${c.id} should render character-specific Tune Break utility node`);
    } else {
      assert(html.includes('Standard Tune Break details'), `${c.id} should render Standard Tune Break utility node`);
    }
  }
});

test('per-character activeModes persists across normalization and falls back safely', () => {
  const aemeath = charactersData.find(c => c.id === 'aemeath');
  const lynae = charactersData.find(c => c.id === 'lynae');
  const augusta = charactersData.find(c => c.id === 'augusta');

  let state = settings.normalizeBuildSettings(undefined);
  assert.equal(settings.getActiveMode(state, 'aemeath', aemeath.reference), 'Tune Rupture');
  assert.equal(settings.getActiveMode(state, 'lynae', lynae.reference), 'Tune Rupture');
  assert.equal(settings.getActiveMode(state, 'augusta', augusta.reference), null);

  state = settings.updateActiveMode(state, 'aemeath', 'Fusion Burst');
  state = settings.updateActiveMode(state, 'lynae', 'Tune Strain');
  const roundTripped = settings.normalizeBuildSettings(JSON.parse(JSON.stringify(state)));
  assert.equal(settings.getActiveMode(roundTripped, 'aemeath', aemeath.reference), 'Fusion Burst');
  assert.equal(settings.getActiveMode(roundTripped, 'lynae', lynae.reference), 'Tune Strain');

  // Invalid saved mode falls back to first mode cleanly
  const bad = settings.normalizeBuildSettings({ activeModes: { aemeath: 'Nonexistent Mode' } });
  assert.equal(settings.getActiveMode(bad, 'aemeath', aemeath.reference), 'Tune Rupture');
});

test('SkillBar renders dual-mode / Tune Shifting switcher and icon toggler cleanly', () => {
  const aemeath = charactersData.find(c => c.id === 'aemeath');
  const levels = settings.getSkillLevels(settings.normalizeBuildSettings(undefined), 'aemeath');

  const htmlWithIcons = renderToStaticMarkup(
    React.createElement(SkillBar, {
      embedded: true,
      characterId: 'aemeath',
      characterName: 'Aemeath',
      weaponType: 'Sword',
      chainLevel: 0,
      reference: aemeath.reference,
      levels,
      activeMode: 'Fusion Burst',
      showIcons: true,
      onLevelChange: () => {},
    }),
  );
  assert(htmlWithIcons.includes('Tune Shifting'));
  assert(htmlWithIcons.includes('Tune Rupture'));
  assert(htmlWithIcons.includes('Fusion Burst'));
  assert(htmlWithIcons.includes('Icons: On'));
  assert(htmlWithIcons.includes('<img'));

  const htmlWithoutIcons = renderToStaticMarkup(
    React.createElement(SkillBar, {
      embedded: true,
      characterId: 'aemeath',
      characterName: 'Aemeath',
      weaponType: 'Sword',
      chainLevel: 0,
      reference: aemeath.reference,
      levels,
      activeMode: 'Tune Rupture',
      showIcons: false,
      onLevelChange: () => {},
    }),
  );
  assert(htmlWithoutIcons.includes('Icons: Off'));
  assert(!htmlWithoutIcons.includes('<img'));
  for (const glyph of ['BA', 'RS', 'FC', 'RL', 'IN', 'OT', 'TB']) {
    assert(htmlWithoutIcons.includes(`>${glyph}<`), `Missing compact glyph ${glyph}`);
  }
});

test('filterCharacters supports Order of Appearance alongside Alphabetical sorting', () => {
  const roverElements = { 'rover-m': 'Aero', 'rover-f': 'Spectro' };
  const alpha = filterCharacters('', 'All', roverElements, 'alphabetical');
  const byAppearance = filterCharacters('', 'All', roverElements, 'appearance');

  assert.equal(alpha.length, charactersData.length);
  assert.equal(byAppearance.length, charactersData.length);
  assert.equal(alpha[0].id, 'aemeath');
  assert.equal(byAppearance[0].id, 'rover-m');

  const idx = (list, id) => list.findIndex(row => row.id === id);
  assert(idx(byAppearance, 'rover-m') < idx(byAppearance, 'jinhsi'));
  assert(idx(byAppearance, 'jinhsi') < idx(byAppearance, 'carlotta'));
  assert(idx(byAppearance, 'carlotta') < idx(byAppearance, 'lynae'));
  assert(idx(byAppearance, 'lynae') < idx(byAppearance, 'anna'));
  assert(idx(byAppearance, 'anna') < idx(byAppearance, 'luciel'));
});
