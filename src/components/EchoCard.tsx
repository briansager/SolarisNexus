import { useEffect, useRef, useState } from 'react';
import type { Echo, Character } from '../types';
import { echoDatabase } from '../echoData';
import { sonataData } from '../sonataData';
import { getScoreTier, scoreEchoSubstats, scoreLabel, scoreNumber } from '../scoring';
import ScoreDetails from './ScoreDetails';
import { getEchoIcon, getSonataIcon } from '../iconAssets';
import { secondaryMainStat, statLabel, statValue } from '../echoModel';
import EchoEditor from './EchoEditor';

const shortSubstatName: Readonly<Record<string, string>> = {
  'Basic Attack DMG Bonus': 'Basic DMG',
  'Heavy Attack DMG Bonus': 'Heavy DMG',
  'Resonance Skill DMG Bonus': 'Skill DMG',
  'Resonance Liberation DMG Bonus': 'Lib DMG',
  'Energy Regen': 'ER',
  'Crit Rate': 'CR',
  'Crit DMG': 'CD',
};

const compactStat = (type: string): string => shortSubstatName[type] ?? type;

interface Props { echo: Echo; index: number; character: Character; showScore?: boolean; onChange: (index: number, echo: Echo) => void; }
export default function EchoCard({ echo, index, character, onChange, showScore = true }: Props) {
  const [field, setField] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const data = echoDatabase.find(row => row.id === echo.echoId);
  const secondary = secondaryMainStat(echo);
  const score = scoreEchoSubstats(echo, showScore ? character : {});
  const tier = score.status === 'complete' ? getScoreTier(score.score, score.mainStat?.fit) : null;
  const open = (button: HTMLButtonElement, target: string) => { trigger.current = button; setField(target); };
  const close = () => setField(null);
  useEffect(() => { if (field === null) trigger.current?.focus(); }, [field]);

  const contributingTooltip = score.rows
    .filter(row => row.contributing && row.type)
    .map(row => `${row.type}: +${scoreNumber(row.contribution, 2)} (w=${row.weight})`)
    .join(', ');

  return <article className="equipped-echo" data-cost={echo.cost} aria-label={`Echo slot ${index + 1}: ${data?.name ?? 'Unknown'}`}>
    <div className="echo-card-top"><span>Slot {index + 1}</span><button type="button" className="echo-edit" onClick={event => open(event.currentTarget, 'echo')}>Edit<span className="sr-only"> Echo slot {index + 1}</span></button></div>
    {showScore && <p className="echo-substat-score"><span>Echo score</span><strong>{scoreLabel(score)}{tier && <span className={`echo-grade-badge ${tier.color}`}> · {tier.label}</span>}</strong></p>}
    {showScore && score.profile.available && (
      <div className="echo-score-meta">
        {score.mainStat && (
          <span className="echo-main-fit" data-fit={score.mainStat.fit} title={score.mainStat.reason}>
            Main: {score.mainStat.label}
          </span>
        )}
        <span className="echo-contrib-summary" title={contributingTooltip || 'No weighted substats matched'}>
          {score.contributingStats.length > 0
            ? `Scored: ${score.contributingStats.map(compactStat).join(', ')}`
            : 'Scored: None'}
        </span>
      </div>
    )}
    <div className="echo-art-area echo-identity-area"><button className="echo-identity" type="button" aria-label={`${data ? 'Change' : 'Choose'} Echo in slot ${index + 1}${data ? `: ${data.name}` : ''}`} aria-haspopup="dialog" onClick={event => open(event.currentTarget, 'choose')}><span className="echo-artwork">{data ? <img src={getEchoIcon(echo.echoId)} alt="" /> : <span className="echo-empty-art" aria-hidden="true">＋</span>}</span><span className="echo-identity-name">{data?.name ?? 'Choose Echo'}</span></button>
      <button type="button" className="echo-set" aria-label={`Slot ${index + 1} Sonata: ${sonataData.find(row => row.id === echo.setId)?.name ?? 'Unknown'}`} onClick={event => open(event.currentTarget, 'set')}>{(() => { const icon = echo.setId ? getSonataIcon(echo.setId) : undefined; return icon ? <img src={icon} alt="" /> : '?'; })()}</button>
      <button type="button" className="echo-cost" aria-label={`Slot ${index + 1} cost ${echo.cost}`} onClick={event => open(event.currentTarget, 'cost')}>{echo.cost}</button>
    </div>
    <button type="button" className="echo-primary echo-field" aria-label={`Edit slot ${index + 1} primary main stat`} onClick={event => open(event.currentTarget, 'main')}><span>{statLabel(echo.mainStat)}</span><strong>{statValue(echo.mainStat, echo.mainStatValue)}</strong></button>
    <button type="button" className="echo-secondary echo-field" aria-label={`Edit slot ${index + 1} secondary main stat`} onClick={event => open(event.currentTarget, 'secondary')}><span>{secondary?.type ?? 'Secondary stat'}</span><strong>{secondary?.value ?? 'Unknown'}</strong></button>
    <div className="echo-substats">{Array.from({ length: 5 }, (_, row) => {
      const stat = echo.subStats[row];
      const rowScore = score.rows[row];
      return <button
        type="button"
        className="echo-field"
        key={row}
        data-contributing={rowScore?.contributing ? 'true' : undefined}
        title={rowScore?.contributing ? `Contributed ${scoreNumber(rowScore.contribution, 3)} / ${scoreNumber(rowScore.weight, 2)}` : undefined}
        aria-label={`Edit slot ${index + 1} substat ${row + 1}`}
        onClick={event => open(event.currentTarget, `sub-${row}`)}
      ><span>{stat ? statLabel(stat.type) : `Substat ${row + 1}`}</span><span>{stat ? statValue(stat.type, stat.value) : 'Unknown'}</span></button>;
    })}</div>
    <ScoreDetails score={score} label={`Echo slot ${index + 1}`} />
    {score.status !== 'complete' && <button type="button" className="score-correct" onClick={event => open(event.currentTarget, `sub-${Math.min(4, score.rows.find(row => !row.valid)?.index ?? 0)}`)}>Edit substats<span className="sr-only"> for Echo slot {index + 1}</span></button>}
    {field && <EchoEditor echo={echo} index={index} initialField={field} onClose={close} onSave={next => { onChange(index, next); close(); }} />}
  </article>;
}
