/** Rover form IDs share the existing gender portrait and base character record. */
export function baseCharacterId(id: string): string {
  return id.match(/^(rover-[mf])(?:-|$)/)?.[1] ?? id;
}
