import { secondaryMainStat } from './echoModel';
import type { Echo, StatWeights } from './types';
import { isSubstatType, rollQuality, substatRanges, substatTypes, substatValueIssues } from './substatReference';
import type { SubstatType } from './substatReference';

export const scoringVersion = 'echo-substats-v2-2026-12-10';
export const echoSubstatSlots = 5;
export const buildEchoSlots = 5;
export type ScoreStatus = 'complete' | 'partial' | 'invalid' | 'unavailable';
export interface ScoringProfile {
  available: boolean;
  weights: Partial<Record<SubstatType, number>>;
  idealTypes: SubstatType[];
  denominator: number;
  unassignedTypes: SubstatType[];
  issues: string[];
}
/** Existing value * weight consumption establishes raw-unit heuristics, not max-roll weights.
 * Multiplication by max preserves each raw contribution and its relative priority. */
export function scoringProfile(rawWeights: StatWeights): ScoringProfile {
  const weights: ScoringProfile['weights'] = {}, issues: string[] = [];
  for (const [type, weight] of Object.entries(rawWeights)) {
    if (weight === undefined) continue;
    if (typeof weight !== 'number' || !Number.isFinite(weight) || weight < 0) issues.push(`Invalid supplied weight: ${type}`);
    else if (isSubstatType(type)) {
      const normalized = weight * substatRanges[type].maximum;
      if (Number.isFinite(normalized)) weights[type] = normalized;
      else issues.push(`Weight conversion overflow: ${type}`);
    }
  }
  const idealTypes = substatTypes.filter(type => (weights[type] ?? 0) > 0)
    .sort((a, b) => weights[b]! - weights[a]!).slice(0, echoSubstatSlots);
  const denominator = idealTypes.reduce((sum, type) => sum + weights[type]!, 0);
  if (!Number.isFinite(denominator)) issues.push('Ideal denominator overflow');
  if (denominator > Number.MAX_VALUE / buildEchoSlots) issues.push('Weight scale exceeds safe five-slot aggregation');
  return { available: issues.length === 0 && denominator > 0, weights, idealTypes,
    denominator: Number.isFinite(denominator) && denominator <= Number.MAX_VALUE / buildEchoSlots ? denominator : 0,
    unassignedTypes: substatTypes.filter(type => rawWeights[type] === undefined), issues };
}
export interface SubstatScoreRow {
  index: number; type?: string; value?: number;
  quality: number | null; normalizedRoll: number | null;
  rawWeight: number | null; weight: number | null; contribution: number | null;
  valid: boolean; issues: string[];
}
export interface EchoSubstatScore {
  version: typeof scoringVersion; status: ScoreStatus; score: number | null;
  numerator: number; denominator: number; knownCount: number;
  rows: SubstatScoreRow[]; profile: ScoringProfile;
  /** Historical non-substat rule retained in raw units, never blended with the percentage. */
  legacySecondaryScore: number | null;
}
function secondaryScore(echo: Echo | undefined, weights: StatWeights): number | null {
  if (!echo) return 0;
  const secondary = secondaryMainStat(echo);
  if (secondary?.type !== 'ATK') return 0;
  const weight = weights.ATK ?? 0, result = secondary.value * weight;
  return Number.isFinite(result) && secondary.value >= 0 && Number.isFinite(weight) && weight >= 0 ? result : null;
}
export function scoreEchoSubstats(echo: Echo | undefined, rawWeights: StatWeights): EchoSubstatScore {
  const profile = scoringProfile(rawWeights), stats = echo?.subStats ?? [];
  const occurrences = new Map<string, number>();
  for (const stat of stats) if (stat?.type) occurrences.set(stat.type, (occurrences.get(stat.type) ?? 0) + 1);
  const rows: SubstatScoreRow[] = Array.from({ length: Math.max(echoSubstatSlots, stats.length) }, (_, index) => {
    const stat = stats[index];
    const base = { index, type: stat?.type, value: stat?.value, quality: null, normalizedRoll: null,
      rawWeight: null, weight: null, contribution: null, valid: false };
    if (!stat || stat.value === undefined) return { ...base, issues: ['Unknown / unrecorded substat'] };
    const issues: string[] = [];
    if (index >= echoSubstatSlots) issues.push('Extra row beyond five slots');
    if ((occurrences.get(stat.type) ?? 0) > 1) issues.push('Duplicate type; all copies excluded');
    if (!isSubstatType(stat.type)) return { ...base, issues: [...issues, 'Not an eligible substat type'] };
    const type = stat.type;
    issues.push(...substatValueIssues(type, stat.value));
    const rawWeight = rawWeights[type] ?? null, weight = profile.weights[type] ?? null;
    if (issues.length) return { ...base, rawWeight, weight, issues };
    const normalizedRoll = stat.value / substatRanges[type].maximum;
    return { ...base, valid: true, normalizedRoll, rawWeight, weight, quality: rollQuality(type, stat.value),
      contribution: profile.available && weight !== null ? normalizedRoll * weight : null, issues };
  });
  const numerator = rows.reduce((sum, row) => sum + (row.contribution ?? 0), 0);
  const knownCount = rows.filter(row => row.valid).length;
  const invalid = rows.some(row => row.issues.some(issue => issue !== 'Unknown / unrecorded substat'));
  return { version: scoringVersion, profile, rows, numerator, denominator: profile.denominator, knownCount,
    score: profile.available ? 100 * (numerator / profile.denominator) : null,
    status: !profile.available ? 'unavailable' : invalid ? 'invalid' : knownCount < echoSubstatSlots ? 'partial' : 'complete',
    legacySecondaryScore: secondaryScore(echo, rawWeights) };
}
export interface BuildSubstatScore extends Omit<EchoSubstatScore, 'rows'> { echoes: EchoSubstatScore[]; }
export const scoreNumber = (value: number | null | undefined, digits = 2): string => value === null || value === undefined || !Number.isFinite(value) ? 'Unavailable' : value.toFixed(digits);
export function scoreLabel(score: Pick<EchoSubstatScore, 'score' | 'status'>): string {
  if (score.score === null) return 'Scoring unavailable';
  const value = `${scoreNumber(score.score)}%`;
  return score.status === 'complete' ? value : `${value} · Partial${score.status === 'invalid' ? ' / invalid' : ''}`;
}
/** Five full denominators, including missing/empty Echoes; never average only detected slots. */
export function scoreBuildSubstats(echoes: readonly Echo[], weights: StatWeights): BuildSubstatScore {
  const slots = Array.from({ length: buildEchoSlots }, (_, i) => scoreEchoSubstats(echoes[i], weights));
  const profile = slots[0].profile;
  const numerator = slots.reduce((sum, echo) => sum + echo.numerator, 0), denominator = profile.denominator * buildEchoSlots;
  const secondary = slots.map(echo => echo.legacySecondaryScore);
  const secondaryTotal = secondary.reduce<number>((sum, score) => sum + (score ?? 0), 0);
  return { version: scoringVersion, profile, echoes: slots, numerator, denominator,
    knownCount: slots.reduce((sum, echo) => sum + echo.knownCount, 0),
    score: profile.available ? 100 * (slots.reduce((sum, echo) => sum + echo.numerator / profile.denominator, 0) / buildEchoSlots) : null,
    status: !profile.available ? 'unavailable' : echoes.length > buildEchoSlots || slots.some(echo => echo.status === 'invalid') ? 'invalid' : slots.some(echo => echo.status !== 'complete') ? 'partial' : 'complete',
    legacySecondaryScore: secondary.some(score => score === null) || !Number.isFinite(secondaryTotal) ? null : secondaryTotal };
}
/** Numeric compatibility entry points; UI/import/restored builds all use this derivation. */
export const calculateEchoScore = (echo: Echo, weights: StatWeights): number | null => scoreEchoSubstats(echo, weights).score;
export const calculateBuildScore = (echoes: Echo[], weights: StatWeights): number | null => scoreBuildSubstats(echoes, weights).score;
export function getActiveSonataSets(echoes: Echo[]): { setId: string; pieces: number }[] {
  const counts: Record<string, number> = {};
  for (const echo of echoes) if (echo.setId) counts[echo.setId] = (counts[echo.setId] ?? 0) + 1;
  return Object.entries(counts).filter(([, count]) => count >= 2).map(([setId, pieces]) => ({ setId, pieces }));
}
/** Heuristic mapping: legacy threshold / 220 * 100. Not damage efficiency, probability or percentile.
 * UI grades complete scores only. No claim of statistical calibration. */
export const scoreTierThresholds = [
  { threshold: 100, label: 'S+', color: 'text-yellow-400', icon: 'S_triple.png' },
  { threshold: 200 / 220 * 100, label: 'S', color: 'text-yellow-400', icon: 'S_double.png' },
  { threshold: 180 / 220 * 100, label: 'S-', color: 'text-yellow-300', icon: 'S_single.png' },
  { threshold: 140 / 220 * 100, label: 'A', color: 'text-purple-400', icon: 'A.png' },
  { threshold: 100 / 220 * 100, label: 'B', color: 'text-blue-400', icon: 'B.png' },
  { threshold: 50 / 220 * 100, label: 'C', color: 'text-green-400', icon: 'dash.png' },
] as const;
export function getScoreTier(score: number | null): { label: string; color: string; icon: string } {
  if (score === null || !Number.isFinite(score)) return { label: 'Unavailable', color: 'text-slate-400', icon: 'dash.png' };
  return scoreTierThresholds.find(tier => score >= tier.threshold) ?? { label: 'D', color: 'text-slate-400', icon: 'dash.png' };
}
