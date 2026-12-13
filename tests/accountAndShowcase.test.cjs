const { test } = require('node:test');
const assert = require('node:assert/strict');
const load = require('./helpers/loadSource.cjs')();

const accounts = load('utils/accountProfiles');
const { GuestBuildProvider, readGuestDocument, documentStorageKey } = load('buildProvider');
const { createBuildDocument, commitBuildDocument } = load('buildHistory');
const { normalizeBuildSettings } = load('buildSettings');
const drafts = load('echoDraft');
const scoring = load('scoring');
const { applyOfficialScan, emptyOfficialScan } = load('officialBuildScan');
const exportCard = load('utils/exportBuildCard');

function createMockStorage() {
  const map = new Map();
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => { map.set(key, String(value)); },
    removeItem: key => { map.delete(key); },
  };
}

const mockLocks = {
  request: async (_name, fn) => fn(),
};

test('per-user account profiles isolate saved character builds and decode Google JWTs cleanly', async () => {
  const storage = createMockStorage();
  assert.equal(accounts.getDocumentStorageKey('guest'), documentStorageKey);
  assert.equal(accounts.getDocumentStorageKey(null), documentStorageKey);

  const alice = accounts.createLocalProfile('alice@example.com', storage);
  const bob = accounts.createLocalProfile('bob@example.com', storage);
  const aliceKey = accounts.getDocumentStorageKey(alice.id);
  const bobKey = accounts.getDocumentStorageKey(bob.id);
  assert.notEqual(aliceKey, bobKey);
  assert.notEqual(aliceKey, documentStorageKey);

  const emptyLib = (charId) => ({
    version: 1,
    lastCharacterId: charId,
    roverElements: { 'rover-m': 'Aero', 'rover-f': 'Aero' },
    settings: normalizeBuildSettings(undefined),
    builds: {},
  });

  const aliceProvider = new GuestBuildProvider(storage, mockLocks, aliceKey, alice.name);
  const bobProvider = new GuestBuildProvider(storage, mockLocks, bobKey, bob.name);

  const aliceDoc = commitBuildDocument(createBuildDocument(emptyLib(null)), emptyLib('augusta'), 'manual', 'augusta');
  const bobDoc = commitBuildDocument(createBuildDocument(emptyLib(null)), emptyLib('aemeath'), 'manual', 'aemeath');
  await aliceProvider.save(aliceDoc, null);
  await bobProvider.save(bobDoc, null);

  assert.equal(readGuestDocument(storage, aliceKey).library.lastCharacterId, 'augusta');
  assert.equal(readGuestDocument(storage, bobKey).library.lastCharacterId, 'aemeath');
  assert.equal(readGuestDocument(storage, documentStorageKey), null);

  // Google JWT credential parsing
  const payload = Buffer.from(JSON.stringify({
    sub: '1234567890',
    email: 'Rover.Player@gmail.com',
    name: 'Rover Player',
    picture: 'https://lh3.googleusercontent.com/avatar.png',
  })).toString('base64url');
  const googleProfile = accounts.parseGoogleJwtCredential(`eyJhbGciOiJSUzI1NiJ9.${payload}.sig`);
  assert.equal(googleProfile.provider, 'google');
  assert.equal(googleProfile.id, 'google:rover.player@gmail.com');
  assert.equal(googleProfile.name, 'Rover Player');
  assert.equal(googleProfile.email, 'Rover.Player@gmail.com');
});

