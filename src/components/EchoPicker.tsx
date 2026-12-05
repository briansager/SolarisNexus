import { useId, useMemo, useRef, useState } from 'react';
import { sonataData } from '../sonataData';
import { getEchoIcon, getSonataIcon } from '../iconAssets';
import { echoCatalogIssues, emptyEchoPickerFilters, filterEchoCatalog, groupEchoCatalog, validateEchoChoice } from '../echoPickerModel';
import type { EchoPickerFilters } from '../echoPickerModel';
import { useModalDialog } from '../useModalDialog';

interface Props { slot: number; currentEchoId?: string; currentSonataId?: string; onChoose: (echoId: string, sonataId: string) => void; onClose: () => void; }
export default function EchoPicker({ slot, currentEchoId, currentSonataId, onChoose, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null), sonataMenu = useRef<HTMLDetailsElement>(null);
  const title = useId(), description = useId();
  const [filters, setFilters] = useState<EchoPickerFilters>({ ...emptyEchoPickerFilters });
  const [error, setError] = useState('');
  const issues = useMemo(echoCatalogIssues, []);
  const echoes = filterEchoCatalog(filters), groups = groupEchoCatalog(echoes, filters.sonataId);
  const uniqueCount = new Set(echoes.map(echo => echo.id)).size;
  const selectedSonata = sonataData.find(sonata => sonata.id === filters.sonataId);
  useModalDialog(dialog, '[data-picker-search]');
  const reset = () => { setFilters({ ...emptyEchoPickerFilters }); setError(''); };
  const selectSonata = (id: string) => {
    setFilters(current => ({ ...current, sonataId: id }));
    if (sonataMenu.current) { sonataMenu.current.open = false; sonataMenu.current.querySelector('summary')?.focus(); }
  };
  return <dialog ref={dialog} className="echo-picker" aria-modal="true" aria-labelledby={title} aria-describedby={description}
    onCancel={event => { event.preventDefault(); event.stopPropagation(); onClose(); }}>
    <header className="echo-picker-heading"><div><h2 id={title}>Choose Echo</h2><p id={description}>Slot {slot + 1} · Choose artwork and its Sonata. Stats are entered in the draft.</p></div><button type="button" className="workspace-action" onClick={onClose} aria-label="Close Echo picker">Close</button></header>
    <div className="echo-picker-controls">
      <label className="echo-picker-search">Search Echoes<input data-picker-search type="search" aria-label="Search Echoes" placeholder="Search by Echo name" value={filters.query} onChange={event => setFilters(current => ({ ...current, query: event.target.value }))} /></label>
      <details ref={sonataMenu} className="echo-sonata-filter" onKeyDown={event => { if (event.key === 'Escape' && sonataMenu.current?.open) { event.preventDefault(); event.stopPropagation(); sonataMenu.current.open = false; sonataMenu.current.querySelector('summary')?.focus(); } }}>
        <summary aria-label={`Filter by Sonata: ${selectedSonata?.name ?? 'All Sonatas'}`}>{selectedSonata ? <img src={getSonataIcon(selectedSonata.id)} alt="" /> : <span aria-hidden="true">✧</span>}<span>{selectedSonata?.name ?? 'All Sonatas'}</span></summary>
        <div className="echo-sonata-options" role="group" aria-label="Sonata filters"><button type="button" aria-pressed={!filters.sonataId} onClick={() => selectSonata('')}>All Sonatas</button>{sonataData.map(sonata => <button type="button" key={sonata.id} aria-pressed={filters.sonataId === sonata.id} onClick={() => selectSonata(sonata.id)}><img src={getSonataIcon(sonata.id)} alt="" /><span>{sonata.name}</span></button>)}</div>
      </details>
      <label>Cost<select aria-label="Echo cost filter" value={filters.cost} onChange={event => setFilters(current => ({ ...current, cost: event.target.value === 'all' ? 'all' : Number(event.target.value) as 1 | 3 | 4 }))}><option value="all">All costs</option>{[1, 3, 4].map(cost => <option key={cost} value={cost}>Cost {cost}</option>)}</select></label>
      <button type="button" className="workspace-action" onClick={reset}>Reset filters</button>
    </div>
    <p role="status" className="echo-picker-count">{uniqueCount} unique {uniqueCount === 1 ? 'Echo' : 'Echoes'} · {groups.reduce((sum, group) => sum + group.echoes.length, 0)} Sonata placements</p>
    {issues.length > 0 && <details className="echo-picker-issues"><summary>Catalog relationships need review ({issues.length})</summary>{issues.map((issue, i) => <p key={i}>{issue}</p>)}</details>}
    {error && <p role="alert">{error}</p>}
    <div className="echo-picker-results">
      {!echoes.length && <div className="echo-picker-empty"><h3>No Echoes match these filters</h3><p>Try another name, Sonata or cost.</p><button type="button" className="workspace-action" onClick={reset}>Reset filters</button></div>}
      {groups.map(group => <section className="echo-picker-group" key={group.sonata?.id ?? 'unresolved'} aria-label={group.sonata?.name ?? 'Compatibility needs review'}>
        <h3>{group.sonata && <img src={getSonataIcon(group.sonata.id)} alt="" />}<span>{group.sonata?.name ?? 'Compatibility needs review'}</span><span className="echo-group-count">{group.echoes.length}</span></h3>
        <ul className="echo-picker-grid">{group.echoes.map(echo => {
          const selected = echo.id === currentEchoId && group.sonata?.id === currentSonataId;
          const icon = getEchoIcon(echo.id);
          return <li key={echo.id}><button type="button" className="echo-picker-tile" data-echo-id={echo.id} data-sonata-id={group.sonata?.id} aria-pressed={selected} disabled={!group.sonata}
            onClick={() => { try { validateEchoChoice(echo.id, group.sonata!.id); onChoose(echo.id, group.sonata!.id); } catch (cause) { setError(cause instanceof Error ? cause.message : 'Review this Echo relationship.'); } }}>
            <span className="echo-picker-art">{icon ? <img src={icon} alt="" loading="lazy" /> : <span>Artwork unavailable</span>}<span className="echo-picker-cost">Cost {echo.cost}</span></span>
            <strong>{echo.name}</strong><span className="echo-picker-context">{group.sonata?.name ?? 'No verified Sonata'}</span><span className="echo-picker-selected">{selected ? '✓ Current selection' : '\u00a0'}</span>
          </button></li>;
        })}</ul>
      </section>)}
    </div>
  </dialog>;
}
