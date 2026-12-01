import { useEffect, useReducer, useRef, useState } from 'react';
import { initialWorkspace, workspaceReducer, workspaceSections } from './workspaceNavigation';
import { getWeapon } from './weaponData';
import { getCharacterIcon } from './characterAssets';
import { loadBuildLibrary, saveBuildLibrary } from './buildStorage';
import type { StoredCharacterBuild } from './buildStorage';
import { isSelectableCharacterId } from './characterRoster';
import { charactersData } from './data';
import { roverVariants } from './roverData';
import { calculateBuildScore, getActiveSonataSets, getScoreTier } from './scoring';
import type { Character, Echo, RoverElement } from './types';
import { sonataData } from './sonataData';
import { echoDatabase } from './echoData';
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
import { applyScanResult, describeScan, validScanPatches } from './buildScan';
import type { BuildScanResult } from './buildScan';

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
  const [restored] = useState(loadBuildLibrary);
  const savedBuilds = useRef<Record<string, StoredCharacterBuild>>(restored?.builds ?? Object.create(null));
  const [hasSelectedCharacter, setHasSelectedCharacter] = useState(!!restored?.lastCharacterId);
  const restoredBuild = restored?.lastCharacterId ? restored.builds[restored.lastCharacterId] : undefined;
  const [echoes, setEchoes] = useState<Echo[]>(restoredBuild?.echoes ?? initialEchoes);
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

  const [buildSettings, setBuildSettings] = useState(() => restored ? { ...restored.settings, weapon: restoredBuild?.weapon ?? null } : normalizeBuildSettings(undefined));
  const selectedWeaponId = buildSettings.weapon?.weaponId ?? null;
  const [weaponNotice, setWeaponNotice] = useState('');
  const [savingUnavailable, setSavingUnavailable] = useState(false);
  useEffect(() => {
    if (!hasSelectedCharacter) return;
    savedBuilds.current = { ...savedBuilds.current, [selectedCharId]: { echoes, selectedIndex, weapon: buildSettings.weapon } };
    setSavingUnavailable(!saveBuildLibrary({ version: 1, lastCharacterId: selectedCharId, roverElements, settings: buildSettings, builds: savedBuilds.current }));
  }, [echoes, selectedIndex, selectedCharId, roverElements, buildSettings, hasSelectedCharacter]);


  const currentCharacter = resolveCharacter(selectedCharId);
  const currentIcon = getCharacterIcon(selectedCharId);

  const handleSelectCharacter = (id: string) => {
    if (!isSelectableCharacterId(id)) return;
    if (hasSelectedCharacter) savedBuilds.current = { ...savedBuilds.current, [selectedCharId]: { echoes, selectedIndex, weapon: buildSettings.weapon } };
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
  };

  const handleBuildImported = (result: BuildScanResult) => {
    const patches = validScanPatches(result, echoes);
    if (!patches.length) return false;
    setEchoes(current => applyScanResult(current, { echoes: patches }));
    setSelectedIndex(patches[0].index);
    setScanNotice(patches.map(describeScan));
    navigate({ type: 'close-scanner' });
    return true;
  };

  if (workspace.characterPicker) return <>
    <CharacterPicker selectedCharId={hasSelectedCharacter ? selectedCharId : null} roverElements={roverElements} onSelect={handleSelectCharacter} />
    {savingUnavailable && <p role="status" className="saving-notice">Local saving is unavailable. Changes are kept for this visit only.</p>}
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
      {savingUnavailable && <p role="status" className="saving-notice">Local saving is unavailable. Changes are kept for this visit only.</p>}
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
            {workspace.section === 'echoes' && <button type="button" className="workspace-action" onClick={() => navigate({ type: 'open-scanner' })}>Import Build</button>}
          </div>
          {workspace.section === 'overview' && <section aria-label="Build overview" className="space-y-5">
            <div className="overview-grid">
              <div><span>Weapon</span><strong>{selectedWeaponId ? getWeapon(selectedWeaponId)?.name : 'No weapon selected'}</strong><p>{buildSettings.weapon ? `Rank ${buildSettings.weapon.rank}` : 'Choose a weapon in Weapon'}</p></div>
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
          {workspace.section === 'chain' && (currentCharacter.reference?.chain ? <ResonanceChain
          key={`chain-${selectedCharId}`}
          characterId={selectedCharId}
          characterName={currentCharacter.name}
          reference={currentCharacter.reference}
          level={getChainLevel(buildSettings, selectedCharId)}
          onChange={level => setBuildSettings(current => updateChainLevel(current, selectedCharId, level))}
        /> : <p className="rounded-lg border border-slate-700 p-5 text-sm text-slate-400">Resonance Chain data and artwork are unavailable for this character.</p>)}
          {workspace.section === 'weapon' && <WeaponSection
          selectedId={selectedWeaponId}
          rank={buildSettings.weapon?.rank ?? null}
          onRankChange={rank => {
            setBuildSettings(current => updateWeaponRank(current, rank));
            setWeaponNotice(`Weapon rank ${rank}. Scores are unchanged.`);
          }}
          weaponType={characterWeaponType(currentCharacter.weaponType)}
          notice={weaponNotice}
          onSelect={id => {
            const nextId = compatibleWeaponId(id, characterWeaponType(currentCharacter.weaponType));
            setBuildSettings(current => selectBuildWeapon(current, id, characterWeaponType(currentCharacter.weaponType)));
            setWeaponNotice(nextId ? 'Weapon selected. Scores are unchanged.' : 'Weapon selection cleared.');
          }}
        />}
          {workspace.section === 'echoes' && <>
            <div className="mb-5 flex flex-wrap items-center gap-3"><span className="text-sm text-slate-400">Echo score</span><strong className="text-2xl text-emerald-300">{totalScore.toFixed(2)}</strong><img src={gradeIconSrc} alt={tier.label} className="h-9 w-auto" /></div>
            {scanNotice.length > 0 && <div role="status" className="mb-4 rounded border border-indigo-500 p-3 text-sm"><p>Recognized fields applied — review your build</p><ul className="list-disc pl-5">{scanNotice.map(notice => <li key={notice}>{notice}</li>)}</ul><p>Unrecognized fields still need review.</p></div>}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 px-2">
              Equipped Echoes
            </h2>

            {echoes.map((echo, index) => {
              const echoData = echoDatabase.find((e) => e.id === echo.echoId);
              const isSelected = selectedIndex === index;
              return (
                <button
                  key={index}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedIndex(index)}
                  className={`flex items-center gap-4 p-3 rounded-lg border transition-all text-left
                    ${
                      isSelected
                        ? 'bg-indigo-900/40 border-indigo-500/50 shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                        : 'bg-slate-800/50 border-slate-700/50 hover:bg-slate-800'
                    }`}
                >
                  <div
                    className={`w-12 h-12 rounded flex items-center justify-center font-bold text-lg border
                    ${
                      echo.cost === 4
                        ? 'bg-amber-900/30 border-amber-500/50 text-amber-200'
                        : echo.cost === 3
                        ? 'bg-blue-900/30 border-blue-500/50 text-blue-200'
                        : 'bg-emerald-900/30 border-emerald-500/50 text-emerald-200'
                    }`}
                  >
                    {echo.cost}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p
                      className={`text-sm font-bold truncate ${
                        isSelected ? 'text-white' : 'text-slate-300'
                      }`}
                    >
                      {echoData?.name || 'Unknown Echo'}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{echo.mainStat}</p>
                  </div>
                </button>
              );
            })}

            <div className="mt-4 p-4 rounded-lg bg-slate-800/30 border border-slate-700/30">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">
                Active Sonata Sets
              </h3>
              <div className="flex flex-col gap-2">
                {activeSets.map((set) => {
                  const setData = sonataData.find((s) => s.id === set.setId);
                  return (
                    <div key={set.setId} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                      <span className="text-sm text-indigo-200">
                        {setData?.name || set.setId}
                      </span>
                      <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded ml-auto">
                        {set.pieces}-pc
                      </span>
                    </div>
                  );
                })}
                {activeSets.length === 0 && (
                  <span className="text-xs text-slate-500 italic">
                    No active set bonuses
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <EchoCard
              echo={echoes[selectedIndex]}
              index={selectedIndex}
              character={currentCharacter}
              onChange={handleEchoChange}
            />
          </div>
        </div>
          </>}
        </main>
      </div>

      {workspace.scanner && (
        <BuildScanner
          onComplete={handleBuildImported}
          onClose={() => navigate({ type: 'close-scanner' })}
        />
      )}
    </div>
  );
}

export default App;