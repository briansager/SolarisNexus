import type { BuildDocument } from '../buildHistory';
import { charactersData } from '../data';
import { baseCharacterId } from '../characterIdentity';
interface Props { document: BuildDocument; status: string; error: string; onRestore: (id: string) => void; onUndo: () => void; onExport: () => void; }
export default function BuildHistoryPanel({document,status,error,onRestore,onUndo,onExport}: Props) {
  return <details className="build-history-panel">
    <summary>Build storage & history</summary>
    <p role="status">{status}</p>
    <p>Guest use is available. Account sign-in and cloud sync are not configured.</p>
    {error && <div role="alert"><p>{error}</p><p>Export edits before reloading. Reload replaces this tab’s unsaved state with the saved revision.</p><button className="workspace-action" onClick={() => window.location.reload()}>Reload saved revision</button></div>}
    <div className="flex flex-wrap gap-2 my-3"><button className="workspace-action" onClick={onExport}>Export recovery copy</button>{document.undo && <button className="workspace-action" onClick={onUndo}>Undo latest import</button>}</div>
    <p>Latest 20 revisions per character/form. Undo restores that character’s pre-import snapshot, including replacing later edits. Restore saves a new revision; screenshots are never retained.</p>
    {!document.history.length && <p>No revisions yet.</p>}
    <ol className="build-history-list">{[...document.history].reverse().map(row => <li key={row.id}><span>{charactersData.find(c => c.id === baseCharacterId(row.characterId))?.name ?? row.characterId} · {row.characterId} · v{row.version} · {row.source}<time dateTime={row.createdAt}> {new Date(row.createdAt).toLocaleString()}</time></span><button className="workspace-action" onClick={() => onRestore(row.id)}>Restore<span className="sr-only"> revision {row.version} from {row.createdAt}</span></button></li>)}</ol>
  </details>;
}
