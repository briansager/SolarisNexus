import { useEffect, useRef, useState } from 'react';
import {
  GUEST_PROFILE,
  createLocalProfile,
  loadSavedProfiles,
  parseGoogleJwtCredential,
  upsertSavedProfile,
} from '../utils/accountProfiles';
import type { UserProfile } from '../utils/accountProfiles';

interface Props {
  activeProfile: UserProfile;
  onSwitchProfile: (profile: UserProfile) => void;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (opts: { client_id: string; callback: (res: { credential?: string }) => void }) => void;
          renderButton: (el: HTMLElement, opts: Record<string, unknown>) => void;
        };
      };
    };
  }
}

const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined)?.trim() || '';

export default function AccountControls({ activeProfile, onSwitchProfile }: Props) {
  const [open, setOpen] = useState(false);
  const [profiles, setProfiles] = useState<UserProfile[]>(() => loadSavedProfiles());
  const [draftName, setDraftName] = useState('');
  const [error, setError] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const googleBtnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) setOpen(false);
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !GOOGLE_CLIENT_ID || !googleBtnRef.current) return;
    let cancelled = false;

    const mountGoogleButton = () => {
      if (cancelled || !googleBtnRef.current || !window.google?.accounts?.id) return;
      googleBtnRef.current.innerHTML = '';
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: response => {
          if (!response.credential) {
            setError('Google sign-in did not return a credential.');
            return;
          }
          const profile = parseGoogleJwtCredential(response.credential);
          if (!profile) {
            setError('Could not read Google account profile.');
            return;
          }
          setProfiles(upsertSavedProfile(profile));
          onSwitchProfile(profile);
          setError('');
          setOpen(false);
        },
      });
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'medium',
        width: 240,
      });
    };

    if (window.google?.accounts?.id) {
      mountGoogleButton();
      return () => { cancelled = true; };
    }

    const scriptId = 'solarisnexus-gis-script';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
    script.addEventListener('load', mountGoogleButton);
    return () => {
      cancelled = true;
      script?.removeEventListener('load', mountGoogleButton);
    };
  }, [open, onSwitchProfile]);

  const handleCreateLocal = (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const created = createLocalProfile(draftName);
      setProfiles(loadSavedProfiles());
      setDraftName('');
      setError('');
      onSwitchProfile(created);
      setOpen(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not create profile.');
    }
  };

  const initial = (activeProfile.name.trim().charAt(0) || 'G').toUpperCase();

  return (
    <div className="account-controls" ref={containerRef}>
      <button
        type="button"
        className="account-trigger"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`Account profile: ${activeProfile.name}`}
        onClick={() => setOpen(current => !current)}
      >
        <span className="account-avatar" aria-hidden="true">
          {activeProfile.avatarUrl ? <img src={activeProfile.avatarUrl} alt="" /> : initial}
        </span>
        <span className="account-trigger-name">{activeProfile.id === 'guest' ? 'Guest' : activeProfile.name}</span>
      </button>

      {open && (
        <div className="account-popover" role="dialog" aria-label="Account and profile switcher">
          <div className="account-popover-header">
            <strong>{activeProfile.name}</strong>
            <span>{activeProfile.email ?? (activeProfile.provider === 'guest' ? 'Guest — isolated local storage' : 'Local profile')}</span>
          </div>
          <p className="account-popover-hint">
            Each profile stores its own isolated character builds, Echoes, scans, and Forte settings.
          </p>

          {GOOGLE_CLIENT_ID ? (
            <div className="account-google-slot" ref={googleBtnRef} />
          ) : (
            <p className="account-google-note">
              Google Sign-In ready when <code>VITE_GOOGLE_CLIENT_ID</code> is configured. Use local profiles below offline.
            </p>
          )}

          <div className="account-profile-list" role="list" aria-label="Available profiles">
            {[GUEST_PROFILE, ...profiles].map(profile => {
              const selected = profile.id === activeProfile.id;
              return (
                <button
                  key={profile.id}
                  type="button"
                  className={`account-profile-item${selected ? ' is-active' : ''}`}
                  aria-pressed={selected}
                  onClick={() => {
                    onSwitchProfile(profile);
                    setOpen(false);
                  }}
                >
                  <span>{profile.name}</span>
                  <small>{profile.provider === 'google' ? 'Google' : profile.provider === 'guest' ? 'Guest' : 'Local'}</small>
                </button>
              );
            })}
          </div>

          <form className="account-add-form" onSubmit={handleCreateLocal}>
            <label htmlFor="new-account-profile" className="sr-only">New profile name or email</label>
            <input
              id="new-account-profile"
              type="text"
              placeholder="New profile or email…"
              value={draftName}
              onChange={event => setDraftName(event.target.value)}
            />
            <button type="submit" className="workspace-action">Add</button>
          </form>

          {activeProfile.id !== 'guest' && (
            <button
              type="button"
              className="account-signout-btn"
              onClick={() => {
                onSwitchProfile(GUEST_PROFILE);
                setOpen(false);
              }}
            >
              Sign out to Guest
            </button>
          )}

          {error && <p role="alert" className="account-error">{error}</p>}
        </div>
      )}
    </div>
  );
}
