import { createBuildDocument, normalizeBuildDocument } from '../buildHistory';
import type { BuildDocument } from '../buildHistory';
import { documentStorageKey } from '../buildProvider';
import { buildStorageKey, normalizeBuildLibrary } from '../buildStorage';
import type { BuildLibrary } from '../buildStorage';
import { normalizeBuildSettings } from '../buildSettings';

export const BACKUP_APP_ID = 'SolarisNexus' as const;
export const BACKUP_SCHEMA_VERSION = 1 as const;
export const BACKUP_KEY_PREFIX = 'solarisnexus.';

export interface SolarisNexusBackupPayload {
  readonly app: typeof BACKUP_APP_ID;
  readonly schemaVersion: typeof BACKUP_SCHEMA_VERSION;
  readonly exportedAt: string;
  readonly data: Readonly<Record<string, unknown>>;
}

export type BackupValidationResult =
  | { readonly ok: true; readonly payload: SolarisNexusBackupPayload }
  | { readonly ok: false; readonly error: string };

export type BackupImportMode = 'replace' | 'merge';

export interface BackupImportResult {
  readonly ok: true;
  readonly mode: BackupImportMode;
  readonly document: BuildDocument | null;
  readonly library: BuildLibrary | null;
  readonly importedKeys: string[];
  readonly characterCount: number;
}

export interface StorageLike {
  readonly length: number;
  key(index: number): string | null;
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value));

function getDefaultStorage(): StorageLike {
  if (typeof window === 'undefined' || !window.localStorage) {
    throw new Error('Browser localStorage is unavailable.');
  }
  return window.localStorage;
}

function listSolarisKeys(storage: StorageLike): string[] {
  const keys: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key && key.startsWith(BACKUP_KEY_PREFIX)) {
      keys.push(key);
    }
  }
  return keys.sort();
}

/** Collects all SolarisNexus localStorage keys into a versioned backup envelope. */
export function createBackupPayload(
  storage: StorageLike = getDefaultStorage(),
  now: Date = new Date(),
): SolarisNexusBackupPayload {
  const data: Record<string, unknown> = {};
  for (const key of listSolarisKeys(storage)) {
    const raw = storage.getItem(key);
    if (raw === null) continue;
    try {
      data[key] = JSON.parse(raw);
    } catch {
      data[key] = raw;
    }
  }
  return {
    app: BACKUP_APP_ID,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    exportedAt: now.toISOString(),
    data,
  };
}

/** Serializes all SolarisNexus localStorage keys into a formatted JSON file and triggers browser download. */
export function exportBackupJson(
  storage: StorageLike = getDefaultStorage(),
  now: Date = new Date(),
): { filename: string; payload: SolarisNexusBackupPayload } {
  const payload = createBackupPayload(storage, now);
  const dateStamp = now.toISOString().slice(0, 10);
  const filename = `solarisnexus-backup-${dateStamp}.json`;

  if (typeof document !== 'undefined' && typeof Blob !== 'undefined' && typeof URL !== 'undefined') {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  return { filename, payload };
}

/** Strictly validates an unknown JSON value or raw JSON text as a SolarisNexus v1 backup payload. */
export function validateBackupPayload(raw: unknown): BackupValidationResult {
  let parsed: unknown = raw;
  if (typeof raw === 'string') {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return { ok: false, error: 'Malformed JSON: unable to parse backup file.' };
    }
  }

  if (!isRecord(parsed)) {
    return { ok: false, error: 'Invalid backup format: expected a JSON object.' };
  }

  if (parsed.app !== BACKUP_APP_ID) {
    return {
      ok: false,
      error: `Invalid backup source: expected app "${BACKUP_APP_ID}", received "${String(parsed.app ?? 'unknown')}".`,
    };
  }

  if (parsed.schemaVersion !== BACKUP_SCHEMA_VERSION) {
    return {
      ok: false,
      error: `Unsupported backup schemaVersion "${String(parsed.schemaVersion ?? 'missing')}". Supported version: ${BACKUP_SCHEMA_VERSION}.`,
    };
  }

  if (typeof parsed.exportedAt !== 'string' || !Number.isFinite(Date.parse(parsed.exportedAt))) {
    return { ok: false, error: 'Invalid backup metadata: exportedAt must be a valid ISO timestamp.' };
  }

  if (!isRecord(parsed.data)) {
    return { ok: false, error: 'Invalid backup payload: data must be a key-value object.' };
  }

  const keys = Object.keys(parsed.data);
  if (keys.some(key => !key.startsWith(BACKUP_KEY_PREFIX))) {
    return {
      ok: false,
      error: `Backup contains unsupported storage keys outside the "${BACKUP_KEY_PREFIX}" namespace.`,
    };
  }

  // Validate canonical SolarisNexus build documents / libraries if present
  if (documentStorageKey in parsed.data) {
    const doc = normalizeBuildDocument(parsed.data[documentStorageKey]);
    if (!doc) {
      return { ok: false, error: 'Backup contains a malformed build history document.' };
    }
  }
  if (buildStorageKey in parsed.data) {
    const lib = normalizeBuildLibrary(parsed.data[buildStorageKey]);
    if (!lib) {
      return { ok: false, error: 'Backup contains a malformed character build library.' };
    }
  }

  return {
    ok: true,
    payload: {
      app: BACKUP_APP_ID,
      schemaVersion: BACKUP_SCHEMA_VERSION,
      exportedAt: parsed.exportedAt,
      data: clone(parsed.data),
    },
  };
}

