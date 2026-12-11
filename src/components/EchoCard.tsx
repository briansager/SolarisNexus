import { useEffect, useRef, useState } from 'react';
import type { Echo, Character } from '../types';
import { echoDatabase } from '../echoData';
import { sonataData } from '../sonataData';
import { scoreEchoSubstats, scoreLabel } from '../scoring';
import ScoreDetails from './ScoreDetails';
import { getEchoIcon, getSonataIcon } from '../iconAssets';
import { secondaryMainStat, statLabel, statValue } from '../echoModel';
import EchoEditor from './EchoEditor';

interface Props { echo: Echo; index: number; character: Character; showScore?: boolean; onChange: (index: number, echo: Echo) => void; }
export default function EchoCard({ echo, index, character, onChange, showScore = true }: Props) {
  const [field, setField] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const data = echoDatabase.find(row => row.id === echo.echoId);
  const secondary = secondaryMainStat(echo);
  const score = scoreEchoSubstats(echo, showScore ? character.weights : {});
  const open = (button: HTMLButtonElement, target: string) => { trigger.current = button; setField(target); };
  const close = () => setField(null);
  useEffect(() => { if (field === null) trigger.current?.focus(); }, [field]);
  return <article className="equipped-echo" data-cost={echo.cost} aria-label={`Echo slot ${index + 1}: ${data?.name ?? 'Unknown'}`}>
    <div className="echo-card-top"><span>Slot {index + 1}</span><button type="button" className="echo-edit" onClick={event => open(event.currentTarget, 'echo')}>Edit<span className="sr-only"> Echo slot {index + 1}</span></button></div>
    {showScore && <p className="echo-substat-score">Substat score <strong>{scoreLabel(score)}</strong></p>}
    <div className="echo-art-area echo-identity-area"><button className="echo-identity" type="button" aria-label={`${data ? 'Change' : 'Choose'} Echo in slot ${index + 1}${data ? `: ${data.name}` : ''}`} aria-haspopup="dialog" onClick={event => open(event.currentTarget, 'choose')}><span className="echo-artwork">{data ? <img src={getEchoIcon(echo.echoId)} alt="" /> : <span className="echo-empty-art" aria-hidden="true">＋</span>}</span><span className="echo-identity-name">{data?.name ?? 'Choose Echo'}</span></button>
      <button type="button" className="echo-set" aria-label={`Slot ${index + 1} Sonata: ${sonataData.find(row => row.id === echo.setId)?.name ?? 'Unknown'}`} onClick={event => open(event.currentTarget, 'set')}><img src={getSonataIcon(echo.setId)} alt="" />{!echo.setId && '?'}</button>
      <button type="button" className="echo-cost" aria-label={`Slot ${index + 1} cost ${echo.cost}`} onClick={event => open(event.currentTarget, 'cost')}>{echo.cost}</button>
    </div>
    <button type="button" className="echo-primary echo-field" aria-label={`Edit slot ${index + 1} primary main stat`} onClick={event => open(event.currentTarget, 'main')}><span>{statLabel(echo.mainStat)}</span><strong>{statValue(echo.mainStat, echo.mainStatValue)}</strong></button>
    <button type="button" className="echo-secondary echo-field" aria-label={`Edit slot ${index + 1} secondary main stat`} onClick={event => open(event.currentTarget, 'secondary')}><span>{secondary?.type ?? 'Secondary stat'}</span><strong>{secondary?.value ?? 'Unknown'}</strong></button>
    <div className="echo-substats">{Array.from({ length: 5 }, (_, row) => { const stat = echo.subStats[row]; return <button type="button" className="echo-field" key={row} aria-label={`Edit slot ${index + 1} substat ${row + 1}`} onClick={event => open(event.currentTarget, `sub-${row}`)}><span>{stat ? statLabel(stat.type) : `Substat ${row + 1}`}</span><span>{stat ? statValue(stat.type, stat.value) : 'Unknown'}</span></button>; })}</div>
    <ScoreDetails score={score} label={`Echo slot ${index + 1}`} />
    {score.status !== 'complete' && <button type="button" className="score-correct" onClick={event => open(event.currentTarget, `sub-${Math.min(4, score.rows.find(row => !row.valid)?.index ?? 0)}`)}>Edit substats<span className="sr-only"> for Echo slot {index + 1}</span></button>}
    {field && <EchoEditor echo={echo} index={index} initialField={field} onClose={close} onSave={next => { onChange(index, next); close(); }} />}
  </article>;
}
