import { useEffect, useId, useRef, useState } from 'react';
import type { CharacterReference, ReferenceMode, ReferenceSkill } from '../referenceTypes';
import type { WeaponType } from '../weaponData';
import type { SkillLevels, SkillTrackId, UnlockedForteNodes } from '../buildSettings';
import { getTrackReference, scalingForLevel, skillTracks, skillPresentation } from '../buildSettings';
import { getCharacterSkillIcon, getNormalAttackIcon, getTuneBreakIcon } from '../characterReferenceAssets';
import { getForteStatIcon } from '../iconAssets';
import { getForteStatNodeIds, resolveForteStatNode } from '../utils/forteStats';
import SkillDetailsPanel from './SkillDetailsPanel';

const focusStyle = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300';
const selectStyle = `mt-1 min-h-11 w-full min-w-0 rounded border border-slate-600 bg-slate-800 px-2 text-sm ${focusStyle}`;
const ICON_PREF_KEY = 'solarisnexus-forte-icons';

const TRACK_GLYPHS: Record<SkillTrackId, string> = {
  'basic-attack': 'BA',
  'resonance-skill': 'RS',
  'forte-circuit': 'FC',
  'resonance-liberation': 'RL',
  'intro-skill': 'IN',
};

function readIconPreference(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return true;
    const raw = window.localStorage.getItem(ICON_PREF_KEY);
    return raw === 'false' ? false : true;
  } catch {
    return true;
  }
}

function formatModeLabel(mode: ReferenceMode): string {
  if (mode.label) return mode.label;
  return mode.id
    .replace(/-/g, ' ')
    .replace(/\b\w/g, ch => ch.toUpperCase());
}