function emptyLibrary(): BuildLibrary {
  return {
    version: 1,
    lastCharacterId: null,
    roverElements: { 'rover-m': 'Aero', 'rover-f': 'Aero' },
    settings: normalizeBuildSettings(undefined),
    builds: {},
  };
}

/** Merges incoming character builds, Forte toggles, skill levels, and chain levels into an existing library. */
export function mergeBuildLibraries(existing: BuildLibrary, incoming: BuildLibrary): BuildLibrary {
  const mergedBuilds = { ...clone(existing.builds), ...clone(incoming.builds) };
  const mergedSkills = { ...clone(existing.settings.skillLevels), ...clone(incoming.settings.skillLevels) };
  const mergedChains = { ...clone(existing.settings.chainLevels), ...clone(incoming.settings.chainLevels) };
  const mergedForteNodes: Record<string, Record<string, boolean>> = clone(existing.settings.unlockedForteNodes ?? {});
  for (const [charId, nodes] of Object.entries(incoming.settings.unlockedForteNodes ?? {})) {
    mergedForteNodes[charId] = { ...(mergedForteNodes[charId] ?? {}), ...clone(nodes) };
  }

  const lastCharacterId = incoming.lastCharacterId ?? existing.lastCharacterId;
  const activeWeapon =
    (lastCharacterId ? mergedBuilds[lastCharacterId]?.weapon : undefined) ??
    incoming.settings.weapon ??
    existing.settings.weapon ??
    null;

  return {
    version: 1,
    lastCharacterId,
    roverElements: { ...existing.roverElements, ...incoming.roverElements },
    settings: normalizeBuildSettings({
      skillLevels: mergedSkills,
      chainLevels: mergedChains,
      unlockedForteNodes: mergedForteNodes,
      weapon: activeWeapon,
    }),
    builds: mergedBuilds,
  };
}

function extractDocumentAndLibrary(data: Readonly<Record<string, unknown>>): {
  doc: BuildDocument | null;
  lib: BuildLibrary | null;
} {
  const rawDoc = data[documentStorageKey];
  const doc = rawDoc !== undefined ? (normalizeBuildDocument(rawDoc) ?? null) : null;
  const rawLib = data[buildStorageKey];
  const lib = rawLib !== undefined ? (normalizeBuildLibrary(rawLib) ?? null) : null;
  return { doc, lib: doc?.library ?? lib };
}

