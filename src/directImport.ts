import { charactersData } from './data';
import { echoDatabase } from './echoData';
import { baseCharacterId } from './characterIdentity';
import { isSelectableCharacterId } from './characterRoster';
import { characterWeaponType, compatibleWeaponId } from './weaponSelection';
import { hasUsableOfficialScan } from './officialBuildScan';
import type { OfficialBuildScan } from './officialBuildScan';
import type { BuildLibrary } from './buildStorage';
import { isAmount, isEchoStat, mainStatOptions } from './echoModel';
import { skillTracks } from './buildSettings';
import { validateWeaponObservation, isWeaponObservationCompatible } from './weaponProgression';
export interface ImportPlan { scan: OfficialBuildScan; attention: string[]; requiresIdentity: boolean; usable: boolean; }
/** Recognition already rejects low-confidence matches. Validate the remaining canonical fields independently. */
export function planDirectImport(input: OfficialBuildScan, library: BuildLibrary): ImportPlan {
  const scan: OfficialBuildScan = JSON.parse(JSON.stringify(input));
  const attention: string[] = [];
  const requiresIdentity = !isSelectableCharacterId(scan.characterId) || scan.characterCandidates.length !== 1 || scan.characterCandidates[0] !== scan.characterId;
  if (requiresIdentity) attention.push('Confirm the character/form.');
  const character = charactersData.find(row => row.id === baseCharacterId(scan.characterId ?? ''));
  if (scan.weaponId && !compatibleWeaponId(scan.weaponId, characterWeaponType(character?.weaponType ?? ''))) { delete scan.weaponId; delete scan.weaponRank; attention.push('Weapon compatibility needs review.'); }
  if (!scan.weaponId) { delete scan.observed.weaponLevel; delete scan.observed.weaponAscension; attention.push('Weapon unknown; existing selection kept.'); }
  if (scan.weaponRank !== undefined && (!Number.isInteger(scan.weaponRank) || scan.weaponRank < 1 || scan.weaponRank > 5)) delete scan.weaponRank;
  for (const key of ['characterLevel','weaponLevel','weaponAscension'] as const) { const value = scan.observed[key]; if (value !== undefined && (!Number.isInteger(value) || value < (key === 'weaponAscension' ? 0 : 1) || value > (key === 'weaponAscension' ? 6 : 90))) delete scan.observed[key]; }
  if (scan.weaponId) try { validateWeaponObservation(scan.weaponId, scan.observed); } catch { delete scan.observed.weaponAscension; attention.push('Weapon phase needs a supported checkpoint.'); }
  if (scan.weaponId && scan.observed.weaponLevel === undefined && scan.observed.weaponAscension !== undefined) {
    const previous = library.builds[scan.characterId ?? ''];
    if (previous?.weapon?.weaponId === scan.weaponId && !isWeaponObservationCompatible(scan.weaponId, { ...previous.observed, ...scan.observed })) {
      delete scan.observed.weaponAscension;
      attention.push('Detected phase conflicts with the retained weapon level; phase kept unchanged pending correction.');
    }
  }
  for (const track of skillTracks) { const value = scan.skills[track.id]; if (!Number.isInteger(value) || value! < 1 || value! > 10) { delete scan.skills[track.id]; attention.push(`${track.label} level unknown.`); } }
  if (scan.chainLevel === undefined) attention.push('Chain unchanged; active sequences were not recognized.');
  else if (!Number.isInteger(scan.chainLevel) || scan.chainLevel < 0 || scan.chainLevel > 6) delete scan.chainLevel;
  const seen = new Set<number>();
  scan.echoes = scan.echoes.filter(row => { if (!Number.isInteger(row.index) || row.index < 0 || row.index > 4 || seen.has(row.index)) return false; seen.add(row.index); return true; }).map(row => {
    const identity = echoDatabase.find(item => item.id === row.echoId);
    if (!identity || (row.cost !== undefined && row.cost !== identity.cost)) { row.skip = true; attention.push(`Echo slot ${row.index + 1}: confirm identity/cost.`); return row; }
    if (row.setId && !identity.sonataSets.includes(row.setId)) delete row.setId;
    const old = library.builds[scan.characterId ?? '']?.echoes[row.index];
    if (row.mainStat && (!isEchoStat(row.mainStat) || !mainStatOptions(identity.cost, old?.echoId === row.echoId ? old.mainStat : undefined).includes(row.mainStat))) { delete row.mainStat; delete row.mainStatValue; }
    if (!row.mainStat || !isAmount(row.mainStatValue)) delete row.mainStatValue;
    if (row.secondaryMainStat && (!['ATK','HP','DEF'].includes(row.secondaryMainStat.type) || !isAmount(row.secondaryMainStat.value))) delete row.secondaryMainStat;
    row.subStats = Array.from({length:5}, (_, i) => { const stat = row.subStats[i]; return stat && isEchoStat(stat.type) && isAmount(stat.value) ? stat : undefined; });
    if (!row.setId || !row.mainStat || row.mainStatValue === undefined || !row.secondaryMainStat || row.subStats.some(stat => !stat)) attention.push(`Echo slot ${row.index + 1}: some fields need correction.`);
    return row;
  });
  const missingSlots = Array.from({length:5}, (_, i) => i).filter(index => !seen.has(index));
  if (missingSlots.length) attention.push(`Echo slots ${missingSlots.map(index => index + 1).join(', ')} were not recognized; existing slots kept.`);
  if (scan.weaponId && scan.observed.weaponAscension === undefined) attention.push('Weapon phase unknown; a conflicting old phase will not be attached to a new level.');
  if (scan.weaponId && scan.weaponRank === undefined) attention.push('Weapon rank was not recognized; existing rank is kept, or stays unknown for a new weapon.');
  return {scan,attention,requiresIdentity,usable:hasUsableOfficialScan(scan)};
}
