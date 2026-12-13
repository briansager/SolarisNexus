import { useEffect, useMemo, useRef, useState } from 'react';
import { charactersData } from '../data';
import { roverVariants } from '../roverData';
import { elementNames, filterCharacters, isRover, rosterElement, roverElementOrder } from '../characterRoster';
import type { RosterSortMode } from '../characterRoster';
import { getCharacterIcon, getElementIcon } from '../characterAssets';
import type { RoverElement, RoverGender } from '../types';
import logoImage from '../assets/logo.png';
import GameAtmosphere from './GameAtmosphere';
import ScanInfo from './ScanInfo';

interface Props {
  selectedCharId: string | null;
  roverElements: Record<string, RoverElement>;
  onSelect: (id: string) => void;
  onScan: () => void;
}

const padIndex = (value: number) => String(value).padStart(2, '0');
const ROSTER_SORT_KEY = 'solarisnexus-roster-sort';

function readSortPreference(): RosterSortMode {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return 'alphabetical';
    return window.localStorage.getItem(ROSTER_SORT_KEY) === 'appearance' ? 'appearance' : 'alphabetical';
  } catch {
    return 'alphabetical';
  }
}

/** Full-page Resonator archive with interactive elemental showcase dock and collector grid. */
export default function CharacterPicker({ selectedCharId, roverElements, onSelect, onScan }: Props) {
  const [search, setSearch] = useState('');
  const [element, setElement] = useState('All');
  const [sortMode, setSortMode] = useState<RosterSortMode>(readSortPreference);
  const [roverGender, setRoverGender] = useState<RoverGender | null>(null);
  const [featuredId, setFeaturedId] = useState<string | null>(() => {
    if (!selectedCharId) return null;
    if (selectedCharId.startsWith('rover-m-')) return 'rover-m';
    if (selectedCharId.startsWith('rover-f-')) return 'rover-f';
    return selectedCharId;
  });

  const heading = useRef<HTMLHeadingElement>(null);
  const roverTrigger = useRef<string | null>(null);
  const wasRoverStep = useRef(false);

  const visible = useMemo(() => filterCharacters(search, element, roverElements, sortMode), [search, element, roverElements, sortMode]);
  const handleSortChange = (next: RosterSortMode) => {
    setSortMode(next);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(ROSTER_SORT_KEY, next);
      }
    } catch {
      // Ignore storage errors in restricted environments.
    }
  };
  const reset = () => { setSearch(''); setElement('All'); };

  const activeFeaturedIndex = useMemo(() => {
    if (!visible.length) return -1;
    const idx = featuredId ? visible.findIndex(row => row.id === featuredId) : -1;
    return idx >= 0 ? idx : 0;
  }, [visible, featuredId]);

  const featured = activeFeaturedIndex >= 0 ? visible[activeFeaturedIndex] : null;
  const featuredElement = featured ? rosterElement(featured, roverElements) : (element !== 'All' ? element : undefined);

  const dockItems = useMemo(() => {
    if (!visible.length) return [];
    const maxVisible = Math.min(7, visible.length);
    const half = Math.floor(maxVisible / 2);
    let start = Math.max(0, activeFeaturedIndex - half);
    if (start + maxVisible > visible.length) start = Math.max(0, visible.length - maxVisible);
    return visible.slice(start, start + maxVisible);
  }, [visible, activeFeaturedIndex]);

  const stepFeatured = (delta: number) => {
    if (!visible.length) return;
    const nextIdx = (activeFeaturedIndex + delta + visible.length) % visible.length;
    setFeaturedId(visible[nextIdx].id);
  };

  const openCharacter = (characterId: string) => {
    if (isRover(characterId)) {
      roverTrigger.current = `roster-${characterId}`;
      setRoverGender(characterId === 'rover-m' ? 'm' : 'f');
    } else {
      onSelect(characterId);
    }
  };

  useEffect(() => {
    if (roverGender) { heading.current?.focus(); wasRoverStep.current = true; }
    else if (wasRoverStep.current) { if (roverTrigger.current) document.getElementById(roverTrigger.current)?.focus(); wasRoverStep.current = false; }
  }, [roverGender]);

  const activeThemeElement = roverGender
    ? roverElements[`rover-${roverGender}`]
    : featuredElement;

  return (
    <div className="workspace-shell archive-shell" data-element={activeThemeElement}>
      <GameAtmosphere element={activeThemeElement} />

      <header className="roster-brand">
        <div className="brand-lockup">
          <img src={logoImage} alt="Solaris Nexus" />
        </div>
        {!roverGender && (
          <nav className="roster-top-nav" aria-label="Archive sections">
            <a href="#featured-stage">Spotlight</a>
            <a href="#roster-catalog">Roster</a>
          </nav>
        )}
        <div className="roster-header-cta">
          <button type="button" className="game-cta-primary" onClick={onScan}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M7 12h10M12 7v10" />
            </svg>
            <span>Scan build</span>
          </button>
        </div>
      </header>

      <main className="roster-page">
        {!roverGender ? (
          <>
            {featured && (
              <section id="featured-stage" className="showcase-stage" aria-label="Featured Resonator spotlight">
                <div className="showcase-grid">
                  <div className="showcase-copy">
                    <div className="showcase-kicker">
                      <span className="showcase-index">{padIndex(activeFeaturedIndex + 1)} / {padIndex(visible.length)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featured.rarity}★ Resonator</span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredElement}</span>
                    </div>
                    <h1 className="showcase-title">{featured.name}</h1>
                    <p className="showcase-subtitle">
                      {featured.weaponType} · {featured.recommendedSets !== '-' ? featured.recommendedSets : 'Multi-element Rover'}
                    </p>
                    <dl className="showcase-specs">
                      <div>
                        <dt>Signature weapon</dt>
                        <dd>{featured.bestWeapon !== '-' ? featured.bestWeapon : 'Form-dependent'}</dd>
                      </div>
                      <div>
                        <dt>Lead Echo</dt>
                        <dd>{featured.bestEcho !== '-' ? featured.bestEcho : 'Form-dependent'}</dd>
                      </div>
                      <div>
                        <dt>Key stats</dt>
                        <dd>{featured.mainStat4 !== '-' ? `${featured.mainStat4} · ${featured.mainStat3}` : 'Select Rover form'}</dd>
                      </div>
                    </dl>
                    <div className="showcase-actions">
                      <button
                        type="button"
                        className="game-cta-primary"
                        onClick={() => openCharacter(featured.id)}
                      >
                        {isRover(featured.id) ? 'Choose Rover form' : `Open ${featured.name} build`}
                      </button>
                      <button type="button" className="workspace-action" onClick={onScan}>
                        Scan Discord card
                      </button>
                      <ScanInfo />
                    </div>
                  </div>

                  <div className="showcase-visual" key={featured.id}>
                    <div className="showcase-pedestal">
                      <div className="showcase-ring showcase-ring-outer" aria-hidden="true" />
                      <div className="showcase-ring showcase-ring-inner" aria-hidden="true" />
                      <div className={`showcase-medallion rarity-${featured.rarity}`}>
                        <img src={getCharacterIcon(featured.id)} alt={featured.name} />
                      </div>
                      {featuredElement && (
                        <div className="showcase-element-crest" aria-hidden="true">
                          <img src={getElementIcon(featuredElement)} alt="" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {visible.length > 1 && (
                  <div className="showcase-dock" role="region" aria-label="Quick Resonator selector">
                    <button
                      type="button"
                      className="dock-arrow"
                      aria-label="Previous Resonator"
                      onClick={() => stepFeatured(-1)}
                    >
                      ‹
                    </button>
                    <div className="dock-track">
                      {dockItems.map(item => {
                        const isActive = item.id === featured.id;
                        const itemEl = rosterElement(item, roverElements);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            className={`dock-avatar rarity-${item.rarity}${isActive ? ' is-active' : ''}`}
                            data-element={itemEl}
                            aria-pressed={isActive}
                            aria-label={`Preview ${item.name}`}
                            onClick={() => setFeaturedId(item.id)}
                          >
                            <img src={getCharacterIcon(item.id)} alt="" loading="lazy" />
                          </button>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      className="dock-arrow"
                      aria-label="Next Resonator"
                      onClick={() => stepFeatured(1)}
                    >
                      ›
                    </button>
                    <span className="dock-counter" aria-hidden="true">
                      {padIndex(activeFeaturedIndex + 1)} / {padIndex(visible.length)}
                    </span>
                  </div>
                )}
              </section>
            )}

            <section id="roster-catalog" className="roster-catalog-section" aria-label="Resonator roster">
              <div className="roster-section-header">
                <div>
                  <p className="roster-eyebrow">Resonator archive</p>
                  <h2 className="roster-catalog-title">Choose your Resonator</h2>
                </div>
                <p className="roster-count" role="status">
                  {visible.length} of {charactersData.length} Resonators{element !== 'All' ? ` · ${element}` : ''}
                </p>
              </div>

              <div className="roster-filters">
                <div className="roster-search">
                  <label htmlFor="character-search" className="sr-only">Search characters</label>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <circle cx="10.5" cy="10.5" r="6.5" />
                    <path d="m16 16 5 5" />
                  </svg>
                  <input
                    id="character-search"
                    type="search"
                    placeholder="Search Resonators…"
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                  />
                </div>
                <fieldset>
                  <legend className="sr-only">Element</legend>
                  <div className="element-filters">
                    <button type="button" aria-pressed={element === 'All'} onClick={() => setElement('All')}>
                      <span className="element-all" aria-hidden="true">✧</span>
                      <span>All</span>
                    </button>
                    {elementNames.map(name => (
                      <button
                        key={name}
                        type="button"
                        data-element={name}
                        aria-pressed={element === name}
                        onClick={() => setElement(name)}
                      >
                        <img src={getElementIcon(name)} alt="" />
                        <span>{name}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="roster-sort-group" role="group" aria-label="Sort Resonators">
                  <button
                    type="button"
                    className={`roster-sort-btn${sortMode === 'alphabetical' ? ' is-active' : ''}`}
                    aria-pressed={sortMode === 'alphabetical'}
                    onClick={() => handleSortChange('alphabetical')}
                  >
                    A–Z
                  </button>
                  <button
                    type="button"
                    className={`roster-sort-btn${sortMode === 'appearance' ? ' is-active' : ''}`}
                    aria-pressed={sortMode === 'appearance'}
                    onClick={() => handleSortChange('appearance')}
                  >
                    Appearance
                  </button>
                </div>
                <button type="button" className="workspace-action roster-reset" onClick={reset}>
                  Reset filters
                </button>
              </div>

              {visible.length ? (
                <ul className="character-grid" aria-label="Characters">
                  {visible.map(character => {
                    const rover = isRover(character.id);
                    const currentElement = rosterElement(character, roverElements);
                    const selected = rover ? selectedCharId?.startsWith(`${character.id}-`) ?? false : selectedCharId === character.id;
                    const isFeatured = featured?.id === character.id;
                    return (
                      <li key={character.id}>
                        <button
                          id={`roster-${character.id}`}
                          type="button"
                          className={`character-card rarity-${character.rarity}${isFeatured ? ' is-featured' : ''}`}
                          data-element={currentElement}
                          aria-pressed={selected}
                          aria-label={`${character.name}, ${currentElement}, ${character.rarity} stars${selected ? ', previously selected' : ''}`}
                          onMouseEnter={() => setFeaturedId(character.id)}
                          onFocus={() => setFeaturedId(character.id)}
                          onClick={() => openCharacter(character.id)}
                        >
                          <span className="character-card-backdrop" aria-hidden="true" />
                          <span className="character-card-top" aria-hidden="true">
                            <span className="character-rarity">{character.rarity}★</span>
                            <img className="character-card-element" src={getElementIcon(currentElement)} alt="" />
                          </span>
                          <span className="character-portrait-shell">
                            <span className="character-portrait">
                              <img src={getCharacterIcon(character.id)} alt="" loading="lazy" />
                            </span>
                            {selected && <span className="previous-character" aria-hidden="true">✓</span>}
                          </span>
                          <span className="character-label">
                            <strong>{character.name}</strong>
                            <span className="character-caption">
                              <span>{currentElement}</span>
                              <span aria-hidden="true">·</span>
                              <span>{character.weaponType}</span>
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <section className="roster-empty" aria-label="No results">
                  <h2>No Resonators match your filters</h2>
                  <p>Try another name or clear your element filter.</p>
                  <button type="button" className="workspace-action" onClick={reset}>Reset filters</button>
                </section>
              )}
            </section>
          </>
        ) : (
          <section
            className="rover-selection"
            aria-label="Choose Rover form"
            onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); setRoverGender(null); } }}
          >
            <button type="button" className="workspace-action" onClick={() => setRoverGender(null)}>
              ← Back to Resonators
            </button>
            <p className="roster-eyebrow">Resonance attunement</p>
            <h1 ref={heading} tabIndex={-1}>Rover ({roverGender === 'm' ? 'Male' : 'Female'})</h1>
            <p>Select an elemental form to open its build workspace.</p>
            <div className="rover-stage-ring">
              <img className="rover-portrait" src={getCharacterIcon(`rover-${roverGender}`)} alt="" />
            </div>
            <div className="rover-forms">
              {roverElementOrder.map(name => roverVariants[`rover-${roverGender}`]?.[name] && (
                <button
                  type="button"
                  key={name}
                  data-element={name}
                  aria-pressed={selectedCharId === `rover-${roverGender}-${name.toLowerCase()}`}
                  onClick={() => onSelect(`rover-${roverGender}-${name.toLowerCase()}`)}
                >
                  <img src={getElementIcon(name)} alt="" />
                  <span>{name}</span>
                </button>
              ))}
            </div>
            <div className="rover-genders" role="group" aria-label="Rover gender">
              {(['m', 'f'] as const).map(gender => (
                <button
                  key={gender}
                  type="button"
                  className="workspace-action"
                  aria-pressed={roverGender === gender}
                  onClick={() => setRoverGender(gender)}
                >
                  {gender === 'm' ? 'Male' : 'Female'}
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
