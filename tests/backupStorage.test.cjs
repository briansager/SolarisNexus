const { test } = require('node:test');
const assert = require('node:assert/strict');
const createLoader = require('./helpers/loadSource.cjs');

const load = createLoader();
const backup = load('utils/backupStorage');
const history = load('buildHistory');
const settings = load('buildSettings');
const { documentStorageKey } = load('buildProvider');
const { buildStorageKey } = load('buildStorage');

const plain = value => JSON.parse(JSON.stringify(value));

function createMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    get length() {
      return map.size;
    },
    key(index) {
      return [...map.keys()][index] ?? null;
    },
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
    removeItem(key) {
      map.delete(key);
    },
    snapshot() {
      return Object.fromEntries(map.entries());
    },
  };
}

function makeEchoes(echoId = 'sigillum', setId = 'trailblazing-star') {
  return Array.from({ length: 5 }, () => ({
    echoId,
    cost: 4,
    setId,
    mainStat: 'Crit Rate',
    mainStatValue: 22,
    subStats: [
      { type: 'Crit Rate', value: 7.5 },
      { type: 'Crit DMG', value: 15 },
      { type: 'ATK%', value: 8.6 },
      { type: 'Energy Regen', value: 8.4 },
      { type: 'ATK', value: 40 },
    ],
  }));
}

function makeDocumentFor(charId, opts = {}) {
  let s = settings.normalizeBuildSettings(undefined);
  s = settings.updateSkillLevel(s, charId, 'forte-circuit', opts.forteLevel ?? 9);
  s = settings.updateChainLevel(s, charId, opts.chainLevel ?? 2);
  if (opts.forteNodes) {
    for (const [nodeId, on] of Object.entries(opts.forteNodes)) {
      s = settings.toggleForteStatNode(s, charId, nodeId, on);
    }
  }
  const weapon = opts.weapon ?? { weaponId: 'everbright-polestar', rank: 1 };
  const lib = {
    version: 1,
    lastCharacterId: charId,
    roverElements: { 'rover-m': 'Aero', 'rover-f': 'Aero' },
    settings: { ...s, weapon },
    builds: {
      [charId]: {
        echoes: makeEchoes(opts.echoId, opts.setId),
        selectedIndex: 0,
        weapon,
        observed: { characterLevel: opts.level ?? 90, weaponLevel: 90 },
      },
    },
  };
  const emptyDoc = history.createBuildDocument(lib);
  return history.commitBuildDocument(emptyDoc, lib, 'manual', charId);
}

test('validating a well-formed v1 SolarisNexus backup payload succeeds', () => {
  const doc = makeDocumentFor('aemeath', {
    forteLevel: 10,
    chainLevel: 3,
    forteNodes: { 'basic-attack-upper': true, 'resonance-skill-lower': true },
  });
  const store = createMemoryStorage({
    [documentStorageKey]: JSON.stringify(doc),
    'unrelated.other-app': 'ignored',
  });

  const payload = backup.createBackupPayload(store, new Date('2026-12-12T12:00:00.000Z'));
  assert.equal(payload.app, 'SolarisNexus');
  assert.equal(payload.schemaVersion, 1);
  assert.equal(payload.exportedAt, '2026-12-12T12:00:00.000Z');
  assert(documentStorageKey in payload.data);
  assert(!('unrelated.other-app' in payload.data));

  const resObj = backup.validateBackupPayload(payload);
  assert.equal(resObj.ok, true);
  assert.equal(resObj.payload.app, 'SolarisNexus');
  assert.equal(resObj.payload.schemaVersion, 1);

  const resStr = backup.validateBackupPayload(JSON.stringify(payload));
  assert.equal(resStr.ok, true);
});

test('rejects malformed JSON, wrong app identifier, unsupported schemaVersion, and invalid namespaces', () => {
  const badJson = backup.validateBackupPayload('{not valid json');
  assert.equal(badJson.ok, false);
  assert.match(badJson.error, /Malformed JSON/i);

  const wrongApp = backup.validateBackupPayload({
    app: 'OtherTracker',
    schemaVersion: 1,
    exportedAt: '2026-12-12T12:00:00.000Z',
    data: {},
  });
  assert.equal(wrongApp.ok, false);
  assert.match(wrongApp.error, /SolarisNexus/);

  const badVersion = backup.validateBackupPayload({
    app: 'SolarisNexus',
    schemaVersion: 99,
    exportedAt: '2026-12-12T12:00:00.000Z',
    data: {},
  });
  assert.equal(badVersion.ok, false);
  assert.match(badVersion.error, /schemaVersion/i);

  const badTimestamp = backup.validateBackupPayload({
    app: 'SolarisNexus',
    schemaVersion: 1,
    exportedAt: 'not-a-date',
    data: {},
  });
  assert.equal(badTimestamp.ok, false);
  assert.match(badTimestamp.error, /exportedAt/i);

  const badNamespace = backup.validateBackupPayload({
    app: 'SolarisNexus',
    schemaVersion: 1,
    exportedAt: '2026-12-12T12:00:00.000Z',
    data: { 'evil.key': { foo: 'bar' } },
  });
  assert.equal(badNamespace.ok, false);
  assert.match(badNamespace.error, /namespace/i);

  const badDoc = backup.validateBackupPayload({
    app: 'SolarisNexus',
    schemaVersion: 1,
    exportedAt: '2026-12-12T12:00:00.000Z',
    data: { [documentStorageKey]: { format: 999, garbage: true } },
  });
  assert.equal(badDoc.ok, false);
  assert.match(badDoc.error, /malformed build history/i);
});

