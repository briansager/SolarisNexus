import { useEffect, useId, useRef, useState } from 'react';
import {
  exportBackupJson,
  importBackupJson,
  validateBackupPayload,
} from '../utils/backupStorage';
import type {
  BackupImportMode,
  BackupImportResult,
  SolarisNexusBackupPayload,
} from '../utils/backupStorage';
import { documentStorageKey } from '../buildProvider';
import { buildStorageKey, normalizeBuildLibrary } from '../buildStorage';
import { normalizeBuildDocument } from '../buildHistory';

interface Props {
  onBeforeExport?: () => void;
  onImported: (result: BackupImportResult) => void;
}

function summarizePayload(payload: SolarisNexusBackupPayload): { characters: number; exportedLabel: string } {
  const doc = payload.data[documentStorageKey] ? normalizeBuildDocument(payload.data[documentStorageKey]) : undefined;
  const lib = doc?.library ?? (payload.data[buildStorageKey] ? normalizeBuildLibrary(payload.data[buildStorageKey]) : undefined);
  const characters = Object.keys(lib?.builds ?? {}).length;
  const exportedLabel = new Date(payload.exportedAt).toLocaleString();
  return { characters, exportedLabel };
}

export default function BackupControls({ onBeforeExport, onImported }: Props) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<BackupImportMode>('merge');
  const [pending, setPending] = useState<{ filename: string; payload: SolarisNexusBackupPayload } | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const handlePointer = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', handlePointer);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handlePointer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const handleExport = () => {
    try {
      onBeforeExport?.();
      const { filename } = exportBackupJson();
      setFeedback({ kind: 'success', text: `Downloaded ${filename}.` });
    } catch (cause) {
      setFeedback({
        kind: 'error',
        text: cause instanceof Error ? cause.message : 'Failed to create JSON backup.',
      });
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const result = validateBackupPayload(text);
      if (!result.ok) {
        setPending(null);
        setFeedback({ kind: 'error', text: result.error });
        return;
      }
      setFeedback(null);
      setPending({ filename: file.name, payload: result.payload });
    } catch {
      setPending(null);
      setFeedback({ kind: 'error', text: 'Could not read the selected backup file.' });
    }
  };

  const handleConfirmImport = () => {
    if (!pending) return;
    try {
      const result = importBackupJson(pending.payload, mode);
      onImported(result);
      setPending(null);
      setFeedback({
        kind: 'success',
        text:
          mode === 'merge'
            ? `Merged backup (${result.characterCount} total saved character ${result.characterCount === 1 ? 'build' : 'builds'}).`
            : `Replaced local builds with backup (${result.characterCount} character ${result.characterCount === 1 ? 'build' : 'builds'}).`,
      });
    } catch (cause) {
      setFeedback({
        kind: 'error',
        text: cause instanceof Error ? cause.message : 'Backup import failed.',
      });
    }
  };

  const summary = pending ? summarizePayload(pending.payload) : null;

  return (
    <div className="backup-controls" ref={containerRef}>
      <button
        type="button"
        className="backup-menu-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(current => !current)}
        title="Backup or import all saved character builds as JSON"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M4 13.5v1.8A1.7 1.7 0 0 0 5.7 17h8.6a1.7 1.7 0 0 0 1.7-1.7v-1.8M10 3v9m0 0-3-3m3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Backup / Import</span>
      </button>

      {open && (
        <div id={panelId} className="backup-popover" role="region" aria-label="JSON backup and import">
          <div className="backup-popover-head">
            <div>
              <p className="backup-kicker">Local Data Portability</p>
              <strong>JSON Backup &amp; Import</strong>
            </div>
            <button type="button" className="backup-close-btn" aria-label="Close backup menu" onClick={() => setOpen(false)}>
              ✕
            </button>
          </div>

          <p className="backup-desc">
            Export all saved character builds, Echo loadouts, and Forte stat toggles as a versioned JSON file, or restore a previous backup.
          </p>

          <div className="backup-action-row">
            <button type="button" className="backup-primary-btn" onClick={handleExport}>
              Backup JSON
            </button>
            <button
              type="button"
              className="backup-secondary-btn"
              onClick={() => fileInputRef.current?.click()}
            >
              Import JSON…
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              className="sr-only"
              aria-label="Choose SolarisNexus JSON backup file"
              onChange={handleFileChange}
            />
          </div>

          {pending && summary && (
            <div className="backup-confirm-box">
              <p className="backup-confirm-title">Ready to import: {pending.filename}</p>
              <p className="backup-confirm-meta">
                {summary.characters} character {summary.characters === 1 ? 'build' : 'builds'} · exported {summary.exportedLabel}
              </p>

              <div className="backup-mode-toggle" role="radiogroup" aria-label="Import mode">
                <label className={`backup-mode-option${mode === 'merge' ? ' is-selected' : ''}`}>
                  <input
                    type="radio"
                    name="backup-import-mode"
                    value="merge"
                    checked={mode === 'merge'}
                    onChange={() => setMode('merge')}
                  />
                  <span>
                    <strong>Merge</strong>
                    <small>Add &amp; update imported builds, keep other local characters</small>
                  </span>
                </label>
                <label className={`backup-mode-option${mode === 'replace' ? ' is-selected' : ''}`}>
                  <input
                    type="radio"
                    name="backup-import-mode"
                    value="replace"
                    checked={mode === 'replace'}
                    onChange={() => setMode('replace')}
                  />
                  <span>
                    <strong>Replace</strong>
                    <small>Overwrite all local builds with this backup</small>
                  </span>
                </label>
              </div>

              <div className="backup-confirm-actions">
                <button type="button" className="backup-primary-btn" onClick={handleConfirmImport}>
                  {mode === 'replace' ? 'Confirm Replace' : 'Confirm Merge'}
                </button>
                <button
                  type="button"
                  className="backup-secondary-btn"
                  onClick={() => {
                    setPending(null);
                    setFeedback(null);
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {feedback && (
            <p role={feedback.kind === 'error' ? 'alert' : 'status'} className={`backup-feedback is-${feedback.kind}`}>
              {feedback.text}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
