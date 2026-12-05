import { useId, useState } from 'react';
import type { CharacterReference, Provenance, UpgradeCost, WeaponReference } from '../referenceTypes';
import { checkpointSecondary, totalUpgradeCosts } from '../referenceTypes';
import { getWeapon } from '../weaponData';
import WeaponPassiveDetails from './WeaponPassiveDetails';

const summaryStyle = 'cursor-pointer rounded py-2 font-semibold text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400';
const blockStyle = 'mt-3 min-w-0 rounded-lg border border-slate-700 bg-slate-900/50 p-3 text-sm';
const number = (value: number) => value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function SourceNote({ provenance }: { provenance: Provenance }) {
  return <>
    <p className="my-2 text-xs text-slate-400">{provenance.source}. Not independently verified. Reference preview only; these values and conditional effects do not change your build, Echo scores, or character totals.</p>
    <details className="my-2">
      <summary className={summaryStyle}>Missing data and source limitations</summary>
      <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300">{provenance.unresolved.map(note => <li key={note}>{note}</li>)}</ul>
    </details>
  </>;
}

function Descriptions({ lines }: { lines: readonly string[] }) {
  return <div className="space-y-2 text-sm leading-relaxed text-slate-300">{lines.map((line, index) => <p key={index}>{line}</p>)}</div>;
}

function Costs({ costs, title }: { costs: readonly UpgradeCost[]; title: string }) {
  const total = totalUpgradeCosts(costs);
  return <details className={blockStyle}>
    <summary className={summaryStyle}>{title}</summary>
    <ul className="space-y-2">{costs.map(cost => <li key={`${cost.from}-${cost.to}`}>
      <strong>{cost.from} → {cost.to}:</strong> {cost.shellCredit.toLocaleString('en-US')} Shell Credit
      {Object.entries(cost.materials).map(([name, count]) => <span key={name} className="block pl-3 text-slate-300">{name} ×{count}</span>)}
    </li>)}</ul>
    <p className="mt-3 font-semibold">Calculated transition total: {total.shellCredit.toLocaleString('en-US')} Shell Credit</p>
    <ul className="text-slate-300">{Object.entries(total.materials).map(([name, count]) => <li key={name}>{name} ×{count}</li>)}</ul>
  </details>;
}

export function CharacterReferenceDetails({ reference, characterName }: { reference: CharacterReference; characterName: string }) {
  return <details className={`${blockStyle} mb-4`}>
    <summary className={summaryStyle}>{characterName} character details</summary>
    <h2 className="my-2 text-lg font-bold">{reference.title}</h2>
    <p className="text-xs text-slate-300">{reference.roles.join(' · ')}</p>
    <p className="mt-2 text-sm">Supplied weapon recommendation: {getWeapon(reference.recommendedWeaponId)?.name ?? reference.recommendedWeaponId}. Previewing does not equip it.</p>
    <SourceNote provenance={reference.provenance} />
    <details className={blockStyle}>
      <summary className={summaryStyle}>{characterName} base-stat checkpoints</summary>
      <p className="mb-2 text-xs text-slate-400">Only supplied checkpoints. Equal levels before and after ascension are different states. No intermediate levels or baseline Crit/ER values are available.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <caption className="sr-only">{characterName} base stats by ascension phase and level</caption>
          <thead><tr>{['Phase', 'Level', 'HP', 'ATK', 'DEF'].map(label => <th className="p-2" scope="col" key={label}>{label}</th>)}</tr></thead>
          <tbody>{reference.checkpoints.map(row => <tr key={`${row.ascension}-${row.level}`} className="border-t border-slate-700">
            <th className="p-2" scope="row">{row.ascension}✦</th><td className="p-2">{row.level}/{row.levelCap}</td><td className="p-2">{number(row.baseHp)}</td><td className="p-2">{number(row.baseAtk)}</td><td className="p-2">{number(row.baseDef)}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </details>
    <Costs costs={reference.ascensionCosts} title={`${characterName} ascension costs`} />
    <details className={blockStyle}>
      <summary className={summaryStyle}>Forms and core mechanics</summary>
      <Descriptions lines={reference.mechanics} />
    </details>
    {reference.modes.map(mode => <details className={blockStyle} key={mode.id}>
      <summary className={summaryStyle}>Resonance Mode — {mode.id}</summary>
      <Descriptions lines={mode.descriptions} />
    </details>)}

  </details>;
}

export function WeaponReferenceDetails({ reference, name, selectedRank }: { reference: WeaponReference; name: string; selectedRank?: number }) {
  const [rank, setRank] = useState('');
  const selectId = useId();
  const previewRank = reference.passive.ranks.find(row => String(row.rank) === rank);
  const secondaryLabel = reference.checkpoints[0] ? checkpointSecondary(reference.checkpoints[0]).label : 'Secondary stat';
  return <details className={blockStyle}>
    <summary className={summaryStyle}>{name} progression &amp; passive</summary>
    <SourceNote provenance={reference.provenance} />
    <p className="text-xs text-slate-300">Acquisition: {reference.acquisition} · Supplied release date: {reference.releaseDate}</p>
    <p className="mt-2 text-xs text-slate-300">{reference.recommendation}</p>
    <details className={blockStyle}>
      <summary className={summaryStyle}>Weapon stat checkpoints</summary>
      <p className="mb-2 text-xs text-slate-400">Percentage values use percentage points (5.4 means 5.4%). Intermediate levels are unavailable.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <caption className="sr-only">{name} base ATK and {secondaryLabel} by phase and level</caption>
          <thead><tr>{['Phase', 'Level', 'Base ATK', secondaryLabel].map(label => <th className="p-2" scope="col" key={label}>{label}</th>)}</tr></thead>
          <tbody>{reference.checkpoints.map(row => <tr key={`${row.ascension}-${row.level}`} className="border-t border-slate-700">
            <th className="p-2" scope="row">{row.ascension}✦</th><td className="p-2">{row.level}/{row.levelCap}</td><td className="p-2">{row.baseAtk}</td><td className="p-2">{checkpointSecondary(row).value.toFixed(1)}%</td>
          </tr>)}</tbody>
        </table>
      </div>
    </details>
    {selectedRank === undefined && <details className={blockStyle}>
      <summary className={summaryStyle}>Passive: {reference.passive.name}</summary>
      <label htmlFor={selectId} className="mt-3 block text-sm">Passive rank preview (does not change build rank)</label>
      <select id={selectId} value={rank} onChange={event => setRank(event.target.value)} className="my-2 min-h-11 max-w-full rounded border border-slate-600 bg-slate-800 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
        <option value="">Choose rank to preview</option>
        {reference.passive.ranks.map(row => <option key={row.rank} value={row.rank}>Rank {row.rank}</option>)}
      </select>
      {previewRank ? <WeaponPassiveDetails reference={reference} rank={previewRank.rank} /> : <p className="text-xs text-slate-400">Choose a rank to inspect its parameters. No passive is activated.</p>}
    </details>}
    <Costs costs={reference.passive.rankUpgradeCosts} title="Passive rank upgrade costs (separate from ascension)" />
    <Costs costs={reference.ascensionCosts} title="Weapon ascension costs" />
  </details>;
}
