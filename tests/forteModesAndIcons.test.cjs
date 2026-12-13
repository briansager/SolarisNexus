const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const load = require('./helpers/loadSource.cjs')();

const { charactersData } = load('data');
const { roverVariants } = load('roverData');
const { getCharacterSkillIcon, getTuneBreakIcon } = load('characterReferenceAssets');
const settings = load('buildSettings');
const SkillBar = load('components/SkillBar').default;

test('all 61 distinct kits render Outro Skill and Tune Break (8 specific + 53 standard)', () => {
  const all = [
    ...charactersData.filter(c => c.reference),
    ...Object.entries(roverVariants['rover-m']).map(([el, data]) => ({
      id: `rover-m-${el.toLowerCase()}`,
      name: `Rover (${el})`,
      weaponType: 'Sword',
      reference: data.reference,
    })),
  ];
  assert.equal(all.length, 61);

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
