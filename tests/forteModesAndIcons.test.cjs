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

test('filterCharacters supports newest-first Order of Appearance alongside Alphabetical sorting', () => {
  const roverElements = { 'rover-m': 'Aero', 'rover-f': 'Spectro' };
  const alpha = filterCharacters('', 'All', roverElements, 'alphabetical');
  const byAppearance = filterCharacters('', 'All', roverElements, 'appearance');

  assert.equal(alpha.length, charactersData.length);
  assert.equal(byAppearance.length, charactersData.length);
  assert.equal(alpha[0].id, 'aemeath');
  assert.equal(byAppearance[0].id, 'luciel');

  const idx = (list, id) => list.findIndex(row => row.id === id);
  assert(idx(byAppearance, 'luciel') < idx(byAppearance, 'anna'));
  assert(idx(byAppearance, 'anna') < idx(byAppearance, 'lynae'));
  assert(idx(byAppearance, 'lynae') < idx(byAppearance, 'carlotta'));
  assert(idx(byAppearance, 'carlotta') < idx(byAppearance, 'jinhsi'));
  assert(idx(byAppearance, 'jinhsi') < idx(byAppearance, 'rover-m'));
});

test('applyOfficialScan enables all 8 bonus Forte stat nodes by default without breaking manual toggling', () => {
  const { applyOfficialScan, emptyOfficialScan } = load('officialBuildScan');
  const { getForteStatNodeIds } = load('utils/forteStats');
  const augusta = charactersData.find(row => row.id === 'augusta');
  const expectedIds = getForteStatNodeIds(augusta.reference);
  assert.equal(expectedIds.length, 8);

  const before = {
    version: 1,
    lastCharacterId: 'augusta',
    roverElements: { 'rover-m': 'Aero', 'rover-f': 'Aero' },
    settings: settings.normalizeBuildSettings(undefined),
    builds: {},
  };
  const scan = {
    ...emptyOfficialScan(),
    characterId: 'augusta',
    observed: { characterLevel: 90 },
  };
  const after = applyOfficialScan(before, scan, []);
  const unlocked = settings.getUnlockedForteNodes(after.settings, 'augusta');
  assert.equal(expectedIds.filter(id => unlocked[id] === true).length, 8);

  // Manual toggle outside scanner still works cleanly
  const toggledOff = settings.toggleForteStatNode(after.settings, 'augusta', expectedIds[0], false);
  assert.equal(settings.getUnlockedForteNodes(toggledOff, 'augusta')[expectedIds[0]], false);
});

test('Sonata icon lookup and color-aware matcher recognize Void Thunder without falling back to ?', () => {
  const { getSonataIcon } = load('iconAssets');
  const { extractSonataGlyph, matchSonataIcon } = load('sonataRecognition');

  const vtIcon = getSonataIcon('void-thunder');
  assert(vtIcon, 'void-thunder icon must resolve');
  assert.equal(getSonataIcon('Void Thunder'), vtIcon);
  assert.equal(getSonataIcon('void_thunder'), vtIcon);

  // Build synthetic 64x64 colored-glyph discs (dark disc + violet lightning vs teal swirl vs gold crown)
  const makeDisc = (drawGlyph) => {
    const buf = new Uint8ClampedArray(64 * 64 * 4);
    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 64; x++) {
        const dx = x - 31.5, dy = y - 31.5;
        if (dx * dx + dy * dy > 27 * 27) continue;
        const i = (y * 64 + x) * 4;
        buf[i] = 22; buf[i + 1] = 24; buf[i + 2] = 32; buf[i + 3] = 255;
        drawGlyph(x, y, buf, i);
      }
    }
    return buf;
  };

  const voidThunderTpl = makeDisc((x, y, buf, i) => {
    // Diagonal violet lightning bolt
    if ((y >= 14 && y <= 34 && Math.abs(x - (38 - (y - 14) * 0.5)) <= 3) ||
        (y >= 30 && y <= 50 && Math.abs(x - (34 - (y - 30) * 0.45)) <= 3)) {
      buf[i] = 195; buf[i + 1] = 115; buf[i + 2] = 255; buf[i + 3] = 255;
    }
  });
  const sierraGaleTpl = makeDisc((x, y, buf, i) => {
    // Circular teal ring
    const r = Math.hypot(x - 31.5, y - 31.5);
    if (r >= 10 && r <= 16) {
      buf[i] = 75; buf[i + 1] = 225; buf[i + 2] = 190; buf[i + 3] = 255;
    }
  });
  const crownOfValorTpl = makeDisc((x, y, buf, i) => {
    // Horizontal gold bar + spikes
    if ((y >= 36 && y <= 44 && x >= 18 && x <= 46) || (y >= 20 && y <= 36 && (Math.abs(x - 22) <= 2 || Math.abs(x - 32) <= 2 || Math.abs(x - 42) <= 2))) {
      buf[i] = 245; buf[i + 1] = 200; buf[i + 2] = 95; buf[i + 3] = 255;
    }
  });

  // Slightly JPEG-darkened Void Thunder crop from a Discord card
  const scannedVoidThunder = new Uint8ClampedArray(voidThunderTpl.length);
  for (let i = 0; i < voidThunderTpl.length; i += 4) {
    scannedVoidThunder[i] = Math.round(voidThunderTpl[i] * 0.88);
    scannedVoidThunder[i + 1] = Math.round(voidThunderTpl[i + 1] * 0.88);
    scannedVoidThunder[i + 2] = Math.round(voidThunderTpl[i + 2] * 0.88);
    scannedVoidThunder[i + 3] = voidThunderTpl[i + 3];
  }

  assert(extractSonataGlyph(scannedVoidThunder).some(v => v === 1), 'colored Void Thunder glyph must extract foreground pixels');
  const matched = matchSonataIcon(
    scannedVoidThunder,
    [
      { id: 'void-thunder', pixels: voidThunderTpl },
      { id: 'sierra-gale', pixels: sierraGaleTpl },
      { id: 'crown-of-valor', pixels: crownOfValorTpl },
    ],
    ['void-thunder', 'sierra-gale', 'crown-of-valor'],
  );
  assert.equal(matched, 'void-thunder');
});

test('exportBuildCard resolves verified local portrait artwork with graceful monogram fallback', () => {
  const { resolveBuildCardArtwork } = load('utils/exportBuildCard');
  const augustaArt = resolveBuildCardArtwork('augusta', 'Augusta');
  assert.equal(augustaArt.isFallbackSvg, false);
  assert.equal(augustaArt.monogram, 'A');
  assert(augustaArt.portraitUrl.includes('augusta-icon'));

  const missingArt = resolveBuildCardArtwork('unreleased-placeholder', 'Zephyr');
  assert.equal(missingArt.isFallbackSvg, true);
  assert.equal(missingArt.monogram, 'Z');
});
