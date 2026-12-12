import { useEffect, useId, useRef, useState } from 'react';
import type { CharacterReference, ReferenceSkill } from '../referenceTypes';
import type { WeaponType } from '../weaponData';
import type { SkillLevels, SkillTrackId, UnlockedForteNodes } from '../buildSettings';
import { getTrackReference, scalingForLevel, skillTracks, skillPresentation } from '../buildSettings';
import { getCharacterSkillIcon, getNormalAttackIcon } from '../characterReferenceAssets';
import { getForteStatIcon } from '../iconAssets';
import { getForteStatNodeIds, resolveForteStatNode } from '../utils/forteStats';
import SkillDetailsPanel from './SkillDetailsPanel';

const focusStyle = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300';
const selectStyle = `mt-1 min-h-11 w-full min-w-0 rounded border border-slate-600 bg-slate-800 px-2 text-sm ${focusStyle}`;

type DetailTarget = SkillTrackId | 'other' | { skillId: string };

interface Props {
  embedded?: boolean;
  characterId: string;
  characterName: string;
  weaponType?: WeaponType;
  chainLevel: number;
  reference?: CharacterReference;
  levels: SkillLevels;
  onLevelChange: (id: SkillTrackId, level: number) => void;
  unlockedForteNodes?: UnlockedForteNodes;
  onToggleForteNode?: (nodeId: string, unlocked: boolean) => void;
  onToggleAllForteNodes?: (nodeIds: string[], unlocked: boolean) => void;
}

