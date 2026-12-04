import { useEffect, useRef, useState } from 'react';
import type { Echo, StatType, Character } from '../types';
import { echoDatabase } from '../echoData';
import { sonataData } from '../sonataData';
import { calculateEchoScore } from '../scoring';
import { getEchoIcon, getSonataIcon } from '../iconAssets';
import { allEchoStats, flatStats, isAmount, mainStatOptions, secondaryMainStat, statLabel, statValue } from '../echoModel';

interface Props { echo: Echo; index: number; character: Character; showScore?: boolean; onChange: (index: number, echo: Echo) => void; }
export default function EchoCard({ echo, index, character, onChange, showScore = true }: Props) {
  const [field, setField] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const data = echoDatabase.find(row => row.id === echo.echoId);
  const secondary = secondaryMainStat(echo);
  const open = (button: HTMLButtonElement, target: string) => { trigger.current = button; setField(target); };
  const close = () => setField(null);
  useEffect(() => { if (field === null) trigger.current?.focus(); }, [field]);
  return <article className="equipped-echo" aria-label={`Echo slot ${index + 1}: ${data?.name ?? 'Unknown'}`}>
    <div className="echo-card-top"><span>Slot {index + 1}</span>{showScore && <span className="echo-score">Score {calculateEchoScore(echo, character.weights).toFixed(2)}</span>}<button type="button" className="echo-edit" onClick={event => open(event.currentTarget, 'echo')}>Edit<span className="sr-only"> Echo slot {index + 1}</span></button></div>
    <div className="echo-art-area"><button className="echo-artwork" type="button" aria-label={`Change Echo in slot ${index + 1}`} onClick={event => open(event.currentTarget, 'echo')}><img src={getEchoIcon(echo.echoId)} alt={data?.name ?? 'Unknown Echo'} /></button>
      <button type="button" className="echo-set" aria-label={`Slot ${index + 1} Sonata: ${sonataData.find(row => row.id === echo.setId)?.name ?? 'Unknown'}`} onClick={event => open(event.currentTarget, 'set')}><img src={getSonataIcon(echo.setId)} alt="" />{!echo.setId && '?'}</button>
      <button type="button" className="echo-cost" aria-label={`Slot ${index + 1} cost ${echo.cost}`} onClick={event => open(event.currentTarget, 'cost')}>{echo.cost}</button>
    </div>
    <h2>{data?.name ?? 'Unknown Echo'}</h2>
    <button type="button" className="echo-primary echo-field" aria-label={`Edit slot ${index + 1} primary main stat`} onClick={event => open(event.currentTarget, 'main')}><span>{statLabel(echo.mainStat)}</span><strong>{statValue(echo.mainStat, echo.mainStatValue)}</strong></button>
    <button type="button" className="echo-secondary echo-field" aria-label={`Edit slot ${index + 1} secondary main stat`} onClick={event => open(event.currentTarget, 'secondary')}><span>{secondary?.type ?? 'Secondary stat'}</span><strong>{secondary?.value ?? 'Unknown'}</strong></button>
    <div className="echo-substats">{Array.from({ length: 5 }, (_, row) => { const stat = echo.subStats[row]; return <button type="button" className="echo-field" key={row} aria-label={`Edit slot ${index + 1} substat ${row + 1}`} onClick={event => open(event.currentTarget, `sub-${row}`)}><span>{stat ? statLabel(stat.type) : `Substat ${row + 1}`}</span><span>{stat ? statValue(stat.type, stat.value) : 'Unknown'}</span></button>; })}</div>
    {field && <EchoEditor echo={echo} index={index} initialField={field} onClose={close} onSave={next => { onChange(index, next); close(); }} />}
  </article>;
}

