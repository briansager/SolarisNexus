import { checkpointKey, weaponCheckpoint, isWeaponObservationCompatible } from '../weaponProgression';
import { checkpointSecondary } from '../referenceTypes';
import type { BuildObservation } from '../types';
import { useEffect, useRef, useState } from 'react';
import { getWeapon, weaponTypes } from '../weaponData';
import type { WeaponType } from '../weaponData';
import { getWeaponIcon, getWeaponTypeIcon } from '../weaponAssets';
import WeaponPassiveDetails from './WeaponPassiveDetails';
import { WeaponReferenceDetails } from './ReferenceDetails';
import { filterWeapons } from '../weaponSelection';
import InfoDisclosure from './InfoDisclosure';

const control = 'rounded-md border border-slate-600 px-3 py-2 text-sm hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400';

function Artwork({ src, size = 'h-12 w-12' }: { src?: string; size?: string }) {
  const [failed, setFailed] = useState(false);
  return <span className={`weapon-artwork ${size} flex shrink-0 items-center justify-center rounded bg-slate-900`}>
    {src && !failed ? <img src={src} alt="" className="h-full w-full object-contain" onError={() => setFailed(true)} /> : <span aria-hidden="true">◇</span>}
  </span>;
}

interface Props {
  compact?: boolean;
  onObservationChange?: (key: 'weaponLevel' | 'weaponAscension', value: number | undefined) => void;
  observed?: BuildObservation;
  onCheckpointChange?: (key: string) => void;
  selectedId: string | null;
  rank: number | null;
  onRankChange: (rank: number) => void;
  weaponType: WeaponType | undefined;
  notice: string;
  onSelect: (id: string | null) => void;
}

export default function WeaponSection({ selectedId, weaponType, notice, rank, onRankChange, onSelect, observed, onCheckpointChange, compact = false, onObservationChange }: Props) {
  const [open, setOpen] = useState(false);
  const selected = selectedId ? getWeapon(selectedId) : undefined;
  const checkpoint = weaponCheckpoint(selectedId, observed?.weaponLevel, observed?.weaponAscension);
  return <section aria-labelledby="weapon-heading" className={compact ? 'overview-weapon' : 'mb-6 rounded-lg border border-slate-700 bg-slate-800/50 p-3'}>
    <div className="flex flex-wrap items-center gap-3">
      <Artwork key={selectedId ?? weaponType} size={compact ? 'h-28 w-28' : 'h-36 w-36 sm:h-48 sm:w-48'} src={selected ? getWeaponIcon(selected.id) : weaponType ? getWeaponTypeIcon(weaponType) : undefined} />
      <div className="min-w-0 flex-1 basis-36">
        <h2 id="weapon-heading" className="text-xs font-bold uppercase tracking-widest text-slate-400">Weapon</h2>
        <p className="break-words font-semibold text-white">{selected?.name ?? 'No weapon selected'}</p>
        <p className="text-xs text-slate-300">{selected ? `${selected.rarity}★ · ${selected.type} · Secondary: ${selected.secondaryStat.suppliedLabel}` : weaponType ?? 'Compatibility unverified'}</p>
        {selected?.secondaryStat.statType === null && <p className="text-xs text-slate-400">Flat or percentage stat not supplied.</p>}
      </div>
      <button className={`${control} border-indigo-500 text-indigo-200`} onClick={() => setOpen(true)} aria-haspopup="dialog">{selected ? 'Change weapon' : compact ? 'Choose weapon' : 'Select weapon'}</button>
      {selected && <button className={control} onClick={() => onSelect(null)}>Clear selection</button>}
    </div>
    {selected && <>
      <div className="weapon-build-settings">
        <label>Weapon level<select aria-label="Weapon level" value={observed?.weaponLevel ?? ''} onChange={event => onObservationChange?.('weaponLevel', event.target.value === '' ? undefined : Number(event.target.value))}><option value="">Unknown</option>{Array.from({ length: 90 }, (_, i) => <option key={i + 1} value={i + 1}>Lv. {i + 1}</option>)}</select></label>
        <label>Ascension phase<select aria-label="Weapon ascension phase" value={observed?.weaponAscension ?? ''} onChange={event => onObservationChange?.('weaponAscension', event.target.value === '' ? undefined : Number(event.target.value))}><option value="">Unknown</option>{Array.from({ length: 7 }, (_, i) => <option key={i} value={i} disabled={!isWeaponObservationCompatible(selected.id, { ...observed, weaponAscension: i })}>Phase {i}</option>)}</select></label>
      </div>
      <label className="mt-3 flex items-center gap-3 text-sm text-slate-300">Weapon Rank
        <select value={rank ?? ''} onChange={event => onRankChange(Number(event.target.value))} className="min-h-11 rounded border border-slate-600 bg-slate-900 px-3 text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
          {rank === null && <option value="">Unknown — select rank</option>}{[1, 2, 3, 4, 5].map(value => <option value={value} key={value}>Rank {value}</option>)}
        </select>
      </label>
      {selected.reference ? <div className="my-3 text-sm">
        <label className="block">Weapon level / ascension checkpoint
          <select aria-label="Weapon level and ascension checkpoint" className={`${control} mt-2 block max-w-full bg-slate-900`} value={checkpoint ? checkpointKey(checkpoint) : ''} onChange={event => onCheckpointChange?.(event.target.value)}>
            <option value="">Unknown / no supported checkpoint selected</option>
            {selected.reference.checkpoints.map(row => <option key={checkpointKey(row)} value={checkpointKey(row)}>Lv. {row.level}/{row.levelCap} · Phase {row.ascension}</option>)}
          </select>
        </label>
        {checkpoint ? <p className="mt-2 text-amber-100">Base ATK {checkpoint.baseAtk} · {checkpointSecondary(checkpoint).label} {checkpointSecondary(checkpoint).value}%</p> : <p className="mt-2 text-slate-400">{observed?.weaponLevel !== undefined ? `Build Lv. ${observed.weaponLevel}; phase ${observed.weaponAscension ?? 'unknown'}. ` : ''}No matching checkpoint selected; stats remain unknown.</p>}
      </div> : <p className="mt-3 text-sm text-slate-400">Level/ascension statistics unavailable for this weapon.{observed?.weaponLevel !== undefined ? ` Build level: ${observed.weaponLevel}; phase: ${observed.weaponAscension ?? 'unknown'}.` : ''}</p>}
      {rank === null ? <p className="text-sm text-amber-200">Rank unknown. Choose a rank to show its passive values.</p> : compact ? <details className="overview-passive"><summary>Passive details · Rank {rank}</summary><WeaponPassiveDetails reference={selected.reference} rank={rank} /></details> : <WeaponPassiveDetails reference={selected.reference} rank={rank} />}
    </>}
    {selected?.reference && <WeaponReferenceDetails key={selected.id} reference={selected.reference} name={selected.name} selectedRank={rank ?? undefined} />}
    {!weaponType && <p className="mt-2 text-xs text-amber-200">Compatibility unverified for this character.</p>}
    <InfoDisclosure label="Weapon info"><p>Build level, ascension phase, and rank are independent. Numerical stats are shown only for supplied checkpoints; no interpolation.</p><p>Weapon settings do not affect Echo scores or character totals.</p></InfoDisclosure>
    <p role="status" className="text-sm text-indigo-200">{notice}</p>
    {open && <WeaponPicker weaponType={weaponType} selectedId={selectedId} onSelect={id => { onSelect(id); setOpen(false); }} onClose={() => setOpen(false)} />}
  </section>;
}

