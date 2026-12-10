import { statLabel, statValue } from '../echoModel';
import { useEffect, useRef, useState } from 'react';
import type Tesseract from 'tesseract.js';
import { loadScannerImage } from '../scannerTemplates';
import { recognizeOfficialCard } from '../officialCardRecognition';
import { correctedCardEcho, hasUsableOfficialScan, previewCardEcho } from '../officialBuildScan';
import type { OfficialBuildScan } from '../officialBuildScan';
import { charactersData } from '../data';
import { weaponCatalog } from '../weaponData';
import { isRover, roverElementOrder } from '../characterRoster';
import { baseCharacterId } from '../characterIdentity';
import { skillTracks } from '../buildSettings';
import EchoCard from './EchoCard';
import InfoDisclosure from './InfoDisclosure';
import EchoPicker from './EchoPicker';
import { resolveUnknownCardEcho } from '../echoPickerModel';
import { useModalDialog } from '../useModalDialog';

interface Props { initialScan?: OfficialBuildScan | null; previousCharacterName?: string; onComplete: (scan: OfficialBuildScan, automatic?: boolean) => boolean; onClose: () => void; }
const selectableCharacters = charactersData.flatMap(row => isRover(row.id) ? roverElementOrder.map(element => ({ id: `${row.id}-${element.toLowerCase()}`, label: `${row.name} · ${element}` })) : [{ id: row.id, label: row.name }]);

