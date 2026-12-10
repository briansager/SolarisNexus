import type { ReactNode } from 'react';
import type { BuildObservation, Character } from '../types';
import { getCharacterIcon, getElementIcon } from '../characterAssets';
import InfoDisclosure from './InfoDisclosure';

interface Props {
  character: Character;
  characterId: string;
  observed?: BuildObservation;
  onCharacterLevelChange: (level: number | undefined) => void;
  skills: ReactNode;
  chain: ReactNode;
  weapon: ReactNode;
  echoes: ReactNode;
  referenceDetails?: ReactNode;
}

/** Composition only: every editor receives the same App-owned build and callbacks. */
export default function BuildOverview({ character, characterId, observed, onCharacterLevelChange, skills, chain, weapon, echoes, referenceDetails }: Props) {
  return <section aria-label="Build overview" className="build-overview" data-element={character.element}>
    <div className="overview-upper">
      <div className="overview-column overview-left-column">
      <section className="overview-character" aria-label={`${character.name} build settings`}>
        <div className="overview-portrait-stage"><img className="overview-portrait" src={getCharacterIcon(characterId)} alt={`${character.name} portrait`} /><span className="overview-portrait-caption">Resonator archive</span></div>
        <div className="overview-character-settings">
          <p className="roster-eyebrow">Current build</p><h2>{character.name}</h2>
          <p className="overview-identity"><img src={getElementIcon(character.element)} alt="" />{character.element}<span>·</span>{character.rarity}★<span>·</span>{character.weaponType}</p>
          <label className="overview-character-level">Character level<select aria-label="Character level" value={observed?.characterLevel ?? ''} onChange={event => onCharacterLevelChange(event.target.value === '' ? undefined : Number(event.target.value))}><option value="">Unknown</option>{Array.from({ length: 90 }, (_, i) => <option key={i + 1} value={i + 1}>Lv. {i + 1}</option>)}</select></label>
          <InfoDisclosure label="Reference info" className="overview-level-note"><p>Reference level. No character totals or damage are calculated.</p></InfoDisclosure>
        </div>
      </section>
      <div id="workspace-weapon" tabIndex={-1} className="overview-weapon-area">{weapon}</div>
      </div>
      <div className="overview-column overview-right-column">
        <div id="workspace-forte" tabIndex={-1} className="overview-skill-area">{skills}</div>
        <div id="workspace-chain" tabIndex={-1} className="overview-chain-area">{chain}</div>
      </div>
    </div>
    <section id="workspace-echoes" tabIndex={-1} className="overview-echo-area" aria-label="Equipped Echoes"><div className="overview-section-heading"><h2>Equipped Echoes</h2><InfoDisclosure label="Echo info"><p>Edits apply after each card’s Save action.</p></InfoDisclosure></div>{echoes}</section>
    {referenceDetails}
  </section>;
}
