import type { ReactNode } from 'react';
import type { BuildObservation, Character } from '../types';
import { getCharacterIcon, getElementIcon } from '../characterAssets';
import InfoDisclosure from './InfoDisclosure';

interface Props {
  character: Character;
  characterId: string;
  rosterIndex: number;
  rosterCount: number;
  onStepCharacter: (delta: number) => void;
  onOpenRoster: () => void;
  observed?: BuildObservation;
  onCharacterLevelChange: (level: number | undefined) => void;
  skills: ReactNode;
  chain: ReactNode;
  weapon: ReactNode;
  echoes: ReactNode;
  referenceDetails?: ReactNode;
}

const padIndex = (value: number) => String(value).padStart(2, '0');

/** Composition only: every editor receives the same App-owned build and callbacks. */
export default function BuildOverview({
  character,
  characterId,
  rosterIndex,
  rosterCount,
  onStepCharacter,
  onOpenRoster,
  observed,
  onCharacterLevelChange,
  skills,
  chain,
  weapon,
  echoes,
  referenceDetails,
}: Props) {
  const currentLevel = observed?.characterLevel;

  return (
    <section aria-label="Build overview" className="build-overview" data-element={character.element}>
      <div className="overview-upper">
        <div className="overview-column overview-left-column">
          <section className="overview-character game-panel" aria-label={`${character.name} build settings`}>
            <div className="overview-character-bar">
              <span className="overview-roster-counter">
                {padIndex(rosterIndex + 1)} / {padIndex(rosterCount)}
              </span>
              <div className="overview-quick-cycle">
                <button type="button" className="cycle-btn" aria-label="Previous Resonator" onClick={() => onStepCharacter(-1)}>‹</button>
                <button type="button" className="cycle-roster-btn" onClick={onOpenRoster}>Roster</button>
                <button type="button" className="cycle-btn" aria-label="Next Resonator" onClick={() => onStepCharacter(1)}>›</button>
              </div>
            </div>

            <div className="overview-character-body">
              <div className="overview-portrait-stage">
                <div className={`overview-portrait-frame rarity-${character.rarity}`}>
                  <img className="overview-portrait" src={getCharacterIcon(characterId)} alt={`${character.name} portrait`} />
                </div>
                <span className="overview-element-seal" aria-hidden="true">
                  <img src={getElementIcon(character.element)} alt="" />
                </span>
              </div>

              <div className="overview-character-settings">
                <p className="roster-eyebrow">Active Resonator</p>
                <h2>{character.name}</h2>
                <p className="overview-identity">
                  <img src={getElementIcon(character.element)} alt="" />
                  <span>{character.element}</span>
                  <span aria-hidden="true">·</span>
                  <span className={`rarity-text-${character.rarity}`}>{character.rarity}★</span>
                  <span aria-hidden="true">·</span>
                  <span>{character.weaponType}</span>
                </p>

                {character.recommendedSets !== '-' && (
                  <p className="overview-guide-hint">
                    <span>Recommended:</span> {character.recommendedSets} · {character.bestWeapon}
                  </p>
                )}

                <div className="overview-level-control">
                  <label className="overview-character-level">
                    <span>Resonator level</span>
                    <select
                      aria-label="Character level"
                      value={currentLevel ?? ''}
                      onChange={event => onCharacterLevelChange(event.target.value === '' ? undefined : Number(event.target.value))}
                    >
                      <option value="">Unknown</option>
                      {Array.from({ length: 90 }, (_, i) => (
                        <option key={i + 1} value={i + 1}>Lv. {i + 1}</option>
                      ))}
                    </select>
                  </label>
                  <div className="level-presets" role="group" aria-label="Quick character level presets">
                    {[70, 80, 90].map(preset => (
                      <button
                        key={preset}
                        type="button"
                        className="preset-chip"
                        aria-pressed={currentLevel === preset}
                        onClick={() => onCharacterLevelChange(preset)}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <InfoDisclosure label="Reference info" className="overview-level-note">
                  <p>Reference level. No character totals or damage are calculated.</p>
                </InfoDisclosure>
              </div>
            </div>
          </section>

          <div id="workspace-weapon" tabIndex={-1} className="overview-weapon-area">{weapon}</div>
        </div>

        <div className="overview-column overview-right-column">
          <div id="workspace-forte" tabIndex={-1} className="overview-skill-area">{skills}</div>
          <div id="workspace-chain" tabIndex={-1} className="overview-chain-area">{chain}</div>
        </div>
      </div>

      <section id="workspace-echoes" tabIndex={-1} className="overview-echo-area game-panel" aria-label="Equipped Echoes">
        <div className="overview-section-heading">
          <div>
            <p className="roster-eyebrow">Sonata Loadout</p>
            <h2>Equipped Echoes</h2>
          </div>
          <InfoDisclosure label="Echo info">
            <p>Edits apply after each card’s Save action.</p>
          </InfoDisclosure>
        </div>
        {echoes}
      </section>

      {referenceDetails}
    </section>
  );
}
