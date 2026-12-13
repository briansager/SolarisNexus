import { useEffect, useId, useRef, useState } from 'react';
import type { Echo, StatType } from '../types';
import { echoDatabase } from '../echoData';
import { sonataData } from '../sonataData';
import { allEchoStats, flatStats } from '../echoModel';
import { chooseEchoForDraft, createEchoDraft, draftMainStatOptions, echoDraftDirty, saveEchoDraft } from '../echoDraft';
import type { EchoDraft } from '../echoDraft';
import { getEchoIcon } from '../iconAssets';
import { useModalDialog } from '../useModalDialog';
import EchoPicker from './EchoPicker';
import { isSubstatType, substatRanges, substatValueIssues } from '../substatReference';
import { SUBSTAT_ROLL_TABLE } from '../scoring';

interface Props { echo: Echo; index: number; initialField: string; onClose: () => void; onSave: (echo: Echo) => void; }
export default function EchoEditor({ echo, index, initialField, onClose, onSave }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const rangeId = useId();
  const [draft, setDraft] = useState(() => createEchoDraft(echo));
  const [pickerOpen, setPickerOpen] = useState(false);
  const [error, setError] = useState(''), [notice, setNotice] = useState('');
  const picked = useRef(false);
  const selected = echoDatabase.find(row => row.id === draft.identity);
  const dirty = echoDraftDirty(draft, echo);
  const initialTarget = initialField === 'choose' || initialField === 'cost' ? 'echo' : initialField;
  useModalDialog(dialog, `[data-field="${initialTarget}"]`);
  // Open the child after the parent entered the modal top layer.
  useEffect(() => { if (initialField === 'choose') setPickerOpen(true); }, [initialField]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
  const change = <K extends keyof EchoDraft>(key: K, value: EchoDraft[K]) => setDraft(current => ({ ...current, [key]: value }));
  const updateRow = (row: number, key: 'type' | 'value', value: string) => setDraft(current => ({ ...current, rows: current.rows.map((item, i) => i === row ? { ...item, [key]: value } : item) }));
  const cancelPicker = () => { setPickerOpen(false); if (initialField === 'choose' && !picked.current) onClose(); };
  const save = () => {
    try { onSave(saveEchoDraft(draft, echo)); }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Review this Echo draft.'); }
  };
  return <dialog ref={dialog} className="echo-editor" aria-modal="true" aria-labelledby={`echo-editor-${index}`} onCancel={event => { event.preventDefault(); event.stopPropagation(); onClose(); }}>
    <div className="editor-heading"><h2 id={`echo-editor-${index}`}>Edit Echo slot {index + 1}</h2><button type="button" className="workspace-action" onClick={onClose}>Cancel</button></div>
    <p className="text-xs text-slate-400 my-3">Changes apply only after Save. Cancel keeps the saved slot. Blank values remain unknown. Percentage stat types keep their % units; ATK, HP and DEF without % are flat.</p>
    <button type="button" data-field="echo" className="echo-draft-identity" onClick={() => setPickerOpen(true)} aria-haspopup="dialog">
      {selected && <img src={getEchoIcon(selected.id)} alt="" />}<span><strong>{selected?.name ?? 'Choose Echo'}</strong><span>{selected ? `Cost ${selected.cost} · Change Echo / Sonata` : 'Browse Echo artwork and Sonatas'}</span></span>
    </button>
    <p className="echo-draft-cost">Cost {draft.cost} · Cost follows the chosen Echo.</p>
    {notice && <p role="status" className="echo-draft-notice">{notice}</p>}
    <div className="echo-editor-grid">
      <label className="editor-wide">Sonata set<select data-field="set" aria-label="Sonata set" value={draft.setId} onChange={event => change('setId', event.target.value)}><option value="">Unknown / no set selected</option>{sonataData.filter(row => selected?.sonataSets.includes(row.id)).map(row => <option key={row.id} value={row.id}>{row.name}</option>)}</select></label>
      <label>Primary main-stat type<select data-field="main" aria-label="Primary main-stat type" value={draft.main} onChange={event => change('main', event.target.value as StatType | '')}><option value="">Unknown</option>{draftMainStatOptions(draft, echo).map(type => <option key={type}>{type}</option>)}</select></label>
      <label>Primary main-stat value<input aria-label="Primary main-stat value" inputMode="decimal" value={draft.mainValue} onChange={event => change('mainValue', event.target.value)} /></label>
      <label>Secondary flat main-stat type<select data-field="secondary" aria-label="Secondary main-stat type" value={draft.secondaryType} onChange={event => change('secondaryType', event.target.value as EchoDraft['secondaryType'])}><option value="">Unknown</option>{flatStats.map(type => <option key={type}>{type}</option>)}</select></label>
      <label>Secondary flat main-stat value<input aria-label="Secondary main-stat value" inputMode="decimal" value={draft.secondaryValue} onChange={event => change('secondaryValue', event.target.value)} /></label>
      {draft.rows.map((row, i) => {
        const range = isSubstatType(row.type) ? substatRanges[row.type] : undefined;
        const spec = isSubstatType(row.type) ? SUBSTAT_ROLL_TABLE[row.type] : undefined;
        const numericVal = row.value.trim() !== '' ? Number(row.value) : NaN;
        const exceedsCeiling = Boolean(spec && Number.isFinite(numericVal) && numericVal > spec.max + 1e-9);
        const unit = ['HP', 'ATK', 'DEF'].includes(row.type) ? '' : '%';
        const issues = isSubstatType(row.type) && row.value.trim() !== '' ? substatValueIssues(row.type, numericVal) : [];
        const duplicate = row.type && draft.rows.filter(other => other.type === row.type).length > 1;
        return <div className="editor-stat-row editor-wide" key={i}><label>Substat {i + 1} type<select data-field={`sub-${i}`} aria-label={`Substat ${i + 1} type`} value={row.type} onChange={event => updateRow(i, 'type', event.target.value)}><option value="">Unknown</option>{allEchoStats.map(type => <option key={type}>{type}</option>)}</select></label><label>Value<input aria-label={`Substat ${i + 1} value`} aria-describedby={`${rangeId}-${i}`} inputMode="decimal" min={spec?.min} max={spec?.max} step={unit === '%' ? '0.1' : '1'} value={row.value} onChange={event => updateRow(i, 'value', event.target.value)} /></label>
          <p id={`${rangeId}-${i}`} className={`editor-wide text-xs ${exceedsCeiling ? 'text-red-300' : 'text-slate-400'}`}>
            {range ? `Documented range ${range.minimum}–${spec?.max ?? range.maximum}${unit}. ` : row.type ? 'Not an eligible substat type. ' : 'Unknown substat. '}
            {exceedsCeiling && spec ? `Exceeds maximum roll ceiling (${spec.max}${unit}). ` : issues.join('; ')}
            {duplicate ? ' Duplicate type; all copies are excluded from scoring.' : ''}
            {exceedsCeiling && spec && (
              <button type="button" className="ml-2 underline text-amber-300" onClick={() => updateRow(i, 'value', String(spec.max))}>
                Clamp to {spec.max}{unit}
              </button>
            )}
          </p>
        </div>;
      })}
    </div>
    {error && <p role="alert" className="my-3 text-sm text-red-300">{error}</p>}
    <div className="editor-footer"><button type="button" className="workspace-action" onClick={onClose}>Cancel changes</button><button type="button" className="workspace-action" onClick={save}>Save Echo</button></div>
    {pickerOpen && <EchoPicker slot={index} currentEchoId={draft.identity} currentSonataId={draft.setId} onClose={cancelPicker} onChoose={(echoId, sonataId) => {
      const next = chooseEchoForDraft(draft, echoId, sonataId);
      setNotice(next.identity !== draft.identity || next.cost !== draft.cost ? 'New Echo selected. Previous main stats and substats were cleared in this draft; enter its stats before saving.' : 'Echo identity unchanged. Existing draft stats were kept.');
      setDraft(next); setError(''); picked.current = true; setPickerOpen(false);
    }} />}
  </dialog>;
}
