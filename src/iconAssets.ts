import { echoDatabase } from './echoData';
import { sonataData } from './sonataData';
import type { ScoreGrade } from './scoring';

export interface AssetIndex {
  urls: Readonly<Record<string, string | undefined>>;
  missingIds: string[];
  unmatchedPaths: string[];
  invalidPaths: string[];
  collisions: { name: string; paths: string[] }[];
}

export function normalizeAssetPath(path: string): string {
  return (path.split(/[\\/]/).pop() || '')
    .replace(/\.(webp|png|jpg|jpeg)$/i, '')
    .replace(/^Icon_/i, '')
    .replace(/_Icon$/i, '')
    .replace(/_/g, '-')
    .toLowerCase();
}

export function buildAssetIndex(
  modules: Record<string, string>,
  databaseIds: readonly string[],
  aliases: Readonly<Record<string, string>> = {},
): AssetIndex {
  const sources = new Map<string, string[]>();
  const invalidPaths: string[] = [];
  // A stable source-path order decides collisions, independently of glob order.
  for (const path of Object.keys(modules).sort()) {
    if (typeof modules[path] !== 'string' || !modules[path]) {
      invalidPaths.push(path);
      continue;
    }
    const name = normalizeAssetPath(path);
    sources.set(name, [...(sources.get(name) || []), path]);
  }

  const urls: Record<string, string | undefined> = Object.create(null);
  const usedPaths = new Set<string>();
  for (const id of databaseIds) {
    // Prefer the canonical name; aliases describe verified exceptions only.
    const paths = sources.get(id) || sources.get(aliases[id]);
    if (paths) {
      urls[id] = modules[paths[0]];
      paths.forEach(path => usedPaths.add(path));
    }
  }

  return {
    urls,
    missingIds: databaseIds.filter(id => !urls[id]),
    unmatchedPaths: [...sources.values()].flat().filter(path => !usedPaths.has(path)),
    invalidPaths,
    collisions: [...sources].filter(([, paths]) => paths.length > 1)
      .map(([name, paths]) => ({ name, paths })),
  };
}

// These paths are relative to this module in src, not to the components folder.
const echoModules = import.meta.glob<string>('./assets/echoes/**/*.{webp,png,jpg,jpeg}', {
  eager: true,
  import: 'default',
});
const sonataModules = import.meta.glob<string>('./assets/sonata/**/*.{webp,png,jpg,jpeg}', {
  eager: true,
  import: 'default',
});

export const echoAssets = buildAssetIndex(echoModules, echoDatabase.map(echo => echo.id), {
  // Database: Devotee's Flesh; repository: Devotee_Flesh_Icon.png.
  'devotees-flesh': 'devotee-flesh',
  // The Hooscamp Echo uses Flinger; Clapperclaw has no Echo variant.
  'hooscamp': 'hooscamp-flinger',
  // Verified standard elite filenames differ from their canonical database IDs.
  'hoochief': 'hoochief-cyclone',
  'pilgrims-shell': 'pilgrim-shell',
  'reminiscence-kronaclaw': 'kronaclaw',
  'viridblaze-saurian': 'echo-viridblaze-saurian',
  // Supplied Overlord Echo artwork uses an Echo_ prefix.
  'fallacy-of-no-return': 'echo-fallacy-of-no-return',
  'impermanence-heron': 'echo-impermanence-heron',
  'inferno-rider': 'echo-inferno-rider',
  'lampylumen-myriad': 'echo-lampylumen-myriad',
  'tempest-mephis': 'echo-tempest-mephis',
  // Preserve the canonical ID and target the Echo-specific _-_ filename.
  'reminiscence-nightmare-adam-smasher': 'reminiscence---nightmare-adam-smasher',
  // The supplied Calamity Echo filenames retain a literal _-_ separator.
  'reminiscence-threnodian-leviathan': 'reminiscence-threnodian---leviathan',
  'reminiscence-threnodian-voidborne-construct': 'reminiscence-threnodian---voidborne-construct',
});
export const sonataAssets = buildAssetIndex(sonataModules, sonataData.map(set => set.id));