type Stage = 'idle' | 'preparing' | 'recognizing' | 'parsing' | 'review';
export default function BuildScanner({ onComplete, onClose, previousCharacterName, initialScan }: Props) {
  const [stage, setStage] = useState<Stage>(initialScan ? 'review' : 'idle');
  const [progress, setProgress] = useState(0);
  const [scan, setScan] = useState<OfficialBuildScan | null>(initialScan ?? null);
  const [error, setError] = useState('');
  const [echoIdentitySlot, setEchoIdentitySlot] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const job = useRef(0);
  const worker = useRef<Tesseract.Worker | null>(null);
  const busy = stage !== 'idle' && stage !== 'review';
  const stopWorker = () => { const old = worker.current; worker.current = null; if (old) void old.terminate().catch(() => undefined); };
  const close = () => { job.current++; stopWorker(); onClose(); };
  useModalDialog(dialog, '#scanner-title');
  useEffect(() => () => { job.current++; stopWorker(); }, []);
  useEffect(() => { if (stage === 'review') heading.current?.focus(); }, [stage]);
  const recognize = async (file: File) => {
    const generation = ++job.current; stopWorker();
    const active = () => generation === job.current;
    setError(''); setScan(null); setProgress(0); setStage('preparing');
    let localWorker: Tesseract.Worker | null = null;
    try {
      const url = URL.createObjectURL(file); let image: HTMLImageElement;
      try { image = await loadScannerImage(url); } finally { URL.revokeObjectURL(url); }
      if (!active()) return;
      const result = await recognizeOfficialCard(image, { active, worker: next => { localWorker = next; if (active()) worker.current = next; else void next.terminate().catch(() => undefined); }, progress: (next, percent) => { if (active()) { setStage(next); setProgress(percent); } }, trace: (label, evidence) => { if (import.meta.env.DEV && active() && label === 'resonance-chain') console.debug('[scanner] Resonance Chain evidence', evidence); } });
      if (!active()) return;
      if (!hasUsableOfficialScan(result)) throw Error('No usable data recognized. Use a clear, complete official Discord build card, or select and edit a character manually.');
      if (onComplete(result, true)) return;
      setScan(result); setStage('review');
    } catch (cause) {
      if (active()) {
        setStage('idle');
        const message = cause instanceof Error ? cause.message : '';
        setError(/^(Use a complete|No usable data|Recognition tools could not load)/.test(message) ? message : 'The card could not be read. Check the connection needed to load recognition tools, then try a clear PNG, JPEG or WebP image.');
        if (import.meta.env.DEV) console.debug('[scanner] Recognition failed', cause);
      }
    } finally {
      if (localWorker) { if (worker.current === localWorker) worker.current = null; void (localWorker as Tesseract.Worker).terminate().catch(() => undefined); }
    }
  };
  const apply = () => {
    if (!scan) return;
    const invalid = Array.from(dialog.current?.querySelectorAll<HTMLInputElement>('input') ?? []).find(input => !input.checkValidity());
    if (invalid) { invalid.reportValidity(); return; }
    try { onComplete(scan); } catch (cause) { setError(cause instanceof Error ? cause.message : 'Review the selected fields before applying.'); }
  };
  const character = charactersData.find(row => row.id === baseCharacterId(scan?.characterId ?? ''));
  const observed = (key: 'characterLevel' | 'weaponLevel' | 'weaponAscension', value: string) => { if (scan) setScan({ ...scan, observed: { ...scan.observed, [key]: value === '' ? undefined : Number(value) } }); };
  return <dialog ref={dialog} className={`build-scanner ${scan ? 'scanner-review' : ''}`} aria-labelledby="scanner-title" onCancel={event => { event.preventDefault(); close(); }}>
    <div className="editor-heading"><h2 ref={heading} tabIndex={-1} id="scanner-title">{scan ? 'Review scanned build' : 'Scan build'}</h2><div className="scanner-heading-controls">{scan && <button type="button" className="workspace-action" onClick={apply}>Apply corrections</button>}<button type="button" className="workspace-action" aria-label="Close scanner" onClick={close}>Cancel</button></div></div>
    <input className="sr-only" aria-label="Build screenshot" ref={fileInput} type="file" accept="image/png,image/jpeg,image/webp" onChange={event => { const file = event.target.files?.[0]; event.target.value = ''; if (file) void recognize(file); }} />
    <div className="scanner-dropzone" onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); const file = event.dataTransfer.files[0]; if (file) void recognize(file); }}>
      <p>Official landscape Discord build card · PNG, JPEG or WebP</p><p className="text-xs text-slate-400">Drop an image here or choose a file. Recognition runs on this device. Safe recognized fields import automatically with Undo.</p>
      <button type="button" className="workspace-action" onClick={() => fileInput.current?.click()}>{busy || scan ? 'Replace image' : 'Select image'}</button>
    </div>
    <p role="status" aria-live="polite" className="my-3 text-sm text-indigo-200">{stage === 'idle' ? 'Choose a complete build card to begin.' : stage === 'preparing' ? 'Preparing image and recognition tools…' : stage === 'recognizing' ? `Recognizing card regions: ${progress}%. Nothing has been applied.` : stage === 'parsing' ? 'Interpreting recognized fields…' : 'Confirm ambiguous identity, or correct the fields you want to apply.'}</p>
    {busy && <progress aria-label="Card recognition" value={progress} max={100} className="w-full" />}
    {error && <p role="alert" className="my-3 rounded border border-red-500 p-3 text-sm text-red-200">{error}</p>}
    {scan && <>
      <InfoDisclosure label="Import rules"><p>Apply targets the confirmed character below, regardless of the character previously open. For the same Echo identity, unknown fields are kept. For a changed Echo, unknown fields stay empty; another Echo's stats are not carried over. Unchecked slots stay unchanged. Unknown Echo identities are skipped until you select one. For a character without a saved build, skipped slots keep the app's initial editable placeholders; those are not recognized values.</p></InfoDisclosure>
      {previousCharacterName && character && previousCharacterName !== character.name && <p className="my-3 rounded border border-amber-500/50 p-3 text-sm text-amber-100">Selected before scan: {previousCharacterName}. Detected/confirmed: {character.name}. Apply opens {character.name} and preserves the other character’s saved build.</p>}
      <div className="scan-settings">
        <label>Detected / confirmed character<select aria-label="Detected character" value={scan.characterId ?? ''} onChange={event => setScan({ ...scan, characterId: event.target.value || undefined })}><option value="">Unknown — choose character/form</option>{scan.characterCandidates.length > 0 && <optgroup label="Detected candidates">{selectableCharacters.filter(row => scan.characterCandidates.includes(row.id)).map(row => <option key={row.id} value={row.id}>{row.label}</option>)}</optgroup>}<optgroup label="Full roster">{selectableCharacters.filter(row => !scan.characterCandidates.includes(row.id)).map(row => <option key={row.id} value={row.id}>{row.label}</option>)}</optgroup></select></label>
        <label>Character level<input aria-label="Detected character level" type="number" min="1" max="90" step="1" placeholder="Unknown" value={scan.observed.characterLevel ?? ''} onChange={event => observed('characterLevel', event.target.value)} /></label>
        <label>Weapon<select aria-label="Detected weapon" value={scan.weaponId ?? ''} onChange={event => setScan({ ...scan, weaponId: event.target.value || undefined })}><option value="">Unknown — keep existing weapon</option>{weaponCatalog.map(row => <option key={row.id} value={row.id}>{row.name}</option>)}</select></label>
        <label>Weapon level<input aria-label="Detected weapon level" type="number" min="1" max="90" step="1" placeholder="Unknown" value={scan.observed.weaponLevel ?? ''} onChange={event => observed('weaponLevel', event.target.value)} /></label>
        <label>Weapon ascension<select aria-label="Confirmed weapon ascension" value={scan.observed.weaponAscension ?? ''} onChange={event => observed('weaponAscension', event.target.value)}><option value="">Unknown — keep existing</option>{[0, 1, 2, 3, 4, 5, 6].map(value => <option key={value}>{value}</option>)}</select></label>
        <label>Weapon rank (not recognized)<select aria-label="Confirmed weapon rank" value={scan.weaponRank ?? ''} onChange={event => setScan({ ...scan, weaponRank: event.target.value === '' ? undefined : Number(event.target.value) })}><option value="">Unknown — keep existing rank; new weapon stays unknown</option>{[1, 2, 3, 4, 5].map(value => <option key={value}>{value}</option>)}</select></label>
        {skillTracks.map(track => <label key={track.id}>{track.label}<select aria-label={`Detected ${track.label} level`} value={scan.skills[track.id] ?? ''} onChange={event => { const skills = { ...scan.skills }; if (event.target.value === '') delete skills[track.id]; else skills[track.id] = Number(event.target.value); setScan({ ...scan, skills }); }}><option value="">Unknown — keep existing level</option>{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(value => <option key={value}>{value}</option>)}</select></label>)}
        <label>Resonance Chain<select aria-label="Confirmed chain level" value={scan.chainLevel ?? ''} onChange={event => setScan({ ...scan, chainLevel: event.target.value === '' ? undefined : Number(event.target.value) })}><option value="">Unknown — keep existing (S0 for an unset build)</option>{[0, 1, 2, 3, 4, 5, 6].map(value => <option key={value} value={value}>S{value}</option>)}</select></label>
      </div>
      <details className="my-3 text-xs text-slate-400"><summary>Unknown settings and application rules</summary>{scan.notes.map(note => <p className="my-2" key={note}>{note}</p>)}<p>New skill settings default to 1 and new chains to S0; those defaults are not recognized values. New scanned weapons keep an unknown rank until you confirm it. Weapon levels apply only with a confirmed weapon. Displayed character/weapon levels are stored as imported reference information and do not change calculations.</p></details>
      <div className="equipped-echo-grid">{scan.echoes.map(row => {
        const echo = previewCardEcho(row);
        return echo ? <div key={row.index}><label className="scan-include"><input type="checkbox" aria-label={`Apply Echo slot ${row.index + 1}`} checked={!row.skip} onChange={event => setScan({ ...scan, echoes: scan.echoes.map(item => item.index === row.index ? { ...item, skip: !event.target.checked } : item) })} />Apply slot {row.index + 1}</label>{row.corrected && <p className="mb-2 text-xs text-indigo-200">Edited in review. Blank fields will replace existing values with unknown.</p>}{row.cost === undefined && <p className="mb-2 text-xs text-amber-200">Card cost unknown; the displayed cost comes from the selected database Echo.</p>}<EchoCard showScore={!!character} echo={echo} index={row.index} character={character ?? charactersData[0]} onChange={(_, corrected) => setScan({ ...scan, echoes: scan.echoes.map(item => item.index === row.index ? { ...correctedCardEcho(corrected, row.index), skip: row.skip } : item) })} /></div> : <section key={row.index} className="unknown-echo"><h3>Slot {row.index + 1}: Echo unknown</h3><p>Recognized fields are held for review. Choose an identity to apply this slot, or leave it unchanged.</p><p>Card cost: {row.cost ?? 'Unknown'}</p><p>{statLabel(row.mainStat)}: {statValue(row.mainStat, row.mainStatValue)}</p><p>{row.secondaryMainStat?.type ?? 'Secondary'}: {row.secondaryMainStat?.value ?? 'Unknown'}</p><ul>{Array.from({ length: 5 }, (_, i) => <li key={i}>{row.subStats[i] ? `${statLabel(row.subStats[i]!.type)}: ${statValue(row.subStats[i]!.type, row.subStats[i]!.value)}` : `Substat ${i + 1}: Unknown`}</li>)}</ul><button type="button" className="workspace-action" aria-label={`Choose Echo for scanned slot ${row.index + 1}`} onClick={() => setEchoIdentitySlot(row.index)}>Choose Echo</button></section>;
      })}</div>
      <div className="editor-footer"><button type="button" className="workspace-action" onClick={close}>Cancel scan</button></div>
    </>}
    {scan && echoIdentitySlot !== null && <EchoPicker slot={echoIdentitySlot} onClose={() => setEchoIdentitySlot(null)} onChoose={(echoId, sonataId) => {
      setScan(current => current ? { ...current, echoes: current.echoes.map(row => row.index === echoIdentitySlot ? resolveUnknownCardEcho(row, echoId, sonataId) : row) } : current);
      setEchoIdentitySlot(null);
    }} />}
  </dialog>;
}
