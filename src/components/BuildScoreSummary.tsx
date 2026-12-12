import { getScoreGradeIcon } from '../iconAssets';
import type { CharacterBuildScore } from '../utils/buildScoring';

interface Props {
  characterName: string;
  buildScore: CharacterBuildScore;
}

export default function BuildScoreSummary({ characterName, buildScore }: Props) {
  const { pillars, bottlenecks, grade, gradeColor, totalScore } = buildScore;
  const gradeIconSrc = getScoreGradeIcon(buildScore.available ? grade : 'Unavailable');

  const statsTooltip = pillars.stats.items
    .map(item => `${item.label}: ${Math.round(item.actual)}${item.unit} / ${item.target}${item.unit}`)
    .join(' · ');

  const pillarCards = [
    {
      id: 'echoes',
      label: 'Echoes',
      weight: '50%',
      score: pillars.echoes.score,
      meta: `${pillars.echoes.equippedCount}/5 · Cost ${pillars.echoes.totalCost}/12`,
      tooltip: pillars.echoes.costPenaltyApplied
        ? `Average Echo score ${pillars.echoes.rawAverage.toFixed(1)} × 0.95 (Cost < 12)`
        : `Average across 5 Echo slots: ${pillars.echoes.rawAverage.toFixed(1)}`,
    },
    {
      id: 'stats',
      label: 'Stats',
      weight: '25%',
      score: pillars.stats.score,
      meta: pillars.stats.items.map(item => item.label).join(' · '),
      tooltip: `${pillars.stats.estimated ? 'Estimated' : 'Final'} stats — ${statsTooltip}`,
    },
    {
      id: 'sonata',
      label: 'Sonata',
      weight: '15%',
      score: pillars.sonata.score,
      meta: pillars.sonata.label,
      tooltip: pillars.sonata.reason,
    },
    {
      id: 'weapon',
      label: 'Weapon',
      weight: '10%',
      score: pillars.weapon.score,
      meta: pillars.weapon.label,
      tooltip: pillars.weapon.reason,
    },
  ] as const;

  return (
    <section className="build-score-card" aria-label={`${characterName} build score summary`}>
      <div className="build-score-header">
        <div className="build-score-headline">
          {gradeIconSrc && (
            <img
              src={gradeIconSrc}
              alt={`Grade ${buildScore.available ? grade : 'Unavailable'}`}
              className="build-score-grade-icon"
            />
          )}
          <div>
            <p className="score-kicker">Character Build Score</p>
            <div className="build-score-value-row">
              <strong className="build-score-total">
                {buildScore.available ? totalScore.toFixed(1) : 'Unavailable'}
              </strong>
              {buildScore.available && <span className="build-score-max">/ 100</span>}
              {buildScore.available && (
                <span className={`score-grade-label ${gradeColor}`}>Grade {grade}</span>
              )}
            </div>
          </div>
        </div>
        <div className="build-score-active-sets" aria-label="Active Sonata sets">
          {pillars.sonata.activeSets.length > 0 ? (
            pillars.sonata.activeSets.map(set => (
              <span key={set.setId} className="active-sonata-tag">
                {set.name} · {set.pieces}-pc
              </span>
            ))
          ) : (
            <span className="active-sonata-empty">No active Sonata bonus</span>
          )}
        </div>
      </div>

      <div className="build-score-pillars">
        {pillarCards.map(pillar => (
          <div key={pillar.id} className="build-pillar-item" title={pillar.tooltip}>
            <div className="build-pillar-top">
              <span className="build-pillar-name">
                {pillar.label} <span className="build-pillar-weight">{pillar.weight}</span>
              </span>
              <strong className="build-pillar-score">{pillar.score.toFixed(1)}</strong>
            </div>
            <div className="build-pillar-bar" aria-hidden="true">
              <div
                className="build-pillar-fill"
                style={{ width: `${Math.min(100, Math.max(0, pillar.score))}%` }}
              />
            </div>
            <span className="build-pillar-meta">{pillar.meta}</span>
          </div>
        ))}
      </div>

      {bottlenecks.length > 0 && (
        <div className="build-score-bottlenecks" aria-label="Build bottlenecks">
          <p className="build-bottlenecks-heading">Bottlenecks to fix</p>
          <ul>
            {bottlenecks.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
