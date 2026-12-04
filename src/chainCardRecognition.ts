/** Supported landscape layout; this strip contains only the six chain indicators. */
export const chainCardRegion = { x: 150 / 1920, y: 535 / 1080, w: 480 / 1920, h: 80 / 1080 } as const;

export type ChainIndicatorState = 'active' | 'inactive' | 'unknown';
export interface ChainIndicatorEvidence {
  state: ChainIndicatorState;
  confidence: 'supported' | 'insufficient';
  reason: string;
  paleInk: number;
  darkCore: number;
  cutoutContrast: number;
  goldSupport: number;
  outsideGold: number;
  inkRows: number;
  inkColumns: number;
}

/** Zero is explicit evidence, never the fallback for an unreadable node. */
export function chainLevelFromStates(states: readonly ChainIndicatorState[]): number | undefined {
  if (states.length !== 6 || states.some(state => state === 'unknown')) return;
  const firstInactive = states.indexOf('inactive');
  const level = firstInactive === -1 ? 6 : firstInactive;
  return states.slice(level).every(state => state === 'inactive') ? level : undefined;
}

/**
 * Active nodes have pale interior ink over gold; inactive nodes have the same
 * dark four-point cutout. Gold frames only establish local layout, not activation.
 * All measurements use canonical pixels inside this strip, independent of identity.
 * Evidence is scalar diagnostics, not retained screenshots or a calibrated probability.
 */
export function recognizeChainIndicators(data: Uint8ClampedArray, width: number, height: number): { level?: number; nodes: ChainIndicatorEvidence[] } {
  if (width < 320 || height < 45 || data.length !== width * height * 4) return { nodes: [] };
  const pixel = (x: number, y: number) => {
    const i = (Math.max(0, Math.min(height - 1, Math.round(y * height / 80))) * width + Math.max(0, Math.min(width - 1, Math.round(x * width / 480)))) * 4;
    return [data[i], data[i + 1], data[i + 2], data[i + 3]];
  };
  const gold = (p: number[]) => p[3] > 240 && p[0] > 110 && p[1] > 90 && p[0] - p[2] > 28 && p[1] - p[2] > 18;
  const brightness = (p: number[]) => (p[0] + p[1] + p[2]) / 3;
  const average = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;
  const nodes = [40, 114, 194, 274, 354, 434].map(cx => {
    const at = (dx: number, dy: number) => pixel(cx + dx, 40 + dy);
    const patch = (dx: number, dy: number) => average([-1, 0, 1].flatMap(y => [-1, 0, 1].map(x => brightness(at(dx + x, dy + y)))));
    const axes = [[-19, 0], [19, 0], [0, -19], [0, 19]];
    const corners = [[-17, -17], [-17, 17], [17, -17], [17, 17]];
    const goldSupport = average(axes.flatMap(([x, y]) => [-1, 0, 1].flatMap(dy => [-1, 0, 1].map(dx => Number(gold(at(x + dx, y + dy)))))));
    const outsideGold = average(corners.map(([x, y]) => Number(gold(at(x, y)))));
    const diagonalFill = average([[-6, -6], [-6, 6], [6, -6], [6, 6]].map(([x, y]) => patch(x, y)));
    const cutoutContrast = diagonalFill - Math.max(...[[-7, 0], [7, 0], [0, -7], [0, 7]].map(([x, y]) => patch(x, y)));
    let white = 0, samples = 0, dark = 0, opaque = true;
    const rows = new Set<number>(), columns = new Set<number>();
    for (let y = -12; y <= 12; y++) for (let x = -12; x <= 12; x++) {
      if (Math.abs(x) + Math.abs(y) > 13) continue;
      const p = at(x, y); samples++; opaque &&= p[3] > 240;
      // Pale ink stays less saturated than gold even after JPEG blending.
      if (Math.min(p[0], p[1], p[2]) > 155 && Math.max(p[0], p[1], p[2]) - Math.min(p[0], p[1], p[2]) < 80) { white++; rows.add(y); columns.add(x); }
      if (Math.abs(x) <= 2 && Math.abs(y) <= 2 && brightness(p) < 75) dark++;
    }
    const paleInk = white / samples, darkCore = dark / 25;
    let state: ChainIndicatorState = 'unknown', reason = 'Interior features are insufficient or conflict.';
    if (!opaque || goldSupport < .8 || outsideGold > .25) reason = 'Indicator frame/alignment is obscured or unsupported.';
    else if (paleInk >= .075 && paleInk <= .65 && darkCore <= .08 && rows.size >= 6 && columns.size >= 6) {
      state = 'active'; reason = 'Pale interior symbol over gold; dark inactive core absent.';
    } else if (paleInk <= .01 && darkCore >= .5 && cutoutContrast >= 25) {
      state = 'inactive'; reason = 'Dark core and four dark arms contrast with surrounding gold fill.';
    }
    return { state, confidence: state === 'unknown' ? 'insufficient' as const : 'supported' as const, reason, paleInk, darkCore, cutoutContrast, goldSupport, outsideGold, inkRows: rows.size, inkColumns: columns.size };
  });
  return { level: chainLevelFromStates(nodes.map(node => node.state)), nodes };
}
