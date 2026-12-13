import type { BuildSubstatScore, EchoSubstatScore } from '../scoring';
import { getScoreTier, scoreTierThresholds, scoreNumber, scoreLabel } from '../scoring';
import { isSubstatType, substatRanges, substatResearch } from '../substatReference';
import InfoDisclosure from './InfoDisclosure';
import type { ReactNode } from 'react';

interface Props { score: EchoSubstatScore | BuildSubstatScore; label: string; children?: ReactNode; }
export default function ScoreDetails({ score, label, children }: Props) {
  const build = 'echoes' in score;
  const tier = score.status === 'complete'
    ? getScoreTier(score.score, !build ? score.mainStat?.fit : undefined)
    : null;

  return <InfoDisclosure label="Score details" ariaLabel={`Score details for ${label}`} className="substat-score-details">
    <p><strong>{label}: {scoreLabel(score)}{tier ? ` · Grade ${tier.label}` : ''}</strong></p>
    {score.profile.source === 'role-driven' && score.profile.archetype && score.profile.scalingStat && (
      <p>
        Role profile: {score.profile.archetype === 'support-healer' ? 'Support and Healer' : 'DPS / Sub-DPS'} · {score.profile.scalingStat}-scaling
        {score.profile.element ? ` · ${score.profile.element}` : ''}.
      </p>
    )}
    {!build && score.mainStat && (
      <p className="score-main-fit" data-fit={score.mainStat.fit}>
        Main Stat fit: <strong>{score.mainStat.label}</strong> ({Math.round(score.mainStat.multiplier * 100)}%) — {score.mainStat.reason}
      </p>
    )}
    <p>
      Substat score: <strong>{scoreNumber(score.substatScore)}%</strong>
      {!build && ` · Contributing substats (${score.contributingStats.length}/5): ${score.contributingStats.join(', ') || 'None'}.`}
    </p>
    <p>Known valid coverage: {score.knownCount}/{build ? 25 : 5}. Missing rows may be untuned or unread; this save format does not distinguish them.</p>
    {score.status === 'unavailable' && <p>No usable character scoring profile. Generic range quality remains available; missing priorities are not fabricated.</p>}
    {score.profile.issues.map(issue => <p key={issue} className="score-issue">{issue}</p>)}
    <p>Contribution sum {scoreNumber(score.numerator, 3)} / top-5 unique denominator {scoreNumber(score.denominator, 3)}{build ? ' (five full Echo denominators)' : ''}.</p>
    {score.legacySecondaryScore !== 0 && <p>Separate secondary ATK reference: {scoreNumber(score.legacySecondaryScore, 3)} legacy raw units (flat ATK × raw ATK weight). Excluded from the Echo score percentage.</p>}
    {build ? <ul className="score-breakdown">{score.echoes.map((echo, i) => <li key={i}>Slot {i + 1}: {scoreLabel(echo)}{echo.mainStat ? ` · Main: ${echo.mainStat.label} (${Math.round(echo.mainStat.multiplier * 100)}%)` : ''} · Substats: {scoreNumber(echo.substatScore)}% ({echo.contributingStats.join(', ') || 'None'}) · {echo.knownCount}/5 known.</li>)}</ul> : <ul className="score-breakdown">{score.rows.map(row => {
      const range = row.type && isSubstatType(row.type) ? substatRanges[row.type] : undefined;
      const unit = row.type && !['HP', 'ATK', 'DEF'].includes(row.type) ? '%' : '';
      return <li key={row.index}><strong>Row {row.index + 1}: {row.type ?? 'Unknown'} · {row.value === undefined ? 'Unknown' : String(row.value) + unit}</strong>
        <p>Documented range: {range ? `${range.minimum}–${range.maximum}${unit}` : 'Unavailable'}. Range quality: {row.quality === null ? 'Unavailable' : scoreNumber(row.quality, 1) + '%'}{row.ceilingPercent !== null && row.ceilingPercent !== undefined ? ` · Ceiling: ${scoreNumber(row.ceilingPercent, 1)}%${row.rollTier ? ` (${row.rollTier})` : ''}` : ''}.</p>
        <p>Weight: {row.weight === null ? 'Not weighted' : scoreNumber(row.weight, 2)}. Normalized roll: {scoreNumber(row.normalizedRoll, 4)}. Contribution: {row.contribution === null ? 'Not scored' : scoreNumber(row.contribution, 3)}.</p>
        {row.valid && row.weight === null && <p>No supplied priority for this stat; no contribution assigned.</p>}
        {row.issues.length > 0 && <p className="score-issue">{row.issues.join('; ')}. Review through Edit substats.</p>}
      </li>;
    })}</ul>}
    <details className="score-method"><summary>Formula, profile and sources</summary>
      {children}
      <p>Version: {score.version}. Character weights are derived from Combat Roles, Attribute, and Scaling Stat; they are heuristic build priorities, not exact damage gain.</p>
      <p>Normalized roll = min(value / max roll, 1). Contribution = normalized roll × weight. Substat score = 100 × contribution sum / sum of top 5 unique substat weights. Final Echo score = substat score × Main Stat fit multiplier.</p>
      <p>Top 5 ideal substat weights: {score.profile.idealTypes.map(type => `${type} (${scoreNumber(score.profile.weights[type], 2)})`).join(', ') || 'None'}.</p>
      <p>No supplied priority: {score.profile.unassignedTypes.join(', ') || 'None'}.</p>
      <p>Range quality = 100 × (value − minimum) / (maximum − minimum). It is numerical range position, not probability, percentile, or character usefulness. A minimum roll has 0% quality and can still contribute to the character score.</p>
      <p>Invalid and duplicate-type rows are excluded, never clamped or rewritten in storage. Representation tolerance is 10⁻⁹ in the stored unit. A partial score keeps the full denominator.</p>
      <p>Grades: {scoreTierThresholds.map(entry => `${entry.label} ≥ ${scoreNumber(entry.threshold, 0)}%`).join('; ')}; B below 55%. Mismatched Main Stats apply a 45% multiplier and are capped at B. Grades appear only for complete scores.</p>
      <p>Researched {substatResearch.date}. {substatResearch.attribution} These are individual substat ranges, not main stats or five-Echo totals.</p>
      <ul>{substatResearch.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.name}</a></li>)}</ul>
    </details>
  </InfoDisclosure>;
}
