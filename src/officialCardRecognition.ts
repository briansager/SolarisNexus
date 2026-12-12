import { artworkCorrelation, confidentImageMatch } from './scannerImageMath';
import Tesseract from 'tesseract.js';
import workerPath from 'tesseract.js/dist/worker.min.js?url';
import { echoDatabase } from './echoData';
import { sonataData } from './sonataData';
import { getEchoIcon, getSonataIcon } from './iconAssets';
import { loadScannerImage } from './scannerTemplates';
import { getCharacterSkillIcon, getNormalAttackIcon } from './characterReferenceAssets';
import { charactersData } from './data';
import { characterWeaponType } from './weaponSelection';
import { skillTracks, getTrackReference } from './buildSettings';
import type { SkillTrackId } from './buildSettings';
import { emptyOfficialScan, parseCardStat, readDisplayedLevel, resolveCharacterText, resolveWeaponText } from './officialBuildScan';
import type { OfficialBuildScan } from './officialBuildScan';
import { agreedWeaponLevel, parseWeaponLevelText, recognizeWeaponAscension, weaponCardRegions } from './weaponCardRecognition';
import { getElementIcon } from './characterAssets';
import { roverElementOrder } from './characterRoster';
import { chainCardRegion, recognizeChainIndicators } from './chainCardRecognition';

