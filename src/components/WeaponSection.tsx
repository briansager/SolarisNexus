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

function Artwork({ src, size = 'h-12 w-12', rarity }: { src?: string; size?: string; rarity?: number }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={`weapon-artwork ${size} ${rarity ? `rarity-${rarity}` : ''} flex shrink-0 items-center justify-center`}>
      {src && !failed ? <img src={src} alt="" className="h-full w-full object-contain" onError={() => setFailed(true)} /> : <span aria-hidden="true">◇</span>}
    </span>
  );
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

  return (
    <section aria-labelledby="weapon-heading" className={compact ? 'overview-weapon game-panel' : 'game-panel mb-6 p-5'}>
      <div className="overview-section-heading">
        <div>
          <p className="roster-eyebrow">Armory</p>
          <h2 id="weapon-heading">Equipped Weapon</h2>
        </div>
        <div className="weapon-header-actions">
          <button type="button" className="workspace-action weapon-choose-btn" onClick={() => setOpen(true)} aria-haspopup="dialog">
            {selected ? 'Change weapon' : compact ? 'Choose weapon' : 'Select weapon'}
          </button>
          {selected && <button type="button" className="workspace-action-ghost" onClick={() => onSelect(null)}>Clear</button>}
        </div>
      </div>

      <div className="weapon-hero-row">
        <Artwork
          key={selectedId ?? weaponType}
          rarity={selected?.rarity}
          size={compact ? 'h-24 w-24' : 'h-36 w-36'}
          src={selected ? getWeaponIcon(selected.id) : weaponType ? getWeaponTypeIcon(weaponType) : undefined}
        />
        <div className="weapon-identity-block">
          <p className="weapon-name">{selected?.name ?? 'No weapon equipped'}</p>
          <p className="weapon-meta">
            {selected ? (
              <>
                <span className={`rarity-text-${selected.rarity}`}>{selected.rarity}★</span>
                <span aria-hidden="true">·</span>
                <span>{selected.type}</span>
                <span aria-hidden="true">·</span>
                <span>{selected.secondaryStat.suppliedLabel}</span>
              </>
            ) : (
              <span>{weaponType ? `${weaponType} slot empty` : 'Compatibility unverified'}</span>
            )}
          </p>
          {selected?.secondaryStat.statType === null && (
            <p className="weapon-subnote">Flat or percentage stat not supplied.</p>
          )}
        </div>
      </div>

      {selected && (
        <>
          <div className="weapon-rank-row">
            <span className="control-label">Syntonize Rank</span>
            <div className="segmented-toggles" role="group" aria-label="Weapon Rank">
              {[1, 2, 3, 4, 5].map(value => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={rank === value}
                  onClick={() => onRankChange(value)}
                >
                  R{value}
                </button>
              ))}
            </div>
          </div>

          <div className="weapon-build-settings">
            <label>
              <span>Weapon level</span>
              <select
                aria-label="Weapon level"
                value={observed?.weaponLevel ?? ''}
                onChange={event => onObservationChange?.('weaponLevel', event.target.value === '' ? undefined : Number(event.target.value))}
              >
                <option value="">Unknown</option>
                {Array.from({ length: 90 }, (_, i) => <option key={i + 1} value={i + 1}>Lv. {i + 1}</option>)}
              </select>
            </label>
            <label>
              <span>Ascension phase</span>
              <select
                aria-label="Weapon ascension phase"
                value={observed?.weaponAscension ?? ''}
                onChange={event => onObservationChange?.('weaponAscension', event.target.value === '' ? undefined : Number(event.target.value))}
              >
                <option value="">Unknown</option>
                {Array.from({ length: 7 }, (_, i) => (
                  <option key={i} value={i} disabled={!isWeaponObservationCompatible(selected.id, { ...observed, weaponAscension: i })}>
                    Phase {i}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {selected.reference ? (
            <div className="weapon-checkpoint-box">
              <label className="weapon-checkpoint-label">
                <span>Stat checkpoint</span>
                <select
                  aria-label="Weapon level and ascension checkpoint"
                  value={checkpoint ? checkpointKey(checkpoint) : ''}
                  onChange={event => onCheckpointChange?.(event.target.value)}
                >
                  <option value="">Unknown / no supported checkpoint selected</option>
                  {selected.reference.checkpoints.map(row => (
                    <option key={checkpointKey(row)} value={checkpointKey(row)}>
                      Lv. {row.level}/{row.levelCap} · Phase {row.ascension}
                    </option>
                  ))}
                </select>
              </label>
              {checkpoint ? (
                <p className="weapon-checkpoint-stats">
                  Base ATK <strong>{checkpoint.baseAtk}</strong> · {checkpointSecondary(checkpoint).label} <strong>{checkpointSecondary(checkpoint).value}%</strong>
                </p>
              ) : (
                <p className="weapon-subnote">
                  {observed?.weaponLevel !== undefined ? `Build Lv. ${observed.weaponLevel}; phase ${observed.weaponAscension ?? 'unknown'}. ` : ''}
                  No matching checkpoint selected; stats remain unknown.
                </p>
              )}
            </div>
          ) : (
            <p className="weapon-subnote">
              Level/ascension statistics unavailable for this weapon.
              {observed?.weaponLevel !== undefined ? ` Build level: ${observed.weaponLevel}; phase: ${observed.weaponAscension ?? 'unknown'}.` : ''}
            </p>
          )}

          {rank === null ? (
            <p className="weapon-rank-prompt">Rank unknown. Select R1–R5 above to display passive values.</p>
          ) : compact ? (
            <details className="overview-passive">
              <summary>Passive details · Rank {rank}</summary>
              <WeaponPassiveDetails reference={selected.reference} rank={rank} />
            </details>
          ) : (
            <WeaponPassiveDetails reference={selected.reference} rank={rank} />
          )}
        </>
      )}

      {selected?.reference && <WeaponReferenceDetails key={selected.id} reference={selected.reference} name={selected.name} selectedRank={rank ?? undefined} />}
      {!weaponType && <p className="weapon-rank-prompt">Compatibility unverified for this character.</p>}

      <div className="weapon-footer-meta">
        <InfoDisclosure label="Weapon info">
          <p>Build level, ascension phase, and rank are independent. Numerical stats are shown only for supplied checkpoints; no interpolation.</p>
          <p>Weapon settings do not affect Echo scores or character totals.</p>
        </InfoDisclosure>
        {notice && <p role="status" className="weapon-status-notice">{notice}</p>}
      </div>

      {open && <WeaponPicker weaponType={weaponType} selectedId={selectedId} onSelect={id => { onSelect(id); setOpen(false); }} onClose={() => setOpen(false)} />}
    </section>
  );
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

  return (
    <div className="game-modal-backdrop" onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="weapon-picker-title" aria-describedby="weapon-compatibility" className="weapon-picker-modal">
        <div className="editor-heading">
          <div>
            <p className="roster-eyebrow">Armory selection</p>
            <h2 id="weapon-picker-title">Select Weapon</h2>
          </div>
          <button type="button" className="workspace-action" onClick={onClose} aria-label="Close weapon picker">Close</button>
        </div>
        <p id="weapon-compatibility" className="weapon-picker-desc">
          {weaponType ? `Showing ${weaponType} weapons compatible with this Resonator.` : 'Compatibility unverified. Browse by type; selection does not establish compatibility.'}
        </p>
        {!weaponType && (
          <label className="weapon-type-filter">
            <span>Weapon type</span>
            <select value={browseType} onChange={event => setBrowseType(event.target.value as WeaponType)}>
              {weaponTypes.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
        )}
        <label htmlFor="weapon-search" className="sr-only">Search weapons</label>
        <input id="weapon-search" ref={search} value={query} onChange={event => setQuery(event.target.value)} placeholder="Search weapons…" className="weapon-search-input" />
        <p role="status" className="weapon-picker-count">{weapons.length} weapons found</p>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
          {!weapons.length && (
            <p className="py-5 text-sm text-slate-300">
              {filterWeapons(type, '').length ? 'No weapons match your search. Try another name or clear the search.' : `No ${type} weapons have been added yet. You can leave this character without a weapon.`}
            </p>
          )}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {weapons.map(weapon => (
              <div key={weapon.id} className="min-w-0">
                <button
                  type="button"
                  aria-pressed={selectedId === weapon.id}
                  onClick={() => onSelect(weapon.id)}
                  className={`weapon-picker-card rarity-${weapon.rarity}${selectedId === weapon.id ? ' is-selected' : ''}`}
                >
                  <Artwork src={getWeaponIcon(weapon.id)} rarity={weapon.rarity} />
                  <span className="min-w-0">
                    <span className="weapon-picker-name">{weapon.name}</span>
                    <span className="weapon-picker-meta">
                      <span className={`rarity-text-${weapon.rarity}`}>{weapon.rarity}★</span> · {weapon.type} · {weapon.secondaryStat.suppliedLabel}
                    </span>
                  </span>
                </button>
                {weapon.reference && <WeaponReferenceDetails reference={weapon.reference} name={weapon.name} />}
              </div>
            ))}
          </div>
        </div>
        <div className="editor-footer">
          <button type="button" className="workspace-action" onClick={() => onSelect(null)}>No weapon selected</button>
        </div>
      </div>
    </div>
  );
}
