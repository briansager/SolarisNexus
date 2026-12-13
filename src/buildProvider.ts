import { normalizeBuildDocument } from './buildHistory';
import type { BuildDocument } from './buildHistory';
export const documentStorageKey = 'solarisnexus.build-history.v1';
export class RevisionConflict extends Error { constructor() { super('A newer saved revision exists. Your edits were retained separately; reload the saved revision before continuing.'); } }
export class SessionChanged extends Error { constructor() { super('The account session changed. This request was discarded.'); } }
export interface BuildProvider {
  readonly owner: string;
  load(): Promise<BuildDocument | null>;
  save(document: BuildDocument, expectedRevision: string | null): Promise<void>;
}
export function readGuestDocument(
  storage: Pick<Storage, 'getItem'>,
  storageKey: string = documentStorageKey,
): BuildDocument | null {
  const text = storage.getItem(storageKey);
  if (!text) return null;
  const document = normalizeBuildDocument(JSON.parse(text));
  if (!document) throw Error('Saved history could not be read. Export a backup before resetting storage.');
  return document;
}
export class GuestBuildProvider implements BuildProvider {
  readonly owner: string;
  private storage: Pick<Storage, 'getItem' | 'setItem'>;
  private locks: Pick<LockManager, 'request'> | undefined;
  private storageKey: string;
  constructor(
    storage: Pick<Storage, 'getItem' | 'setItem'>,
    locks: Pick<LockManager, 'request'> | undefined,
    storageKey: string = documentStorageKey,
    owner = 'guest',
  ) {
    this.storage = storage;
    this.locks = locks;
    this.storageKey = storageKey;
    this.owner = owner;
  }
  async load() { return readGuestDocument(this.storage, this.storageKey); }
  async save(document: BuildDocument, expectedRevision: string | null) {
    if (!this.locks) throw Error('Safe saving requires browser storage locks. Your edits remain available for export in this visit.');
    await this.locks.request(this.storageKey, async () => {
      const current = readGuestDocument(this.storage, this.storageKey);
      if ((current?.revision ?? null) !== expectedRevision) throw new RevisionConflict();
      if (!document.revision || document.revision === current?.revision || document.version <= (current?.version ?? 0)) throw Error('A saved revision must advance.');
      this.storage.setItem(this.storageKey, JSON.stringify(document));
    });
  }
}
export interface AccountSession { userId: string; accessToken: string; generation: number; }
/** Prepared adapter only: no provider/auth configuration is inferred or activated. */
export class SupabaseBuildProvider implements BuildProvider {
  readonly owner: string;
  private url: string;
  private publishableKey: string;
  private session: AccountSession;
  private currentSession: () => AccountSession | null;
  private request: typeof fetch;
  constructor(url: string, publishableKey: string, session: AccountSession, currentSession: () => AccountSession | null, request: typeof fetch = fetch) {
    this.url = url; this.publishableKey = publishableKey; this.session = { ...session }; this.currentSession = currentSession; this.request = request;
    this.owner = session.userId;
    if (!/^https:\/\//.test(url) || !publishableKey.startsWith('sb_publishable_')) throw Error('Use the project HTTPS URL and public publishable key. Secret/service keys are never accepted here.');
  }
  private assertSession() {
    const current = this.currentSession();
    if (!current || current.userId !== this.session.userId || current.generation !== this.session.generation) throw new SessionChanged();
    return current;
  }
  private async call(path: string, init: RequestInit = {}) {
    const current = this.assertSession();
    const response = await this.request(this.url.replace(/\/$/, '') + '/rest/v1/' + path, { ...init, headers: { apikey: this.publishableKey, Authorization: `Bearer ${current.accessToken}`, 'Content-Type': 'application/json' } });
    this.assertSession();
    if (response.status === 409) throw new RevisionConflict();
    if (!response.ok) throw Error('Account storage did not confirm the request. Your local edits remain recoverable.');
    const value: unknown = await response.json(); this.assertSession(); return value;
  }
  async load() {
    const value = await this.call('user_build_libraries?select=document');
    if (!Array.isArray(value)) throw Error('Invalid account response.');
    if (!value.length) return null;
    const document = normalizeBuildDocument(value[0].document);
    if (!document) throw Error('Invalid account build data.');
    return document;
  }
  async save(document: BuildDocument, expectedRevision: string | null) {
    const value = await this.call('rpc/save_build_library', { method: 'POST', body: JSON.stringify({ expected_revision: expectedRevision, next_document: document }) });
    if (value !== document.revision) throw Error('The backend did not confirm this revision.');
  }
}
