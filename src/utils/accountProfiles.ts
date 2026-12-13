import { documentStorageKey } from '../buildProvider';
import { buildStorageKey } from '../buildStorage';

export type AccountProviderKind = 'guest' | 'google' | 'local';

export interface UserProfile {
  readonly id: string;
  readonly name: string;
  readonly email?: string;
  readonly avatarUrl?: string;
  readonly provider: AccountProviderKind;
}

export const ACTIVE_ACCOUNT_KEY = 'solarisnexus.account.active.v1';
export const LOCAL_PROFILES_KEY = 'solarisnexus.account.profiles.v1';

export const GUEST_PROFILE: UserProfile = {
  id: 'guest',
  name: 'Guest (Local)',
  provider: 'guest',
};

/** Converts an email or Google sub ID into a deterministic, collision-safe storage namespace key. */
export function sanitizeAccountKey(userId: string): string {
  const cleaned = userId
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  if (!cleaned || cleaned === 'guest') return 'user';
  return cleaned;
}

/** Returns the isolated BuildDocument storage key for a given account (Guest keeps the legacy key). */
export function getDocumentStorageKey(userId?: string | null): string {
  if (!userId || userId === 'guest') return documentStorageKey;
  return `${documentStorageKey}::${sanitizeAccountKey(userId)}`;
}

/** Returns the isolated legacy BuildLibrary storage key for a given account. */
export function getBuildStorageKey(userId?: string | null): string {
  if (!userId || userId === 'guest') return buildStorageKey;
  return `${buildStorageKey}::${sanitizeAccountKey(userId)}`;
}

function normalizeProfile(raw: unknown): UserProfile | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const rec = raw as Record<string, unknown>;
  const id = typeof rec.id === 'string' ? rec.id.trim() : '';
  const name = typeof rec.name === 'string' ? rec.name.trim() : '';
  const provider = rec.provider === 'google' || rec.provider === 'local' || rec.provider === 'guest' ? rec.provider : null;
  if (!id || !name || !provider) return null;
  if (id === 'guest' || provider === 'guest') return GUEST_PROFILE;
  return {
    id,
    name,
    ...(typeof rec.email === 'string' && rec.email.trim() ? { email: rec.email.trim() } : {}),
    ...(typeof rec.avatarUrl === 'string' && /^https?:\/\//.test(rec.avatarUrl) ? { avatarUrl: rec.avatarUrl } : {}),
    provider,
  };
}

const B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function decodeBase64Url(segment: string): string {
  const clean = segment.replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '');
  const bytes: number[] = [];
  let buffer = 0;
  let bits = 0;
  for (let i = 0; i < clean.length; i++) {
    const val = B64_CHARS.indexOf(clean[i]);
    if (val < 0) continue;
    buffer = (buffer << 6) | val;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      bytes.push((buffer >> bits) & 0xff);
    }
  }
  if (typeof TextDecoder !== 'undefined') {
    return new TextDecoder().decode(new Uint8Array(bytes));
  }
  return String.fromCharCode(...bytes);
}

/** Decodes a Google Identity Services JWT credential payload into a UserProfile without external dependencies. */
export function parseGoogleJwtCredential(jwt: string): UserProfile | null {
  try {
    const parts = jwt.split('.');
    if (parts.length < 2) return null;
    const payload = JSON.parse(decodeBase64Url(parts[1])) as Record<string, unknown>;
    const email = typeof payload.email === 'string' ? payload.email.trim() : '';
    const sub = typeof payload.sub === 'string' ? payload.sub.trim() : '';
    const id = email ? `google:${email.toLowerCase()}` : sub ? `google:${sub}` : '';
    if (!id) return null;
    const name = (typeof payload.name === 'string' && payload.name.trim()) || email || 'Google User';
    const avatarUrl = typeof payload.picture === 'string' && /^https?:\/\//.test(payload.picture) ? payload.picture : undefined;
    return {
      id,
      name,
      ...(email ? { email } : {}),
      ...(avatarUrl ? { avatarUrl } : {}),
      provider: 'google',
    };
  } catch {
    return null;
  }
}

export function loadActiveProfile(storage?: Pick<Storage, 'getItem'>): UserProfile {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    const raw = target?.getItem(ACTIVE_ACCOUNT_KEY);
    if (!raw) return GUEST_PROFILE;
    return normalizeProfile(JSON.parse(raw)) ?? GUEST_PROFILE;
  } catch {
    return GUEST_PROFILE;
  }
}

export function saveActiveProfile(profile: UserProfile, storage?: Pick<Storage, 'setItem'>): boolean {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    target?.setItem(ACTIVE_ACCOUNT_KEY, JSON.stringify(profile));
    return true;
  } catch {
    return false;
  }
}

export function loadSavedProfiles(storage?: Pick<Storage, 'getItem'>): UserProfile[] {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    const raw = target?.getItem(LOCAL_PROFILES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const list: UserProfile[] = [];
    for (const item of parsed) {
      const normalized = normalizeProfile(item);
      if (normalized && normalized.id !== 'guest' && !seen.has(normalized.id)) {
        seen.add(normalized.id);
        list.push(normalized);
      }
    }
    return list;
  } catch {
    return [];
  }
}

export function upsertSavedProfile(
  profile: UserProfile,
  storage?: Pick<Storage, 'getItem' | 'setItem'>,
): UserProfile[] {
  const existing = loadSavedProfiles(storage).filter(row => row.id !== profile.id);
  const next = profile.id === 'guest' ? existing : [profile, ...existing];
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    target?.setItem(LOCAL_PROFILES_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota errors
  }
  return next;
}

export function createLocalProfile(
  labelOrEmail: string,
  storage?: Pick<Storage, 'getItem' | 'setItem'>,
): UserProfile {
  const trimmed = labelOrEmail.trim();
  if (!trimmed) throw new Error('Enter a profile name or email address.');
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const id = `local:${sanitizeAccountKey(trimmed)}`;
  const profile: UserProfile = {
    id,
    name: isEmail ? trimmed.split('@')[0] : trimmed,
    ...(isEmail ? { email: trimmed.toLowerCase() } : {}),
    provider: 'local',
  };
  upsertSavedProfile(profile, storage);
  return profile;
}
