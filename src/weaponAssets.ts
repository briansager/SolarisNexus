import { weaponCatalog, weaponTypeIconPaths } from './weaponData';
import type { Weapon, WeaponIconPath, WeaponType } from './weaponData';

export interface WeaponAssetIndex {
  readonly icons: Readonly<Record<string, string | undefined>>;
  readonly typeIcons: Readonly<Partial<Record<WeaponType, string>>>;
  readonly missingWeaponIds: string[];
  readonly missingTypeIcons: WeaponType[];
  readonly duplicateIds: string[];
  readonly sharedIconPaths: { path: string; weaponIds: string[] }[];
  readonly genericIconWeaponIds: string[];
  readonly invalidAssetPaths: string[];
  readonly unusedAssetPaths: string[];
}

export function buildWeaponAssetIndex(
  catalog: readonly Weapon[],
  modules: Readonly<Record<string, string>>,
  typeIconPaths: Readonly<Partial<Record<WeaponType, WeaponIconPath>>>,
): WeaponAssetIndex {
  const icons: Record<string, string | undefined> = Object.create(null);
  const typeIcons: Partial<Record<WeaponType, string>> = {};
  const used = new Set<string>();
  const seenIds = new Set<string>();
  const duplicateIds = new Set<string>();
  const paths = new Map<string, string[]>();
  const missingWeaponIds: string[] = [];
  const missingTypeIcons: WeaponType[] = [];
  const genericIconWeaponIds: string[] = [];
  const genericPaths = new Set(Object.values(typeIconPaths));
  const invalidAssetPaths = Object.keys(modules).filter(path => typeof modules[path] !== 'string' || !modules[path]).sort();
  const resolve = (relativePath: WeaponIconPath): string | undefined => {
    // Exact source-key lookup. Do not decode %27 or transform the imported URL.
    const sourcePath = `./assets/weapons/${relativePath}`;
    const url = modules[sourcePath];
    if (typeof url !== 'string' || !url) return undefined;
    used.add(sourcePath);
    return url;
  };
  for (const weapon of catalog) {
    // Deterministic first-entry wins; duplicates remain visible in diagnostics.
    if (seenIds.has(weapon.id)) { duplicateIds.add(weapon.id); continue; }
    seenIds.add(weapon.id);
    if (genericPaths.has(weapon.iconPath)) {
      genericIconWeaponIds.push(weapon.id);
      missingWeaponIds.push(weapon.id);
      continue;
    }
    paths.set(weapon.iconPath, [...(paths.get(weapon.iconPath) || []), weapon.id]);
    const url = resolve(weapon.iconPath);
    if (url) icons[weapon.id] = url;
    else missingWeaponIds.push(weapon.id);
  }
  for (const [type, path] of Object.entries(typeIconPaths) as [WeaponType, WeaponIconPath][]) {
    const url = resolve(path);
    if (url) typeIcons[type] = url;
    else missingTypeIcons.push(type);
  }
  return {
    icons, typeIcons, missingWeaponIds, missingTypeIcons,
    duplicateIds: [...duplicateIds].sort(),
    sharedIconPaths: [...paths].filter(([, ids]) => ids.length > 1).map(([path, weaponIds]) => ({ path, weaponIds })),
    genericIconWeaponIds, invalidAssetPaths,
    unusedAssetPaths: Object.keys(modules).filter(path => !used.has(path)).sort(),
  };
}

// Separate from the Echo-only glob and scanner template database.
const weaponModules = import.meta.glob<string>('./assets/weapons/**/*.{webp,png,jpg,jpeg}', {
  eager: true,
  import: 'default',
});

export const weaponAssets = buildWeaponAssetIndex(weaponCatalog, weaponModules, weaponTypeIconPaths);
export const getWeaponIcon = (id: string): string | undefined => weaponAssets.icons[id];
export const getWeaponTypeIcon = (type: WeaponType): string | undefined => weaponAssets.typeIcons[type];

if (import.meta.env.DEV && (
  weaponAssets.missingWeaponIds.length || weaponAssets.missingTypeIcons.length ||
  weaponAssets.duplicateIds.length || weaponAssets.sharedIconPaths.length ||
  weaponAssets.genericIconWeaponIds.length || weaponAssets.invalidAssetPaths.length ||
  weaponAssets.unusedAssetPaths.length
)) {
  console.warn('[weapons] Catalog asset diagnostics', weaponAssets);
}
