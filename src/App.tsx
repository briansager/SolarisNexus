import { readGuestDocument } from './buildProvider';
import { useBuildRepository } from './useBuildRepository';
import BuildHistoryPanel from './components/BuildHistoryPanel';
import { planDirectImport } from './directImport';
import { setWeaponCheckpoint } from './weaponProgression';
import type { BuildLibrary } from './buildStorage';
import { useEffect, useReducer, useRef, useState } from 'react';
import { initialWorkspace, workspaceReducer, workspaceSections } from './workspaceNavigation';
import { getWeapon } from './weaponData';
import { getCharacterIcon } from './characterAssets';
import { loadBuildLibrary } from './buildStorage';
import type { StoredCharacterBuild } from './buildStorage';
import { isSelectableCharacterId } from './characterRoster';
import { charactersData } from './data';
import { roverVariants } from './roverData';
import { calculateBuildScore, getActiveSonataSets, getScoreTier } from './scoring';
import type { Character, Echo, RoverElement } from './types';
import { sonataData } from './sonataData';
import EchoCard from './components/EchoCard';
import CharacterPicker from './components/CharacterPicker';
import BuildScanner from './components/BuildScanner';
import WeaponSection from './components/WeaponSection';
import SkillBar from './components/SkillBar';
import ResonanceChain from './components/ResonanceChain';
import { getChainLevel, updateChainLevel, getSkillLevels, normalizeBuildSettings, reconcileBuildWeapon, selectBuildWeapon, updateSkillLevel, updateWeaponRank } from './buildSettings';
import { CharacterReferenceDetails } from './components/ReferenceDetails';
import { characterWeaponType, compatibleWeaponId } from './weaponSelection';
import logoImage from './assets/logo.png';
import { applyOfficialScan } from './officialBuildScan';
import type { OfficialBuildScan } from './officialBuildScan';
import type { BuildObservation } from './types';

const gradeIconModules = import.meta.glob('./assets/gameicons/{S_triple,S_double,S_single,A,B,dash}.png', { eager: true, import: 'default' });

function getGradeIcon(filename: string): string {
  for (const key in gradeIconModules) {
    if (key.endsWith(`/${filename}`) || key.endsWith(`\\${filename}`)) {
      return gradeIconModules[key] as string;
    }
  }
  return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext x='50' y='50' font-family='sans-serif' font-size='20' fill='%2364748b' text-anchor='middle' dominant-baseline='middle'%3EN/A%3C/text%3E%3C/svg%3E";
}

