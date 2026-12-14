import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Layers3, Search } from 'lucide-react'
import type { InferProps } from 'void'
import { Button, ButtonLink } from '../../src/components/button'
import { dictionaryLabels, numberLabel, orderedTalentUnlocks, sameEffectDescription, searchKey } from '../../src/model'
import type { DictionaryKind, Reference } from '../../src/model'
import { useStaticData } from '../../src/use-static-data'
import type { loader } from './[kind].server'

export default function Reference({ kind, entries, version, id }: InferProps<typeof loader>) {
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(30)
  const [selectedId, setSelectedId] = useState(id)
  useEffect(() => {
    setQuery(new URLSearchParams(location.search).get('q') ?? '')
    const selectFromUrl = () => {
      const hashId = kind === 'talents' ? /^#skill-(\d+)$/.exec(location.hash)?.[1] : null
      setSelectedId(Number(hashId ?? new URLSearchParams(location.search).get('id')) || null)
    }
    selectFromUrl()
    window.addEventListener('hashchange', selectFromUrl)
    return () => window.removeEventListener('hashchange', selectFromUrl)
  }, [kind])
  function updateQuery(value: string) {
    setQuery(value)
    setLimit(30)
    const url = new URL(location.href)
    if (value) url.searchParams.set('q', value)
    else url.searchParams.delete('q')
    history.replaceState(history.state, '', url.pathname + (url.search ? url.search : '') + url.hash)
  }
  const selected = selectedId ? entries.find((row) => row.id === selectedId) : null
  const queryKey = searchKey(query)
  const filtered = selected ? [selected] : selectedId ? [] : entries.filter((row) =>
    row.search.some((value) => value.includes(queryKey)),
  )

  return <>
    <a className="back-link" href="/"><ArrowLeft size={16} /> ホーム</a>
    <div className="page-title"><span className="tool-icon violet"><Layers3 size={26} /></span><div>
      <h1>データ集</h1><p>スキル・特技・特性・出現場所・アイテムから調べる</p>
    </div></div>
    <nav className="reference-tabs" aria-label="データ分類">{Object.entries(dictionaryLabels).map(([key, label]) =>
      <a key={key} href={`/reference/${key}`} aria-current={key === kind ? 'page' : undefined}>{label}</a>,
    )}</nav>
    {kind === null ? <div className="empty panel">このデータ分類は見つかりません。</div> : <>
      {selectedId ? <div className="reference-filter"><ButtonLink variant="secondary" href={`/reference/${kind}`}><ArrowLeft size={16} /> {dictionaryLabels[kind]}一覧</ButtonLink></div>
        : <label className="search-field reference-filter"><Search size={18} />
          <input placeholder={`${dictionaryLabels[kind]}を検索`} aria-label={`${dictionaryLabels[kind]}を検索`} value={query} onChange={(e) => updateQuery(e.target.value)} />
        </label>}
      <div className="section-heading"><h2>{dictionaryLabels[kind]}</h2><span aria-live="polite">{filtered.length} 件</span></div>
      {filtered.length ? <div className="reference-list">{filtered.slice(0, limit).map((row) =>
        <ReferenceRow key={row.id} row={row} kind={kind} version={version} selected={selectedId === row.id} />,
      )}</div> : <div className="empty panel">一致するデータが見つかりません。</div>}
      {filtered.length > limit && <div className="pagination"><Button variant="secondary" onClick={() => setLimit(limit + 30)}>さらに表示</Button></div>}
    </>}
  </>
}

function ReferenceRow({ row, kind, version, selected }: {
  row: Pick<Reference, 'id' | 'name' | 'group'>
  kind: DictionaryKind
  version: string
  selected: boolean
}) {
  const [open, setOpen] = useState(selected)
  useEffect(() => setOpen(selected), [selected])
  return <details className="reference-row panel" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
    <summary><span>{row.name}</span>{row.group && <span className="pill">{row.group}</span>}</summary>
    {open && <ReferenceDetail kind={kind} url={`/dqm-data/${version}/reference/${kind}/${row.id}.json`} />}
  </details>
}

