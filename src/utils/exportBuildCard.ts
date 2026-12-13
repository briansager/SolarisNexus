import { getCharacterIcon, getElementIcon } from '../characterAssets';
import { getCharacterSplash } from '../characterSplashAssets';
import { secondaryMainStat, statLabel, statValue } from '../echoModel';
import { echoDatabase } from '../echoData';
import { getEchoIcon, getScoreGradeIcon, getSonataIcon } from '../iconAssets';
import { getScoreTier, scoreEchoSubstats } from '../scoring';
import { sonataData } from '../sonataData';
import { getWeapon } from '../weaponData';
import { getWeaponIcon, getWeaponTypeIcon } from '../weaponAssets';
import { characterWeaponType } from '../weaponSelection';
import { skillTracks } from '../buildSettings';
import type { SkillLevels, UnlockedForteNodes } from '../buildSettings';
import type { BuildObservation, Character, Echo } from '../types';
import type { CharacterBuildScore } from './buildScoring';
import { getActiveForteStatBonuses } from './forteStats';

export type CardThemeMode = 'dark' | 'light';

export interface BuildCardExportData {
  characterId: string;
  character: Character;
  echoes: readonly Echo[];
  weaponId: string | null;
  weaponRank: number | null;
  observed?: BuildObservation;
  skillLevels: SkillLevels;
  chainLevel: number;
  unlockedForteNodes: UnlockedForteNodes;
  buildScore: CharacterBuildScore;
  theme?: CardThemeMode;
}

export interface ElementPalette {
  accent: string;
  bright: string;
  tint: string;
  glow: string;
  bgDarkTop?: string;
  bgDarkBottom?: string;
}

const ELEMENT_PALETTES: Readonly<Record<string, ElementPalette>> = {
  Fusion: { accent: '#f97316', bright: '#fdba74', tint: 'rgba(249, 115, 22, 0.16)', glow: 'rgba(249, 115, 22, 0.34)', bgDarkTop: '#1f120b', bgDarkBottom: '#0b0807' },
  Aero: { accent: '#2dd4bf', bright: '#99f6e4', tint: 'rgba(45, 212, 191, 0.16)', glow: 'rgba(45, 212, 191, 0.32)', bgDarkTop: '#0b1e20', bgDarkBottom: '#060c0f' },
  Glacio: { accent: '#38bdf8', bright: '#bae6fd', tint: 'rgba(56, 189, 248, 0.16)', glow: 'rgba(56, 189, 248, 0.34)', bgDarkTop: '#0b1829', bgDarkBottom: '#060a13' },
  Electro: { accent: '#c084fc', bright: '#e9d5ff', tint: 'rgba(192, 132, 252, 0.16)', glow: 'rgba(192, 132, 252, 0.34)', bgDarkTop: '#1a1029', bgDarkBottom: '#090712' },
  Spectro: { accent: '#facc15', bright: '#fef08a', tint: 'rgba(250, 204, 21, 0.16)', glow: 'rgba(250, 204, 21, 0.34)', bgDarkTop: '#201b0b', bgDarkBottom: '#0b0a06' },
  Havoc: { accent: '#f43f5e', bright: '#fda4af', tint: 'rgba(244, 63, 94, 0.16)', glow: 'rgba(244, 63, 94, 0.34)', bgDarkTop: '#240c16', bgDarkBottom: '#0c0609' },
};

/** Signature per-character showcase palettes (overrides generic element defaults for iconic color themes). */
const CHARACTER_PALETTES: Readonly<Record<string, ElementPalette>> = {
  augusta: { accent: '#f59e0b', bright: '#fde68a', tint: 'rgba(245, 158, 11, 0.18)', glow: 'rgba(217, 119, 6, 0.38)', bgDarkTop: '#2b1b0e', bgDarkBottom: '#110b06' },
  aemeath: { accent: '#f43f5e', bright: '#fecdd3', tint: 'rgba(244, 63, 94, 0.18)', glow: 'rgba(225, 29, 72, 0.38)', bgDarkTop: '#2a0f1a', bgDarkBottom: '#10070c' },
  shorekeeper: { accent: '#38bdf8', bright: '#e0f2fe', tint: 'rgba(56, 189, 248, 0.18)', glow: 'rgba(14, 165, 233, 0.36)', bgDarkTop: '#0c1d2e', bgDarkBottom: '#060c16' },
  camellya: { accent: '#e11d48', bright: '#fda4af', tint: 'rgba(225, 29, 72, 0.18)', glow: 'rgba(190, 18, 60, 0.36)', bgDarkTop: '#260d14', bgDarkBottom: '#0d0609' },
  cartethyia: { accent: '#14b8a6', bright: '#99f6e4', tint: 'rgba(20, 184, 166, 0.18)', glow: 'rgba(13, 148, 136, 0.36)', bgDarkTop: '#0a2224', bgDarkBottom: '#060e10' },
  jinhsi: { accent: '#eab308', bright: '#fef08a', tint: 'rgba(234, 179, 8, 0.18)', glow: 'rgba(202, 138, 4, 0.36)', bgDarkTop: '#241d0b', bgDarkBottom: '#0d0b06' },
  changli: { accent: '#ea580c', bright: '#fed7aa', tint: 'rgba(234, 88, 12, 0.18)', glow: 'rgba(194, 65, 12, 0.38)', bgDarkTop: '#29130a', bgDarkBottom: '#100805' },
  carlotta: { accent: '#38bdf8', bright: '#e0f2fe', tint: 'rgba(56, 189, 248, 0.18)', glow: 'rgba(2, 132, 199, 0.36)', bgDarkTop: '#0f1c2e', bgDarkBottom: '#070b14' },
  zani: { accent: '#f59e0b', bright: '#fef3c7', tint: 'rgba(245, 158, 11, 0.18)', glow: 'rgba(217, 119, 6, 0.36)', bgDarkTop: '#21180b', bgDarkBottom: '#0c0905' },
  phrolova: { accent: '#d946ef', bright: '#f5d0fe', tint: 'rgba(217, 70, 239, 0.18)', glow: 'rgba(192, 38, 211, 0.36)', bgDarkTop: '#220e29', bgDarkBottom: '#0d0611' },
  galbrena: { accent: '#ef4444', bright: '#fca5a5', tint: 'rgba(239, 68, 68, 0.18)', glow: 'rgba(220, 38, 38, 0.38)', bgDarkTop: '#290f0f', bgDarkBottom: '#100606' },
  hsin: { accent: '#a855f7', bright: '#e9d5ff', tint: 'rgba(168, 85, 247, 0.18)', glow: 'rgba(147, 51, 234, 0.36)', bgDarkTop: '#1b112b', bgDarkBottom: '#090612' },
};

