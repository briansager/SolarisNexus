/** Navigation owns only transient UI; all build data stays in App. */
export const workspaceSections = [
  { id: 'overview', label: 'Overview', path: 'M4 10 12 3l8 7v11h-6v-7h-4v7H4Z' },
  { id: 'weapon', label: 'Weapon', path: 'm5 19 3-3m-4-2 6 6m-2-4L19 5l1-3-3 1L6 14' },
  { id: 'echoes', label: 'Echoes', path: 'M12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8' },
  { id: 'forte', label: 'Forte', path: 'M4 20V9m8 11V4m8 16V9M1 9l3-3 3 3m2-5 3-3 3 3m2 5 3-3 3 3' },
  { id: 'chain', label: 'Resonance Chain', path: 'M7 4a3 3 0 1 0 0 .1M17 17a3 3 0 1 0 0 .1M7 7v10h7M17 14V4h-7' },
] as const;
export type WorkspaceSection = typeof workspaceSections[number]['id'];
interface WorkspaceState { section: WorkspaceSection; characterPicker: boolean; scanner: boolean; }
export const initialWorkspace: WorkspaceState = { section: 'overview', characterPicker: true, scanner: false };
type WorkspaceAction = { type: 'section'; section: WorkspaceSection } | { type: 'open-entry-scanner' | 'open-character' | 'close-character' | 'character-changed' | 'open-scanner' | 'close-scanner' };
export function workspaceReducer(state: WorkspaceState, action: WorkspaceAction): WorkspaceState {
  switch (action.type) {
    case 'section': return { section: action.section, characterPicker: false, scanner: false };
    case 'open-character': return { ...state, characterPicker: true, scanner: false };
    case 'close-character': return { ...state, characterPicker: false };
    case 'character-changed': return { section: 'overview', characterPicker: false, scanner: false };
    case 'open-entry-scanner': return { ...state, scanner: true };
    case 'open-scanner': return { ...state, characterPicker: false, scanner: true };
    case 'close-scanner': return { ...state, scanner: false };
  }
}

/** Legacy page-load links focus their requested panel in the combined workspace; ordinary selection uses Overview. */
export function readWorkspaceLink(value: string): { characterId: string; section: WorkspaceSection } | undefined {
  const params = new URLSearchParams(value.replace(/^[#?]/, ''));
  const characterId = params.get('character');
  const section = params.get('section') ?? 'overview';
  if (!characterId || !workspaceSections.some(row => row.id === section)) return;
  return { characterId, section: section as WorkspaceSection };
}