type DetailTarget = SkillTrackId | 'other' | 'standard-tune-break' | { skillId: string };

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
  activeMode?: string | null;
  onModeChange?: (modeId: string) => void;
  showIcons?: boolean;
  onToggleIcons?: (show: boolean) => void;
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
  activeMode,
  onModeChange,
  showIcons,
  onToggleIcons,
  embedded = false,
}: Props) {
  const [active, setActive] = useState<DetailTarget | null>(null);
  const [notice, setNotice] = useState('');
  const [internalShowIcons, setInternalShowIcons] = useState<boolean>(readIconPreference);
  const [internalMode, setInternalMode] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const panelId = useId();
  const titleId = useId();
  const activeTrack = typeof active === 'string' && active !== 'other' && active !== 'standard-tune-break' ? active : undefined;
  const secondaryId = active && typeof active === 'object' ? active.skillId : undefined;
  const isStandardTuneBreak = active === 'standard-tune-break';
  const close = () => setActive(null);
  useEffect(() => { if (active === null) trigger.current?.focus(); }, [active]);
  const inspect = (button: HTMLButtonElement, target: DetailTarget) => { trigger.current = button; setActive(target); };
  const utilities = reference?.skills.filter(skill => skill.treeVisibility !== 'details-only' && (skill.category === 'Outro Skill' || skill.category === 'Tune Break')) ?? [];
  const hasSpecificTuneBreak = utilities.some(skill => skill.category === 'Tune Break');
  const standardTuneBreakIcon = getTuneBreakIcon(weaponType);
  const statNodeIds = getForteStatNodeIds(reference);
  const activeStatCount = statNodeIds.filter(id => Boolean(unlockedForteNodes[id])).length;
  const allStatNodesOn = statNodeIds.length > 0 && activeStatCount === statNodeIds.length;
  const allStatNodesOff = activeStatCount === 0;

  const iconsVisible = showIcons ?? internalShowIcons;
  const handleToggleIcons = () => {
    const next = !iconsVisible;
    setInternalShowIcons(next);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(ICON_PREF_KEY, String(next));
      }
    } catch {
      // Ignore storage errors in private browsing / restricted environments.
    }
    onToggleIcons?.(next);
    setNotice(next ? 'Forte icons shown.' : 'Forte icons hidden; showing compact symbols.');
  };

  const availableModes = reference?.modes ?? [];
  const requestedMode = activeMode ?? internalMode;
  const currentModeId = requestedMode && availableModes.some(m => m.id === requestedMode)
    ? requestedMode
    : availableModes[0]?.id ?? null;
  const currentModeObj = availableModes.find(m => m.id === currentModeId);
  const isTuneShifting = availableModes.some(m => m.id === 'Tune Rupture' || m.id === 'Tune Strain');

  const handleSelectMode = (modeId: string) => {
    setInternalMode(modeId);
    onModeChange?.(modeId);
    const chosen = availableModes.find(m => m.id === modeId);
    setNotice(`Switched ${isTuneShifting ? 'Tune Shifting' : 'Resonance Mode'} to ${chosen ? formatModeLabel(chosen) : modeId}.`);
  };

  const iconToggleControl = (
    <button
      type="button"
      className={`forte-bulk-btn forte-icon-toggle-btn ${iconsVisible ? 'is-on' : 'is-off'} ${focusStyle}`}
      aria-pressed={iconsVisible}
      aria-label="Toggle Forte skill and stat icons"
      title={iconsVisible ? 'Hide official PNG icons and show compact glyphs' : 'Show official PNG icons'}
      onClick={handleToggleIcons}
    >
      {iconsVisible ? 'Icons: On' : 'Icons: Off'}
    </button>
  );

  const statToggleControls = (
    <div className="forte-header-controls">
      {statNodeIds.length > 0 && (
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
      )}
      {iconToggleControl}
    </div>
  );

  const modeSwitcher = availableModes.length >= 2 && currentModeId && (
    <div className="forte-mode-bar" role="region" aria-label={isTuneShifting ? 'Tune Shifting mode selector' : 'Resonance Mode selector'}>
      <div className="forte-mode-bar-row">
        <span className="forte-mode-label">{isTuneShifting ? 'Tune Shifting' : 'Resonance Mode'}</span>
        <div className="forte-mode-pills" role="group" aria-label={`${characterName} combat modes`}>
          {availableModes.map(mode => {
            const selected = mode.id === currentModeId;
            return (
              <button
                key={mode.id}
                type="button"
                className={`forte-mode-btn ${selected ? 'is-active' : ''} ${focusStyle}`}
                aria-pressed={selected}
                onClick={() => handleSelectMode(mode.id)}
              >
                {formatModeLabel(mode)}
              </button>
            );
          })}
        </div>
      </div>
      {currentModeObj?.descriptions?.[0] && (
        <p className="forte-mode-summary">{currentModeObj.descriptions[0]}</p>
      )}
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
    ) : (
      <div className="forte-standalone-controls">{statToggleControls}</div>
    )}
    {modeSwitcher}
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
                      <span className="node-face">{iconsVisible && nodeIcon ? <img src={nodeIcon} alt="" /> : <span className="forte-glyph-fallback" aria-hidden="true">{iconsVisible ? '?' : 'IH'}</span>}</span>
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
                      <span className={`tree-node circle forte-stat-circle${iconsVisible && statIcon ? ' has-png-icon' : ''}`}>
                        <span className="node-face" aria-hidden="true">
                          {iconsVisible && statIcon ? <img src={statIcon} alt="" /> : <span>{resolved.glyph}</span>}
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
              <span className="node-face">{iconsVisible && icon ? <img key={icon} src={icon} alt="" /> : <span className="forte-glyph-fallback" aria-hidden="true">{iconsVisible ? '?' : TRACK_GLYPHS[track.id]}</span>}</span>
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
      {(utilities.length > 0 || !hasSpecificTuneBreak) && <div className="forte-utilities">
        {utilities.map(skill => {
          const icon = getCharacterSkillIcon(characterId, skill.id) ?? (skill.category === 'Tune Break' ? standardTuneBreakIcon : undefined);
          const utilityGlyph = skill.category === 'Tune Break' ? 'TB' : 'OT';
          return <div key={skill.id}><button type="button" className="tree-node circle utility-node" aria-label={`${skill.category} details`} aria-expanded={secondaryId === skill.id}
            onClick={event => inspect(event.currentTarget, { skillId: skill.id })}><span className="node-face">{iconsVisible && icon ? <img src={icon} alt="" /> : <span className="forte-glyph-fallback" aria-hidden="true">{iconsVisible ? utilityGlyph : utilityGlyph}</span>}</span></button><span>{skill.category}</span></div>;
        })}
        {!hasSpecificTuneBreak && <div key="standard-tune-break">
          <button
            type="button"
            className="tree-node circle utility-node"
            aria-label="Standard Tune Break details"
            aria-expanded={isStandardTuneBreak}
            aria-controls={isStandardTuneBreak ? panelId : undefined}
            title={`Standard Tune Break (${weaponType ?? 'Weapon'}): universal Off-Tune mechanic; no character-specific Tune Break kit published for ${characterName}.`}
            onClick={event => inspect(event.currentTarget, 'standard-tune-break')}
          >
            <span className="node-face">
              {iconsVisible && standardTuneBreakIcon
                ? <img src={standardTuneBreakIcon} alt="" />
                : <span className="forte-glyph-fallback" aria-hidden="true">TB</span>}
            </span>
          </button>
          <span>Tune Break</span>
        </div>}
      </div>}
      <button type="button" className={`forte-reference ${focusStyle}`} onClick={event => inspect(event.currentTarget, 'other')} aria-expanded={active === 'other'}>Additional skill details</button>
    </div>
    <p role="status" className="sr-only">{notice}</p>
    {active && <SkillDetailsPanel forceDialog={embedded} id={panelId} titleId={titleId} onClose={close} title={`${characterName} · ${isStandardTuneBreak ? 'Tune Break (Standard)' : activeTrack ? `${skillTracks.find(track => track.id === activeTrack)?.label} · Level ${levels[activeTrack]}` : 'Additional skills'}`}>
      <p className="my-3 text-xs text-slate-400">Toggle Forte stat-bonus nodes directly in the tree to include their bonuses in estimated build stats. Known inherent nodes open reference details.</p>
      {characterId === 'hsin' && <p className="mb-3 text-xs text-slate-400">Hsin's inherent skills remain available below; their upper/lower positions and character-specific Tune Break data are not established in the supplied reference.</p>}
      {characterId === 'galbrena' && <p className="mb-3 text-xs text-slate-400">Oathbound Hunt above Sin Feaster is a presentation choice; their order is unverified. No character-specific Tune Break was supplied.</p>}
      {characterId === 'augusta' && <p className="mb-3 text-xs text-slate-400">Blazing Valor above Glory's Favor is supplied, unconfirmed ordering. No character-specific Tune Break was supplied.</p>}
      <p className="mb-3 text-xs text-slate-500">User-supplied reference. Form and mode previews do not change build settings. Skill levels do not affect scores.</p>
      {isStandardTuneBreak ? (
        <div className="space-y-2 text-sm leading-relaxed text-slate-300">
          <h4 className="mb-2 text-sm font-semibold">
            {iconsVisible && standardTuneBreakIcon && <img src={standardTuneBreakIcon} alt="" className="mr-2 inline h-8 w-8 object-contain" />}
            Tune Break (Standard)
          </h4>
          <p className="mb-2 text-xs text-slate-400">Category: Universal Tune Break{weaponType ? ` · ${weaponType}` : ''}</p>
          <p>When a target's Off-Tune Level reaches maximum, they enter the Mistune state and the active Resonator can perform Tune Break to deal Tune Break DMG and end Mistune.</p>
          <p className="text-xs text-slate-400">No character-specific Tune Break skill, multiplier, or Tune Shifting response is published for {characterName}.</p>
        </div>
      ) : (
        <SkillDetails key={`${characterId}-${activeTrack ?? secondaryId ?? 'other'}-${currentModeId ?? 'none'}`} characterId={characterId} reference={reference} track={activeTrack ?? 'other'} initialSkillId={secondaryId} initialMode={currentModeId} showIcons={iconsVisible} chainLevel={chainLevel} level={activeTrack ? levels[activeTrack] : undefined} />
      )}
    </SkillDetailsPanel>}
  </section>;
}

function SkillDetails({ characterId, reference, track, level, initialSkillId, initialMode, showIcons, chainLevel }: { characterId: string; reference?: CharacterReference; track: SkillTrackId | 'other'; level?: number; initialSkillId?: string; initialMode?: string | null; showIcons: boolean; chainLevel: number }) {
  const [secondary, setSecondary] = useState(initialSkillId ?? '');
  const [form, setForm] = useState('All');
  const secondarySkills = reference?.skills.filter(skill => skill.category === 'Outro Skill' || skill.category === 'Inherent Skill' || skill.category === 'Tune Break') ?? [];
  const skill = track === 'other' ? secondarySkills.find(skill => skill.id === secondary) ?? secondarySkills[0] : getTrackReference(reference, track);
  const modes = [...new Set(skill?.actions.flatMap(action => action.mode ? [action.mode] : []) ?? [])];
  const [mode, setMode] = useState(() => (initialMode && modes.includes(initialMode) ? initialMode : 'All'));
  const [actionIndex, setActionIndex] = useState(0);
  const presentation = skillPresentation(reference, skill?.id ?? '', chainLevel);
  const detailIcon = showIcons && skill ? getCharacterSkillIcon(characterId, skill.id) : undefined;
  const forms = [...new Set(skill?.actions.flatMap(action => action.form ? [action.form] : []) ?? [])];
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
