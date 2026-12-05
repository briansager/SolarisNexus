import type { WeaponReference } from '../referenceTypes';
import { passiveForRank } from '../buildSettings';

/** Shared by equipped-rank display and explicitly separate catalog previews. */
export default function WeaponPassiveDetails({ reference, rank }: { reference?: WeaponReference; rank: number }) {
  const values = passiveForRank(reference, rank);
  if (!reference || !values) return <p className="mt-3 text-sm text-slate-400">Passive details unavailable.</p>;
  return <div className="mt-3 border-t border-slate-700 pt-3">
    <h3 className="text-sm font-semibold text-amber-200">{reference.passive.name} · Rank {values.rank}</h3>
    <dl className="mt-2 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
      {reference.passive.effects.map(effect => <div key={effect.parameter} className="flex items-start justify-between gap-2">
        <dt className="text-slate-300">{effect.description}</dt>
        <dd className="shrink-0 font-semibold tabular-nums text-amber-100">{values[effect.parameter] !== undefined ? `${values[effect.parameter]}%` : 'Unavailable'}</dd>
      </div>)}
    </dl>
    <details className="mt-2 text-xs text-slate-300">
      <summary className="cursor-pointer rounded py-2 text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">Passive conditions and duration</summary>
      <p className="mb-3 leading-relaxed">{reference.passive.description}</p>
      <ul className="space-y-2">{reference.passive.effects.map(effect => <li key={effect.parameter}>
        <strong>{effect.description}:</strong> {effect.trigger} Recipient: {effect.recipient}.
        {' '}{effect.durationSeconds !== undefined ? `Duration: ${effect.durationSeconds}s.` : effect.kind === 'attribute-dmg-bonus' || effect.kind === 'atk-bonus' ? 'Unconditional grant; no trigger duration specified.' : 'Duration not supplied.'}
        {' '}{effect.triggerIntervalSeconds !== undefined && `Trigger interval: ${effect.triggerIntervalSeconds}s.`}
        {effect.maxStacks !== undefined && <p className="mt-1">Maximum stacks: {effect.maxStacks}. {values[effect.parameter] !== undefined && <>Calculated maximum: {Number((values[effect.parameter]! * effect.maxStacks).toFixed(2))}% (per-stack value × {effect.maxStacks}; requires {effect.maxStacks} active stacks, not always active).</>}</p>}
      </li>)}</ul>
    </details>
  </div>;
}
