import { useEffect, useRef, useState } from 'react';
import { charactersData } from '../data';
import { roverVariants } from '../roverData';
import { elementNames, filterCharacters, isRover, rosterElement, roverElementOrder } from '../characterRoster';
import { getCharacterIcon, getElementIcon } from '../characterAssets';
import type { RoverElement, RoverGender } from '../types';
import logoImage from '../assets/logo.png';

interface Props {
  selectedCharId: string | null;
  roverElements: Record<string, RoverElement>;
  onSelect: (id: string) => void;
  onScan: () => void;
}

/** Full-page roster; choosing Rover retains the existing explicit form/gender step. */
export default function CharacterPicker({ selectedCharId, roverElements, onSelect, onScan }: Props) {
  const [search, setSearch] = useState('');
  const [element, setElement] = useState('All');
  const [roverGender, setRoverGender] = useState<RoverGender | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const roverTrigger = useRef<string | null>(null);
  const wasRoverStep = useRef(false);
  const visible = filterCharacters(search, element, roverElements);
  const reset = () => { setSearch(''); setElement('All'); };
  useEffect(() => {
    if (roverGender) { heading.current?.focus(); wasRoverStep.current = true; }
    else if (wasRoverStep.current) { if (roverTrigger.current) document.getElementById(roverTrigger.current)?.focus(); wasRoverStep.current = false; }
  }, [roverGender]);
  return <div className="workspace-shell archive-shell text-slate-200">
    <div className="archive-atmosphere" aria-hidden="true" />
    <header className="roster-brand"><img src={logoImage} alt="Solaris Nexus" /></header>
    <main className="roster-page">
      {!roverGender ? <>
        <div className="roster-intro">
          <div><p className="roster-eyebrow">Resonator archive</p><h1>Choose your Resonator</h1><p className="roster-description">Select a character below to build manually, or scan an official Discord build card to import their build.</p></div>
          <div className="roster-import"><button type="button" className="workspace-action roster-scan" onClick={onScan}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M7 12h10M12 7v10" /></svg>Scan build</button><p>Already have a build card? Upload it to get started.</p></div>
        </div>
        <div className="roster-manual"><h2>Build manually</h2><p>Choose a character to open their build workspace.</p></div>
        <div className="roster-filters">
          <div className="roster-search"><label htmlFor="character-search" className="sr-only">Search characters</label><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg><input id="character-search" type="search" placeholder="Search characters…" value={search} onChange={event => setSearch(event.target.value)} /></div>
          <fieldset><legend className="sr-only">Element</legend><div className="element-filters">
            <button type="button" aria-pressed={element === 'All'} onClick={() => setElement('All')}><span className="element-all" aria-hidden="true">✧</span><span>All elements</span>{element === 'All' && <span aria-hidden="true">✓</span>}</button>
            {elementNames.map(name => <button key={name} type="button" data-element={name} aria-pressed={element === name} onClick={() => setElement(name)}><img src={getElementIcon(name)} alt="" /><span>{name}</span>{element === name && <span className="filter-check" aria-hidden="true">✓</span>}</button>)}
          </div></fieldset>
          <button type="button" className="workspace-action roster-reset" onClick={reset}>Reset filters</button>
        </div>
        <div className="roster-rule"><p className="roster-count" role="status">{visible.length} of {charactersData.length} characters{element !== 'All' ? ` · ${element}` : ''}</p><span aria-hidden="true" /></div>
        {visible.length ? <ul className="character-grid" aria-label="Characters">{visible.map(character => {
          const rover = isRover(character.id);
          const currentElement = rosterElement(character, roverElements);
          const selected = rover ? selectedCharId?.startsWith(`${character.id}-`) ?? false : selectedCharId === character.id;
          return <li key={character.id}><button id={`roster-${character.id}`} type="button" className={`character-card rarity-${character.rarity}`} data-element={currentElement} aria-pressed={selected} aria-label={`${character.name}, ${currentElement}, ${character.rarity} stars${selected ? ', previously selected' : ''}`}
            onClick={() => { if (rover) { roverTrigger.current = `roster-${character.id}`; setRoverGender(character.id === 'rover-m' ? 'm' : 'f'); } else onSelect(character.id); }}>
            <span className="character-portrait-shell"><span className="character-portrait"><img src={getCharacterIcon(character.id)} alt="" loading="lazy" /></span>{selected && <span className="previous-character" aria-hidden="true">✓</span>}</span>
            <span className="character-label"><strong>{character.name}</strong><span className="character-caption"><span className="character-rarity">{character.rarity}★</span><img src={getElementIcon(currentElement)} alt="" /><span>{currentElement}</span></span></span>
          </button></li>;
        })}</ul> : <section className="roster-empty" aria-label="No results"><h2>No characters match your filters</h2><p>Try another name or show all elements.</p><button type="button" className="workspace-action" onClick={reset}>Reset filters</button></section>}
      </> : <section className="rover-selection" aria-label="Choose Rover form" onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); setRoverGender(null); } }}>
        <button type="button" className="workspace-action" onClick={() => setRoverGender(null)}>← Back to characters</button>
        <h1 ref={heading} tabIndex={-1}>Rover ({roverGender === 'm' ? 'Male' : 'Female'})</h1><p>Choose a form to open its build.</p>
        <img className="rover-portrait" src={getCharacterIcon(`rover-${roverGender}`)} alt="" />
        <div className="rover-forms">{roverElementOrder.map(name => roverVariants[`rover-${roverGender}`]?.[name] && <button type="button" key={name} aria-pressed={selectedCharId === `rover-${roverGender}-${name.toLowerCase()}`} onClick={() => onSelect(`rover-${roverGender}-${name.toLowerCase()}`)}><img src={getElementIcon(name)} alt="" /><span>{name}</span></button>)}</div>
        <div className="rover-genders" role="group" aria-label="Rover gender">{(['m', 'f'] as const).map(gender => <button key={gender} type="button" className="workspace-action" aria-pressed={roverGender === gender} onClick={() => setRoverGender(gender)}>{gender === 'm' ? 'Male' : 'Female'}</button>)}</div>
      </section>}
    </main>
  </div>;
}
