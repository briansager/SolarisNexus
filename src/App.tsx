import { readGuestDocument } from './buildProvider';
import { useBuildRepository } from './useBuildRepository';
import BuildHistoryPanel from './components/BuildHistoryPanel';
import { planDirectImport } from './directImport';
import { editWeaponObservation, setWeaponCheckpoint } from './weaponProgression';
import type { BuildLibrary } from './buildStorage';
import { lazy, Suspense, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { initialWorkspace, readWorkspaceLink, workspaceReducer } from './workspaceNavigation';
import BuildOverview from './components/BuildOverview';
import GameAtmosphere from './components/GameAtmosphere';
import ScanInfo from './components/ScanInfo';
import InfoDisclosure from './components/InfoDisclosure';
import { getCharacterIcon } from './characterAssets';
import { loadBuildLibrary } from './buildStorage';
import type { StoredCharacterBuild } from './buildStorage';
import { isSelectableCharacterId } from './characterRoster';
import { charactersData } from './data';
import { roverVariants } from './roverData';
import { scoreBuildSubstats } from './scoring';
import { scoreCharacterBuild } from './utils/buildScoring';
import ScoreDetails from './components/ScoreDetails';
import BuildScoreSummary from './components/BuildScoreSummary';
import BackupControls from './components/BackupControls';
import AccountControls from './components/AccountControls';
import { getBuildStorageKey, getDocumentStorageKey, loadActiveProfile, saveActiveProfile } from './utils/accountProfiles';
import type { UserProfile } from './utils/accountProfiles';
import type { BackupImportResult } from './utils/backupStorage';
import type { Character, Echo, RoverElement } from './types';
import EchoCard from './components/EchoCard';
import CharacterPicker from './components/CharacterPicker';
const BuildScanner = lazy(() => import('./components/BuildScanner'));
import WeaponSection from './components/WeaponSection';
import SkillBar from './components/SkillBar';
import ResonanceChain from './components/ResonanceChain';
import { getChainLevel, updateChainLevel, getSkillLevels, getUnlockedForteNodes, toggleForteStatNode, setAllForteStatNodes, getActiveMode, updateActiveMode, normalizeBuildSettings, reconcileBuildWeapon, selectBuildWeapon, updateSkillLevel, updateWeaponRank } from './buildSettings';
import { CharacterReferenceDetails } from './components/ReferenceDetails';
import { characterWeaponType, compatibleWeaponId } from './weaponSelection';
import logoImage from './assets/logo.png';
import { applyOfficialScan } from './officialBuildScan';
import type { OfficialBuildScan } from './officialBuildScan';
import type { BuildObservation } from './types';


const characterById = new Map(charactersData.map((c) => [c.id, c]));

function resolveCharacter(virtualId: string): Character {
  const roverMatch = virtualId.match(/^(rover-[mf])-(\w+)$/);
  if (roverMatch) {
    const [, baseId, elementRaw] = roverMatch;
    const element = (elementRaw.charAt(0).toUpperCase() + elementRaw.slice(1)) as RoverElement;
    const base = characterById.get(baseId);
    const variant = roverVariants[baseId]?.[element];
    if (base && variant) {
      return {
        ...base,
        reference: variant.reference ?? base.reference,
        element,
        bestWeapon: variant.bestWeapon,
        bestEcho: variant.bestEcho,
        recommendedSets: variant.recommendedSets,
        mainStat4: variant.mainStat4,
        mainStat3: variant.mainStat3,
        mainStat1: variant.mainStat1,
        weights: variant.weights,
      };
    }
  }
  return characterById.get(virtualId) || charactersData[0];
}

const generateSubStats = () => [
  { type: 'Energy Regen', value: 0 } as const,
  { type: 'HP%', value: 0 } as const,
  { type: 'Crit DMG', value: 0 } as const,
  { type: 'ATK%', value: 0 } as const,
  { type: 'Crit Rate', value: 0 } as const,
];

const initialEchoes: Echo[] = [
  { echoId: 'mourning-aix', cost: 4, setId: 'celestial-light', mainStat: 'Crit Rate', flatAtk: 150, subStats: generateSubStats() },
  { echoId: 'abyssal-mercator', cost: 3, setId: 'eternal-radiance', mainStat: 'Spectro DMG Bonus', flatAtk: 100, subStats: generateSubStats() },
  { echoId: 'diurnus-knight', cost: 3, setId: 'eternal-radiance', mainStat: 'Spectro DMG Bonus', flatAtk: 100, subStats: generateSubStats() },
  { echoId: 'cruisewing', cost: 1, setId: 'rejuvenating-glow', mainStat: 'ATK%', subStats: generateSubStats() },
  { echoId: 'fission-junrock', cost: 1, setId: 'rejuvenating-glow', mainStat: 'ATK%', subStats: generateSubStats() },
];

/** A deliberate character choice/import supersedes an old entry URL. */
function clearWorkspaceLink() {
  const url = new URL(window.location.href);
  if (readWorkspaceLink(url.search)) { url.searchParams.delete('character'); url.searchParams.delete('section'); }
  if (readWorkspaceLink(url.hash)) url.hash = '';
  window.history.replaceState(null, '', url);
}

function App() {
  const [activeProfile, setActiveProfile] = useState<UserProfile>(() => loadActiveProfile());
  const initialStorageKey = getDocumentStorageKey(activeProfile.id);
  const [boot] = useState(() => { try { return { document: readGuestDocument(window.localStorage, initialStorageKey), error: '' }; } catch (cause) { return { document: null, error: cause instanceof Error ? cause.message : 'Saved builds could not be read.' }; } });
  const [restored] = useState(() => boot.document?.library ?? (activeProfile.id === 'guest' ? loadBuildLibrary() : undefined));
  const [entryLink] = useState(() => { const link = readWorkspaceLink(window.location.hash) ?? readWorkspaceLink(window.location.search); return link && isSelectableCharacterId(link.characterId) ? link : undefined; });
  const startupId = entryLink?.characterId ?? restored?.lastCharacterId;
  const savedBuilds = useRef<Record<string, StoredCharacterBuild>>(restored?.builds ?? Object.create(null));
  const scanRevision = useRef(0);
  const renderedScanRevision = scanRevision.current;
  const [hasSelectedCharacter, setHasSelectedCharacter] = useState(!!startupId);
  const restoredBuild = startupId ? restored?.builds[startupId] : undefined;
  const [echoes, setEchoes] = useState<Echo[]>(restoredBuild?.echoes ?? initialEchoes);
  const [observed, setObserved] = useState<BuildObservation | undefined>(restoredBuild?.observed);
  const [selectedIndex, setSelectedIndex] = useState<number>(restoredBuild?.selectedIndex ?? 0);
  const [selectedCharId, setSelectedCharId] = useState<string>(startupId ?? 'rover-m-aero');
  const [roverElements, setRoverElements] = useState<Record<string, RoverElement>>(() => {
    const elements = { ...(restored?.roverElements ?? { 'rover-m': 'Aero', 'rover-f': 'Aero' }) };
    const match = startupId?.match(/^(rover-[mf])-(aero|electro|havoc|spectro)$/);
    if (match) elements[match[1]] = (match[2].charAt(0).toUpperCase() + match[2].slice(1)) as RoverElement;
    return elements;
  });
  const [workspace, navigate] = useReducer(workspaceReducer, entryLink ? { section: entryLink.section, characterPicker: false, scanner: false } : initialWorkspace);
  const sectionHeading = useRef<HTMLHeadingElement>(null);

  const firstRender = useRef(true);
  useEffect(() => {
    const initial = firstRender.current; firstRender.current = false;
    if (workspace.characterPicker || workspace.scanner) return;
    if (workspace.section !== 'overview') document.getElementById(`workspace-${workspace.section}`)?.focus();
    else if (!initial) sectionHeading.current?.focus();
  }, [workspace.section, workspace.characterPicker, workspace.scanner, selectedCharId]);
  const [scanNotice, setScanNotice] = useState<string[]>([]);
  const [lastScan, setLastScan] = useState<OfficialBuildScan | null>(null);
  const [detailsScan, setDetailsScan] = useState<OfficialBuildScan | null>(null);

  const [buildSettings, setBuildSettings] = useState(() => restored ? { ...restored.settings, weapon: restoredBuild?.weapon ?? null } : normalizeBuildSettings(undefined));
  const selectedWeaponId = buildSettings.weapon?.weaponId ?? null;
  const [weaponNotice, setWeaponNotice] = useState('');
  const repository = useBuildRepository(
    boot.document,
    { version: 1, lastCharacterId: restored?.lastCharacterId ?? null, roverElements, settings: buildSettings, builds: savedBuilds.current },
    boot.error,
    initialStorageKey,
    activeProfile.name,
  );
  useEffect(() => {
    // A pending effect from before Apply must not overwrite the installed snapshot.
    if (!hasSelectedCharacter || renderedScanRevision !== scanRevision.current) return;
    savedBuilds.current = { ...savedBuilds.current, [selectedCharId]: { echoes, selectedIndex, weapon: buildSettings.weapon, observed } };
    repository.save({ version: 1, lastCharacterId: selectedCharId, roverElements, settings: buildSettings, builds: savedBuilds.current }, 'manual', selectedCharId);
  }, [echoes, selectedIndex, selectedCharId, roverElements, buildSettings, hasSelectedCharacter, observed, renderedScanRevision, repository.save]);


  const currentCharacter = useMemo(() => resolveCharacter(selectedCharId), [selectedCharId]);
  const currentIcon = getCharacterIcon(selectedCharId);

  const handleSelectCharacter = (id: string) => {
    if (!isSelectableCharacterId(id)) return;
    clearWorkspaceLink();
    if (hasSelectedCharacter) savedBuilds.current = { ...savedBuilds.current, [selectedCharId]: { echoes, selectedIndex, weapon: buildSettings.weapon, observed } };
    const saved = savedBuilds.current[id];
    const m = id.match(/^(rover-[mf])-(\w+)$/);
    if (m) {
      const [, baseId, elementRaw] = m;
      const element = (elementRaw.charAt(0).toUpperCase() + elementRaw.slice(1)) as RoverElement;
      setRoverElements((prev) => ({ ...prev, [baseId]: element }));
    }
    const nextType = characterWeaponType(resolveCharacter(id).weaponType);
    setWeaponNotice(saved ? 'Saved build restored.' : '');
    setBuildSettings(current => reconcileBuildWeapon({ ...current, weapon: saved?.weapon ?? null }, nextType));
    setEchoes(saved?.echoes ?? initialEchoes);
    setSelectedIndex(saved?.selectedIndex ?? 0);
    setObserved(saved?.observed);
    setHasSelectedCharacter(true);
    setScanNotice([]);
    setSelectedCharId(id);
    navigate({ type: 'character-changed' });
  };

  const substatScore = useMemo(() => scoreBuildSubstats(echoes, currentCharacter), [echoes, currentCharacter]);
  const unlockedForteNodes = useMemo(() => getUnlockedForteNodes(buildSettings, selectedCharId), [buildSettings, selectedCharId]);
  const skillLevels = useMemo(() => getSkillLevels(buildSettings, selectedCharId), [buildSettings, selectedCharId]);
  const chainLevel = useMemo(() => getChainLevel(buildSettings, selectedCharId), [buildSettings, selectedCharId]);
  const activeMode = useMemo(() => getActiveMode(buildSettings, selectedCharId, currentCharacter.reference), [buildSettings, selectedCharId, currentCharacter.reference]);
  const characterBuildScore = useMemo(
    () =>
      scoreCharacterBuild({
        character: currentCharacter,
        echoes,
        weaponId: selectedWeaponId,
        observed,
        unlockedForteNodes,
      }),
    [currentCharacter, echoes, selectedWeaponId, observed, unlockedForteNodes],
  );

  const handleEchoChange = (index: number, newEcho: Echo) => {
    setScanNotice([]);
    const newEchoes = [...echoes];
    newEchoes[index] = newEcho;
    setEchoes(newEchoes);
    setSelectedIndex(index);
  };

  const installLibrary = (library: BuildLibrary) => {
    clearWorkspaceLink();
    const id = library.lastCharacterId;
    const build = id ? library.builds[id] : undefined;
    scanRevision.current++;
    savedBuilds.current = library.builds;
    setSelectedCharId(id ?? 'rover-m-aero'); setHasSelectedCharacter(!!id);
    setEchoes(build?.echoes ?? initialEchoes); setSelectedIndex(build?.selectedIndex ?? 0);
    setObserved(build?.observed); setBuildSettings({ ...library.settings, weapon: build?.weapon ?? null }); setRoverElements(library.roverElements);
    navigate(id ? { type: 'section', section: 'overview' } : { type: 'open-character' });
  };
  const handleBuildImported = (result: OfficialBuildScan, automatic = false): boolean => {
    const currentBuilds = hasSelectedCharacter ? { ...savedBuilds.current, [selectedCharId]: { echoes, selectedIndex, weapon: buildSettings.weapon, observed } } : savedBuilds.current;
    const before: BuildLibrary = { version: 1, lastCharacterId: hasSelectedCharacter ? selectedCharId : null, roverElements, settings: buildSettings, builds: currentBuilds };
    const plan = planDirectImport(result, before);
    if (automatic && (plan.requiresIdentity || !plan.usable)) return false;
    const confirmed = automatic ? plan.scan : result;
    const next = applyOfficialScan(before, confirmed, initialEchoes);
    repository.save(next, 'screenshot-import', next.lastCharacterId!, before);
    installLibrary(next); setLastScan(result); setDetailsScan(null);
    setWeaponNotice('Imported weapon fields applied. Unknown scanned rank is kept unknown for a new weapon; existing rank is preserved.');
    setScanNotice([`Build imported for ${resolveCharacter(next.lastCharacterId!).name}. ${confirmed.echoes.filter(row => row.echoId && !row.skip).length} Echo slots updated.`, ...plan.attention]);
    return true;
  };
  const undoImport = () => { try { installLibrary(repository.undo()); setScanNotice(['Import undone. The pre-import character snapshot was restored.']); setLastScan(null); } catch (cause) { setScanNotice([cause instanceof Error ? cause.message : 'Undo failed.']); } };
  const restoreBuild = (id: string) => { try { installLibrary(repository.restore(id)); setScanNotice(['Saved revision restored as a new revision.']); setLastScan(null); } catch (cause) { setScanNotice([cause instanceof Error ? cause.message : 'Restore failed.']); } };
  const handleSwitchProfile = (nextProfile: UserProfile) => {
    if (nextProfile.id === activeProfile.id) return;
    saveActiveProfile(nextProfile);
    setActiveProfile(nextProfile);
    const nextDocKey = getDocumentStorageKey(nextProfile.id);
    const nextLegacyKey = getBuildStorageKey(nextProfile.id);
    let nextDoc = null;
    let nextError = '';
    try {
      nextDoc = readGuestDocument(window.localStorage, nextDocKey);
    } catch (cause) {
      nextError = cause instanceof Error ? cause.message : 'Saved builds for this profile could not be read.';
    }
    const fallbackLegacy = nextLegacyKey === getBuildStorageKey('guest') ? loadBuildLibrary() : undefined;
    const nextLibrary: BuildLibrary = nextDoc?.library ?? fallbackLegacy ?? {
      version: 1,
      lastCharacterId: null,
      roverElements: { 'rover-m': 'Aero', 'rover-f': 'Aero' },
      settings: normalizeBuildSettings(undefined),
      builds: Object.create(null),
    };
    repository.switchNamespace(nextDoc, nextLibrary, nextDocKey, nextProfile.name, nextError);
    installLibrary(nextLibrary);
    setLastScan(null);
    setScanNotice([`Switched to profile: ${nextProfile.name}. Character builds and scans are isolated per profile.`]);
  };
  const handleBackupImported = (result: BackupImportResult) => {
    if (result.document) repository.syncDocument(result.document);
    if (result.library) {
      installLibrary(result.library);
      setLastScan(null);
      setScanNotice([
        result.mode === 'merge'
          ? `JSON backup merged (${result.characterCount} saved character ${result.characterCount === 1 ? 'build' : 'builds'}).`
          : `JSON backup imported (${result.characterCount} saved character ${result.characterCount === 1 ? 'build' : 'builds'}).`,
      ]);
    }
  };
  const storagePanel = <BuildHistoryPanel document={repository.document} status={repository.status} error={repository.error} onUndo={undoImport} onRestore={restoreBuild} onExport={repository.exportRecovery} />;
  const scanner = workspace.scanner ? (
    <Suspense fallback={null}>
      <BuildScanner initialScan={detailsScan} previousCharacterName={hasSelectedCharacter ? currentCharacter.name : undefined} onComplete={handleBuildImported} onClose={() => { setDetailsScan(null); navigate({ type: 'close-scanner' }); }} />
    </Suspense>
  ) : null;

  const skillsEditor = <SkillBar embedded
          key={`skills-${selectedCharId}`}
          characterId={selectedCharId}
          characterName={currentCharacter.name}
          weaponType={characterWeaponType(currentCharacter.weaponType)}
          chainLevel={chainLevel}
          reference={currentCharacter.reference}
          levels={skillLevels}
          onLevelChange={(track, level) => setBuildSettings(current => updateSkillLevel(current, selectedCharId, track, level))}
          unlockedForteNodes={unlockedForteNodes}
          onToggleForteNode={(nodeId, unlocked) => setBuildSettings(current => toggleForteStatNode(current, selectedCharId, nodeId, unlocked))}
          onToggleAllForteNodes={(nodeIds, unlocked) => setBuildSettings(current => setAllForteStatNodes(current, selectedCharId, nodeIds, unlocked))}
          activeMode={activeMode}
          onModeChange={modeId => setBuildSettings(current => updateActiveMode(current, selectedCharId, modeId))}
        />;
  const chainEditor = <ResonanceChain compact
          key={`chain-${selectedCharId}`}
          characterId={selectedCharId}
          characterName={currentCharacter.name}
          reference={currentCharacter.reference}
          level={chainLevel}
          onChange={level => setBuildSettings(current => updateChainLevel(current, selectedCharId, level))}
        />;
  const weaponEditor = <WeaponSection compact
          selectedId={selectedWeaponId}
          observed={observed}
          onObservationChange={(key, value) => { if (selectedWeaponId) setObserved(current => editWeaponObservation(current, selectedWeaponId, key, value)); }}
          onCheckpointChange={key => { if (selectedWeaponId) setObserved(current => setWeaponCheckpoint(current, selectedWeaponId, key)); }}
          rank={buildSettings.weapon?.rank ?? null}
          onRankChange={rank => {
            setBuildSettings(current => updateWeaponRank(current, rank));
            setWeaponNotice(`Weapon rank ${rank}. Scores are unchanged.`);
          }}
          weaponType={characterWeaponType(currentCharacter.weaponType)}
          notice={weaponNotice}
          onSelect={id => {
            if (id !== selectedWeaponId) setObserved(current => current ? { ...current, weaponLevel: undefined, weaponAscension: undefined } : undefined);
            const nextId = compatibleWeaponId(id, characterWeaponType(currentCharacter.weaponType));
            setBuildSettings(current => selectBuildWeapon(current, id, characterWeaponType(currentCharacter.weaponType)));
            setWeaponNotice(nextId ? 'Weapon selected. Scores are unchanged.' : 'Weapon selection cleared.');
          }}
        />;
  const orderedRosterIds = useMemo(
    () =>
      charactersData.map(row =>
        row.id === 'rover-m' || row.id === 'rover-f'
          ? `${row.id}-${(roverElements[row.id] ?? 'Aero').toLowerCase()}`
          : row.id,
      ),
    [roverElements],
  );
  const currentRosterIndex = Math.max(0, orderedRosterIds.indexOf(selectedCharId));
  const stepCharacter = (delta: number) => {
    const nextIdx = (currentRosterIndex + delta + orderedRosterIds.length) % orderedRosterIds.length;
    handleSelectCharacter(orderedRosterIds[nextIdx]);
  };

  const echoContent = <>
            <BuildScoreSummary
              characterName={currentCharacter.name}
              buildScore={characterBuildScore}
              exportData={{
                characterId: selectedCharId,
                character: currentCharacter,
                echoes,
                weaponId: selectedWeaponId,
                weaponRank: buildSettings.weapon?.rank ?? null,
                observed,
                skillLevels,
                chainLevel,
                unlockedForteNodes,
                buildScore: characterBuildScore,
              }}
            />
            <ScoreDetails score={substatScore} label={`${currentCharacter.name} build`}><p>Reference settings and conditional effects do not change Echo scores or character totals.</p>{observed && <p>Build reference: {observed.characterLevel !== undefined ? `character Lv. ${observed.characterLevel}` : 'character level unknown'} · {observed.weaponLevel !== undefined ? `weapon Lv. ${observed.weaponLevel}` : 'weapon level unknown'}.</p>}</ScoreDetails>
            <div className="equipped-echo-grid">{echoes.map((echo, index) => <EchoCard key={index} echo={echo} index={index} character={currentCharacter} onChange={handleEchoChange} />)}</div>
          </>;

  if (workspace.characterPicker) return <>
    <CharacterPicker selectedCharId={hasSelectedCharacter ? selectedCharId : null} roverElements={roverElements} onSelect={handleSelectCharacter} onScan={() => { setDetailsScan(null); navigate({ type: 'open-entry-scanner' }); }} />
    {scanner}
    {storagePanel}
  </>;

  return (
    <div className="workspace-shell min-h-screen font-sans" data-element={currentCharacter.element}>
      <GameAtmosphere element={currentCharacter.element} />
      <header className="workspace-header">
        <button type="button" className="brand-home-trigger" onClick={() => navigate({ type: 'open-character' })} aria-label="Return to Resonator archive">
          <img src={logoImage} alt="Solaris Nexus" className="h-8 w-auto" />
        </button>
        <nav className="workspace-quick-nav" aria-label="Build sections">
          <a href="#workspace-weapon">Weapon</a>
          <a href="#workspace-forte">Forte</a>
          <a href="#workspace-chain">Chain</a>
          <a href="#workspace-echoes">Echoes</a>
        </nav>
        <div className="workspace-header-actions">
          <AccountControls activeProfile={activeProfile} onSwitchProfile={handleSwitchProfile} />
          <BackupControls onImported={handleBackupImported} />
          <button type="button" className="character-switch" onClick={() => navigate({ type: 'open-character' })} aria-label="Change character">
            <span className="character-switch-ring">
              <img src={currentIcon} alt="" className="h-10 w-10 rounded-full object-cover" />
            </span>
            <span className="min-w-0 text-left">
              <strong className="block truncate">{currentCharacter.name}</strong>
              <span className="character-switch-meta">{currentCharacter.element} · {currentCharacter.weaponType} · Switch ▾</span>
            </span>
          </button>
        </div>
      </header>
      {storagePanel}
      <div className="combined-workspace">
        <main className="workspace-main">
          <div className="workspace-title">
            <div>
              <p className="workspace-kicker">{currentCharacter.element} · {currentCharacter.rarity}★ {currentCharacter.weaponType}</p>
              <h1 ref={sectionHeading} tabIndex={-1} className="workspace-heading outline-none">{currentCharacter.name} Build</h1>
            </div>
            <div className="workspace-scan-actions">
              <button type="button" className="game-cta-primary workspace-scan" onClick={() => { setDetailsScan(null); navigate({ type: 'open-scanner' }); }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M7 12h10M12 7v10" />
                </svg>
                <span>Scan build</span>
              </button>
              <ScanInfo />
            </div>
          </div>
          {scanNotice.length > 0 && <div role="status" className="scan-notice-banner"><div className="flex flex-wrap gap-2 mb-2">{repository.document.undo && <button className="workspace-action" onClick={undoImport}>Undo import</button>}{lastScan && <button className="workspace-action" onClick={() => { setDetailsScan(lastScan); navigate({ type: 'open-scanner' }); }}>View details / correct fields</button>}</div><p>{scanNotice[0]}</p><InfoDisclosure label={scanNotice.length > 1 ? `${scanNotice.length - 1} items need attention` : 'Import info'}><ul className="list-disc pl-5">{scanNotice.slice(1).map(notice => <li key={notice}>{notice}</li>)}</ul><p>Unknown fields were kept where safe. Use a card’s Edit action for targeted corrections.</p></InfoDisclosure></div>}
          <BuildOverview
            character={currentCharacter}
            characterId={selectedCharId}
            rosterIndex={currentRosterIndex}
            rosterCount={orderedRosterIds.length}
            onStepCharacter={stepCharacter}
            onOpenRoster={() => navigate({ type: 'open-character' })}
            observed={observed}
            onCharacterLevelChange={level => setObserved(current => ({ ...current, characterLevel: level }))}
            skills={skillsEditor}
            chain={chainEditor}
            weapon={weaponEditor}
            echoes={echoContent}
            referenceDetails={currentCharacter.reference && <CharacterReferenceDetails key={`reference-${selectedCharId}`} reference={currentCharacter.reference} characterName={currentCharacter.name} />}
          />
        </main>
      </div>

      {scanner}
    </div>
  );
}

export default App;