function ReferenceDetail({ kind, url }: { kind: DictionaryKind; url: string }) {
  const { result, retry } = useStaticData<{ entry: Reference; monsters: { id: number; number: number; name: string }[]; talents?: { id: number; name: string; points: number }[] }>(url)
  if (!result) return <div className="reference-detail" role="status">読み込み中…</div>
  if (result.error) return <div className="reference-detail" role="status">
    <p>詳細を読み込めませんでした。</p>
    <Button variant="secondary" onClick={retry}>再試行</Button>
  </div>
  const { entry: row, monsters } = result.data
  const duplicateEffect = kind !== 'items' && sameEffectDescription(row.name, row.description)
  return <div className="reference-detail">
    {(kind === 'skills' || kind === 'traits' || kind === 'items') && <>
      {!duplicateEffect && <>
        <h3 className="reference-effect-title">{kind === 'items' ? '説明' : '効果'}</h3>
        <p className={kind === 'items' ? 'reference-item-description' : undefined}>{row.description ?? '説明は登録されていません。'}</p>
      </>}
      {row.descriptionSource && <p className="reference-effect-source">
        {row.descriptionName && <span>出典での名称：{row.descriptionName} · </span>}
        <a className="text-link" href={row.descriptionSource}>出典：{row.descriptionSourceName ?? 'GameWith'} <ArrowUpRight size={13} /></a>
      </p>}
    </>}
    {kind === 'items' && <dl className="compact-data">
      <div><dt>買値</dt><dd>{row.buy == null ? '—' : `${row.buy.toLocaleString('ja-JP')} G`}</dd></div>
      <div><dt>売値</dt><dd>{row.sell == null ? '—' : `${row.sell.toLocaleString('ja-JP')} G`}</dd></div>
      {row.bonuses?.map(({ name, value }) => <div key={name}><dt>{name}</dt><dd>{value > 0 ? '+' : ''}{value}</dd></div>)}
    </dl>}
    {kind === 'skills' && <dl className="compact-data">
      <div><dt>消費MP</dt><dd>{row.mp ?? '—'}</dd></div>
      <div><dt>威力</dt><dd>{row.damage || '—'}</dd></div>
      <div><dt>成功率</dt><dd>{row.chance || '—'}</dd></div>
    </dl>}
    {(kind === 'skills' || kind === 'traits') && <>
      <h3>習得できるスキル</h3>
      {result.data.talents?.length ? <ul className="data-list">
        {result.data.talents.map(({ id, name, points }) => <li key={`${id}-${points}`}>
          <a href={`/reference/talents?id=${id}`}>{name}</a>
          <span className="talent-unlock-meta"><span className="data-list-number">{points}</span> SP</span>
        </li>)}
      </ul> : <p>この特技を習得するスキルは登録されていません。</p>}
    </>}
    {kind === 'talents' && <>
      <TalentUnlocks skills={row.skills} traits={row.traits} />
      {row.unlockSource && <p>
        {row.unlockSourceName && <span>出典での名称：{row.unlockSourceName} · </span>}
        <a className="text-link" href={row.unlockSource}>習得データの出典 <ArrowUpRight size={13} /></a>
      </p>}
    </>}
    {kind !== 'skills' && <>
      <h3 className={kind === 'items' ? 'reference-drop-title' : undefined}>{kind === 'locations' ? '出現モンスター' : kind === 'items' ? 'ドロップするモンスター' : '所持モンスター'}</h3>
      {monsters.length ? <div className="reference-monsters">{monsters.map((monster) =>
        <a className="pill" key={monster.id} href={`/monsters/${numberLabel(monster.number)}`}>{monster.name}<ArrowUpRight size={13} /></a>,
      )}</div> : <p>関連モンスターの登録データはありません。</p>}
    </>}
  </div>
}

function TalentUnlocks(talent: Pick<Reference, 'skills' | 'traits'>) {
  const unlocks = orderedTalentUnlocks(talent)

  return <>
    <h3>習得する特技・特性</h3>
    {unlocks.length ? <ul className="data-list">
      {unlocks.map(({ id, name, points, kind }, index) => <li key={`${kind}-${id}-${points}-${index}`}>
        <a href={`/reference/${kind}?id=${id}`}>{name}</a>
        <span className="talent-unlock-meta">
          {dictionaryLabels[kind]} · <span className="data-list-number">{points}</span> SP
        </span>
      </li>)}
    </ul> : <p>習得データは登録されていません。</p>}
  </>
}