test('round-trip export -> merge import preserves existing non-conflicting character builds and Forte toggles', () => {
  // Existing device has Baizhi saved
  const existingDoc = makeDocumentFor('baizhi', {
    forteLevel: 8,
    chainLevel: 6,
    weapon: { weaponId: 'variation', rank: 5 },
    echoId: 'bell-borne-geochelone',
    setId: 'rejuvenating-glow',
    forteNodes: { 'basic-attack-lower': true },
  });
  const targetStore = createMemoryStorage({
    [documentStorageKey]: JSON.stringify(existingDoc),
    'solarisnexus.custom-pref': '"keep-me"',
  });

  // Incoming backup exported from another device has Aemeath saved
  const incomingDoc = makeDocumentFor('aemeath', {
    forteLevel: 10,
    chainLevel: 3,
    weapon: { weaponId: 'everbright-polestar', rank: 2 },
    echoId: 'sigillum',
    setId: 'trailblazing-star',
    forteNodes: { 'basic-attack-upper': true, 'intro-skill-upper': true },
  });
  const sourceStore = createMemoryStorage({
    [documentStorageKey]: JSON.stringify(incomingDoc),
  });

  const exported = backup.exportBackupJson(sourceStore, new Date('2026-12-12T12:00:00.000Z'));
  assert.equal(exported.filename, 'solarisnexus-backup-2026-12-12.json');

  const validated = backup.validateBackupPayload(JSON.stringify(exported.payload));
  assert.equal(validated.ok, true);

  const imported = backup.importBackupJson(validated.payload, 'merge', targetStore);
  assert.equal(imported.ok, true);
  assert.equal(imported.mode, 'merge');
  assert.equal(imported.characterCount, 2);

  // Both Baizhi (existing) and Aemeath (imported) survive with their skills, chains, weapons, and Forte toggles
  assert(imported.library.builds.baizhi);
  assert(imported.library.builds.aemeath);
  assert.equal(imported.library.settings.skillLevels.baizhi['forte-circuit'], 8);
  assert.equal(imported.library.settings.chainLevels.baizhi, 6);
  assert.equal(imported.library.settings.unlockedForteNodes.baizhi['basic-attack-lower'], true);
  assert.equal(imported.library.settings.skillLevels.aemeath['forte-circuit'], 10);
  assert.equal(imported.library.settings.chainLevels.aemeath, 3);
  assert.equal(imported.library.settings.unlockedForteNodes.aemeath['basic-attack-upper'], true);
  assert.equal(imported.library.settings.unlockedForteNodes.aemeath['intro-skill-upper'], true);

  // Unrelated SolarisNexus preference key preserved in merge mode
  assert.equal(targetStore.getItem('solarisnexus.custom-pref'), '"keep-me"');

  // Persisted JSON in storage matches returned document
  const persisted = JSON.parse(targetStore.getItem(documentStorageKey));
  assert.deepEqual(plain(Object.keys(persisted.library.builds).sort()), ['aemeath', 'baizhi']);
});

test('round-trip export -> replace import cleanly overwrites old build data and removes stale keys', () => {
  const existingDoc = makeDocumentFor('baizhi', {
    forteLevel: 8,
    chainLevel: 6,
    weapon: { weaponId: 'variation', rank: 5 },
    echoId: 'bell-borne-geochelone',
    setId: 'rejuvenating-glow',
  });
  const targetStore = createMemoryStorage({
    [documentStorageKey]: JSON.stringify(existingDoc),
    [buildStorageKey]: JSON.stringify(existingDoc.library),
    'solarisnexus.stale-key': 'old-value',
    'non-solaris.key': 'untouched',
  });

  const incomingDoc = makeDocumentFor('aemeath', {
    forteLevel: 10,
    chainLevel: 4,
    weapon: { weaponId: 'everbright-polestar', rank: 5 },
    forteNodes: { 'resonance-liberation-upper': true },
  });
  const sourceStore = createMemoryStorage({
    [documentStorageKey]: JSON.stringify(incomingDoc),
  });

  const { payload } = backup.exportBackupJson(sourceStore, new Date('2026-12-12T12:00:00.000Z'));
  const imported = backup.importBackupJson(payload, 'replace', targetStore);

  assert.equal(imported.ok, true);
  assert.equal(imported.mode, 'replace');
  assert.equal(imported.characterCount, 1);
  assert(imported.library.builds.aemeath);
  assert.equal(imported.library.builds.baizhi, undefined);
  assert.equal(imported.library.settings.unlockedForteNodes.aemeath['resonance-liberation-upper'], true);

  // Stale SolarisNexus keys removed, unrelated browser keys untouched
  assert.equal(targetStore.getItem('solarisnexus.stale-key'), null);
  assert.equal(targetStore.getItem(buildStorageKey), null);
  assert.equal(targetStore.getItem('non-solaris.key'), 'untouched');
});
