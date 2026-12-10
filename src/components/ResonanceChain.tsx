import { activeChainSequences } from '../buildSettings';
import { useEffect, useId, useRef, useState } from 'react';
import type { CharacterReference, ResonanceChainNode } from '../referenceTypes';
import { getChainNodeIcon } from '../characterReferenceAssets';
import InfoDisclosure from './InfoDisclosure';

const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300';
interface Props {
  compact?: boolean;
  characterId: string;
  characterName: string;
  reference?: CharacterReference;
  level: number;
  onChange: (level: number) => void;
}

/** Selecting a chain level and inspecting a node are separate operations. */
export default function ResonanceChain({ characterId, characterName, reference, level, onChange, compact = false }: Props) {
  const [inspected, setInspected] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const nodes: readonly ResonanceChainNode[] = reference?.chain?.length ? reference.chain : Array.from({length:6}, (_, i) => ({sequence:(i + 1) as ResonanceChainNode['sequence'],id:`unavailable-${i + 1}`,name:'Description unavailable',descriptions:['No character-specific sequence description or artwork is supplied. The selected chain level is stored as a setting only.']}));
  const node = nodes.find(row => row.sequence === inspected);
  useEffect(() => { if (inspected !== null) heading.current?.focus(); }, [inspected]);
  const close = () => { setInspected(null); trigger.current?.focus(); };
  const base = reference?.skills.find(skill => skill.id === node?.replacesSkillId);
  return <section aria-label="Resonance Chain" className={compact ? 'overview-chain' : 'mb-4 rounded-lg border border-slate-700 bg-slate-950/50 p-3'}>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">Resonance Chain</h2>
      <label className="flex items-center gap-2 text-xs text-slate-300">Chain level
        <select value={level} onChange={event => onChange(Number(event.target.value))} className={`min-h-11 rounded border border-slate-600 bg-slate-900 px-3 text-amber-200 ${focus}`}>
          {[0, 1, 2, 3, 4, 5, 6].map(value => <option key={value} value={value}>S{value}</option>)}
        </select>
      </label>
      <button type="button" onClick={() => onChange(0)} className={`min-h-11 rounded border border-slate-600 px-3 text-xs ${focus}`}>Reset to S0</button>
    </div>
    <div className="chain-status-line"><p role="status" className="my-2 text-xs text-slate-400">{level === 0 ? 'S0 — no active nodes.' : `S${level} — nodes 1 through ${level} active.`}</p><InfoDisclosure label="Chain info"><p>Reference settings only; scores are unchanged.</p></InfoDisclosure></div>
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
      {nodes.map(row => {
        const icon = getChainNodeIcon(characterId, row.id);
        const active = activeChainSequences(level).includes(row.sequence);
        return <div key={row.id} className="flex flex-col items-center">
          <button type="button" aria-label={`Inspect S${row.sequence}: ${row.name}`} aria-describedby={`${id}-${row.sequence}`} aria-expanded={inspected === row.sequence}
            className={`chain-node flex h-16 w-16 items-center justify-center rounded-full border ${active ? 'border-amber-300 bg-amber-950/40' : 'border-slate-600 bg-slate-900 opacity-60'} ${focus}`}
            onClick={event => { trigger.current = event.currentTarget; setInspected(row.sequence); }}>
            {icon ? <img src={icon} alt="" className="h-12 w-12 object-contain" /> : <span>S{row.sequence}</span>}
          </button>
          <span id={`${id}-${row.sequence}`} className={`chain-node-status mt-1 text-xs ${active ? 'text-amber-200' : 'text-slate-500'}`}>S{row.sequence}<span className="chain-status-divider"> · </span><span>{active ? 'Active' : 'Inactive'}</span></span>
        </div>;
      })}
    </div>
    {node && <div role="region" aria-labelledby={`${id}-title`} className="mt-3 rounded border border-slate-700 bg-slate-900 p-3"
      onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); close(); } }}>
      <div className="flex items-start justify-between gap-3">
        <h3 ref={heading} id={`${id}-title`} tabIndex={-1} className="text-sm font-semibold text-amber-100 outline-none">{characterName} · S{node.sequence}: {node.name}</h3>
        <button type="button" aria-label="Close chain details" onClick={close} className={`min-h-11 rounded border border-slate-600 px-3 text-xs ${focus}`}>Close</button>
      </div>
      <p className="my-2 text-xs text-slate-400">{node.sequence <= level ? 'Active at the selected chain level.' : 'Inactive node preview.'} Inspecting details does not select or unlock a node. User-supplied data, not independently verified.</p>
      <div className="space-y-2 text-sm text-slate-300">{node.descriptions.map((line, index) => <p key={index}>{line}</p>)}</div>
      {node.actions?.map(action => <div key={action.name} className="mt-2 text-sm text-slate-300"><p className="font-semibold">{action.name}</p><p>{action.fixedScaling}</p><p className="text-xs text-indigo-200">Damage classification: {action.damageClassification ?? 'not explicitly supplied'}</p></div>)}
      {node.unresolved?.map(line => <p key={line} className="mt-2 text-xs text-amber-200">Source uncertainty: {line}</p>)}
      {base && <>
        <p className="mt-3 text-xs text-indigo-200">{level >= node.sequence ? `S${node.sequence} replaces ${base.name}. The base effect is inactive; the two are not stacked.` : `Selecting S${node.sequence} or higher would replace ${base.name}. This is only a preview.`}</p>
        <details className="mt-2 text-xs text-slate-400">
          <summary className={`min-h-11 cursor-pointer rounded py-3 text-indigo-300 ${focus}`}>Base {base.name} description {level >= node.sequence ? '(inactive)' : '(current)'}</summary>
          {base.descriptions.map((line, index) => <p className="mt-2" key={index}>{line}</p>)}
        </details>
      </>}
    </div>}
  </section>;
}