const DEFAULT_PALETTE: ElementPalette = {
  accent: '#e6c572',
  bright: '#faebb8',
  tint: 'rgba(230, 197, 114, 0.15)',
  glow: 'rgba(230, 197, 114, 0.32)',
  bgDarkTop: '#0d1626',
  bgDarkBottom: '#070b13',
};

export function resolveBuildCardPalette(characterId: string, element: string): ElementPalette {
  const key = characterId.toLowerCase();
  return CHARACTER_PALETTES[key] ?? ELEMENT_PALETTES[element] ?? DEFAULT_PALETTE;
}

/** Computes Echo substat Crit Value (2 * Crit Rate + Crit DMG) across all equipped Echoes. */
export function computeEchoCritValue(echoes: readonly Echo[]): number {
  let cr = 0;
  let cd = 0;
  for (const echo of echoes) {
    if (!echo) continue;
    for (const sub of echo.subStats) {
      if (sub.type === 'Crit Rate' && Number.isFinite(sub.value)) cr += sub.value;
      else if (sub.type === 'Crit DMG' && Number.isFinite(sub.value)) cd += sub.value;
    }
  }
  return Math.round((2 * cr + cd) * 10) / 10;
}

/** Summarizes active Sonata sets (2pc / 3pc / 5pc) across equipped Echoes. */
export function summarizeActiveSonataSets(echoes: readonly Echo[]): { id: string; name: string; pieces: number }[] {
  const counts = new Map<string, number>();
  for (const echo of echoes) {
    if (echo?.setId) counts.set(echo.setId, (counts.get(echo.setId) ?? 0) + 1);
  }
  return [...counts.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([id, count]) => ({
      id,
      name: sonataData.find(row => row.id === id)?.name ?? id,
      pieces: count >= 5 ? 5 : count >= 3 ? 3 : 2,
    }));
}

const GRADE_COLORS: Readonly<Record<string, string>> = {
  SSS: '#facc15',
  SS: '#fcd34d',
  S: '#fde047',
  A: '#c084fc',
  B: '#60a5fa',
  Unavailable: '#94a3b8',
};

const SHORT_SUBSTAT: Readonly<Record<string, string>> = {
  'Basic Attack DMG Bonus': 'Basic DMG',
  'Heavy Attack DMG Bonus': 'Heavy DMG',
  'Resonance Skill DMG Bonus': 'Skill DMG',
  'Resonance Liberation DMG Bonus': 'Lib DMG',
  'Energy Regen': 'Energy Regen',
  'Crit Rate': 'Crit Rate',
  'Crit DMG': 'Crit DMG',
  'Healing Bonus': 'Healing Bonus',
};

const SHORT_TRACK: Readonly<Record<string, string>> = {
  'basic-attack': 'Normal',
  'resonance-skill': 'Skill',
  'forte-circuit': 'Forte',
  'resonance-liberation': 'Lib',
  'intro-skill': 'Intro',
};

export function detectActiveTheme(): CardThemeMode {
  if (typeof window === 'undefined' || typeof document === 'undefined') return 'dark';
  const root = document.documentElement;
  const dataTheme = root.getAttribute('data-theme');
  if (dataTheme === 'light' || dataTheme === 'dark') return dataTheme;
  if (root.classList.contains('light')) return 'light';
  if (root.classList.contains('dark')) return 'dark';
  const computedScheme = window.getComputedStyle(root).colorScheme;
  if (computedScheme === 'light') return 'light';
  return 'dark';
}

export function slugifyCharacterName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'resonator';
}

export interface BuildCardArtwork {
  readonly splashUrl: string | undefined;
  readonly portraitUrl: string;
  readonly hasSplash: boolean;
  readonly isFallbackSvg: boolean;
  readonly monogram: string;
}

/** Resolves the verified local splash artwork first, falling back to portrait/monogram when absent. */
export function resolveBuildCardArtwork(characterId: string, characterName: string): BuildCardArtwork {
  const splashUrl = getCharacterSplash(characterId);
  const portraitUrl = getCharacterIcon(characterId);
  const isFallbackSvg = portraitUrl.startsWith('data:image/svg+xml');
  const monogram = (characterName.trim().charAt(0) || '?').toUpperCase();
  return { splashUrl, portraitUrl, hasSplash: Boolean(splashUrl), isFallbackSvg, monogram };
}

