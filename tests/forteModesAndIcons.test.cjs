const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const load = require('./helpers/loadSource.cjs')();

const { charactersData } = load('data');
const { roverVariants } = load('roverData');
const { getCharacterSkillIcon } = load('characterReferenceAssets');
const settings = load('buildSettings');
const SkillBar = load('components/SkillBar').default;

test('all 61 distinct kits have Outro Skill icons and all 8 wiki Tune Break kits resolve cleanly', () => {
  const all = [
    ...charactersData.filter(c => c.reference),
    ...Object.entries(roverVariants['rover-m']).map(([el, data]) => ({
      id: `rover-m-${el.toLowerCase()}`,
      name: `Rover (${el})`,
      reference: data.reference,
    })),
  ];
  assert.equal(all.length, 61);

  for (const c of all) {
    const outro = c.reference.skills.find(s => s.category === 'Outro Skill');
    assert(outro, `${c.id} missing Outro Skill`);
    assert(getCharacterSkillIcon(c.id, outro.id), `${c.id} missing Outro Skill icon (${outro.id})`);
  }

  const expectedTuneBreakIds = [
    'aemeath',
    'denia',
    'lucy',
    'luuk-herssen',
    'lynae',
    'mornye',
    'qingxiao',
    'rebecca',
  ];
  for (const id of expectedTuneBreakIds) {
    const char = all.find(c => c.id === id);
    assert(char, `Missing character ${id}`);
    const tb = char.reference.skills.find(s => s.category === 'Tune Break');
    assert(tb, `${id} missing Tune Break skill`);
    assert(getCharacterSkillIcon(id, tb.id), `${id} missing Tune Break icon (${tb.id})`);

    const html = renderToStaticMarkup(
      React.createElement(SkillBar, {
        embedded: true,
        characterId: id,
        characterName: char.name,
        weaponType: char.weaponType,
        chainLevel: 0,
        reference: char.reference,
        levels: settings.getSkillLevels(settings.normalizeBuildSettings(undefined), id),
        onLevelChange: () => {},
      }),
    );
    assert(html.includes('Tune Break details'), `${id} should render Tune Break utility node`);
    assert(html.includes('Outro Skill details'), `${id} should render Outro Skill utility node`);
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
