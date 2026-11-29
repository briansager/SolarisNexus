import { useEffect, useId, useRef, useState } from 'react';
import type { CharacterReference, ReferenceSkill } from '../referenceTypes';
import type { SkillLevels, SkillTrackId } from '../buildSettings';
import { getTrackReference, scalingForLevel, skillTracks } from '../buildSettings';
import { getCharacterSkillIcon } from '../characterReferenceAssets';

const focusStyle = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300';
const selectStyle = `mt-1 min-h-11 w-full min-w-0 rounded border border-slate-600 bg-slate-800 px-2 text-sm ${focusStyle}`;

interface Props {
  characterId: string;
  characterName: string;
  reference?: CharacterReference;
  levels: SkillLevels;
  onLevelChange: (id: SkillTrackId, level: number) => void;
}

export default function SkillBar({ characterId, characterName, reference, levels, onLevelChange }: Props) {
  const [active, setActive] = useState<SkillTrackId | 'other' | null>(null);
  const [notice, setNotice] = useState('');
  const trigger = useRef<HTMLButtonElement | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const panelId = useId();
  const titleId = useId();
  useEffect(() => { if (active) heading.current?.focus(); }, [active]);
  const close = () => { setActive(null); trigger.current?.focus(); };
  return <section aria-label="Skills" className="mb-4 min-w-0 rounded-lg border border-slate-700 bg-slate-950/50 p-3 sm:p-4">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">Skills</h2>
      <p className="text-xs text-slate-500">Build settings · not included in scores</p>
    </div>
    <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
      {skillTracks.map(track => {
        const skill = getTrackReference(reference, track.id);
        const icon = skill ? getCharacterSkillIcon(characterId, skill.id) : undefined;
        return <div key={track.id} className="flex min-w-0 flex-col items-center">
          <button type="button" aria-label={`${track.label} details`} aria-expanded={active === track.id} aria-controls={active === track.id ? panelId : undefined}
            className={`flex h-20 w-20 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 hover:border-amber-300/60 ${focusStyle}`}
            onClick={event => { trigger.current = event.currentTarget; setActive(track.id); }}>
            {icon ? <img key={icon} src={icon} alt="" className="h-16 w-16 object-contain" onError={event => { event.currentTarget.hidden = true; }} /> : <span aria-hidden="true" className="text-3xl text-slate-500">?</span>}
          </button>
          <p className="mt-2 flex min-h-9 items-center text-center text-xs text-slate-400">{track.label}</p>
          <div className="flex items-center gap-1">
            <button type="button" disabled={levels[track.id] <= 1} aria-label={`Decrease ${track.label} level`}
              className={`h-11 w-11 rounded border border-slate-600 text-lg text-slate-300 hover:border-amber-300/70 disabled:cursor-not-allowed disabled:opacity-30 ${focusStyle}`}
              onClick={() => { const next = Math.max(1, levels[track.id] - 1); onLevelChange(track.id, next); setNotice(`${track.label} level ${next}.`); }}>−</button>
            <output aria-label={`${track.label} level`} aria-live="off" className="w-9 text-center text-xl font-semibold tabular-nums text-amber-200">{levels[track.id]}</output>
            <button type="button" disabled={levels[track.id] >= 10} aria-label={`Increase ${track.label} level`}
              className={`h-11 w-11 rounded border border-slate-600 text-lg text-slate-300 hover:border-amber-300/70 disabled:cursor-not-allowed disabled:opacity-30 ${focusStyle}`}
              onClick={() => { const next = Math.min(10, levels[track.id] + 1); onLevelChange(track.id, next); setNotice(`${track.label} level ${next}.`); }}>+</button>
          </div>
        </div>;
      })}
    </div>
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
      <button type="button" className={`min-h-11 rounded text-indigo-300 hover:text-indigo-100 ${focusStyle}`}
        aria-expanded={active === 'other'} aria-controls={active === 'other' ? panelId : undefined}
        onClick={event => { trigger.current = event.currentTarget; setActive('other'); }}>Outro &amp; inherent details</button>
      <span className="text-slate-500">Levels 1–10 · missing reference data stays unavailable</span>
    </div>
    <p role="status" className="sr-only">{notice}</p>
    {active && <div id={panelId} role="region" aria-labelledby={titleId} className="mt-3 min-w-0 rounded-lg border border-slate-700 bg-slate-900 p-3"
      onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); } }}>
      <div className="flex items-start justify-between gap-2">
        <h3 id={titleId} ref={heading} tabIndex={-1} className="rounded text-sm font-semibold text-amber-100 outline-none">{characterName} · {active === 'other' ? 'Outro & inherent details' : `${skillTracks.find(track => track.id === active)?.label} · Level ${levels[active]}`}</h3>
        <button type="button" onClick={close} aria-label="Close skill details" className={`min-h-11 shrink-0 rounded border border-slate-600 px-3 text-xs ${focusStyle}`}>Close</button>
      </div>
      <p className="my-2 text-xs text-slate-500">Additional node data unavailable. Node positions, effects, and unlock requirements are not assumed.</p>
      {reference && <p className="mb-3 text-xs text-slate-500">User-supplied reference, not independently verified. Form and mode previews do not change build settings.</p>}
      <SkillDetails key={`${characterId}-${active}`} reference={reference} track={active} level={active === 'other' ? undefined : levels[active]} />
    </div>}
  </section>;
}

