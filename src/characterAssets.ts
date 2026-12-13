import { baseCharacterId } from './characterIdentity';
/** Portrait identity comes from source keys, including Rover's virtual form IDs. */
const portraits = import.meta.glob<string>('./assets/*-icon.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });
const elements = import.meta.glob<string>('./assets/gameicons/*-icon.png', { eager: true, import: 'default' });
const fallback = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231e293b'/%3E%3Ctext x='50' y='58' text-anchor='middle' font-size='40' fill='%2394a3b8'%3E?%3C/text%3E%3C/svg%3E";
const PORTRAIT_ALIASES: Readonly<Record<string, readonly string[]>> = {
  luciel: ['luciel', 'lucielle'],
};
export function getCharacterIcon(id: string): string {
  const base = baseCharacterId(id);
  const candidates = PORTRAIT_ALIASES[base] ?? [base];
  for (const key of candidates) {
    for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
      const url = portraits[`./assets/${key}-icon.${ext}`];
      if (url) return url;
    }
  }
  return fallback;
}
export const getElementIcon = (element: string): string => elements[`./assets/gameicons/${element.toLowerCase()}-icon.png`] ?? fallback;