function resolveCharacter(virtualId: string): Character {
  const roverMatch = virtualId.match(/^(rover-[mf])-(\w+)$/);
  if (roverMatch) {
    const [, baseId, elementRaw] = roverMatch;
    const element = (elementRaw.charAt(0).toUpperCase() + elementRaw.slice(1)) as RoverElement;
    const base = charactersData.find((c) => c.id === baseId);
    const variant = roverVariants[baseId]?.[element];
    if (base && variant) {
      return {
        ...base,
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
  return charactersData.find((c) => c.id === virtualId) || charactersData[0];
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
  { echoId: 'cruisewing', cost: 1, setId: 'rejuvenating-glow', mainStat: 'ATK', subStats: generateSubStats() },
  { echoId: 'fission-junrock', cost: 1, setId: 'rejuvenating-glow', mainStat: 'ATK', subStats: generateSubStats() },
];

function App() {
  const [boot] = useState(() => { try { return { document: readGuestDocument(window.localStorage), error: '' }; } catch (cause) { return { document: null, error: cause instanceof Error ? cause.message : 'Saved builds could not be read.' }; } });
  const [restored] = useState(() => boot.document?.library ?? loadBuildLibrary());
  const savedBuilds = useRef<Record<string, StoredCharacterBuild>>(restored?.builds ?? Object.create(null));
  const scanRevision = useRef(0);
  const renderedScanRevision = scanRevision.current;
  const [hasSelectedCharacter, setHasSelectedCharacter] = useState(!!restored?.lastCharacterId);
  const restoredBuild = restored?.lastCharacterId ? restored.builds[restored.lastCharacterId] : undefined;
  const [echoes, setEchoes] = useState<Echo[]>(restoredBuild?.echoes ?? initialEchoes);
  const [observed, setObserved] = useState<BuildObservation | undefined>(restoredBuild?.observed);
  const [selectedIndex, setSelectedIndex] = useState<number>(restoredBuild?.selectedIndex ?? 0);
  const [selectedCharId, setSelectedCharId] = useState<string>(restored?.lastCharacterId ?? 'rover-m-aero');
  const [roverElements, setRoverElements] = useState<Record<string, RoverElement>>(restored?.roverElements ?? {
    'rover-m': 'Aero',
    'rover-f': 'Aero',
  });
  const [workspace, navigate] = useReducer(workspaceReducer, initialWorkspace);
  const sectionHeading = useRef<HTMLHeadingElement>(null);

  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    sectionHeading.current?.focus();
  }, [workspace.section, workspace.characterPicker, selectedCharId]);
  const [scanNotice, setScanNotice] = useState<string[]>([]);
  const [lastScan, setLastScan] = useState<OfficialBuildScan | null>(null);
  const [detailsScan, setDetailsScan] = useState<OfficialBuildScan | null>(null);

  const [buildSettings, setBuildSettings] = useState(() => restored ? { ...restored.settings, weapon: restoredBuild?.weapon ?? null } : normalizeBuildSettings(undefined));
  const selectedWeaponId = buildSettings.weapon?.weaponId ?? null;
  const [weaponNotice, setWeaponNotice] = useState('');
  const repository = useBuildRepository(boot.document, { version: 1, lastCharacterId: restored?.lastCharacterId ?? null, roverElements, settings: buildSettings, builds: savedBuilds.current }, boot.error);
  useEffect(() => {
    // A pending effect from before Apply must not overwrite the installed snapshot.
    if (!hasSelectedCharacter || renderedScanRevision !== scanRevision.current) return;
    savedBuilds.current = { ...savedBuilds.current, [selectedCharId]: { echoes, selectedIndex, weapon: buildSettings.weapon, observed } };
    repository.save({ version: 1, lastCharacterId: selectedCharId, roverElements, settings: buildSettings, builds: savedBuilds.current }, 'manual', selectedCharId);
  }, [echoes, selectedIndex, selectedCharId, roverElements, buildSettings, hasSelectedCharacter, observed, renderedScanRevision, repository.save]);


  const currentCharacter = resolveCharacter(selectedCharId);
  const currentIcon = getCharacterIcon(selectedCharId);

  const handleSelectCharacter = (id: string) => {
    if (!isSelectableCharacterId(id)) return;
    if (hasSelectedCharacter) savedBuilds.current = { ...savedBuilds.current, [selectedCharId]: { echoes, selectedIndex, weapon: buildSettings.weapon, observed } };
    const saved = savedBuilds.current[id];
    const m = id.match(/^(rover-[mf])-(\w+)$/);
    if (m) {
      const [, baseId, elementRaw] = m;
      const element = (elementRaw.charAt(0).toUpperCase() + elementRaw.slice(1)) as RoverElement;
      setRoverElements((prev) => ({ ...prev, [baseId]: element }));
    }
    const nextType = characterWeaponType(resolveCharacter(id).weaponType);
    const nextWeaponId = compatibleWeaponId(saved ? saved.weapon?.weaponId : selectedWeaponId, nextType);
    if (!saved && selectedWeaponId && !nextWeaponId) {
      setWeaponNotice('Weapon selection cleared because it is incompatible with the new character.');
    } else setWeaponNotice(saved ? 'Saved build restored.' : '');
    setBuildSettings(current => reconcileBuildWeapon(saved ? { ...current, weapon: saved.weapon } : current, nextType));
    if (saved) { setEchoes(saved.echoes); setSelectedIndex(saved.selectedIndex); }
    setObserved(saved?.observed);
    setHasSelectedCharacter(true);
    setScanNotice([]);
    setSelectedCharId(id);
    navigate({ type: 'character-changed' });
  };

  const totalScore = calculateBuildScore(echoes, currentCharacter.weights);
  const activeSets = getActiveSonataSets(echoes);
  const tier = getScoreTier(totalScore);
  const gradeIconSrc = getGradeIcon(tier.icon);

  const handleEchoChange = (index: number, newEcho: Echo) => {
    setScanNotice([]);
    const newEchoes = [...echoes];
    newEchoes[index] = newEcho;
    setEchoes(newEchoes);
    setSelectedIndex(index);
  };

  const installLibrary = (library: BuildLibrary) => {
    const id = library.lastCharacterId;
    const build = id ? library.builds[id] : undefined;
    scanRevision.current++;
    savedBuilds.current = library.builds;
    setSelectedCharId(id ?? 'rover-m-aero'); setHasSelectedCharacter(!!id);
    setEchoes(build?.echoes ?? initialEchoes); setSelectedIndex(build?.selectedIndex ?? 0);
    setObserved(build?.observed); setBuildSettings({ ...library.settings, weapon: build?.weapon ?? null }); setRoverElements(library.roverElements);
    navigate(id ? { type: 'section', section: 'echoes' } : { type: 'open-character' });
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
  const storagePanel = <BuildHistoryPanel document={repository.document} status={repository.status} error={repository.error} onUndo={undoImport} onRestore={restoreBuild} onExport={repository.exportRecovery} />;
  const scanner = workspace.scanner ? <BuildScanner initialScan={detailsScan} previousCharacterName={hasSelectedCharacter ? currentCharacter.name : undefined} onComplete={handleBuildImported} onClose={() => { setDetailsScan(null); navigate({ type: 'close-scanner' }); }} /> : null;

  if (workspace.characterPicker) return <>
    <CharacterPicker selectedCharId={hasSelectedCharacter ? selectedCharId : null} roverElements={roverElements} onSelect={handleSelectCharacter} onScan={() => { setDetailsScan(null); navigate({ type: 'open-entry-scanner' }); }} />
    {scanner}
    {storagePanel}
  </>;

  return (
    <div className="workspace-shell min-h-screen text-slate-200 font-sans">
      <header className="workspace-header">
        <img src={logoImage} alt="Solaris Nexus" className="h-8 w-auto" />
        <button type="button" className="character-switch" onClick={() => navigate({ type: 'open-character' })} aria-label="Change character">
          <img src={currentIcon} alt="" className="h-11 w-11 rounded-full border border-slate-500 object-cover" />
          <span className="min-w-0 text-left"><strong className="block truncate">{currentCharacter.name}</strong><span className="text-xs text-slate-400">{currentCharacter.element} · {currentCharacter.weaponType} · Change ▾</span></span>
        </button>
      </header>
      {storagePanel}
      <div className="workspace-layout">
        <nav className="workspace-navigation" aria-label="Character sections">
          {workspaceSections.map(section => <button key={section.id} type="button" aria-current={workspace.section === section.id ? 'page' : undefined}
            onClick={() => navigate({ type: 'section', section: section.id })} title={section.label}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={section.path} /></svg>
            <span>{section.label}</span>
          </button>)}
        </nav>
        <main className="workspace-main">
          <div className="workspace-title"><div><p className="text-xs uppercase tracking-widest text-slate-400">{currentCharacter.name}</p>
            <h1 ref={sectionHeading} tabIndex={-1} className="text-2xl font-semibold outline-none">{workspaceSections.find(section => section.id === workspace.section)?.label}</h1></div>
            {workspace.section === 'echoes' && <button type="button" className="workspace-action" onClick={() => { setDetailsScan(null); navigate({ type: 'open-scanner' }); }}>Import Build</button>}
          </div>
          {workspace.section === 'overview' && <section aria-label="Build overview" className="space-y-5">
            <div className="overview-grid">
              <div><span>Weapon</span><strong>{selectedWeaponId ? getWeapon(selectedWeaponId)?.name : 'No weapon selected'}</strong><p>{buildSettings.weapon ? `Rank ${buildSettings.weapon.rank ?? 'unknown'}` : 'Choose a weapon in Weapon'}</p></div>
              <div><span>Skill levels</span><strong>{Object.values(getSkillLevels(buildSettings, selectedCharId)).join(' / ')}</strong><p>Normal · Skill · Forte · Liberation · Intro</p></div>
              <div><span>Echo score</span><strong>{totalScore.toFixed(2)}</strong><p>{tier.label} · {echoes.length} Echo slots</p></div>
            </div>
            <p className="text-sm text-slate-400">Echo score uses the existing Echo weights. Skill levels, chain settings and weapons do not calculate character totals or damage.</p>
            <p className="text-xs text-slate-500">Builds are saved on this device unless local saving is unavailable.</p>
            {currentCharacter.reference && <CharacterReferenceDetails key={`reference-${selectedCharId}`} reference={currentCharacter.reference} characterName={currentCharacter.name} />}
          </section>}
          {workspace.section === 'forte' && <SkillBar
          key={`skills-${selectedCharId}`}
          characterId={selectedCharId}
          characterName={currentCharacter.name}
          weaponType={characterWeaponType(currentCharacter.weaponType)}
          chainLevel={getChainLevel(buildSettings, selectedCharId)}
          reference={currentCharacter.reference}
          levels={getSkillLevels(buildSettings, selectedCharId)}
          onLevelChange={(track, level) => setBuildSettings(current => updateSkillLevel(current, selectedCharId, track, level))}
        />}
          {workspace.section === 'chain' && <ResonanceChain
          key={`chain-${selectedCharId}`}
          characterId={selectedCharId}
          characterName={currentCharacter.name}
          reference={currentCharacter.reference}
          level={getChainLevel(buildSettings, selectedCharId)}
          onChange={level => setBuildSettings(current => updateChainLevel(current, selectedCharId, level))}
        />}
          {workspace.section === 'weapon' && <WeaponSection
          selectedId={selectedWeaponId}
          observed={observed}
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
        />}
          {workspace.section === 'echoes' && <>
            <div className="mb-5 flex flex-wrap items-center gap-3"><span className="text-sm text-slate-400">Echo score</span><strong className="text-2xl text-emerald-300">{totalScore.toFixed(2)}</strong><img src={gradeIconSrc} alt={tier.label} className="h-9 w-auto" /></div>
            {scanNotice.length > 0 && <div role="status" className="mb-4 rounded border border-indigo-500 p-3 text-sm"><p>Build import and corrections</p><div className="flex flex-wrap gap-2 my-2">{repository.document.undo && <button className="workspace-action" onClick={undoImport}>Undo import</button>}{lastScan && <button className="workspace-action" onClick={() => { setDetailsScan(lastScan); navigate({ type: 'open-scanner' }); }}>View details / correct fields</button>}</div><p>{scanNotice[0]}</p>{scanNotice.length > 1 && <details className="my-2"><summary className="cursor-pointer min-h-11 py-3">{scanNotice.length - 1} items need attention</summary><ul className="list-disc pl-5">{scanNotice.slice(1).map(notice => <li key={notice}>{notice}</li>)}</ul></details>}<p>Unknown fields were kept where safe. Use a card’s Edit action for targeted corrections.</p></div>}
            {observed && <p className="mb-4 text-xs text-slate-400">Imported reference: {observed.characterLevel !== undefined ? `character Lv. ${observed.characterLevel}` : 'character level unknown'} · {observed.weaponLevel !== undefined ? `weapon Lv. ${observed.weaponLevel}` : 'weapon level unknown'}. These levels do not affect scores.</p>}
            <div className="equipped-echo-grid">{echoes.map((echo, index) => <EchoCard key={index} echo={echo} index={index} character={currentCharacter} onChange={handleEchoChange} />)}</div>
            <div className="echo-active-sets" aria-label="Active Sonata sets">{activeSets.map(set => <span key={set.setId}>{sonataData.find(row => row.id === set.setId)?.name ?? set.setId} · {set.pieces}-pc</span>)}</div>
          </>}
        </main>
      </div>

      {scanner}
    </div>
  );
}

export default App;