function WeaponPicker({ weaponType, selectedId, onSelect, onClose }: Omit<Props, 'notice' | 'rank' | 'onRankChange'> & { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [browseType, setBrowseType] = useState<WeaponType>(weaponType ?? 'Sword');
  const dialog = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  const type = weaponType ?? browseType;
  const weapons = filterWeapons(type, query);
  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    search.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close.current(); }
      if (event.key !== 'Tab') return;
      const controls = Array.from(dialog.current?.querySelectorAll<HTMLElement>('button:not(:disabled), input, select, summary, [tabindex="0"]') ?? []).filter(element => element.getClientRects().length > 0);
      if (!controls?.length) return;
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog.current?.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !dialog.current?.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = overflow;
      if (previous?.isConnected) previous.focus();
    };
  }, []);
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3" onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="weapon-picker-title" aria-describedby="weapon-compatibility" className="flex max-h-[85dvh] w-full max-w-2xl flex-col rounded-xl border border-slate-600 bg-slate-900 p-4 shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <h2 id="weapon-picker-title" className="text-lg font-bold">Select weapon</h2>
        <button className={control} onClick={onClose} aria-label="Close weapon picker">Close</button>
      </div>
      <p id="weapon-compatibility" className="my-2 text-sm text-slate-300">{weaponType ? `Showing ${weaponType} weapons compatible with this character.` : 'Compatibility unverified. Browse by type; selection does not establish compatibility.'}</p>
      {!weaponType && <label className="mb-3 text-sm">Weapon type
        <select value={browseType} onChange={event => setBrowseType(event.target.value as WeaponType)} className={`${control} ml-2 bg-slate-800`}>
          {weaponTypes.map(value => <option key={value}>{value}</option>)}
        </select>
      </label>}
      <label htmlFor="weapon-search" className="sr-only">Search weapons</label>
      <input id="weapon-search" ref={search} value={query} onChange={event => setQuery(event.target.value)} placeholder="Search weapons" className={`${control} w-full bg-slate-800`} />
      <p role="status" className="my-2 text-xs text-slate-400">{weapons.length} weapons found</p>
      <div className="min-h-0 overflow-y-auto overscroll-contain">
        {!weapons.length && <p className="py-5 text-sm text-slate-300">{filterWeapons(type, '').length ? 'No weapons match your search. Try another name or clear the search.' : `No ${type} weapons have been added yet. You can leave this character without a weapon.`}</p>}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {weapons.map(weapon => <div key={weapon.id} className="min-w-0"><button aria-pressed={selectedId === weapon.id} onClick={() => onSelect(weapon.id)} className={`${control} flex w-full min-w-0 items-center gap-3 text-left ${selectedId === weapon.id ? 'border-indigo-400 bg-indigo-950' : ''}`}>
            <Artwork src={getWeaponIcon(weapon.id)} />
            <span className="min-w-0"><span className="block break-words font-semibold">{weapon.name}</span><span className="block text-xs text-slate-400">{weapon.rarity}★ · {weapon.type} · {weapon.secondaryStat.suppliedLabel}</span></span>
          </button>{weapon.reference && <WeaponReferenceDetails reference={weapon.reference} name={weapon.name} />}</div>)}
        </div>
      </div>
      <button className={`${control} mt-3 self-start`} onClick={() => onSelect(null)}>No weapon selected</button>
    </div>
  </div>;
}