test('strict substat ceiling enforcement rejects impossible values like 99 Crit Rate in scoring, editor, and scanner', () => {
  const check = scoring.validateSubstatCeiling('Crit Rate', 99);
  assert.equal(check.valid, false);
  assert.equal(check.max, 10.5);
  assert.equal(check.clamped, 10.5);
  assert.match(check.error, /10\.5%/);
  assert.equal(scoring.clampSubstatValue('Crit Rate', 99), 10.5);
  assert.equal(scoring.clampSubstatValue('Crit DMG', 50), 21.0);

  const baseEcho = { echoId: 'mourning-aix', cost: 4, setId: 'celestial-light', mainStat: 'Crit Rate', subStats: [] };
  const badDraft = drafts.createEchoDraft(baseEcho);
  badDraft.rows[0] = { type: 'Crit Rate', value: '99' };
  assert.throws(() => drafts.saveEchoDraft(badDraft, baseEcho), /exceeds maximum roll ceiling/);

  const goodDraft = drafts.createEchoDraft(baseEcho);
  goodDraft.rows[0] = { type: 'Crit Rate', value: '10.5' };
  goodDraft.rows[1] = { type: 'Crit DMG', value: '21.0' };
  const saved = drafts.saveEchoDraft(goodDraft, baseEcho);
  assert.equal(saved.subStats[0].value, 10.5);
  assert.equal(saved.subStats[1].value, 21.0);

  // Scanner applyOfficialScan excludes impossible OCR-misread substats above ceiling
  const before = {
    version: 1,
    lastCharacterId: 'augusta',
    roverElements: { 'rover-m': 'Aero', 'rover-f': 'Aero' },
    settings: normalizeBuildSettings(undefined),
    builds: {},
  };
  const scan = {
    ...emptyOfficialScan(),
    characterId: 'augusta',
    echoes: [{
      index: 0,
      echoId: 'mourning-aix',
      cost: 4,
      setId: 'celestial-light',
      mainStat: 'Crit Rate',
      subStats: [{ type: 'Crit Rate', value: 99 }, { type: 'Crit DMG', value: 18.6 }],
    }],
  };
  const after = applyOfficialScan(before, scan, Array.from({ length: 5 }, () => baseEcho));
  assert.deepEqual(
    JSON.parse(JSON.stringify(after.builds.augusta.echoes[0].subStats)),
    [{ type: 'Crit DMG', value: 18.6 }],
  );
});

test('exportBuildCard provides character-specific palettes, Echo CV, and active Sonata set pills', () => {
  const augustaPalette = exportCard.resolveBuildCardPalette('augusta', 'Electro');
  const aemeathPalette = exportCard.resolveBuildCardPalette('aemeath', 'Fusion');
  assert.equal(augustaPalette.accent, '#f59e0b');
  assert.equal(aemeathPalette.accent, '#f43f5e');
  assert.notEqual(augustaPalette.accent, aemeathPalette.accent);

  const echoes = [
    { echoId: 'the-false-sovereign', cost: 4, setId: 'crown-of-valor', subStats: [{ type: 'Crit Rate', value: 9.3 }, { type: 'Crit DMG', value: 18.6 }] },
    { echoId: 'aero-predator', cost: 1, setId: 'crown-of-valor', subStats: [{ type: 'Crit Rate', value: 8.1 }, { type: 'Crit DMG', value: 16.2 }] },
    { echoId: 'fission-junrock', cost: 1, setId: 'crown-of-valor', subStats: [] },
    { echoId: 'tempest-mephis', cost: 3, setId: 'void-thunder', subStats: [] },
    { echoId: 'electro-predator', cost: 1, setId: 'void-thunder', subStats: [] },
  ];
  assert.equal(exportCard.computeEchoCritValue(echoes), 69.6);
  const sets = exportCard.summarizeActiveSonataSets(echoes);
  assert.equal(sets.length, 2);
  assert.equal(sets[0].id, 'crown-of-valor');
  assert.equal(sets[0].pieces, 3);
  assert.equal(sets[1].id, 'void-thunder');
  assert.equal(sets[1].pieces, 2);
});

test('getCharacterSplash resolves all 31 official splashes, aliases, and splash-first fallback in exportBuildCard', () => {
  const splashAssets = load('characterSplashAssets');
  assert.equal(splashAssets.availableSplashIds.length, 31);

  for (const id of ['aemeath', 'anna', 'augusta', 'brant', 'camellya', 'carlotta', 'cartethyia', 'denia', 'hiyuki', 'hsin', 'luciel', 'mornye', 'shorekeeper', 'yangyang-xuanling', 'zani']) {
    assert(splashAssets.getCharacterSplash(id), `Expected splash for ${id}`);
  }

  // Alias resolution for luciel / lucielle / lucille
  assert.equal(splashAssets.getCharacterSplash('luciel'), splashAssets.getCharacterSplash('lucielle'));
  assert.equal(splashAssets.getCharacterSplash('luciel'), splashAssets.getCharacterSplash('lucille'));

  // Rover virtual form IDs resolve safely without throwing
  assert.equal(splashAssets.getCharacterSplash('rover-m-aero'), undefined);
  assert.equal(splashAssets.getCharacterSplash('rover-f-havoc'), undefined);

  // exportBuildCard prefers splash when present, falls back to portrait otherwise
  const augustaArt = exportCard.resolveBuildCardArtwork('augusta', 'Augusta');
  assert.equal(augustaArt.hasSplash, true);
  assert(augustaArt.splashUrl.includes('splashes'));

  const changliArt = exportCard.resolveBuildCardArtwork('changli', 'Changli');
  assert.equal(changliArt.hasSplash, false);
  assert.equal(changliArt.isFallbackSvg, false);
  assert(changliArt.portraitUrl.includes('changli-icon'));
});
