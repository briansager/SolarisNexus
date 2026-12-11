import { activeChainSequences } from '../buildSettings';
import { useEffect, useId, useRef, useState } from 'react';
import type { CharacterReference, ResonanceChainNode } from '../referenceTypes';
import { getChainNodeIcon } from '../characterReferenceAssets';
import InfoDisclosure from './InfoDisclosure';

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
  const nodes: readonly ResonanceChainNode[] = reference?.chain?.length
    ? reference.chain
    : Array.from({ length: 6 }, (_, i) => ({
        sequence: (i + 1) as ResonanceChainNode['sequence'],
        id: `unavailable-${i + 1}`,
        name: 'Description unavailable',
        descriptions: ['No character-specific sequence description or artwork is supplied. The selected chain level is stored as a setting only.'],
      }));
  const node = nodes.find(row => row.sequence === inspected);
  useEffect(() => { if (inspected !== null) heading.current?.focus(); }, [inspected]);
  const close = () => { setInspected(null); trigger.current?.focus(); };
  const base = reference?.skills.find(skill => skill.id === node?.replacesSkillId);
  const beamPercent = level <= 0 ? 0 : Math.min(100, ((level - 1) / 5) * 100);

  return (
    <section aria-label="Resonance Chain" className={compact ? 'overview-chain game-panel' : 'game-panel mb-4 p-5'}>
      <div className="chain-header-row">
        <div>
          <p className="roster-eyebrow">Sequence Constellation</p>
          <h2 className="chain-heading">Resonance Chain</h2>
        </div>
        <div className="segmented-toggles chain-level-toggles" role="group" aria-label="Resonance Chain level">
          {[0, 1, 2, 3, 4, 5, 6].map(value => (
            <button
              key={value}
              type="button"
              aria-pressed={level === value}
              onClick={() => onChange(value)}
            >
              S{value}
            </button>
          ))}
        </div>
      </div>

      <div className="chain-status-line">
        <p role="status" className="chain-status-text">
          {level === 0 ? 'S0 — no active nodes.' : `S${level} — nodes 1 through ${level} active.`}
        </p>
        <InfoDisclosure label="Chain info">
          <p>Reference settings only; scores are unchanged. Click any medallion to inspect its Sequence details.</p>
        </InfoDisclosure>
      </div>

      <div className="chain-constellation">
        <div className="chain-beam-track" aria-hidden="true">
          <div className="chain-beam-fill" style={{ width: `${level === 0 ? 0 : Math.max(8, beamPercent)}%` }} />
        </div>
        <div className="chain-nodes-grid">
          {nodes.map(row => {
            const icon = getChainNodeIcon(characterId, row.id);
            const active = activeChainSequences(level).includes(row.sequence);
            return (
              <div key={row.id} className="chain-node-cell">
                <button
                  type="button"
                  aria-label={`Inspect S${row.sequence}: ${row.name}`}
                  aria-describedby={`${id}-${row.sequence}`}
                  aria-expanded={inspected === row.sequence}
                  className={`chain-node${active ? ' is-active' : ''}`}
                  onClick={event => { trigger.current = event.currentTarget; setInspected(row.sequence); }}
                >
                  {icon ? <img src={icon} alt="" /> : <span className="chain-node-fallback">S{row.sequence}</span>}
                </button>
                <span id={`${id}-${row.sequence}`} className={`chain-node-status${active ? ' is-active' : ''}`}>
                  <strong>S{row.sequence}</strong>
                  <span className="chain-status-divider"> · </span>
                  <span>{active ? 'Active' : 'Inactive'}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {node && (
        <div
          role="region"
          aria-labelledby={`${id}-title`}
          className="chain-detail-drawer"
          onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); close(); } }}
        >
          <div className="flex items-start justify-between gap-3">
            <h3 ref={heading} id={`${id}-title`} tabIndex={-1} className="chain-detail-title outline-none">
              {characterName} · S{node.sequence}: {node.name}
            </h3>
            <button type="button" aria-label="Close chain details" onClick={close} className="workspace-action shrink-0">
              Close
            </button>
          </div>
          <p className="chain-detail-note">
            {node.sequence <= level ? 'Active at the selected chain level.' : 'Inactive node preview.'} Inspecting details does not select or unlock a node. User-supplied data, not independently verified.
          </p>
          <div className="space-y-2 text-sm text-slate-200">
            {node.descriptions.map((line, index) => <p key={index}>{line}</p>)}
          </div>
          {node.actions?.map(action => (
            <div key={action.name} className="mt-3 text-sm text-slate-200">
              <p className="font-semibold">{action.name}</p>
              <p>{action.fixedScaling}</p>
              <p className="text-xs text-amber-200/80">Damage classification: {action.damageClassification ?? 'not explicitly supplied'}</p>
            </div>
          ))}
          {node.unresolved?.map(line => <p key={line} className="mt-2 text-xs text-amber-200">Source uncertainty: {line}</p>)}
          {base && (
            <>
              <p className="mt-3 text-xs text-amber-200">
                {level >= node.sequence
                  ? `S${node.sequence} replaces ${base.name}. The base effect is inactive; the two are not stacked.`
                  : `Selecting S${node.sequence} or higher would replace ${base.name}. This is only a preview.`}
              </p>
              <details className="mt-2 text-xs text-slate-300">
                <summary className="min-h-11 cursor-pointer rounded py-3 text-amber-200">
                  Base {base.name} description {level >= node.sequence ? '(inactive)' : '(current)'}
                </summary>
                {base.descriptions.map((line, index) => <p className="mt-2" key={index}>{line}</p>)}
              </details>
            </>
          )}
        </div>
      )}
    </section>
  );
}
