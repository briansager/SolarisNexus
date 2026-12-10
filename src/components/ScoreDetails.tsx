import type { BuildSubstatScore, EchoSubstatScore } from '../scoring';
import { scoreTierThresholds, scoreNumber, scoreLabel } from '../scoring';
import { isSubstatType, substatRanges, substatResearch } from '../substatReference';
import InfoDisclosure from './InfoDisclosure';
import type { ReactNode } from 'react';

interface Props { score: EchoSubstatScore | BuildSubstatScore; label: string; children?: ReactNode; }
export default function ScoreDetails({ score, label, children }: Props) {
  const build = 'echoes' in score;
  return <InfoDisclosure label="Score details" ariaLabel={`Score details for ${label}`} className="substat-score-details">
    <p><strong>{label}: {scoreLabel(score)}</strong></p>
    <p>Known valid coverage: {score.knownCount}/{build ? 25 : 5}. Missing rows may be untuned or unread; this save format does not distinguish them.</p>
    {score.status === 'unavailable' && <p>No usable character scoring profile. Generic range quality remains available; missing priorities are not fabricated.</p>}
    {score.profile.issues.map(issue => <p key={issue} className="score-issue">{issue}</p>)}
    <p>Contribution sum {scoreNumber(score.numerator, 3)} / ideal denominator {scoreNumber(score.denominator, 3)}{build ? ' (five full Echo denominators)' : ''}.</p>
    {score.legacySecondaryScore !== 0 && <p>Separate secondary ATK reference: {scoreNumber(score.legacySecondaryScore, 3)} legacy raw units (flat ATK × raw ATK weight). Excluded from the substat percentage. Primary main stats and Sonata bonuses add no substat score.</p>}
    {build ? <ul className="score-breakdown">{score.echoes.map((echo, i) => <li key={i}>Slot {i + 1}: {scoreLabel(echo)} · {echo.knownCount}/5 known · {scoreNumber(echo.numerator, 3)} / {scoreNumber(echo.denominator, 3)}. Individual row details and correction actions are on its card.</li>)}</ul> : <ul className="score-breakdown">{score.rows.map(row => {
      const range = row.type && isSubstatType(row.type) ? substatRanges[row.type] : undefined;
      const unit = row.type && !['HP', 'ATK', 'DEF'].includes(row.type) ? '%' : '';
      return <li key={row.index}><strong>Row {row.index + 1}: {row.type ?? 'Unknown'} · {row.value === undefined ? 'Unknown' : String(row.value) + unit}</strong>
        <p>Documented range: {range ? `${range.minimum}–${range.maximum}${unit}` : 'Unavailable'}. Range quality: {row.quality === null ? 'Unavailable' : scoreNumber(row.quality, 1) + '%'}.</p>
        <p>Raw-unit weight: {row.rawWeight === null ? 'Not supplied' : scoreNumber(row.rawWeight, 3)}. Max-roll weight: {row.weight === null ? 'Not supplied' : scoreNumber(row.weight, 3)}. Normalized roll: {scoreNumber(row.normalizedRoll, 4)}. Contribution: {row.contribution === null ? 'Not scored' : scoreNumber(row.contribution, 3)}.</p>
        {row.valid && row.weight === null && <p>No supplied priority for this stat; no contribution assigned.</p>}
        {row.issues.length > 0 && <p className="score-issue">{row.issues.join('; ')}. Review through Edit substats.</p>}
      </li>;
    })}</ul>}
    <details className="score-method"><summary>Formula, profile and sources</summary>
      {children}
      <p>Version: {score.version}. Character weights are heuristic preferences, not damage efficiency or damage gained.</p>
      <p>Normalized roll = value / documented maximum. Max-roll weight = existing raw-unit weight × maximum. Contribution = normalized roll × max-roll weight. Score = 100 × contribution sum / ideal denominator.</p>
      <p>The per-Echo denominator is the sum of the five highest positive max-roll weights across all eligible distinct types, or all positive weights when fewer than five exist. It is independent of the Echo’s main stat and the substats detected. Five Echo denominators remain in a build score.</p>
      <p>Ideal weighted types: {score.profile.idealTypes.map(type => `${type} (${scoreNumber(score.profile.weights[type], 3)})`).join(', ') || 'None'}.</p>
      <p>No supplied priority: {score.profile.unassignedTypes.join(', ') || 'None'}. These stats are not treated as verified irrelevant recommendations. Elemental DMG and Healing Bonus weights are ineligible for this substat pool.</p>
      <p>Range quality = 100 × (value − minimum) / (maximum − minimum). It is numerical range position, not probability, percentile, or character usefulness. A minimum roll has 0% quality and can still contribute to the character score.</p>
      <p>Only endpoints are documented here; in-range intermediate values are not certified obtainable rolls. Invalid and all duplicate-type rows are excluded, never clamped or rewritten. Representation tolerance is 10⁻⁹ in the stored unit. A partial score keeps the full denominator.</p>
      <p>Grades are heuristic, mapped from the old raw thresholds as old / 220 × 100: {scoreTierThresholds.map(tier => `${tier.label} ≥ ${scoreNumber(tier.threshold)}%`).join('; ')}; D below. Grades appear only for complete scores.</p>
      <p>Researched {substatResearch.date}. {substatResearch.attribution} These are individual substat ranges, not main stats or five-Echo totals.</p>
      <ul>{substatResearch.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.name}</a></li>)}</ul>
    </details>
  </InfoDisclosure>;
}