function readExistingDocumentAndLibrary(storage: StorageLike): {
  doc: BuildDocument | null;
  lib: BuildLibrary | null;
} {
  let doc: BuildDocument | null = null;
  const rawDoc = storage.getItem(documentStorageKey);
  if (rawDoc) {
    try {
      doc = normalizeBuildDocument(JSON.parse(rawDoc)) ?? null;
    } catch {
      doc = null;
    }
  }
  let lib: BuildLibrary | null = doc?.library ?? null;
  if (!lib) {
    const rawLib = storage.getItem(buildStorageKey);
    if (rawLib) {
      try {
        lib = normalizeBuildLibrary(JSON.parse(rawLib)) ?? null;
      } catch {
        lib = null;
      }
    }
  }
  return { doc, lib };
}

function persistValue(storage: StorageLike, key: string, value: unknown) {
  storage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
}

/** Applies a validated SolarisNexus backup to localStorage in 'merge' or 'replace' mode. */
export function importBackupJson(
  payload: SolarisNexusBackupPayload,
  mode: BackupImportMode,
  storage: StorageLike = getDefaultStorage(),
): BackupImportResult {
  const validation = validateBackupPayload(payload);
  if (!validation.ok) {
    throw new Error(validation.error);
  }

  const incoming = validation.payload.data;
  const { doc: incomingDoc, lib: incomingLib } = extractDocumentAndLibrary(incoming);
  const existingState = readExistingDocumentAndLibrary(storage);
  const importedKeys = Object.keys(incoming);

  if (mode === 'replace') {
    for (const key of listSolarisKeys(storage)) {
      storage.removeItem(key);
    }

    for (const [key, value] of Object.entries(incoming)) {
      if (key === documentStorageKey || key === buildStorageKey) continue;
      persistValue(storage, key, value);
    }

    let finalDoc: BuildDocument | null = null;
    const finalLib: BuildLibrary | null = incomingLib ? clone(incomingLib) : null;
    if (incomingDoc) {
      finalDoc = {
        ...clone(incomingDoc),
        revision: crypto.randomUUID(),
        version: Math.max(1, incomingDoc.version + 1),
      };
      persistValue(storage, documentStorageKey, finalDoc);
    } else if (finalLib) {
      finalDoc = {
        ...createBuildDocument(finalLib),
        revision: crypto.randomUUID(),
        version: 1,
      };
      persistValue(storage, documentStorageKey, finalDoc);
    }

    if (finalLib && buildStorageKey in incoming) {
      persistValue(storage, buildStorageKey, finalLib);
    }

    return {
      ok: true,
      mode,
      document: finalDoc,
      library: finalDoc?.library ?? finalLib,
      importedKeys,
      characterCount: Object.keys(finalDoc?.library.builds ?? finalLib?.builds ?? {}).length,
    };
  }

  // Merge mode: preserve existing unrelated keys and non-conflicting character builds
  for (const [key, value] of Object.entries(incoming)) {
    if (key === documentStorageKey || key === buildStorageKey) continue;
    persistValue(storage, key, value);
  }

  const baseLib = existingState.lib ?? emptyLibrary();
  const mergedLib = incomingLib ? mergeBuildLibraries(baseLib, incomingLib) : baseLib;

  const existingHistory = existingState.doc?.history ?? [];
  const incomingHistory = incomingDoc?.history ?? [];
  const seenHistoryIds = new Set(existingHistory.map(item => item.id));
  const combinedHistory = [
    ...existingHistory,
    ...incomingHistory.filter(item => !seenHistoryIds.has(item.id)),
  ];

  const nextVersion = Math.max(existingState.doc?.version ?? 0, incomingDoc?.version ?? 0) + 1;
  const finalDoc: BuildDocument = {
    format: 1,
    revision: crypto.randomUUID(),
    version: nextVersion,
    library: mergedLib,
    history: combinedHistory,
    ...(existingState.doc?.undo ? { undo: existingState.doc.undo } : {}),
  };

  persistValue(storage, documentStorageKey, finalDoc);
  if (storage.getItem(buildStorageKey) !== null || buildStorageKey in incoming) {
    persistValue(storage, buildStorageKey, mergedLib);
  }

  return {
    ok: true,
    mode,
    document: finalDoc,
    library: mergedLib,
    importedKeys,
    characterCount: Object.keys(mergedLib.builds).length,
  };
}
