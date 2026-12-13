import type { Echo, StatType } from './types';
import { isAmount, mainStatOptions, secondaryMainStat } from './echoModel';
import { echoDatabase } from './echoData';
import { validateEchoChoice } from './echoPickerModel';
import { isSubstatType } from './substatReference';
import { SUBSTAT_ROLL_TABLE } from './scoring';

export interface EchoDraft {
  identity: string; cost: Echo['cost']; setId: string;
  main: StatType | ''; mainValue: string;
  secondaryType: 'ATK' | 'HP' | 'DEF' | ''; secondaryValue: string;
  rows: { type: StatType | ''; value: string }[];
}
export function createEchoDraft(echo: Echo): EchoDraft {
  const secondary = secondaryMainStat(echo);
  return { identity: echo.echoId, cost: echo.cost, setId: echo.setId, main: echo.mainStat ?? '', mainValue: echo.mainStatValue?.toString() ?? '',
    secondaryType: secondary?.type ?? '', secondaryValue: secondary?.value.toString() ?? '',
    rows: Array.from({ length: 5 }, (_, i) => ({ type: echo.subStats[i]?.type ?? '', value: echo.subStats[i]?.value.toString() ?? '' })) };
}
/** A Sonata-only change keeps the entire unsaved draft, including unfinished text. */
export function chooseEchoForDraft(draft: EchoDraft, echoId: string, sonataId: string): EchoDraft {
  const echo = validateEchoChoice(echoId, sonataId);
  if (draft.identity === echo.id && draft.cost === echo.cost) return { ...draft, setId: sonataId };
  return createEchoDraft({ echoId: echo.id, cost: echo.cost, setId: sonataId, subStats: [] });
}
export const echoDraftDirty = (draft: EchoDraft, original: Echo) => JSON.stringify(draft) !== JSON.stringify(createEchoDraft(original));
export const draftMainStatOptions = (draft: EchoDraft, original: Echo) => mainStatOptions(draft.cost, draft.identity === original.echoId && draft.cost === original.cost ? original.mainStat : undefined);

export function saveEchoDraft(draft: EchoDraft, original: Echo): Echo {
  const selected = echoDatabase.find(row => row.id === draft.identity);
  if (!selected || selected.cost !== draft.cost) throw Error('Choose an Echo matching the selected cost.');
  const values = [draft.mainValue, draft.secondaryValue, ...draft.rows.map(row => row.value)];
  if (values.some(value => value.trim() !== '' && !isAmount(Number(value)))) throw Error('Enter zero or a positive decimal number, or leave an unknown value blank.');
  if ((!draft.main && draft.mainValue.trim() !== '') || (!!draft.secondaryType !== (draft.secondaryValue.trim() !== '')) || draft.rows.some(row => !!row.type !== (row.value.trim() !== ''))) throw Error('Choose a type and enter a value together. Leave both empty for unknown data.');
  if (draft.main && !draftMainStatOptions(draft, original).includes(draft.main)) throw Error('Choose a primary main-stat type compatible with the selected cost.');
  if (draft.setId && !selected.sonataSets.includes(draft.setId)) throw Error('Choose a compatible Sonata set.');
  for (const row of draft.rows) {
    if (!row.type || row.value.trim() === '') continue;
    const num = Number(row.value);
    if (isSubstatType(row.type)) {
      const spec = SUBSTAT_ROLL_TABLE[row.type];
      if (num > spec.max + 1e-9) {
        const unit = ['HP', 'ATK', 'DEF'].includes(row.type) ? '' : '%';
        throw Error(`Substat "${row.type}" value ${num}${unit} exceeds maximum roll ceiling (${spec.max}${unit}).`);
      }
    }
  }
  return { echoId: draft.identity, cost: draft.cost, setId: draft.setId,
    ...(draft.identity === original.echoId && original.iconId ? { iconId: original.iconId } : {}),
    ...(draft.main ? { mainStat: draft.main } : {}), ...(draft.mainValue.trim() !== '' ? { mainStatValue: Number(draft.mainValue) } : {}),
    ...(draft.secondaryType && draft.secondaryValue.trim() !== '' ? { secondaryMainStat: { type: draft.secondaryType, value: Number(draft.secondaryValue) } } : {}),
    subStats: draft.rows.filter(row => row.type && row.value.trim() !== '').map(row => ({ type: row.type as StatType, value: Number(row.value) })) };
}
