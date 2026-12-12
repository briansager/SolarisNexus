import { useCallback, useEffect, useRef, useState } from 'react';
import { commitBuildDocument, createBuildDocument, restoreRevision, undoLatestImport } from './buildHistory';
import type { BuildDocument, RevisionSource } from './buildHistory';
import type { BuildLibrary } from './buildStorage';
import { documentStorageKey, GuestBuildProvider } from './buildProvider';

export function useBuildRepository(initial: BuildDocument | null, library: BuildLibrary, initialError: string) {
  const current = useRef(initial ?? createBuildDocument(library));
  const [document, setDocument] = useState(current.current);
  const [status, setStatus] = useState('Guest — stored on this device only.');
  const [error, setError] = useState(initialError);
  const blocked = useRef(!!initialError), savedRevision = useRef(initial?.revision ?? null);
  const queue = useRef(Promise.resolve()), pending = useRef(0), recoveryKey = useRef('');
  const enqueue = useCallback((next: BuildDocument) => {
    current.current = next; setDocument(next); pending.current++;
    if (!blocked.current) setStatus('Saving on this device…');
    queue.current = queue.current.then(async () => {
      if (blocked.current) return;
      const provider = new GuestBuildProvider(window.localStorage, navigator.locks);
      await provider.save(next, savedRevision.current);
      savedRevision.current = next.revision;
    }).catch(cause => { blocked.current = true; setError(cause instanceof Error ? cause.message : 'Saving failed. Export your edits.'); }).finally(() => {
      pending.current--;
      if (blocked.current) {
        try { recoveryKey.current ||= `solarisnexus.recovery.${crypto.randomUUID()}`; window.localStorage.setItem(recoveryKey.current, JSON.stringify(current.current)); } catch { /* Export remains available when storage is full. */ }
        setStatus('Changes are only in this tab. Export a recovery copy.');
      } else if (!pending.current) setStatus('Saved on this device. Cloud storage is not configured.');
    });
  }, []);
  const save = useCallback((next: BuildLibrary, source: RevisionSource, id: string, before?: BuildLibrary) => {
    const document = commitBuildDocument(current.current, next, source, id, before);
    if (document !== current.current) enqueue(document);
  }, [enqueue]);
  const restore = useCallback((id: string) => { const next = restoreRevision(current.current, id); enqueue(next); return next.library; }, [enqueue]);
  const undo = useCallback(() => { const next = undoLatestImport(current.current); enqueue(next); return next.library; }, [enqueue]);
  useEffect(() => {
    const changed = (event: StorageEvent) => { if (event.key !== documentStorageKey) return; try { if (JSON.parse(event.newValue ?? 'null')?.revision === savedRevision.current) return; } catch { /* Treat malformed external data as a conflict. */ } blocked.current = true; setError('Another tab changed the saved builds. Export this tab’s edits, then reload the saved revision. Automatic saving is paused.'); };
    window.addEventListener('storage', changed); return () => window.removeEventListener('storage', changed);
  }, []);
  const syncDocument = useCallback((next: BuildDocument) => {
    current.current = next;
    savedRevision.current = next.revision;
    blocked.current = false;
    setError('');
    setDocument(next);
    setStatus('Backup imported and saved on this device.');
  }, []);
  const exportRecovery = useCallback(() => { const url = URL.createObjectURL(new Blob([JSON.stringify(current.current, null, 2)], {type:'application/json'})); const link = window.document.createElement('a'); link.href = url; link.download = 'solarisnexus-build-recovery.json'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }, []);
  return {document,status,error,save,restore,undo,syncDocument,exportRecovery};
}