type Rect = { x: number; y: number; w: number; h: number };
interface Template { id: string; cost?: number; pixels: Uint8ClampedArray; }
const canvas = (width: number, height: number) => { const element = document.createElement('canvas'); element.width = width; element.height = height; return element; };
function crop(image: CanvasImageSource, width: number, height: number, rect: Rect, scale = 1): HTMLCanvasElement {
  const target = canvas(Math.max(1, Math.round(rect.w * width * scale)), Math.max(1, Math.round(rect.h * height * scale)));
  const context = target.getContext('2d'); if (!context) throw Error('Image preparation unavailable');
  context.drawImage(image, rect.x * width, rect.y * height, rect.w * width, rect.h * height, 0, 0, target.width, target.height);
  return target;
}
function pixels(image: HTMLCanvasElement): Uint8ClampedArray { const context = image.getContext('2d'); if (!context) throw Error('Image preparation unavailable'); return context.getImageData(0, 0, image.width, image.height).data; }
function size64(image: CanvasImageSource): Uint8ClampedArray { const target = canvas(64, 64); target.getContext('2d')!.drawImage(image, 0, 0, 64, 64); return pixels(target); }
function rankedArtwork(source: Uint8ClampedArray, templates: readonly Template[], cost?: number, threshold = .45, margin = .07): string | undefined {
  const scores = templates.filter(row => cost === undefined || row.cost === cost).map(row => ({ id: row.id, score: artworkCorrelation(source, row.pixels) })).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return confidentImageMatch(scores, threshold, margin);
}
function whiteGlyph(data: Uint8ClampedArray): Uint8Array {
  const ink = new Uint8ClampedArray(data.length);
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] > 100 && Math.min(data[i], data[i + 1], data[i + 2]) > 180 && Math.max(data[i], data[i + 1], data[i + 2]) - Math.min(data[i], data[i + 1], data[i + 2]) < 85) ink[i] = ink[i + 1] = ink[i + 2] = ink[i + 3] = 255;
  }
  return signature(ink, false);
}
function sonataTemplateGlyph(data: Uint8ClampedArray): Uint8Array {
  // Some official Sonata icons (e.g. Eternal Radiance, Windward Pilgrimage) have dark glyphs on a white disc.
  let brightInterior = 0, darkInterior = 0;
  for (let i = 0; i < data.length; i += 4) {
    const x = (i / 4) % 64 - 31.5, y = Math.floor(i / 4 / 64) - 31.5;
    if (x * x + y * y > 24 * 24 || data[i + 3] <= 100) continue;
    const minC = Math.min(data[i], data[i + 1], data[i + 2]);
    const maxC = Math.max(data[i], data[i + 1], data[i + 2]);
    if (minC > 200 && maxC - minC < 60) brightInterior++;
    else if (maxC < 75) darkInterior++;
  }
  if (brightInterior > darkInterior * 1.5 && darkInterior > 40) {
    const ink = new Uint8ClampedArray(data.length);
    for (let i = 0; i < data.length; i += 4) {
      const x = (i / 4) % 64 - 31.5, y = Math.floor(i / 4 / 64) - 31.5;
      if (x * x + y * y <= 24 * 24 && data[i + 3] > 100 && Math.max(data[i], data[i + 1], data[i + 2]) < 95) {
        ink[i] = ink[i + 1] = ink[i + 2] = ink[i + 3] = 255;
      }
    }
    return signature(ink, false);
  }
  return whiteGlyph(data);
}
function matchSonata(source: Uint8ClampedArray, templates: readonly Template[], allowedSetIds?: readonly string[]): string | undefined {
  if (allowedSetIds?.length === 1) return allowedSetIds[0];
  const pool = allowedSetIds?.length ? templates.filter(row => allowedSetIds.includes(row.id)) : templates;
  if (!pool.length) return undefined;
  const glyph = whiteGlyph(source);
  const scores = pool.map(row => ({ id: row.id, score: .8 * shapeSimilarity(glyph, sonataTemplateGlyph(row.pixels)) + .2 * Math.max(0, artworkCorrelation(source, row.pixels)) })).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return confidentImageMatch(scores, .55, .05) ?? rankedArtwork(source, pool, undefined, .6, .08);
}
/** Find the visible gold level badge without depending on the character name's width. */
function characterLevelBadge(image: HTMLImageElement): Rect | undefined {
  const area = { x: .08, y: .025, w: .35, h: .05 };
  const region = crop(image, image.width, image.height, area); const data = pixels(region);
  let left = region.width, right = -1, top = region.height, bottom = -1, count = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i] > 120 && data[i + 1] > 100 && data[i + 1] > data[i] * .7 && data[i + 2] < data[i] * .8) {
      const x = (i / 4) % region.width, y = Math.floor(i / 4 / region.width);
      left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y); count++;
    }
  }
  if (count < 50 || right - left < 12 || bottom - top < 5) return;
  return { x: area.x + (left - 5) / image.width, y: area.y + (top - 4) / image.height, w: (right - left + 11) / image.width, h: (bottom - top + 9) / image.height };
}
let templatePromise: Promise<{ echoes: Template[]; sets: Template[] }> | undefined;
function cardTemplates() {
  if (!templatePromise) templatePromise = (async () => {
    const prepare = async (id: string, url: string | undefined, cost?: number): Promise<Template | undefined> => {
      if (!url) return;
      try { const image = await loadScannerImage(url); const target = canvas(64, cost ? 61 : 64); target.getContext('2d')!.drawImage(image, 0, 0, 64, 64); return { id, cost, pixels: size64(target) }; } catch { return; }
    };
    const echoes = await Promise.all(echoDatabase.map(row => prepare(row.id, getEchoIcon(row.id), row.cost)));
    const sets = await Promise.all(sonataData.map(row => prepare(row.id, getSonataIcon(row.id))));
    return { echoes: echoes.filter((row): row is Template => !!row), sets: sets.filter((row): row is Template => !!row) };
  })();
  return templatePromise;
}
function signature(data: Uint8ClampedArray, target: boolean, clip = true): Uint8Array {
  const points: [number, number][] = [];
  for (let i = 0; i < data.length; i += 4) {
    const x = (i / 4) % 64, y = Math.floor(i / 4 / 64);
    if (target && clip && Math.abs(x - 31.5) + Math.abs(y - 31.5) > 42) continue;
    const ink = target ? data[i] - data[i + 2] > 35 && data[i + 1] - data[i + 2] > 20 && data[i] < 235 && data[i] > 75 : data[i + 3] > 100 && data[i] + data[i + 1] + data[i + 2] > 350;
    if (ink) points.push([(i / 4) % 64, Math.floor(i / 4 / 64)]);
  }
  const result = new Uint8Array(32 * 32); if (points.length < 15) return result;
  const xs = points.map(point => point[0]), ys = points.map(point => point[1]);
  const left = Math.min(...xs), top = Math.min(...ys), width = Math.max(...xs) - left + 1, height = Math.max(...ys) - top + 1;
  for (const [x, y] of points) result[Math.min(31, Math.floor((y - top) * 32 / height)) * 32 + Math.min(31, Math.floor((x - left) * 32 / width))] = 1;
  return result;
}
function shapeSimilarity(a: Uint8Array, b: Uint8Array): number { let same = 0, union = 0; for (let i = 0; i < a.length; i++) { if (a[i] && b[i]) same++; if (a[i] || b[i]) union++; } return union ? same / union : 0; }
// Pentagon positions verified by the supplied card's actual Sword, Shared Voyage,
// Liberation, Intro, and Forte artwork. Track assignment still requires matching that character's mapped icon.
const pentagon = [
  { x: .578, y: .103, levelY: .182 }, { x: .460, y: .248, levelY: .326 },
  { x: .6817, y: .248, levelY: .326 }, { x: .503, y: .480, levelY: .557 }, { x: .6396, y: .480, levelY: .557 },
] as const;
export interface RecognitionControl { trace?: (label: string, value: unknown) => void; active: () => boolean; worker: (worker: Tesseract.Worker) => void; progress: (stage: 'preparing' | 'recognizing' | 'parsing', percent: number) => void; }
export async function recognizeOfficialCard(image: HTMLImageElement, control: RecognitionControl): Promise<OfficialBuildScan> {
  const ratio = image.width / image.height;
  if (ratio < 1.65 || ratio > 1.9 || image.width < 800) throw Error('Use a complete official landscape Discord build card, at least 800 pixels wide.');
  const check = () => { if (!control.active()) throw Error('Scan cancelled'); };
  control.progress('preparing', 0);
  const result = emptyOfficialScan();
  let expired = false; let timer: ReturnType<typeof setTimeout> | undefined;
  const boot = Tesseract.createWorker('eng', 1, { workerPath, workerBlobURL: false }).then(next => {
    if (expired || !control.active()) { void next.terminate().catch(() => undefined); throw Error('Scan cancelled'); }
    control.worker(next); return next;
  });
  let worker: Tesseract.Worker;
  try { worker = await Promise.race([boot, new Promise<never>((_, reject) => { timer = setTimeout(() => { expired = true; reject(Error('Recognition tools could not load. Check your connection and try again.')); }, 45000); })]); }
  finally { if (timer !== undefined) clearTimeout(timer); }
  check();
  await worker.setParameters({ tessedit_pageseg_mode: Tesseract.PSM.SINGLE_BLOCK });
  let completed = 0;
  const text = async (rect: Rect, digits = false, gold = false): Promise<string> => {
    check();
    await worker.setParameters({ tessedit_char_whitelist: gold ? '134' : digits ? '0123456789LVlv./ ' : '', tessedit_pageseg_mode: gold ? Tesseract.PSM.SINGLE_WORD : Tesseract.PSM.SINGLE_BLOCK });
    const target = crop(image, image.width, image.height, rect, 4 * 1920 / image.width);
    const context = target.getContext('2d')!; const data = context.getImageData(0, 0, target.width, target.height);
    for (let i = 0; i < data.data.length; i += 4) { const grey = gold ? (data.data[i] - data.data[i + 2] > 30 && data.data[i + 1] - data.data[i + 2] > 15 && data.data[i] > 100 ? 0 : 255) : 255 - (.299 * data.data[i] + .587 * data.data[i + 1] + .114 * data.data[i + 2]); data.data[i] = data.data[i + 1] = data.data[i + 2] = grey; }
    context.putImageData(data, 0, 0);
    const padded = canvas(target.width + 40, target.height + 40); const paddedContext = padded.getContext('2d')!; paddedContext.fillStyle = '#ffffff'; paddedContext.fillRect(0, 0, padded.width, padded.height); paddedContext.drawImage(target, 20, 20);
    const read = await worker.recognize(padded, {}, { text: true }); check();
    completed++; control.progress('recognizing', Math.min(99, Math.round(completed / 51 * 100)));
    control.trace?.('ocr', { rect, text: read.data.text });
    return read.data.text;
  };
  // Deliberately exclude the player-name/UID band and QR region from OCR.
  result.characterCandidates = resolveCharacterText(await text({ x: 0, y: 0, w: .4, h: .076 }));
  if (result.characterCandidates.some(id => id.startsWith('rover-'))) {
    // Header glyphs are dark on a pale element disc; asset glyphs are white on color.
    const source = size64(crop(image, image.width, image.height, { x: .010, y: .025, w: .022, h: .040 }));
    const ink = new Uint8ClampedArray(source.length);
    for (let i = 0; i < source.length; i += 4) {
      const x = (i / 4) % 64 - 31.5, y = Math.floor(i / 4 / 64) - 31.5;
      if (x * x + y * y < 27 * 27 && .299 * source[i] + .587 * source[i + 1] + .114 * source[i + 2] < 105) ink[i] = ink[i + 1] = ink[i + 2] = ink[i + 3] = 255;
    }
    const matches = await Promise.all(roverElementOrder.map(async element => ({ id: element, score: shapeSimilarity(signature(ink, false), whiteGlyph(size64(await loadScannerImage(getElementIcon(element))))) })));
    const element = confidentImageMatch(matches, .45, .08);
    if (element) result.characterCandidates = result.characterCandidates.filter(id => id.endsWith(`-${element.toLowerCase()}`));
    control.trace?.('rover-element', { element, matches });
    result.notes.push('Rover gender is not confidently established from the available artwork templates. Confirm the exact gender/form; no gender is guessed.');
  }
  if (result.characterCandidates.length === 1) result.characterId = result.characterCandidates[0];
  result.observed.characterLevel = readDisplayedLevel(await text(characterLevelBadge(image) ?? { x: .163, y: .032, w: .045, h: .033 }, true));
  result.weaponId = resolveWeaponText(await text({ x: .831, y: .414, w: .151, h: .037 }));
  const levelCandidates: (number | undefined)[] = [];
  for (const variant of ['grayscale', 'threshold', 'value-only'] as const) {
    check();
    const target = crop(image, image.width, image.height, variant === 'value-only' ? weaponCardRegions.value : weaponCardRegions.level, 4 * 1920 / image.width);
    const context = target.getContext('2d')!, data = context.getImageData(0, 0, target.width, target.height);
    for (let i = 0; i < data.data.length; i += 4) {
      const grey = .299 * data.data[i] + .587 * data.data[i + 1] + .114 * data.data[i + 2];
      const value = variant === 'grayscale' ? 255 - grey : grey > 150 ? 0 : 255;
      data.data[i] = data.data[i + 1] = data.data[i + 2] = value;
    }
    context.putImageData(data, 0, 0);
    const padded = canvas(target.width + 40, target.height + 40), ctx = padded.getContext('2d')!;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, padded.width, padded.height); ctx.drawImage(target, 20, 20);
    await worker.setParameters({ tessedit_char_whitelist: '0123456789LVlv.OI| ', tessedit_pageseg_mode: Tesseract.PSM.SINGLE_LINE });
    const read = await worker.recognize(padded, {}, { text: true }); check();
    const value = parseWeaponLevelText(read.data.text, variant === 'value-only');
    levelCandidates.push(value); control.trace?.('weapon-level', { variant, text: read.data.text, value });
    completed++; control.progress('recognizing', Math.min(99, Math.round(completed / 51 * 100)));
  }
  result.observed.weaponLevel = agreedWeaponLevel(levelCandidates);
  if (result.observed.weaponLevel === undefined) result.notes.push('Weapon-level crop candidates were insufficient or disagreed; confirm the displayed weapon level.');
  else result.notes.push(`Detected weapon level ${result.observed.weaponLevel}; localized OCR preparations agree.`);
  const ascension = crop(image, image.width, image.height, weaponCardRegions.ascension, 1920 / image.width);
  result.observed.weaponAscension = recognizeWeaponAscension(pixels(ascension), ascension.width, ascension.height);
  result.notes.push(result.observed.weaponAscension === 6 ? 'Detected weapon phase 6 from six filled gold diamonds in the ascension region.' : 'Weapon phase is unknown: an empty, partial or unreadable indicator region is not treated as phase 0.');
  control.trace?.('ascension', { phase: result.observed.weaponAscension, evidence: result.observed.weaponAscension === 6 ? 'six filled diamonds' : 'missing, partial or uncertain; not inferred as zero' });
  check();
  const chainStrip = crop(image, image.width, image.height, chainCardRegion, 1920 / image.width);
  const chain = recognizeChainIndicators(pixels(chainStrip), chainStrip.width, chainStrip.height);
  result.chainLevel = chain.level;
  control.trace?.('resonance-chain', chain);
  result.notes.push(chain.level === undefined
    ? 'Resonance Chain unknown: all six interiors must be readable and form an active prefix followed by inactive nodes. Existing chain is kept.'
    : `Detected Resonance Chain S${chain.level} from six supported indicator interiors; gold frames are not counted as activation.`);
  const templates = await cardTemplates(); check();
  for (let index = 0; index < 5; index++) {
    const left = .0115 + index * .195, width = .19;
    const costText = await text({ x: left + .163, y: .623, w: .012, h: .028 }, true, true);
    const costNumber = Number(costText.replace(/\D/g, ''));
    const cost = costNumber === 1 || costNumber === 3 || costNumber === 4 ? costNumber : undefined;
    const art = size64(crop(image, image.width, image.height, { x: left, y: .603, w: .099, h: .167 }));
    const echoId = rankedArtwork(art, templates.echoes, cost);
    const matchedEcho = echoId ? echoDatabase.find(row => row.id === echoId) : undefined;
    const setImage = size64(crop(image, image.width, image.height, { x: left + .127, y: .614, w: .0265, h: .047 }));
    const setId = matchSonata(setImage, templates.sets, matchedEcho?.sonataSets);
    const primary = parseCardStat(await text({ x: left + width * .55, y: .668, w: width * .45, h: .09 }));
    const secondary = parseCardStat(await text({ x: left + .021, y: .779, w: width - .023, h: .03 }));
    const subStats = [];
    for (let row = 0; row < 5; row++) subStats.push(parseCardStat(await text({ x: left + .021, y: .8148 + row * .03125, w: width - .022, h: .0324 })));
    control.trace?.('echo-match', { index, cost, echoId, setId, scores: templates.echoes.filter(row => cost === undefined || row.cost === cost).map(row => ({ id: row.id, score: artworkCorrelation(art, row.pixels) })).sort((a, b) => b.score - a.score).slice(0, 3) });
    result.echoes.push({ index, cost, echoId, setId, mainStat: primary?.type, mainStatValue: primary?.value, secondaryMainStat: secondary && ['ATK', 'HP', 'DEF'].includes(secondary.type) ? { type: secondary.type as 'ATK' | 'HP' | 'DEF', value: secondary.value } : undefined, subStats });
  }
  const character = charactersData.find(row => row.id === result.characterId);
  if (character) {
    const icons = await Promise.all(skillTracks.map(async track => {
      const skill = getTrackReference(character.reference, track.id);
      const url = (skill ? getCharacterSkillIcon(character.id, skill.id) : undefined) ?? (track.id === 'basic-attack' ? getNormalAttackIcon(characterWeaponType(character.weaponType)) : undefined);
      if (!url) return;
      try { return { id: track.id, signature: signature(size64(await loadScannerImage(url)), false) }; } catch { return; }
    }));
    const used = new Set<SkillTrackId>();
    if (icons.filter(Boolean).length < skillTracks.length) result.notes.push('This character does not have a complete mapped skill-icon reference. Skill levels need manual review.');
    for (const position of icons.filter(Boolean).length === skillTracks.length ? pentagon : []) {
      const targetPixels = size64(crop(image, image.width, image.height, { x: position.x - .018, y: position.y - .033, w: .036, h: .066 }));
      const source = signature(targetPixels, true); const sourceUnclipped = signature(targetPixels, true, false);
      const matches = icons.filter((icon): icon is NonNullable<typeof icon> => !!icon).map(icon => ({ id: icon.id, score: Math.max(shapeSimilarity(source, icon.signature), shapeSimilarity(sourceUnclipped, icon.signature)) })).sort((a, b) => b.score - a.score);
      const value = readDisplayedLevel(await text({ x: position.x - .032, y: position.levelY - .018, w: .064, h: .035 }, true), 10);
      control.trace?.('skill-match', { position, value, matches });
      if (value !== undefined && matches[0]?.score > .3 && matches[0].score - (matches[1]?.score ?? 0) > .04 && !used.has(matches[0].id)) { result.skills[matches[0].id] = value; used.add(matches[0].id); }
    }
  }
  control.progress('parsing', 100); check();
  result.notes.push('Weapon rank is not displayed as a rank on this layout. An unchanged weapon keeps its rank; a new scanned weapon keeps rank unknown until you confirm it.');
  result.notes.push('Ascension is applied only when all six filled weapon-panel diamonds are established; empty or uncertain crops stay unknown, not phase 0.');
  if (!result.characterId) result.notes.push('Choose the character/form before applying.');
  return result;
}