function loadImageSafe(src: string | undefined): Promise<HTMLImageElement | null> {
  if (!src || typeof Image === 'undefined') return Promise.resolve(null);
  return new Promise(resolve => {
    const img = new Image();
    if (!src.startsWith('data:') && !src.startsWith('blob:')) {
      img.crossOrigin = 'anonymous';
    }
    let settled = false;
    const finish = (value: HTMLImageElement | null) => {
      if (settled) return;
      settled = true;
      resolve(value);
    };
    const timer = setTimeout(() => finish(null), 5000);
    img.onload = () => {
      clearTimeout(timer);
      finish(img.naturalWidth > 0 ? img : null);
    };
    img.onerror = () => {
      clearTimeout(timer);
      finish(null);
    };
    img.src = src;
  });
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function fillRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string | CanvasGradient,
  stroke?: string,
  lineWidth = 1,
) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function drawClippedImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
  fit: 'cover' | 'contain' = 'contain',
) {
  if (!img) return;
  ctx.save();
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.clip();
  const iw = img.naturalWidth || w;
  const ih = img.naturalHeight || h;
  const scale = fit === 'cover' ? Math.max(w / iw, h / ih) : Math.min(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

function truncateText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let out = text;
  while (out.length > 1 && ctx.measureText(`${out}…`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out}…`;
}

function computeAttributeDmgBonus(data: BuildCardExportData): number {
  const el = data.character.element;
  const targetMain = `${el} DMG Bonus`;
  let total = 0;

  for (const echo of data.echoes.slice(0, 5)) {
    if (!echo?.echoId && !echo?.subStats.length) continue;
    if (echo.mainStat === targetMain) {
      total += echo.mainStatValue ?? 30;
    }
  }

  for (const active of data.buildScore.pillars.sonata.activeSets) {
    const set = sonataData.find(s => s.id === active.setId);
    if (set?.twoPiece && new RegExp(`${el}\\s+DMG\\s*\\+10%`, 'i').test(set.twoPiece)) {
      total += 10;
    }
  }

  const forte = getActiveForteStatBonuses(data.character.reference, data.unlockedForteNodes);
  total += forte.elementDmgBonus[el as keyof typeof forte.elementDmgBonus] ?? 0;

  return Math.round(total * 10) / 10;
}

function estimateWeaponDisplayStats(weaponId: string | null, weaponLevel?: number) {
  if (!weaponId) return null;
  const weapon = getWeapon(weaponId);
  if (!weapon) return null;
  const checkpoints = weapon.reference?.checkpoints;
  let baseAtk = weapon.rarity === 5 ? 500 : weapon.rarity === 4 ? 412 : weapon.rarity === 3 ? 325 : 240;
  let secVal: number | null = null;
  if (checkpoints && checkpoints.length > 0) {
    const target = weaponLevel ?? 90;
    const match = [...checkpoints].reverse().find(cp => cp.level <= target) ?? checkpoints[checkpoints.length - 1];
    baseAtk = match.baseAtk;
    secVal = match.critRatePercent ?? match.critDmgPercent ?? null;
  }
  if (secVal === null) {
    const label = weapon.secondaryStat.suppliedLabel;
    const is5 = weapon.rarity === 5;
    const is4 = weapon.rarity === 4;
    if (label === 'Crit. Rate') secVal = is5 ? 24.3 : is4 ? 20.2 : 16;
    else if (label === 'Crit. DMG') secVal = is5 ? 48.6 : is4 ? 40.5 : 32;
    else if (label === 'Energy Regen') secVal = is5 ? 51.8 : is4 ? 51.8 : 32;
    else secVal = is5 ? 36.4 : is4 ? 30.4 : 24;
  }
  return {
    weapon,
    baseAtk,
    secondaryLabel: weapon.secondaryStat.suppliedLabel,
    secondaryValue: secVal,
  };
}

/** Renders a 1600×900 (2× HiDPI) Enka/WuWaFlex-style Build Showcase PNG canvas. */
export async function renderBuildCardCanvas(data: BuildCardExportData): Promise<HTMLCanvasElement> {
  const WIDTH = 1600;
  const HEIGHT = 900;
  const SCALE = 2;

  const canvas = document.createElement('canvas');
  canvas.width = WIDTH * SCALE;
  canvas.height = HEIGHT * SCALE;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is unavailable in this browser.');
  }
  ctx.scale(SCALE, SCALE);

  const theme = data.theme ?? detectActiveTheme();
  const isLight = theme === 'light';
  const palette = resolveBuildCardPalette(data.characterId, data.character.element);

  const colors = isLight
    ? {
        bgTop: '#f4f7fb',
        bgBottom: '#e5ecf5',
        panel: 'rgba(255, 255, 255, 0.9)',
        panelSub: 'rgba(241, 245, 249, 0.92)',
        border: 'rgba(15, 23, 42, 0.14)',
        borderStrong: 'rgba(15, 23, 42, 0.24)',
        text: '#0f172a',
        textSecondary: '#334155',
        muted: '#64748b',
        barTrack: 'rgba(15, 23, 42, 0.09)',
        badgeBg: 'rgba(15, 23, 42, 0.06)',
        accentText: palette.accent,
        emptyBg: 'rgba(241, 245, 249, 0.65)',
      }
    : {
        bgTop: palette.bgDarkTop ?? '#0d1626',
        bgBottom: palette.bgDarkBottom ?? '#070b13',
        panel: 'rgba(14, 20, 32, 0.86)',
        panelSub: 'rgba(8, 12, 22, 0.72)',
        border: 'rgba(214, 228, 242, 0.14)',
        borderStrong: 'rgba(214, 228, 242, 0.28)',
        text: '#f8fafc',
        textSecondary: '#cbd5e1',
        muted: '#94a3b8',
        barTrack: 'rgba(255, 255, 255, 0.09)',
        badgeBg: 'rgba(255, 255, 255, 0.06)',
        accentText: palette.bright,
        emptyBg: 'rgba(10, 16, 28, 0.45)',
      };

  const weaponType = characterWeaponType(data.character.weaponType);
  const buildGradeIconUrl = getScoreGradeIcon(data.buildScore.available ? data.buildScore.grade : 'Unavailable');

  const echoSlots = Array.from({ length: 5 }, (_, idx) => {
    const echo = data.echoes[idx];
    const equipped = Boolean(echo && (echo.echoId || echo.subStats.length > 0));
    if (!equipped || !echo) {
      return { index: idx, equipped: false as const };
    }
    const meta = echoDatabase.find(row => row.id === echo.echoId);
    const sonata = sonataData.find(row => row.id === echo.setId);
    const scored = scoreEchoSubstats(echo, data.character);
    const tier = scored.status === 'complete' ? getScoreTier(scored.score, scored.mainStat?.fit) : null;
    const gradeIconUrl = tier ? getScoreGradeIcon(tier.label) : undefined;
    return {
      index: idx,
      equipped: true as const,
      echo,
      name: meta?.name ?? 'Echo',
      sonataName: sonata?.name ?? '',
      scored,
      tier,
      echoIconUrl: echo.echoId ? getEchoIcon(echo.echoId) : undefined,
      sonataIconUrl: echo.setId ? getSonataIcon(echo.setId) : undefined,
      gradeIconUrl,
    };
  });

  const artwork = resolveBuildCardArtwork(data.characterId, data.character.name);

  // Preload all referenced images in parallel before painting
  const [
    splashImg,
    portraitImg,
    elementImg,
    weaponTypeImg,
    weaponImg,
    buildGradeImg,
    ...echoImagesFlat
  ] = await Promise.all([
    artwork.splashUrl ? loadImageSafe(artwork.splashUrl) : Promise.resolve(null),
    artwork.isFallbackSvg ? Promise.resolve(null) : loadImageSafe(artwork.portraitUrl),
    loadImageSafe(getElementIcon(data.character.element)),
    loadImageSafe(weaponType ? getWeaponTypeIcon(weaponType) : undefined),
    loadImageSafe(data.weaponId ? getWeaponIcon(data.weaponId) : undefined),
    loadImageSafe(buildGradeIconUrl),
    ...echoSlots.flatMap(slot =>
      slot.equipped
        ? [
            loadImageSafe(slot.echoIconUrl),
            loadImageSafe(slot.sonataIconUrl),
            loadImageSafe(slot.gradeIconUrl),
          ]
        : [Promise.resolve(null), Promise.resolve(null), Promise.resolve(null)],
    ),
  ]);

  const fontDisplay = '"Barlow Condensed", "Plus Jakarta Sans", system-ui, sans-serif';
  const fontBody = '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  const fontMono = '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';

  // 1. Background canvas gradient + atmospheric glow
  const bgGrad = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  bgGrad.addColorStop(0, colors.bgTop);
  bgGrad.addColorStop(1, colors.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const glowLeft = ctx.createRadialGradient(220, 180, 20, 220, 180, 480);
  glowLeft.addColorStop(0, isLight ? palette.tint : palette.glow);
  glowLeft.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glowLeft;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const glowRight = ctx.createRadialGradient(1360, 210, 20, 1360, 210, 460);
  glowRight.addColorStop(0, palette.tint);
  glowRight.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glowRight;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Subtle outer frame border
  fillRoundRect(ctx, 16, 16, WIDTH - 32, HEIGHT - 32, 22, 'rgba(0,0,0,0)', colors.border, 1.5);

  // =========================================================================
  // LEFT COLUMN: Character Identity + Equipped Weapon (x: 36, y: 36, w: 468, h: 486)
  // =========================================================================
  const leftX = 36;
  const topY = 36;
  const topH = 486;
  const leftW = 468;

  fillRoundRect(ctx, leftX, topY, leftW, topH, 18, colors.panel, colors.borderStrong, 1.2);

  // Full-bleed character splash art (primary) or portrait backdrop inside the left identity panel
  const heroArtImg = splashImg ?? portraitImg;
  if (heroArtImg) {
    ctx.save();
    roundRectPath(ctx, leftX + 1, topY + 1, leftW - 2, topH - 2, 17);
    ctx.clip();
    const isFullSplash = Boolean(splashImg);
    ctx.globalAlpha = isFullSplash ? (isLight ? 0.36 : 0.68) : (isLight ? 0.16 : 0.24);
    const artH = isFullSplash ? topH : Math.round(topH * 0.72);
    // Cover-crop biased slightly upward (22%) so character faces/upper bodies sit cleanly above the weapon card
    const imgRatio = heroArtImg.naturalWidth / heroArtImg.naturalHeight;
    const boxRatio = leftW / artH;
    let sx = 0, sy = 0, sw = heroArtImg.naturalWidth, sh = heroArtImg.naturalHeight;
    if (imgRatio > boxRatio) {
      sw = heroArtImg.naturalHeight * boxRatio;
      sx = (heroArtImg.naturalWidth - sw) / 2;
    } else {
      sh = heroArtImg.naturalWidth / boxRatio;
      sy = (heroArtImg.naturalHeight - sh) * (isFullSplash ? 0.22 : 0.5);
    }
    ctx.drawImage(heroArtImg, sx, sy, sw, sh, leftX, topY, leftW, artH);
    ctx.globalAlpha = 1;

    // Soft vertical + edge gradient blend into the character's palette for crisp text contrast
    const splashFade = ctx.createLinearGradient(leftX, topY, leftX, topY + topH);
    if (isLight) {
      splashFade.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
      splashFade.addColorStop(0.45, 'rgba(255, 255, 255, 0.72)');
      splashFade.addColorStop(0.75, 'rgba(255, 255, 255, 0.93)');
      splashFade.addColorStop(1, 'rgba(255, 255, 255, 0.98)');
    } else {
      splashFade.addColorStop(0, 'rgba(10, 14, 24, 0.28)');
      splashFade.addColorStop(0.45, 'rgba(10, 14, 24, 0.56)');
      splashFade.addColorStop(0.74, 'rgba(10, 14, 24, 0.88)');
      splashFade.addColorStop(1, 'rgba(10, 14, 24, 0.96)');
    }
    ctx.fillStyle = splashFade;
    ctx.fillRect(leftX, topY, leftW, topH);

    // Subtle character-palette atmospheric rim tint along top-left
    const rimGrad = ctx.createRadialGradient(leftX + 90, topY + 70, 10, leftX + 90, topY + 70, 260);
    rimGrad.addColorStop(0, palette.tint);
    rimGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rimGrad;
    ctx.fillRect(leftX, topY, leftW, topH);
    ctx.restore();
  }

  // Portrait frame
  const portraitSize = 152;
  const portraitX = leftX + 20;
  const portraitY = topY + 20;
  const rarityColor = data.character.rarity >= 5 ? '#e6c572' : '#b98df0';
  fillRoundRect(ctx, portraitX, portraitY, portraitSize, portraitSize, 16, colors.panelSub, rarityColor, 2.5);
  if (portraitImg) {
    drawClippedImage(ctx, portraitImg, portraitX + 3, portraitY + 3, portraitSize - 6, portraitSize - 6, 13, 'cover');
  } else {
    ctx.save();
    ctx.fillStyle = colors.muted;
    ctx.font = `800 58px ${fontDisplay}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(artwork.monogram, portraitX + portraitSize / 2, portraitY + portraitSize / 2 + 2);
    ctx.restore();
  }

  // Character name & badges beside portrait
  const infoX = portraitX + portraitSize + 18;
  const infoW = leftX + leftW - infoX - 18;

  ctx.fillStyle = colors.accentText;
  ctx.font = `700 12px ${fontMono}`;
  ctx.fillText('RESONATOR PROFILE', infoX, portraitY + 14);

  ctx.fillStyle = colors.text;
  ctx.font = `800 32px ${fontDisplay}`;
  ctx.fillText(truncateText(ctx, data.character.name, infoW), infoX, portraitY + 48);

  // Rarity stars
  ctx.fillStyle = rarityColor;
  ctx.font = `700 15px ${fontBody}`;
  ctx.fillText('★'.repeat(data.character.rarity), infoX, portraitY + 72);

  // Element + Weapon Type row
  let curX = infoX;
  const attrY = portraitY + 84;
  if (elementImg) {
    drawClippedImage(ctx, elementImg, curX, attrY, 20, 20, 4, 'contain');
    curX += 24;
  }
  ctx.fillStyle = colors.textSecondary;
  ctx.font = `600 13px ${fontBody}`;
  ctx.fillText(data.character.element, curX, attrY + 15);
  curX += ctx.measureText(data.character.element).width + 12;

  if (weaponTypeImg) {
    drawClippedImage(ctx, weaponTypeImg, curX, attrY, 20, 20, 4, 'contain');
    curX += 24;
  }
  ctx.fillText(data.character.weaponType, curX, attrY + 15);

  // Level & Chain badges
  const levelLabel = data.observed?.characterLevel ? `Lv. ${data.observed.characterLevel}` : 'Lv. 90 (est.)';
  const chainLabel = `Chain S${data.chainLevel}`;
  const badgeY = portraitY + 116;
  fillRoundRect(ctx, infoX, badgeY, 108, 28, 8, palette.tint, palette.accent, 1);
  ctx.fillStyle = colors.text;
  ctx.font = `700 13px ${fontMono}`;
  ctx.fillText(levelLabel, infoX + 10, badgeY + 19);

  fillRoundRect(ctx, infoX + 116, badgeY, 84, 28, 8, colors.badgeBg, colors.borderStrong, 1);
  ctx.fillStyle = colors.textSecondary;
  ctx.fillText(chainLabel, infoX + 126, badgeY + 19);

  // Combat Role badges
  const roles = (data.character.reference?.roles ?? []).slice(0, 4);
  const rolesY = portraitY + portraitSize + 18;
  ctx.fillStyle = colors.muted;
  ctx.font = `700 11px ${fontMono}`;
  ctx.fillText('COMBAT ROLES', leftX + 20, rolesY);

  let roleX = leftX + 20;
  let roleRowY = rolesY + 10;
  const maxRoleRight = leftX + leftW - 20;
  ctx.font = `600 12px ${fontBody}`;
  if (roles.length === 0) {
    ctx.fillStyle = colors.muted;
    ctx.fillText('Standard Resonator', roleX, roleRowY + 18);
    roleRowY += 32;
  } else {
    for (const role of roles) {
      const label = truncateText(ctx, role, 200);
      const pillW = ctx.measureText(label).width + 20;
      if (roleX + pillW > maxRoleRight && roleX > leftX + 20) {
        roleX = leftX + 20;
        roleRowY += 30;
      }
      fillRoundRect(ctx, roleX, roleRowY, pillW, 24, 7, colors.badgeBg, colors.border, 1);
      ctx.fillStyle = colors.textSecondary;
      ctx.fillText(label, roleX + 10, roleRowY + 16);
      roleX += pillW + 8;
    }
  }

  // Equipped Weapon Sub-card
  const weaponCardY = topY + topH - 166;
  const weaponCardH = 146;
  fillRoundRect(ctx, leftX + 20, weaponCardY, leftW - 40, weaponCardH, 14, colors.panelSub, colors.border, 1);

  ctx.fillStyle = colors.muted;
  ctx.font = `700 11px ${fontMono}`;
  ctx.fillText('EQUIPPED WEAPON', leftX + 34, weaponCardY + 22);

  const wInfo = estimateWeaponDisplayStats(data.weaponId, data.observed?.weaponLevel);
  if (wInfo) {
    const wBoxX = leftX + 34;
    const wBoxY = weaponCardY + 34;
    const wRarityColor = wInfo.weapon.rarity >= 5 ? '#e6c572' : wInfo.weapon.rarity === 4 ? '#b98df0' : '#60a5fa';
    fillRoundRect(ctx, wBoxX, wBoxY, 92, 92, 12, colors.badgeBg, wRarityColor, 1.8);
    drawClippedImage(ctx, weaponImg, wBoxX + 4, wBoxY + 4, 84, 84, 8, 'contain');

    const wTextX = wBoxX + 108;
    const wTextW = leftX + leftW - 34 - wTextX;
    ctx.fillStyle = colors.text;
    ctx.font = `700 18px ${fontBody}`;
    ctx.fillText(truncateText(ctx, wInfo.weapon.name, wTextW), wTextX, wBoxY + 22);

    ctx.fillStyle = wRarityColor;
    ctx.font = `700 12px ${fontMono}`;
    const wLvl = data.observed?.weaponLevel ? `Lv. ${data.observed.weaponLevel}` : 'Lv. 90';
    const wRank = data.weaponRank ? `R${data.weaponRank}` : 'R1';
    ctx.fillText(`${'★'.repeat(wInfo.weapon.rarity)}  ·  ${wLvl}  ·  ${wRank}`, wTextX, wBoxY + 44);

    // Weapon Main & Substat pills
    fillRoundRect(ctx, wTextX, wBoxY + 56, 118, 30, 7, colors.badgeBg, colors.border, 1);
    ctx.fillStyle = colors.muted;
    ctx.font = `600 10px ${fontMono}`;
    ctx.fillText('BASE ATK', wTextX + 8, wBoxY + 68);
    ctx.fillStyle = colors.text;
    ctx.font = `700 13px ${fontMono}`;
    ctx.fillText(`${Math.round(wInfo.baseAtk)}`, wTextX + 8, wBoxY + 82);

    const secBoxX = wTextX + 126;
    const secBoxW = Math.max(120, wTextW - 126);
    fillRoundRect(ctx, secBoxX, wBoxY + 56, secBoxW, 30, 7, colors.badgeBg, colors.border, 1);
    ctx.fillStyle = colors.muted;
    ctx.font = `600 10px ${fontMono}`;
    ctx.fillText(truncateText(ctx, wInfo.secondaryLabel.toUpperCase(), secBoxW - 14), secBoxX + 8, wBoxY + 68);
    ctx.fillStyle = colors.accentText;
    ctx.font = `700 13px ${fontMono}`;
    ctx.fillText(`${wInfo.secondaryValue.toFixed(1)}%`, secBoxX + 8, wBoxY + 82);
  } else {
    ctx.fillStyle = colors.muted;
    ctx.font = `600 15px ${fontBody}`;
    ctx.fillText('No weapon equipped', leftX + 34, weaponCardY + 82);
  }

  // =========================================================================
  // CENTER COLUMN: Computed Stats + Forte Skills & Stat Nodes (x: 524, w: 542)
  // =========================================================================
  const midX = 524;
  const midW = 542;
  fillRoundRect(ctx, midX, topY, midW, topH, 18, colors.panel, colors.borderStrong, 1.2);

  ctx.fillStyle = colors.accentText;
  ctx.font = `700 12px ${fontMono}`;
  ctx.fillText(
    data.buildScore.pillars.stats.estimated ? 'COMPUTED COMBAT STATS (ESTIMATED)' : 'FINAL COMBAT STATS',
    midX + 22,
    topY + 28,
  );

  const actual = data.buildScore.pillars.stats.actual;
  const attrBonus = computeAttributeDmgBonus(data);
  const echoCv = computeEchoCritValue(data.echoes);
  const activeSonatas = summarizeActiveSonataSets(data.echoes);

  // Active Sonata Set pills along top-right of Center Column
  if (activeSonatas.length > 0) {
    ctx.font = `700 10px ${fontMono}`;
    let pillRight = midX + midW - 22;
    for (const set of activeSonatas.slice(0, 2).reverse()) {
      const label = `${set.pieces}pc ${truncateText(ctx, set.name, 118)}`;
      const pillW = Math.ceil(ctx.measureText(label).width) + 16;
      pillRight -= pillW;
      fillRoundRect(ctx, pillRight, topY + 12, pillW, 22, 999, palette.tint, palette.accent, 1);
      ctx.fillStyle = colors.accentText;
      ctx.fillText(label, pillRight + 8, topY + 26);
      pillRight -= 6;
    }
  }

  const statRows: { label: string; value: string; accent?: boolean }[] = [
    { label: 'HP', value: `${Math.round(actual.hp ?? 0).toLocaleString()}` },
    { label: 'ATK', value: `${Math.round(actual.atk ?? 0).toLocaleString()}` },
    { label: 'DEF', value: `${Math.round(actual.def ?? 0).toLocaleString()}` },
    { label: 'Crit Rate', value: `${(actual.critRate ?? 5).toFixed(1)}%`, accent: true },
    { label: 'Crit DMG', value: `${(actual.critDmg ?? 150).toFixed(1)}%`, accent: true },
    { label: 'Energy Regen', value: `${(actual.energyRegen ?? 100).toFixed(1)}%`, accent: true },
    { label: `${data.character.element} DMG`, value: `${attrBonus.toFixed(1)}%`, accent: attrBonus > 0 },
    { label: 'Echo CV', value: `${echoCv.toFixed(1)}`, accent: echoCv > 0 },
  ];

  const statColW = (midW - 56) / 2;
  const statRowH = 44;
  statRows.forEach((row, idx) => {
    const col = idx % 2;
    const r = Math.floor(idx / 2);
    const sx = midX + 22 + col * (statColW + 12);
    const sy = topY + 42 + r * (statRowH + 8);
    const w = idx === statRows.length - 1 && statRows.length % 2 === 1 ? midW - 44 : statColW;
    fillRoundRect(ctx, sx, sy, w, statRowH, 10, colors.panelSub, colors.border, 1);
    ctx.fillStyle = colors.textSecondary;
    ctx.font = `600 13px ${fontBody}`;
    ctx.fillText(row.label, sx + 14, sy + 27);
    ctx.fillStyle = row.accent ? colors.accentText : colors.text;
    ctx.font = `700 16px ${fontMono}`;
    const valW = ctx.measureText(row.value).width;
    ctx.fillText(row.value, sx + w - valW - 14, sy + 27);
  });

  // Forte Skill Levels + Active Stat-Bonus Nodes section
  const forteY = topY + 266;
  const forteBonuses = getActiveForteStatBonuses(data.character.reference, data.unlockedForteNodes);

  ctx.fillStyle = colors.muted;
  ctx.font = `700 11px ${fontMono}`;
  ctx.fillText('FORTE LEVELS & STAT NODES', midX + 22, forteY);

  const activeNodeText =
    forteBonuses.totalNodeCount > 0
      ? `Stat Nodes: ${forteBonuses.activeNodeCount}/${forteBonuses.totalNodeCount} active`
      : 'Stat Nodes: —';
  ctx.fillStyle = forteBonuses.activeNodeCount > 0 ? colors.accentText : colors.muted;
  ctx.font = `700 11px ${fontMono}`;
  const activeW = ctx.measureText(activeNodeText).width;
  ctx.fillText(activeNodeText, midX + midW - 22 - activeW, forteY);

  const trackBoxW = (midW - 44 - 32) / 5;
  skillTracks.forEach((track, idx) => {
    const tx = midX + 22 + idx * (trackBoxW + 8);
    const ty = forteY + 12;
    const level = data.skillLevels[track.id] ?? 1;
    const maxed = level >= 10;
    fillRoundRect(
      ctx,
      tx,
      ty,
      trackBoxW,
      70,
      10,
      colors.panelSub,
      maxed ? '#e6c572' : colors.border,
      maxed ? 1.5 : 1,
    );
    ctx.fillStyle = colors.muted;
    ctx.font = `600 11px ${fontBody}`;
    const shortName = SHORT_TRACK[track.id] ?? track.label;
    const nameW = ctx.measureText(shortName).width;
    ctx.fillText(shortName, tx + (trackBoxW - nameW) / 2, ty + 22);

    ctx.fillStyle = maxed ? '#e6c572' : colors.text;
    ctx.font = `800 20px ${fontMono}`;
    const lvlStr = `${level}`;
    const lvlW = ctx.measureText(lvlStr).width;
    ctx.fillText(lvlStr, tx + (trackBoxW - lvlW) / 2, ty + 48);

    // Mini level progress bar
    fillRoundRect(ctx, tx + 10, ty + 56, trackBoxW - 20, 4, 2, colors.barTrack);
    fillRoundRect(
      ctx,
      tx + 10,
      ty + 56,
      ((trackBoxW - 20) * Math.min(10, Math.max(1, level))) / 10,
      4,
      2,
      maxed ? '#e6c572' : palette.accent,
    );
  });

  // Active Sonata Set Bonuses panel inside bottom of Center Column
  const sonataBoxY = forteY + 98;
  const sonataBoxH = topY + topH - sonataBoxY - 18;
  fillRoundRect(ctx, midX + 22, sonataBoxY, midW - 44, sonataBoxH, 12, colors.panelSub, colors.border, 1);

  ctx.fillStyle = colors.muted;
  ctx.font = `700 11px ${fontMono}`;
  ctx.fillText('ACTIVE SONATA SETS', midX + 36, sonataBoxY + 22);

  const activeSets = data.buildScore.pillars.sonata.activeSets;
  if (activeSets.length === 0) {
    ctx.fillStyle = colors.muted;
    ctx.font = `600 13px ${fontBody}`;
    ctx.fillText('No active Sonata Set bonus', midX + 36, sonataBoxY + 52);
  } else {
    let sx = midX + 36;
    const sy = sonataBoxY + 36;
    ctx.font = `700 13px ${fontBody}`;
    for (const set of activeSets.slice(0, 2)) {
      const label = `${set.name} · ${set.pieces}-pc`;
      const bw = Math.min(midW - 76, ctx.measureText(label).width + 24);
      fillRoundRect(ctx, sx, sy, bw, 32, 8, palette.tint, palette.accent, 1);
      ctx.fillStyle = colors.text;
      ctx.fillText(truncateText(ctx, label, bw - 18), sx + 12, sy + 21);
      sx += bw + 10;
    }
  }

  // =========================================================================
  // RIGHT COLUMN: 4-Pillar Character Build Score (x: 1086, w: 478)
  // =========================================================================
  const rightX = 1086;
  const rightW = 478;
  fillRoundRect(ctx, rightX, topY, rightW, topH, 18, colors.panel, palette.accent, 1.5);

  ctx.fillStyle = colors.accentText;
  ctx.font = `700 12px ${fontMono}`;
  ctx.fillText('CHARACTER BUILD SCORE', rightX + 22, topY + 28);

  // Grade Icon + Score Headline
  const gradeBoxY = topY + 42;
  if (buildGradeImg) {
    drawClippedImage(ctx, buildGradeImg, rightX + 22, gradeBoxY, 72, 72, 10, 'contain');
  } else {
    fillRoundRect(ctx, rightX + 22, gradeBoxY, 72, 72, 14, colors.badgeBg, palette.accent, 1.5);
    ctx.fillStyle = GRADE_COLORS[data.buildScore.grade] ?? colors.text;
    ctx.font = `800 28px ${fontDisplay}`;
    ctx.fillText(data.buildScore.grade, rightX + 36, gradeBoxY + 46);
  }

  const scoreNumX = rightX + 108;
  ctx.fillStyle = colors.text;
  ctx.font = `800 44px ${fontMono}`;
  const scoreText = data.buildScore.available ? data.buildScore.totalScore.toFixed(1) : '—';
  ctx.fillText(scoreText, scoreNumX, gradeBoxY + 46);
  const scoreTextW = ctx.measureText(scoreText).width;
  ctx.fillStyle = colors.muted;
  ctx.font = `600 16px ${fontMono}`;
  ctx.fillText('/ 100', scoreNumX + scoreTextW + 8, gradeBoxY + 44);

  const gradeColor = GRADE_COLORS[data.buildScore.grade] ?? colors.accentText;
  ctx.fillStyle = gradeColor;
  ctx.font = `800 16px ${fontDisplay}`;
  ctx.fillText(
    data.buildScore.available ? `GRADE ${data.buildScore.grade}` : 'UNAVAILABLE',
    scoreNumX,
    gradeBoxY + 68,
  );

  // 4 Pillar Breakdown Bars
  const { pillars } = data.buildScore;
  const pillarRows = [
    {
      label: 'Equipped Echoes',
      weight: '50%',
      score: pillars.echoes.score,
      meta: `${pillars.echoes.equippedCount}/5 Echoes · Cost ${pillars.echoes.totalCost}/12`,
    },
    {
      label: 'Endgame Stat Thresholds',
      weight: '25%',
      score: pillars.stats.score,
      meta: pillars.stats.items.map(i => `${i.label} ${Math.round(i.actual)}${i.unit}`).join(' · '),
    },
    {
      label: 'Sonata Set Bonus',
      weight: '15%',
      score: pillars.sonata.score,
      meta: `${pillars.sonata.label} — ${pillars.sonata.recommendedSets}`,
    },
    {
      label: 'Weapon Match',
      weight: '10%',
      score: pillars.weapon.score,
      meta: `${pillars.weapon.label}${pillars.weapon.weaponName ? ` · ${pillars.weapon.weaponName}` : ''}`,
    },
  ];

  let py = gradeBoxY + 90;
  for (const row of pillarRows) {
    fillRoundRect(ctx, rightX + 22, py, rightW - 44, 64, 10, colors.panelSub, colors.border, 1);
    ctx.fillStyle = colors.text;
    ctx.font = `700 13px ${fontBody}`;
    ctx.fillText(`${row.label}`, rightX + 34, py + 22);

    ctx.fillStyle = colors.muted;
    ctx.font = `600 11px ${fontMono}`;
    const wTag = row.weight;
    const lblW = ctx.measureText(`${row.label}`).width;
    ctx.fillText(wTag, rightX + 42 + lblW, py + 22);

    ctx.fillStyle = colors.accentText;
    ctx.font = `700 15px ${fontMono}`;
    const valStr = row.score.toFixed(1);
    const valW = ctx.measureText(valStr).width;
    ctx.fillText(valStr, rightX + rightW - 34 - valW, py + 22);

    // Bar
    const barW = rightW - 68;
    fillRoundRect(ctx, rightX + 34, py + 31, barW, 6, 3, colors.barTrack);
    fillRoundRect(
      ctx,
      rightX + 34,
      py + 31,
      (barW * Math.min(100, Math.max(0, row.score))) / 100,
      6,
      3,
      palette.accent,
    );

    ctx.fillStyle = colors.muted;
    ctx.font = `500 11px ${fontBody}`;
    ctx.fillText(truncateText(ctx, row.meta, barW), rightX + 34, py + 53);
    py += 72;
  }

  // Compact bottleneck summary at bottom of right column
  const bnY = py + 2;
  const bnH = topY + topH - bnY - 16;
  if (bnH >= 40) {
    const hasBottlenecks = data.buildScore.bottlenecks.length > 0;
    fillRoundRect(
      ctx,
      rightX + 22,
      bnY,
      rightW - 44,
      bnH,
      10,
      hasBottlenecks ? 'rgba(251, 191, 36, 0.10)' : 'rgba(52, 211, 153, 0.10)',
      hasBottlenecks ? 'rgba(251, 191, 36, 0.36)' : 'rgba(52, 211, 153, 0.36)',
      1,
    );
    ctx.fillStyle = hasBottlenecks ? '#fbbf24' : '#34d399';
    ctx.font = `700 11px ${fontMono}`;
    ctx.fillText(
      hasBottlenecks
        ? `BOTTLENECK: ${truncateText(ctx, data.buildScore.bottlenecks[0], rightW - 148)}`
        : 'ALL ENDGAME BENCHMARKS MET',
      rightX + 34,
      bnY + bnH / 2 + 4,
    );
  }

  // =========================================================================
  // BOTTOM STRIP: 5 Equipped Echoes Grid (y: 540, h: 314)
  // =========================================================================
  const echoStripY = 540;
  const echoStripH = 314;
  const echoGap = 16;
  const echoW = (WIDTH - 72 - echoGap * 4) / 5; // 292.8px

  echoSlots.forEach((slot, idx) => {
    const ex = 36 + idx * (echoW + echoGap);
    const ey = echoStripY;
    const echoImg = echoImagesFlat[idx * 3];
    const sonataImg = echoImagesFlat[idx * 3 + 1];
    const gradeImg = echoImagesFlat[idx * 3 + 2];

    if (!slot.equipped) {
      fillRoundRect(ctx, ex, ey, echoW, echoStripH, 16, colors.emptyBg, colors.border, 1.2);
      ctx.fillStyle = colors.muted;
      ctx.font = `700 11px ${fontMono}`;
      ctx.fillText(`SLOT ${idx + 1}`, ex + 16, ey + 26);
      ctx.font = `700 16px ${fontBody}`;
      const emptyLabel = 'Empty Slot';
      const emptyW = ctx.measureText(emptyLabel).width;
      ctx.fillText(emptyLabel, ex + (echoW - emptyW) / 2, ey + echoStripH / 2 + 6);
      return;
    }

    fillRoundRect(ctx, ex, ey, echoW, echoStripH, 16, colors.panel, colors.borderStrong, 1.2);

    // Top row: Echo icon + Name + Cost/Sonata + Score/Grade icon
    fillRoundRect(ctx, ex + 14, ey + 14, 54, 54, 12, colors.panelSub, colors.border, 1);
    drawClippedImage(ctx, echoImg, ex + 17, ey + 17, 48, 48, 9, 'contain');

    // Cost pill on bottom-left of echo icon
    fillRoundRect(ctx, ex + 12, ey + 52, 24, 18, 5, palette.accent);
    ctx.fillStyle = '#090d16';
    ctx.font = `800 11px ${fontMono}`;
    ctx.fillText(`${slot.echo.cost}`, ex + 20, ey + 65);

    // Sonata icon next to cost
    if (sonataImg) {
      fillRoundRect(ctx, ex + 46, ey + 50, 22, 22, 11, colors.panel, colors.borderStrong, 1);
      drawClippedImage(ctx, sonataImg, ex + 49, ey + 53, 16, 16, 8, 'contain');
    }

    // Echo Name
    const nameX = ex + 78;
    const scoreBlockW = 68;
    const nameMaxW = echoW - 78 - scoreBlockW - 12;
    ctx.fillStyle = colors.text;
    ctx.font = `700 14px ${fontBody}`;
    ctx.fillText(truncateText(ctx, slot.name, nameMaxW), nameX, ey + 30);

    // Fit badge under Echo name
    const fit = slot.scored.mainStat?.fit ?? 'unknown';
    const fitLabel = slot.scored.mainStat?.label ?? 'Main';
    const fitColor = fit === 'optimal' ? '#34d399' : fit === 'acceptable' ? '#facc15' : fit === 'mismatch' ? '#fb7185' : colors.muted;
    ctx.fillStyle = fitColor;
    ctx.font = `700 11px ${fontMono}`;
    ctx.fillText(fitLabel.toUpperCase(), nameX, ey + 48);

    // Score & Grade Icon (top-right)
    const rightEdge = ex + echoW - 14;
    if (gradeImg) {
      drawClippedImage(ctx, gradeImg, rightEdge - 32, ey + 12, 32, 32, 4, 'contain');
    } else if (slot.tier) {
      ctx.fillStyle = GRADE_COLORS[slot.tier.label] ?? colors.accentText;
      ctx.font = `800 15px ${fontDisplay}`;
      const gw = ctx.measureText(slot.tier.label).width;
      ctx.fillText(slot.tier.label, rightEdge - gw, ey + 32);
    }
    const echoScoreStr = slot.scored.score !== null ? `${slot.scored.score.toFixed(1)}` : '—';
    ctx.fillStyle = colors.accentText;
    ctx.font = `700 13px ${fontMono}`;
    const esw = ctx.measureText(echoScoreStr).width;
    ctx.fillText(echoScoreStr, rightEdge - esw, ey + 58);

    // Main Stat box
    const mainY = ey + 78;
    fillRoundRect(ctx, ex + 14, mainY, echoW - 28, 46, 10, colors.panelSub, colors.border, 1);
    ctx.fillStyle = colors.text;
    ctx.font = `700 12px ${fontBody}`;
    const mainLabelText = statLabel(slot.echo.mainStat);
    ctx.fillText(truncateText(ctx, mainLabelText, echoW - 110), ex + 24, mainY + 19);
    const mainValText = statValue(slot.echo.mainStat, slot.echo.mainStatValue);
    ctx.fillStyle = colors.accentText;
    ctx.font = `700 13px ${fontMono}`;
    const mvw = ctx.measureText(mainValText).width;
    ctx.fillText(mainValText, ex + echoW - 24 - mvw, mainY + 19);

    // Secondary flat main stat
    const sec = secondaryMainStat(slot.echo);
    ctx.fillStyle = colors.muted;
    ctx.font = `500 11px ${fontBody}`;
    ctx.fillText(sec ? sec.type : 'Secondary', ex + 24, mainY + 37);
    const secValText = sec ? `${sec.value}` : '—';
    ctx.font = `600 11px ${fontMono}`;
    const svw = ctx.measureText(secValText).width;
    ctx.fillText(secValText, ex + echoW - 24 - svw, mainY + 37);

    // 5 Substats list
    const subStartY = mainY + 56;
    const subRowH = 30;
    for (let r = 0; r < 5; r++) {
      const sub = slot.echo.subStats[r];
      const rowMeta = slot.scored.rows[r];
      const ry = subStartY + r * (subRowH + 3);
      const isContrib = Boolean(rowMeta?.contributing);

      fillRoundRect(
        ctx,
        ex + 14,
        ry,
        echoW - 28,
        subRowH,
        7,
        isContrib ? palette.tint : colors.badgeBg,
        isContrib ? palette.accent : 'rgba(0,0,0,0)',
        isContrib ? 0.9 : 0,
      );

      if (sub) {
        const subName = SHORT_SUBSTAT[sub.type] ?? sub.type;
        ctx.fillStyle = isContrib ? colors.text : colors.textSecondary;
        ctx.font = `${isContrib ? '700' : '500'} 12px ${fontBody}`;
        ctx.fillText(truncateText(ctx, subName, echoW - 110), ex + 24, ry + 19);

        const subVal = statValue(sub.type, sub.value);
        ctx.fillStyle = isContrib ? colors.accentText : colors.text;
        ctx.font = `700 12px ${fontMono}`;
        const subValW = ctx.measureText(subVal).width;
        ctx.fillText(subVal, ex + echoW - 24 - subValW, ry + 19);
      } else {
        ctx.fillStyle = colors.muted;
        ctx.font = `500 11px ${fontBody}`;
        ctx.fillText(`Substat ${r + 1}`, ex + 24, ry + 19);
        ctx.fillText('—', ex + echoW - 34, ry + 19);
      }
    }
  });

  // =========================================================================
  // FOOTER: Watermark + Export Date
  // =========================================================================
  const dateStr = new Date().toISOString().slice(0, 10);
  ctx.fillStyle = colors.muted;
  ctx.font = `700 12px ${fontMono}`;
  ctx.fillText('SOLARISNEXUS · WUTHERING WAVES BUILD SHOWCASE', 36, HEIGHT - 22);

  const dateText = `EXPORTED ${dateStr}`;
  const dateW = ctx.measureText(dateText).width;
  ctx.fillText(dateText, WIDTH - 36 - dateW, HEIGHT - 22);

  return canvas;
}

export async function renderBuildCardBlob(data: BuildCardExportData): Promise<Blob> {
  const canvas = await renderBuildCardCanvas(data);
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error('Could not encode PNG image from canvas.'));
    }, 'image/png');
  });
}

/** Triggers a browser download named `<character-slug>-build.png`. */
export async function downloadBuildCardPng(data: BuildCardExportData): Promise<string> {
  const blob = await renderBuildCardBlob(data);
  const filename = `${slugifyCharacterName(data.character.name)}-build.png`;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return filename;
}

/** Copies the rendered PNG build showcase card to the system clipboard with a clean fallback notice. */
export async function copyBuildCardToClipboard(
  data: BuildCardExportData,
): Promise<{ ok: boolean; message: string }> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.clipboard ||
    typeof navigator.clipboard.write !== 'function' ||
    typeof ClipboardItem === 'undefined'
  ) {
    return {
      ok: false,
      message: 'Clipboard image copy is not supported in this browser. Use Export Card (PNG) to download instead.',
    };
  }
  try {
    const blob = await renderBuildCardBlob(data);
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    return { ok: true, message: 'Build card PNG copied to clipboard.' };
  } catch {
    return {
      ok: false,
      message: 'Clipboard access was blocked by the browser. Use Export Card (PNG) to download instead.',
    };
  }
}
