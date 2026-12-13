import { baseCharacterId } from './characterIdentity';

const splashModules = import.meta.glob<string>('./assets/splashes/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

const SPLASH_ALIASES: Readonly<Record<string, readonly string[]>> = {
  luciel: ['luciel', 'lucielle', 'lucille'],
  lucielle: ['luciel', 'lucielle', 'lucille'],
  lucille: ['luciel', 'lucielle', 'lucille'],
};

const EXTENSIONS = ['jpg', 'png', 'webp', 'jpeg'] as const;

/** Resolves a character's verified local splash artwork from src/assets/splashes/, or undefined if absent. */
export function getCharacterSplash(characterId: string): string | undefined {
  if (!characterId) return undefined;
  const base = baseCharacterId(characterId.trim().toLowerCase());
  const candidates = SPLASH_ALIASES[base] ?? [base];
  for (const key of candidates) {
    for (const ext of EXTENSIONS) {
      const url = splashModules[`./assets/splashes/${key}.${ext}`];
      if (url) return url;
    }
  }
  return undefined;
}

export const availableSplashIds: readonly string[] = Object.keys(splashModules)
  .map(filePath => filePath.replace(/^\.\/assets\/splashes\//, '').replace(/\.(png|jpg|jpeg|webp)$/i, ''))
  .sort();