const gradeIconModules = import.meta.glob<string>('./assets/gameicons/{S_triple,S_double,S_single,A,B,dash}.png', {
  eager: true,
  import: 'default',
});

export type ScoreGradeIconKey = ScoreGrade | 'Unavailable';

export const scoreGradeIconPaths: Readonly<Record<ScoreGradeIconKey, string>> = {
  SSS: './assets/gameicons/S_triple.png',
  SS: './assets/gameicons/S_double.png',
  S: './assets/gameicons/S_single.png',
  A: './assets/gameicons/A.png',
  B: './assets/gameicons/B.png',
  Unavailable: './assets/gameicons/dash.png',
};

export const scoreGradeAssets: Readonly<Record<ScoreGradeIconKey, string | undefined>> = {
  SSS: gradeIconModules[scoreGradeIconPaths.SSS],
  SS: gradeIconModules[scoreGradeIconPaths.SS],
  S: gradeIconModules[scoreGradeIconPaths.S],
  A: gradeIconModules[scoreGradeIconPaths.A],
  B: gradeIconModules[scoreGradeIconPaths.B],
  Unavailable: gradeIconModules[scoreGradeIconPaths.Unavailable],
};

export const getScoreGradeIcon = (grade: ScoreGradeIconKey | null | undefined): string | undefined =>
  scoreGradeAssets[grade ?? 'Unavailable'] ?? scoreGradeAssets.Unavailable;

export type ForteStatId =
  | 'crit-rate'
  | 'crit-dmg'
  | 'atk'
  | 'hp'
  | 'def'
  | 'healing-bonus'
  | 'energy-regen'
  | 'fusion-dmg-bonus'
  | 'aero-dmg-bonus'
  | 'glacio-dmg-bonus'
  | 'electro-dmg-bonus'
  | 'spectro-dmg-bonus'
  | 'havoc-dmg-bonus';

const FORTE_STAT_ALIASES: Readonly<Record<string, ForteStatId>> = {
  'crit-rate': 'crit-rate',
  'crit rate': 'crit-rate',
  'crit. rate': 'crit-rate',
  cr: 'crit-rate',
  star: 'crit-rate',
  'crit-dmg': 'crit-dmg',
  'crit dmg': 'crit-dmg',
  'crit. dmg': 'crit-dmg',
  cd: 'crit-dmg',
  atk: 'atk',
  'atk%': 'atk',
  attack: 'atk',
  'crossed-swords': 'atk',
  hp: 'hp',
  'hp%': 'hp',
  def: 'def',
  'def%': 'def',
  defense: 'def',
  'healing-bonus': 'healing-bonus',
  'healing bonus': 'healing-bonus',
  heal: 'healing-bonus',
  healing: 'healing-bonus',
  'energy-regen': 'energy-regen',
  'energy regen': 'energy-regen',
  er: 'energy-regen',
  'fusion-dmg-bonus': 'fusion-dmg-bonus',
  'fusion dmg bonus': 'fusion-dmg-bonus',
  'fusion dmg': 'fusion-dmg-bonus',
  fusion: 'fusion-dmg-bonus',
  'aero-dmg-bonus': 'aero-dmg-bonus',
  'aero dmg bonus': 'aero-dmg-bonus',
  'aero dmg': 'aero-dmg-bonus',
  aero: 'aero-dmg-bonus',
  'glacio-dmg-bonus': 'glacio-dmg-bonus',
  'glacio dmg bonus': 'glacio-dmg-bonus',
  'glacio dmg': 'glacio-dmg-bonus',
  glacio: 'glacio-dmg-bonus',
  'electro-dmg-bonus': 'electro-dmg-bonus',
  'electro dmg bonus': 'electro-dmg-bonus',
  'electro dmg': 'electro-dmg-bonus',
  electro: 'electro-dmg-bonus',
  'spectro-dmg-bonus': 'spectro-dmg-bonus',
  'spectro dmg bonus': 'spectro-dmg-bonus',
  'spectro dmg': 'spectro-dmg-bonus',
  spectro: 'spectro-dmg-bonus',
  'havoc-dmg-bonus': 'havoc-dmg-bonus',
  'havoc dmg bonus': 'havoc-dmg-bonus',
  'havoc dmg': 'havoc-dmg-bonus',
  havoc: 'havoc-dmg-bonus',
};

