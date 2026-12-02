import { normalizeBuildLibrary } from './buildStorage';
import type { BuildLibrary, StoredCharacterBuild } from './buildStorage';
import { getChainLevel, getSkillLevels } from './buildSettings';
import type { SkillLevels } from './buildSettings';
import { isSelectableCharacterId } from './characterRoster';

export const historyLimit = 20;
export type RevisionSource = 'manual' | 'before-import' | 'screenshot-import' | 'undo' | 'restore' | 'guest-migration';
export interface CharacterSnapshot { build: StoredCharacterBuild; skills: SkillLevels; chain: number; }
export interface BuildRevision {
  id: string; buildId: string; characterId: string; version: number;
  parentRevision: string | null; createdAt: string; source: RevisionSource; snapshot: CharacterSnapshot;
}
export interface BuildDocument {
  format: 1; revision: string | null; version: number; library: BuildLibrary; history: BuildRevision[];
  undo?: { characterId: string; before: CharacterSnapshot | null; previousCharacterId: string | null; importRevision: string };
}
export const buildId = (characterId: string) => `character:${characterId}`;
const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value));
export const sameData = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
export const createBuildDocument = (library: BuildLibrary): BuildDocument => ({ format: 1, revision: null, version: 0, library: clone(library), history: [] });
export function snapshotCharacter(library: BuildLibrary, id: string): CharacterSnapshot | null {
  const build = library.builds[id];
  return build ? clone({ build, skills: getSkillLevels(library.settings, id), chain: getChainLevel(library.settings, id) }) : null;
}
export function replaceCharacter(library: BuildLibrary, id: string, snapshot: CharacterSnapshot | null): BuildLibrary {
  if (!isSelectableCharacterId(id)) throw Error('Unknown character/form.');
  const builds = { ...library.builds }, skillLevels = { ...library.settings.skillLevels }, chainLevels = { ...library.settings.chainLevels };
  if (snapshot) { builds[id] = clone(snapshot.build); skillLevels[id] = snapshot.skills; chainLevels[id] = snapshot.chain; }
  else { delete builds[id]; delete skillLevels[id]; delete chainLevels[id]; }
  return { ...library, builds, settings: { ...library.settings, skillLevels, chainLevels } };
}
export function commitBuildDocument(document: BuildDocument, library: BuildLibrary, source: RevisionSource, characterId: string, beforeImport?: BuildLibrary): BuildDocument {
  if (document.revision !== null && sameData(document.library, library) && source === 'manual') return document;
  if (!isSelectableCharacterId(characterId)) throw Error('Unknown character/form.');
  const now = new Date().toISOString(), revision = crypto.randomUUID(), version = document.version + 1;
  let history = [...document.history];
  const add = (snapshot: CharacterSnapshot | null, kind: RevisionSource) => { if (snapshot) history.push({ id: crypto.randomUUID(), buildId: buildId(characterId), characterId, version, parentRevision: document.revision, createdAt: now, source: kind, snapshot }); };
  if (source === 'screenshot-import') add(snapshotCharacter(beforeImport ?? document.library, characterId), 'before-import');
  add(snapshotCharacter(library, characterId), source);
  const counts = new Map<string, number>();
  history = history.reverse().filter(row => { const n = (counts.get(row.characterId) ?? 0) + 1; counts.set(row.characterId, n); return n <= historyLimit; }).reverse();
  const next: BuildDocument = { ...document, revision, version, library: clone(library), history };
  if (source === 'screenshot-import') next.undo = { characterId, before: snapshotCharacter(beforeImport ?? document.library, characterId), previousCharacterId: (beforeImport ?? document.library).lastCharacterId, importRevision: revision };
  return next;
}
export function undoLatestImport(document: BuildDocument): BuildDocument {
  const undo = document.undo;
  if (!undo) throw Error('There is no import to undo.');
  let library = replaceCharacter(document.library, undo.characterId, undo.before);
  const id = undo.before ? undo.characterId : undo.previousCharacterId;
  library = { ...library, lastCharacterId: id, settings: { ...library.settings, weapon: id ? library.builds[id]?.weapon ?? null : null } };
  const next = commitBuildDocument(document, library, 'undo', undo.characterId); delete next.undo;
  return next;
}
export function restoreRevision(document: BuildDocument, revisionId: string): BuildDocument {
  const row = document.history.find(item => item.id === revisionId);
  if (!row) throw Error('This revision is no longer in bounded history.');
  let library = replaceCharacter(document.library, row.characterId, row.snapshot);
  library = { ...library, lastCharacterId: row.characterId, settings: { ...library.settings, weapon: row.snapshot.build.weapon } };
  return commitBuildDocument(document, library, 'restore', row.characterId);
}
export function guestMigrationConflicts(guest: BuildLibrary, account: BuildLibrary): string[] {
  return Object.keys(guest.builds).filter(id => account.builds[id] && !sameData(snapshotCharacter(guest, id), snapshotCharacter(account, id)));
}
/** Every collision needs an explicit choice; importing a guest revision retains the account snapshot. */
export function migrateGuestBuilds(document: BuildDocument, guest: BuildLibrary, choices: Readonly<Record<string, 'guest' | 'account'>>): BuildDocument {
  const conflicts = guestMigrationConflicts(guest, document.library);
  if (conflicts.some(id => !['guest', 'account'].includes(choices[id]))) throw Error('Choose which revision to keep for every guest/account conflict.');
  let next = document;
  for (const id of Object.keys(guest.builds)) {
    if (choices[id] === 'account' || sameData(snapshotCharacter(guest, id), snapshotCharacter(next.library, id))) continue;
    const previous = snapshotCharacter(next.library, id);
    if (previous) next = commitBuildDocument(next, next.library, 'before-import', id);
    next = commitBuildDocument(next, replaceCharacter(next.library, id, snapshotCharacter(guest, id)), 'guest-migration', id);
  }
  return next;
}
/** Normalize backend/local input through the same canonical library validator. */
export function normalizeBuildDocument(value: unknown): BuildDocument | undefined {
  if (!value || typeof value !== 'object') return;
  const raw = value as BuildDocument;
  const library = normalizeBuildLibrary(raw.library);
  if (raw.format !== 1 || !library || !(raw.revision === null || typeof raw.revision === 'string') || !Number.isInteger(raw.version) || raw.version < 0 || !Array.isArray(raw.history) || raw.history.length > 5000) return;
  const history: BuildRevision[] = [];
  const normalizeSnapshot = (id: string, snapshot: CharacterSnapshot | null): CharacterSnapshot | null => {
    if (!snapshot) return null;
    const result = normalizeBuildLibrary({ ...library, builds: { [id]: snapshot.build }, settings: { ...library.settings, skillLevels: { [id]: snapshot.skills }, chainLevels: { [id]: snapshot.chain } } });
    return result?.builds[id] ? snapshotCharacter(result, id) : null;
  };
  for (const row of raw.history) {
    if (!row || !isSelectableCharacterId(row.characterId) || row.buildId !== buildId(row.characterId) || typeof row.id !== 'string' || !Number.isInteger(row.version) || typeof row.createdAt !== 'string' || !Number.isFinite(Date.parse(row.createdAt)) || !['manual','before-import','screenshot-import','undo','restore','guest-migration'].includes(row.source)) return;
    const snapshot = normalizeSnapshot(row.characterId, row.snapshot); if (!snapshot) return;
    history.push({ id: row.id, buildId: row.buildId, characterId: row.characterId, version: row.version, parentRevision: typeof row.parentRevision === 'string' ? row.parentRevision : null, createdAt: row.createdAt, source: row.source, snapshot });
  }
  const next: BuildDocument = { format: 1, revision: raw.revision, version: raw.version, library, history };
  if (raw.undo && isSelectableCharacterId(raw.undo.characterId) && typeof raw.undo.importRevision === 'string') {
    const before = normalizeSnapshot(raw.undo.characterId, raw.undo.before);
    if (raw.undo.before === null || before) next.undo = { characterId: raw.undo.characterId, importRevision: raw.undo.importRevision, before, previousCharacterId: isSelectableCharacterId(raw.undo.previousCharacterId) ? raw.undo.previousCharacterId : null };
  }
  return next;
}
