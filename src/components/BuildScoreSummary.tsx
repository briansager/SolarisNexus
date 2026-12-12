import { useEffect, useRef, useState } from 'react';
import { getScoreGradeIcon } from '../iconAssets';
import type { CharacterBuildScore } from '../utils/buildScoring';
import { copyBuildCardToClipboard, downloadBuildCardPng } from '../utils/exportBuildCard';
import type { BuildCardExportData } from '../utils/exportBuildCard';

interface Props {
  characterName: string;
  buildScore: CharacterBuildScore;
  exportData?: BuildCardExportData;
}

export default function BuildScoreSummary({ characterName, buildScore, exportData }: Props) {
  const [exportState, setExportState] = useState<'idle' | 'rendering'>('idle');
  const [exportFeedback, setExportFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    };
  }, []);

  const flashFeedback = (kind: 'success' | 'error', text: string) => {
    setExportFeedback({ kind, text });
    if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    feedbackTimer.current = setTimeout(() => setExportFeedback(null), 4000);
  };

  const handleDownloadPng = async () => {
    if (!exportData || exportState === 'rendering') return;
    setExportState('rendering');
    try {
      const filename = await downloadBuildCardPng(exportData);
      flashFeedback('success', `Saved ${filename}`);
    } catch (cause) {
      flashFeedback('error', cause instanceof Error ? cause.message : 'Failed to export PNG card.');
    } finally {
      setExportState('idle');
    }
  };

  const handleCopyPng = async () => {
    if (!exportData || exportState === 'rendering') return;
    setExportState('rendering');
    try {
      const result = await copyBuildCardToClipboard(exportData);
      flashFeedback(result.ok ? 'success' : 'error', result.message);
    } catch (cause) {
      flashFeedback('error', cause instanceof Error ? cause.message : 'Failed to copy PNG card.');
    } finally {
      setExportState('idle');
    }
  };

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
      tooltip: `${pillars.stats.estimated ? 'Estimated' : 'Final'} stats${pillars.stats.estimated && pillars.stats.forteBonuses.activeNodeCount > 0 ? ` (incl. ${pillars.stats.forteBonuses.activeNodeCount} Forte stat ${pillars.stats.forteBonuses.activeNodeCount === 1 ? 'node' : 'nodes'})` : ''} — ${statsTooltip}`,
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
        <div className="build-score-header-right">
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
          {exportData && (
            <div className="build-card-export-actions">
              <button
                type="button"
                className="build-export-btn"
                disabled={exportState === 'rendering'}
                onClick={handleDownloadPng}
                title={`Download 1600×900 HiDPI PNG build showcase card for ${characterName}`}
              >
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 15.5h12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{exportState === 'rendering' ? 'Rendering…' : 'Export Card (PNG)'}</span>
              </button>
              <button
                type="button"
                className="build-export-btn build-export-copy-btn"
                disabled={exportState === 'rendering'}
                onClick={handleCopyPng}
                aria-label={`Copy ${characterName} build card PNG to clipboard`}
                title="Copy build card PNG to clipboard"
              >
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <rect x="7" y="7" width="9" height="9" rx="1.8" />
                  <path d="M13 7V5.2A1.2 1.2 0 0 0 11.8 4H5.2A1.2 1.2 0 0 0 4 5.2v6.6A1.2 1.2 0 0 0 5.2 13H7" strokeLinecap="round" />
                </svg>
                <span>Copy PNG</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {exportFeedback && (
        <p role="status" className={`build-export-feedback is-${exportFeedback.kind}`}>
          {exportFeedback.text}
        </p>
      )}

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