function SkillDetails({ reference, track, level }: { reference?: CharacterReference; track: SkillTrackId | 'other'; level?: number }) {
  const [secondary, setSecondary] = useState('');
  const [form, setForm] = useState('All');
  const [mode, setMode] = useState('All');
  const [actionIndex, setActionIndex] = useState(0);
  const secondarySkills = reference?.skills.filter(skill => skill.category === 'Outro Skill' || skill.category === 'Inherent Skill') ?? [];
  const skill = track === 'other' ? secondarySkills.find(skill => skill.id === secondary) ?? secondarySkills[0] : getTrackReference(reference, track);
  const forms = [...new Set(skill?.actions.flatMap(action => action.form ? [action.form] : []) ?? [])];
  const modes = [...new Set(skill?.actions.flatMap(action => action.mode ? [action.mode] : []) ?? [])];
  const actions = skill?.actions.filter(action => (form === 'All' || action.form === form) && (mode === 'All' || action.mode === mode)) ?? [];
  const action = actions[actionIndex] ?? actions[0];
  const scaling = action && level !== undefined ? scalingForLevel(action, level) : undefined;
  if (!skill) return <p className="py-2 text-sm text-slate-400">Skill description, scaling, and artwork unavailable for this character. The five skill levels remain editable build settings.</p>;
  return <>
    {track === 'other' && <label className="mb-3 block text-xs text-slate-400">Additional skill
      <select className={selectStyle} value={skill.id} onChange={event => { setSecondary(event.target.value); setForm('All'); setMode('All'); setActionIndex(0); }}>
        {secondarySkills.map(row => <option key={row.id} value={row.id}>{row.category}: {row.name}</option>)}
      </select>
    </label>}
    <h4 className="mb-2 text-sm font-semibold">{skill.name}</h4>
    <p className="mb-2 text-xs text-slate-400">Upgrade category: {skill.category}</p>
    <SkillDescription skill={skill} />
    {skill.actions.length > 0 && <div className="my-3 grid min-w-0 gap-2 sm:grid-cols-2">
      {forms.length > 0 && <label className="min-w-0 text-xs text-slate-400">Form preview
        <select className={selectStyle} value={form} onChange={event => { setForm(event.target.value); setActionIndex(0); }}>
          <option>All</option>{forms.map(value => <option key={value}>{value}</option>)}
        </select>
      </label>}
      {modes.length > 0 && <label className="min-w-0 text-xs text-slate-400">Mode preview
        <select className={selectStyle} value={mode} onChange={event => { setMode(event.target.value); setActionIndex(0); }}>
          <option>All</option>{modes.map(value => <option key={value}>{value}</option>)}
        </select>
      </label>}
      <label className="min-w-0 text-xs text-slate-400 sm:col-span-2">Action preview
        <select className={selectStyle} value={Math.min(actionIndex, Math.max(0, actions.length - 1))} onChange={event => setActionIndex(Number(event.target.value))} disabled={!actions.length}>
          {!actions.length && <option value={0}>No actions for this form/mode</option>}
          {actions.map((row, index) => <option key={index} value={index}>{[row.form, row.mode, row.state, row.name].filter(Boolean).join(' · ')}</option>)}
        </select>
      </label>
    </div>}
    {action && <div className="my-3 rounded border border-slate-700 p-3 text-sm">
      <p className="font-semibold">{action.name}</p>
      <p className="my-1 text-xs text-indigo-200">Damage classification: {action.damageClassification ?? 'not explicitly supplied'}</p>
      {level !== undefined && <p className="break-words text-amber-100">{scaling ? `Level ${level}: ${scaling}` : `Scaling for level ${level} is unavailable.`}</p>}
      {action.fixedScaling && <p>Supplied fixed scaling: {action.fixedScaling}</p>}
      {action.cooldownSeconds !== undefined && <p className="mt-1 text-xs text-slate-400">Cooldown: {action.cooldownSeconds}s</p>}
    </div>}
    {!action && level !== undefined && <p className="my-3 text-sm text-slate-400">Scaling for level {level} is unavailable.</p>}
    {reference && <details className="mt-3 text-xs text-slate-400">
      <summary className={`min-h-11 cursor-pointer rounded py-3 text-indigo-300 ${focusStyle}`}>Forms and mode conditions</summary>
      <div className="space-y-2">{reference.mechanics.map((line, index) => <p key={index}>{line}</p>)}</div>
      {reference.modes.map(row => <div key={row.id} className="mt-3 space-y-2"><h5 className="font-semibold text-slate-200">{row.id}</h5>{row.descriptions.map((line, index) => <p key={index}>{line}</p>)}</div>)}
    </details>}
  </>;
}

function SkillDescription({ skill }: { skill: ReferenceSkill }) {
  return <div className="space-y-2 text-sm leading-relaxed text-slate-300">{skill.descriptions.map((line, index) => <p key={index}>{line}</p>)}</div>;
}
