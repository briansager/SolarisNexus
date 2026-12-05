import { echoDatabase } from './echoData';
import type { EchoTemplate } from './echoData';
import { sonataData } from './sonataData';
import type { Echo, SonataSet } from './types';
import type { CardEcho } from './officialBuildScan';

export interface EchoPickerFilters { query: string; sonataId: string; cost: 'all' | Echo['cost']; }
export interface EchoPickerGroup { sonata?: SonataSet; echoes: EchoTemplate[]; }
export const emptyEchoPickerFilters: EchoPickerFilters = { query: '', sonataId: '', cost: 'all' };

/** These are canonical records, not a second catalog. Cost never comes from artwork paths. */
export function filterEchoCatalog(filters: EchoPickerFilters): EchoTemplate[] {
  const query = filters.query.trim().toLocaleLowerCase();
  return echoDatabase.filter(echo => (!query || echo.name.toLocaleLowerCase().includes(query))
    && (filters.cost === 'all' || echo.cost === filters.cost)
    && (!filters.sonataId || echo.sonataSets.includes(filters.sonataId)));
}

export function groupEchoCatalog(echoes: readonly EchoTemplate[], sonataId = ''): EchoPickerGroup[] {
  const groups: EchoPickerGroup[] = sonataData.filter(sonata => !sonataId || sonata.id === sonataId)
    .map(sonata => ({ sonata, echoes: echoes.filter(echo => echo.sonataSets.includes(sonata.id)) }))
    .filter(group => group.echoes.length > 0);
  const unresolved = echoes.filter(echo => !echo.sonataSets.some(id => sonataData.some(sonata => sonata.id === id)));
  if (!sonataId && unresolved.length) groups.push({ echoes: unresolved });
  return groups;
}

export function validateEchoChoice(echoId: string, sonataId: string): EchoTemplate {
  const matches = echoDatabase.filter(echo => echo.id === echoId);
  if (matches.length !== 1 || !sonataData.some(sonata => sonata.id === sonataId) || !matches[0].sonataSets.includes(sonataId)) throw Error('Choose an Echo and a compatible Sonata.');
  return matches[0];
}

/** Resolve fields from the same scanned card; these are not a different Echo's saved rolls. */
export function resolveUnknownCardEcho(row: CardEcho, echoId: string, sonataId: string): CardEcho {
  if (echoDatabase.some(echo => echo.id === row.echoId)) throw Error('Use the Echo draft editor to change a known identity.');
  const echo = validateEchoChoice(echoId, sonataId);
  return { ...row, echoId: echo.id, cost: echo.cost, setId: sonataId };
}

export function echoCatalogIssues(): string[] {
  return echoDatabase.flatMap(echo => {
    const unknown = echo.sonataSets.filter(id => !sonataData.some(sonata => sonata.id === id));
    return [
      ...(echoDatabase.filter(row => row.id === echo.id).length > 1 ? [`Duplicate Echo ID: ${echo.id}.`] : []),
      ...(!echo.sonataSets.length ? [`No Sonata relationship for ${echo.id}.`] : []),
      ...unknown.map(id => `Unknown Sonata ${id} on ${echo.id}.`),
    ];
  });
}