export function normalizeForteStatId(value: string | null | undefined): ForteStatId | null {
  if (!value) return null;
  const trimmed = value.trim().toLowerCase().replace(/^\+/, '').replace(/\s+/g, ' ');
  if (FORTE_STAT_ALIASES[trimmed]) return FORTE_STAT_ALIASES[trimmed];
  const hyphenated = trimmed.replace(/[.\s_]+/g, '-').replace(/%$/, '');
  return FORTE_STAT_ALIASES[hyphenated] ?? null;
}

const forteElementIconModules = import.meta.glob<string>('./assets/gameicons/{fusion,aero,glacio,electro,spectro,havoc}-icon.png', {
  eager: true,
  import: 'default',
});
const forteCoreIconModules = import.meta.glob<string>('./assets/forte/*.png', {
  eager: true,
  import: 'default',
});

export const forteStatIconPaths: Readonly<Record<ForteStatId, string>> = {
  'crit-rate': './assets/forte/crit-rate.png',
  'crit-dmg': './assets/forte/crit-dmg.png',
  atk: './assets/forte/atk.png',
  hp: './assets/forte/hp.png',
  def: './assets/forte/def.png',
  'healing-bonus': './assets/forte/healing-bonus.png',
  'energy-regen': './assets/forte/energy-regen.png',
  'fusion-dmg-bonus': './assets/gameicons/fusion-icon.png',
  'aero-dmg-bonus': './assets/gameicons/aero-icon.png',
  'glacio-dmg-bonus': './assets/gameicons/glacio-icon.png',
  'electro-dmg-bonus': './assets/gameicons/electro-icon.png',
  'spectro-dmg-bonus': './assets/gameicons/spectro-icon.png',
  'havoc-dmg-bonus': './assets/gameicons/havoc-icon.png',
};

export const forteStatAssets: Readonly<Record<ForteStatId, string | undefined>> = {
  'crit-rate': forteCoreIconModules[forteStatIconPaths['crit-rate']],
  'crit-dmg': forteCoreIconModules[forteStatIconPaths['crit-dmg']],
  atk: forteCoreIconModules[forteStatIconPaths.atk],
  hp: forteCoreIconModules[forteStatIconPaths.hp],
  def: forteCoreIconModules[forteStatIconPaths.def],
  'healing-bonus': forteCoreIconModules[forteStatIconPaths['healing-bonus']],
  'energy-regen': forteCoreIconModules[forteStatIconPaths['energy-regen']],
  'fusion-dmg-bonus': forteElementIconModules[forteStatIconPaths['fusion-dmg-bonus']],
  'aero-dmg-bonus': forteElementIconModules[forteStatIconPaths['aero-dmg-bonus']],
  'glacio-dmg-bonus': forteElementIconModules[forteStatIconPaths['glacio-dmg-bonus']],
  'electro-dmg-bonus': forteElementIconModules[forteStatIconPaths['electro-dmg-bonus']],
  'spectro-dmg-bonus': forteElementIconModules[forteStatIconPaths['spectro-dmg-bonus']],
  'havoc-dmg-bonus': forteElementIconModules[forteStatIconPaths['havoc-dmg-bonus']],
};

export const getForteStatIcon = (value: string | null | undefined): string | undefined => {
  const id = normalizeForteStatId(value);
  return id ? forteStatAssets[id] : undefined;
};

export const getEchoIcon = (echoId: string): string | undefined => echoAssets.urls[echoId];
export const getSonataIcon = (setId: string): string | undefined => {
  if (!setId) return undefined;
  const direct = sonataAssets.urls[setId];
  if (direct) return direct;
  const normalized = setId
    .trim()
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return sonataAssets.urls[normalized];
};

if (import.meta.env.DEV) {
  for (const [kind, index] of [['Echo', echoAssets], ['Sonata', sonataAssets]] as const) {
    if (index.missingIds.length || index.unmatchedPaths.length ||
        index.invalidPaths.length || index.collisions.length) {
      console.warn(`[assets] ${kind} mapping diagnostics`, index);
    }
  }
}