export default function SkillBar({
  characterId,
  characterName,
  weaponType,
  chainLevel,
  reference,
  levels,
  onLevelChange,
  unlockedForteNodes = {},
  onToggleForteNode,
  onToggleAllForteNodes,
  embedded = false,
}: Props) {
  const [active, setActive] = useState<DetailTarget | null>(null);
  const [notice, setNotice] = useState('');
  const trigger = useRef<HTMLButtonElement | null>(null);
  const panelId = useId();
  const titleId = useId();
  const activeTrack = typeof active === 'string' && active !== 'other' ? active : undefined;
  const secondaryId = active && typeof active === 'object' ? active.skillId : undefined;
  const close = () => setActive(null);
  useEffect(() => { if (active === null) trigger.current?.focus(); }, [active]);
  const inspect = (button: HTMLButtonElement, target: DetailTarget) => { trigger.current = button; setActive(target); };
  const utilities = reference?.skills.filter(skill => skill.treeVisibility !== 'details-only' && (skill.category === 'Outro Skill' || skill.category === 'Tune Break')) ?? [];
  const statNodeIds = getForteStatNodeIds(reference);
  const activeStatCount = statNodeIds.filter(id => Boolean(unlockedForteNodes[id])).length;
  const allStatNodesOn = statNodeIds.length > 0 && activeStatCount === statNodeIds.length;
  const allStatNodesOff = activeStatCount === 0;

  const statToggleControls = statNodeIds.length > 0 && (
    <div
      className="forte-stat-bulk-controls"
      role="group"
      aria-label="Forte stat bonus node toggles"
      title="Toggle Forte stat-bonus nodes into estimated build stats. Leave off if entering final stats manually."
    >
      <span className="forte-stat-count">
        Stat nodes {activeStatCount}/{statNodeIds.length}
      </span>
      <button
        type="button"
        className={`forte-bulk-btn ${focusStyle}`}
        disabled={allStatNodesOn}
        onClick={() => {
          onToggleAllForteNodes?.(statNodeIds, true);
          setNotice(`Enabled all ${statNodeIds.length} Forte stat nodes.`);
        }}
      >
        All On
      </button>
      <button
        type="button"
        className={`forte-bulk-btn ${focusStyle}`}
        disabled={allStatNodesOff}
        onClick={() => {
          onToggleAllForteNodes?.(statNodeIds, false);
          setNotice('Disabled all Forte stat nodes.');
        }}
      >
        All Off
      </button>
    </div>
  );

  return <section aria-label="Skills" className={`forte-workspace ${embedded ? 'overview-forte game-panel' : active ? 'has-details' : ''}`}>
    {embedded ? (
      <div className="overview-section-heading">
        <div>
          <p className="roster-eyebrow">Resonance Circuit</p>
          <h2>Forte</h2>
        </div>
        {statToggleControls}
      </div>
    ) : statToggleControls ? (
      <div className="forte-standalone-controls">{statToggleControls}</div>
    ) : null}
    <div className="forte-stage">
      <div className="forte-branches">
        {skillTracks.map((track, index) => {
          const skill = getTrackReference(reference, track.id);
          const icon = (skill ? getCharacterSkillIcon(characterId, skill.id) : undefined) ?? (track.id === 'basic-attack' ? getNormalAttackIcon(weaponType) : undefined);
          const currentLevel = levels[track.id];
          const isMax = currentLevel >= 10;
          return <div key={track.id} className={`forte-branch branch-${index}${isMax ? ' is-maxed' : ''}`}>
            <div className={`branch-upgrades ${reference?.nodes?.some(row => row.category === track.category) ? '' : 'no-known-upgrades'}`}>
              {(['upper', 'lower'] as const).map(position => {
                const node = reference?.nodes?.find(row => row.category === track.category && row.position === position);
                const knownSkill = node?.kind === 'inherent' ? reference?.skills.find(row => row.id === node.skillId) : undefined;
                const nodeIcon = knownSkill ? getCharacterSkillIcon(characterId, knownSkill.id) : undefined;
                if (knownSkill) {
                  return <div className="upgrade-position" key={position}>
                    <button type="button" className="tree-node diamond small-node" aria-label={`${knownSkill.name} inherent details (${position} Forte node)`}
                      aria-expanded={secondaryId === knownSkill.id} aria-controls={secondaryId === knownSkill.id ? panelId : undefined}
                      onClick={event => inspect(event.currentTarget, { skillId: knownSkill.id })}>
                      <span className="node-face">{nodeIcon ? <img src={nodeIcon} alt="" /> : <span>?</span>}</span>
                    </button>
                  </div>;
                }
                if (node?.kind === 'stat') {
                  const resolved = resolveForteStatNode(node);
                  const statIcon = getForteStatIcon(node.statType ?? node.suppliedSymbol);
                  const isUnlocked = Boolean(unlockedForteNodes[node.id]);
                  const tooltip = `${resolved.fullLabel} ${resolved.formattedValue} (${track.label} ${position} Forte node) — ${isUnlocked ? 'Active; click to disable' : 'Off; click to enable'}`;
                  return <div className="upgrade-position upgrade-position-stat" key={position}>
                    <button
                      type="button"
                      className={`forte-stat-node-btn ${isUnlocked ? 'is-active' : 'is-inactive'} ${focusStyle}`}
                      aria-pressed={isUnlocked}
                      aria-label={`${resolved.fullLabel} ${resolved.formattedValue} (${track.label} ${position} node)`}
                      title={tooltip}
                      onClick={() => {
                        const next = !isUnlocked;
                        onToggleForteNode?.(node.id, next);
                        setNotice(`${resolved.fullLabel} ${resolved.formattedValue} ${next ? 'enabled' : 'disabled'}.`);
                      }}
                    >
                      <span className={`tree-node circle forte-stat-circle${statIcon ? ' has-png-icon' : ''}`}>
                        <span className="node-face" aria-hidden="true">
                          {statIcon ? <img src={statIcon} alt="" /> : <span>{resolved.glyph}</span>}
                        </span>
                      </span>
                      <span className="forte-stat-caption">
                        <span className="forte-stat-label">{resolved.shortLabel}</span>
                        <span className="forte-stat-value">{resolved.formattedValue}</span>
                      </span>
                    </button>
                  </div>;
                }
                return <div className="upgrade-position" key={position}>
                  {embedded
                    ? <span className="unknown-upgrade-spacer" aria-hidden="true" />
                    : <span className={`tree-node unavailable-node ${track.id === 'forte-circuit' ? 'diamond' : 'circle'}`} role="img" aria-label={`${track.label} ${position} upgrade node: data unavailable`}><span className="node-face">—</span></span>}
                </div>;
              })}
            </div>
            <button type="button" className="tree-node diamond main-node" aria-label={`${track.label} details`} aria-expanded={active === track.id} aria-controls={active === track.id ? panelId : undefined}
              onClick={event => inspect(event.currentTarget, track.id)}>
              <span className="node-face">{icon ? <img key={icon} src={icon} alt="" /> : <span aria-hidden="true">?</span>}</span>
            </button>
            <div className="branch-caption">
              <p className="skill-level">Lv. <output aria-live="off" aria-label={`${track.label} level`}>{currentLevel}</output><span>/10</span></p>
              <div className="skill-level-meter" aria-hidden="true"><span style={{ width: `${(currentLevel / 10) * 100}%` }} /></div>
              <h2>{track.label}</h2>
              <div className="level-controls">
                <button type="button" disabled={currentLevel <= 1} aria-label={`Decrease ${track.label} level`} onClick={() => { const next = Math.max(1, currentLevel - 1); onLevelChange(track.id, next); setNotice(`${track.label} level ${next}.`); }}>−</button>
                <button type="button" disabled={currentLevel >= 10} aria-label={`Increase ${track.label} level`} onClick={() => { const next = Math.min(10, currentLevel + 1); onLevelChange(track.id, next); setNotice(`${track.label} level ${next}.`); }}>+</button>
              </div>
            </div>
          </div>;
        })}
      </div>
      {utilities.length > 0 && <div className="forte-utilities">{utilities.map(skill => {
        const icon = getCharacterSkillIcon(characterId, skill.id);
        return <div key={skill.id}><button type="button" className="tree-node circle utility-node" aria-label={`${skill.category} details`} aria-expanded={secondaryId === skill.id}
          onClick={event => inspect(event.currentTarget, { skillId: skill.id })}><span className="node-face">{icon ? <img src={icon} alt="" /> : <span>?</span>}</span></button><span>{skill.category}</span></div>;
      })}</div>}
      <button type="button" className={`forte-reference ${focusStyle}`} onClick={event => inspect(event.currentTarget, 'other')} aria-expanded={active === 'other'}>Additional skill details</button>
    </div>
    <p role="status" className="sr-only">{notice}</p>
    {active && <SkillDetailsPanel forceDialog={embedded} id={panelId} titleId={titleId} onClose={close} title={`${characterName} · ${activeTrack ? `${skillTracks.find(track => track.id === activeTrack)?.label} · Level ${levels[activeTrack]}` : 'Additional skills'}`}>
      <p className="my-3 text-xs text-slate-400">Toggle Forte stat-bonus nodes directly in the tree to include their bonuses in estimated build stats. Known inherent nodes open reference details.</p>
      {characterId === 'hsin' && <p className="mb-3 text-xs text-slate-400">Hsin's inherent skills remain available below; their upper/lower positions and Tune Break data are not established in the supplied reference.</p>}
      {characterId === 'galbrena' && <p className="mb-3 text-xs text-slate-400">Oathbound Hunt above Sin Feaster is a presentation choice; their order is unverified. No stat-node bonuses, unlock data or Galbrena-specific Tune Break were supplied.</p>}
      {characterId === 'augusta' && <p className="mb-3 text-xs text-slate-400">Blazing Valor above Glory's Favor is supplied, unconfirmed ordering. Outro remains accessible in this details picker without an asserted tree position. No stat-node bonuses, unlock data or Augusta-specific Tune Break were supplied.</p>}
      <p className="mb-3 text-xs text-slate-500">User-supplied reference. Form and mode previews do not change build settings. Skill levels do not affect scores.</p>
      <SkillDetails key={`${characterId}-${activeTrack ?? secondaryId ?? 'other'}`} characterId={characterId} reference={reference} track={activeTrack ?? 'other'} initialSkillId={secondaryId} chainLevel={chainLevel} level={activeTrack ? levels[activeTrack] : undefined} />
    </SkillDetailsPanel>}
  </section>;
}

function SkillDetails({ characterId, reference, track, level, initialSkillId, chainLevel }: { characterId: string; reference?: CharacterReference; track: SkillTrackId | 'other'; level?: number; initialSkillId?: string; chainLevel: number }) {
  const [secondary, setSecondary] = useState(initialSkillId ?? '');
  const [form, setForm] = useState('All');
  const [mode, setMode] = useState('All');
  const [actionIndex, setActionIndex] = useState(0);
  const secondarySkills = reference?.skills.filter(skill => skill.category === 'Outro Skill' || skill.category === 'Inherent Skill' || skill.category === 'Tune Break') ?? [];
  const skill = track === 'other' ? secondarySkills.find(skill => skill.id === secondary) ?? secondarySkills[0] : getTrackReference(reference, track);
  const presentation = skillPresentation(reference, skill?.id ?? '', chainLevel);
  const detailIcon = skill ? getCharacterSkillIcon(characterId, skill.id) : undefined;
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
    <h4 className="mb-2 text-sm font-semibold">{detailIcon && <img src={detailIcon} alt="" className="mr-2 inline h-8 w-8 object-contain" />}{skill.name}</h4>
    <p className="mb-2 text-xs text-slate-400">Upgrade category: {skill.category}</p>
    {presentation.replacement && <p className="my-2 text-xs text-indigo-200">S{presentation.replacement.sequence} replaces {skill.name}. Showing the replacement only; the base effect is inactive and is not stacked.</p>}
    <SkillDescription skill={{ ...skill, descriptions: presentation.descriptions }} />
    {presentation.replacement && <details className="my-2 text-xs text-slate-400">
      <summary className={`min-h-11 cursor-pointer rounded py-3 text-indigo-300 ${focusStyle}`}>Base {skill.name} description (inactive)</summary>
      <SkillDescription skill={skill} />
    </details>}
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
      {level !== undefined && !action.fixedDamage && <p className="break-words text-amber-100">{scaling ? `Level ${level}: ${scaling}` : `Scaling for level ${level} is unavailable.`}</p>}
      {action.fixedDamage && <p className="text-amber-100">Fixed damage: {action.fixedDamage.amount} {action.fixedDamage.element} DMG. No DMG buffs apply; this is not ATK scaling.</p>}
      {action.scalingBase && <p className="text-xs text-indigo-200">Scaling base: {action.scalingBase}. This is not ATK scaling.</p>}
      {action.sourceNotes?.map(note => <p key={note} className="my-2 text-xs text-amber-200">Source uncertainty: {note}</p>)}
      {action.fixedScaling && <p>Supplied fixed scaling: {action.fixedScaling}</p>}
      {action.cooldownSeconds !== undefined && <p className="mt-1 text-xs text-slate-400">Cooldown: {action.cooldownSeconds}s</p>}
      {action.staminaCost !== undefined && <p className="text-xs text-slate-400">Stamina cost: {action.staminaCost}</p>}
      {action.staminaPerSecond !== undefined && <p className="text-xs text-slate-400">Stamina cost: {action.staminaPerSecond}/s</p>}
      {action.energyCost !== undefined && <p className="text-xs text-slate-400">Energy cost: {action.energyCost}</p>}
      {action.concertoGain !== undefined && <p className="text-xs text-slate-400">Concerto gain: {action.concertoGain}</p>}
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