function EchoEditor({ echo, index, initialField, onClose, onSave }: { echo: Echo; index: number; initialField: string; onClose: () => void; onSave: (echo: Echo) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [identity, setIdentity] = useState(echo.echoId);
  const [cost, setCost] = useState(echo.cost);
  const [setId, setSetId] = useState(echo.setId);
  const [main, setMain] = useState<StatType | ''>(echo.mainStat ?? '');
  const [mainValue, setMainValue] = useState(echo.mainStatValue?.toString() ?? '');
  const secondary = secondaryMainStat(echo);
  const [secondaryType, setSecondaryType] = useState(secondary?.type ?? '');
  const [secondaryValue, setSecondaryValue] = useState(secondary?.value.toString() ?? '');
  const [rows, setRows] = useState(() => Array.from({ length: 5 }, (_, i) => ({ type: echo.subStats[i]?.type ?? '', value: echo.subStats[i]?.value.toString() ?? '' })));
  const [error, setError] = useState('');
  const dirty = identity !== echo.echoId || cost !== echo.cost || setId !== echo.setId || main !== (echo.mainStat ?? '') || mainValue !== (echo.mainStatValue?.toString() ?? '') || secondaryType !== (secondary?.type ?? '') || secondaryValue !== (secondary?.value.toString() ?? '') || rows.some((row, i) => row.type !== (echo.subStats[i]?.type ?? '') || row.value !== (echo.subStats[i]?.value.toString() ?? ''));
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
  const selected = echoDatabase.find(row => row.id === identity);
  const updateRow = (row: number, field: 'type' | 'value', value: string) => setRows(current => current.map((item, i) => i === row ? { ...item, [field]: value } : item));
  useEffect(() => {
    const overflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    dialog.current?.showModal(); dialog.current?.querySelector<HTMLElement>(`[data-field="${initialField}"]`)?.focus();
    return () => { document.body.style.overflow = overflow; };
  }, [initialField]);
  const save = () => {
    if (!selected || selected.cost !== cost) { setError('Choose an Echo matching the selected cost.'); return; }
    const values = [mainValue, secondaryValue, ...rows.map(row => row.value)];
    if (values.some(value => value.trim() !== '' && !isAmount(Number(value)))) { setError('Enter zero or a positive decimal number, or leave an unknown value blank.'); return; }
    if ((!main && mainValue.trim() !== '') || (!!secondaryType !== (secondaryValue.trim() !== '')) || rows.some(row => !!row.type !== (row.value.trim() !== ''))) { setError('Choose a type and enter a value together. Leave both empty for unknown data.'); return; }
    if (main && !mainStatOptions(cost, cost === echo.cost ? echo.mainStat : undefined).includes(main)) { setError('Choose a primary main-stat type compatible with the selected cost.'); return; }
    if (setId && !selected.sonataSets.includes(setId)) { setError('Choose a compatible Sonata set.'); return; }
    const next: Echo = { echoId: identity, cost, setId, ...(main ? { mainStat: main } : {}), ...(mainValue.trim() !== '' ? { mainStatValue: Number(mainValue) } : {}), ...(secondaryType && secondaryValue.trim() !== '' ? { secondaryMainStat: { type: secondaryType as 'ATK' | 'HP' | 'DEF', value: Number(secondaryValue) } } : {}), subStats: rows.filter(row => row.type && row.value.trim() !== '').map(row => ({ type: row.type as StatType, value: Number(row.value) })) };
    onSave(next);
  };
  return <dialog ref={dialog} className="echo-editor" aria-labelledby={`echo-editor-${index}`} onCancel={event => { event.preventDefault(); event.stopPropagation(); onClose(); }}>
    <div className="editor-heading"><h2 id={`echo-editor-${index}`}>Edit Echo slot {index + 1}</h2><button type="button" className="workspace-action" onClick={onClose}>Cancel</button></div>
    <p className="text-xs text-slate-400 my-3">Save or Cancel this draft before changing sections or characters. Changes apply only after Save. Blank values remain unknown. Percentage stat types keep their % units; ATK, HP and DEF without % are flat.</p>
    <div className="echo-editor-grid">
      <label>Cost<select data-field="cost" aria-label="Echo cost" value={cost} onChange={event => { setCost(Number(event.target.value) as Echo['cost']); setIdentity(''); setSetId(''); setMain(''); setMainValue(''); }}>{[1, 3, 4].map(value => <option key={value} value={value}>{value}</option>)}</select></label>
      <label>Echo identity<select data-field="echo" aria-label="Echo identity" value={identity} onChange={event => { const next = echoDatabase.find(row => row.id === event.target.value); setIdentity(event.target.value); if (!next?.sonataSets.includes(setId)) setSetId(''); }}><option value="">Choose Echo</option>{echoDatabase.filter(row => row.cost === cost).map(row => <option value={row.id} key={row.id}>{row.name}</option>)}</select></label>
      <label className="editor-wide">Sonata set<select data-field="set" aria-label="Sonata set" value={setId} onChange={event => setSetId(event.target.value)}><option value="">Unknown / no set selected</option>{sonataData.filter(row => selected?.sonataSets.includes(row.id)).map(row => <option key={row.id} value={row.id}>{row.name}</option>)}</select></label>
      <label>Primary main-stat type<select data-field="main" aria-label="Primary main-stat type" value={main} onChange={event => setMain(event.target.value as StatType | '')}><option value="">Unknown</option>{mainStatOptions(cost, cost === echo.cost ? echo.mainStat : undefined).map(type => <option key={type}>{type}</option>)}</select></label>
      <label>Primary main-stat value<input aria-label="Primary main-stat value" inputMode="decimal" value={mainValue} onChange={event => setMainValue(event.target.value)} /></label>
      <label>Secondary flat main-stat type<select data-field="secondary" aria-label="Secondary main-stat type" value={secondaryType} onChange={event => setSecondaryType(event.target.value)}><option value="">Unknown</option>{flatStats.map(type => <option key={type}>{type}</option>)}</select></label>
      <label>Secondary flat main-stat value<input aria-label="Secondary main-stat value" inputMode="decimal" value={secondaryValue} onChange={event => setSecondaryValue(event.target.value)} /></label>
      {rows.map((row, i) => <div className="editor-stat-row editor-wide" key={i}><label>Substat {i + 1} type<select data-field={`sub-${i}`} aria-label={`Substat ${i + 1} type`} value={row.type} onChange={event => updateRow(i, 'type', event.target.value)}><option value="">Unknown</option>{allEchoStats.map(type => <option key={type}>{type}</option>)}</select></label><label>Value<input aria-label={`Substat ${i + 1} value`} inputMode="decimal" value={row.value} onChange={event => updateRow(i, 'value', event.target.value)} /></label></div>)}
    </div>
    {error && <p role="alert" className="my-3 text-sm text-red-300">{error}</p>}
    <div className="editor-footer"><button type="button" className="workspace-action" onClick={onClose}>Cancel changes</button><button type="button" className="workspace-action" onClick={save}>Save Echo</button></div>
  </dialog>;
}
