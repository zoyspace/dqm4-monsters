import { dictionaryLabel, monsterName, numberLocale } from '../../src/locale'
import { replacePageUrl, useLocale } from '../../src/use-locale'
import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Layers3, Search } from 'lucide-react'
import type { InferProps } from 'void'
import { Button, ButtonLink } from '../../src/components/button'
import { dictionaryLabels, numberLabel, orderedTalentUnlocks, sameEffectDescription, searchKey } from '../../src/model'
import type { DictionaryKind, Reference } from '../../src/model'
import { useStaticData } from '../../src/use-static-data'
import type { loader } from './[kind].server'

export default function Reference({ kind, entries, version, id }: InferProps<typeof loader>) {
  const { t, locale, href } = useLocale()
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
    replacePageUrl(url.pathname + (url.search ? url.search : '') + url.hash)
  }
  const selected = selectedId ? entries.find((row) => row.id === selectedId) : null
  const queryKey = searchKey(query)
  const filtered = selected ? [selected] : selectedId ? [] : entries.filter((row) =>
    row.search.some((value) => value.includes(queryKey)),
  )

  return <>
    <a className="back-link" href={href('/')}><ArrowLeft size={16} /> {t('ホーム', 'Home')}</a>
    <div className="page-title"><span className="tool-icon violet"><Layers3 size={26} /></span><div>
      <h1>{t('データ集', 'Game data')}</h1><p>{t('スキル・特技・特性・出現場所・アイテムから調べる', 'Look up talents, skills, traits, locations, and items')}</p>
    </div></div>
    <nav className="reference-tabs" aria-label={t('データ分類', 'Data categories')}>{Object.keys(dictionaryLabels).map((key) =>
      <a key={key} href={href(`/reference/${key}`)} aria-current={key === kind ? 'page' : undefined}>{dictionaryLabel(key as DictionaryKind, locale)}</a>,
    )}</nav>
    {kind === null ? <div className="empty panel">{t('このデータ分類は見つかりません。', 'This data category was not found.')}</div> : <>
      {selectedId ? <div className="reference-filter"><ButtonLink variant="secondary" href={href(`/reference/${kind}`)}><ArrowLeft size={16} /> {t(`${dictionaryLabel(kind, locale)}一覧`, `All ${dictionaryLabel(kind, locale).toLowerCase()}`)}</ButtonLink></div>
        : <label className="search-field reference-filter"><Search size={18} />
          <input placeholder={t(`${dictionaryLabel(kind, locale)}を検索`, `Search ${dictionaryLabel(kind, locale).toLowerCase()}`)} aria-label={t(`${dictionaryLabel(kind, locale)}を検索`, `Search ${dictionaryLabel(kind, locale).toLowerCase()}`)} value={query} onChange={(e) => updateQuery(e.target.value)} />
        </label>}
      <div className="section-heading"><h2>{dictionaryLabel(kind, locale)}</h2><span aria-live="polite">{t(`${filtered.length} 件`, `${filtered.length} results`)}</span></div>
      {filtered.length ? <div className="reference-list">{filtered.slice(0, limit).map((row) =>
        <ReferenceRow key={row.id} row={row} kind={kind} version={version} selected={selectedId === row.id} />,
      )}</div> : <div className="empty panel">{t('一致するデータが見つかりません。', 'No matching entries found.')}</div>}
      {filtered.length > limit && <div className="pagination"><Button variant="secondary" onClick={() => setLimit(limit + 30)}>{t('さらに表示', 'Show more')}</Button></div>}
    </>}
  </>
}

function ReferenceRow({ row, kind, version, selected }: {
  row: Pick<Reference, 'id' | 'name' | 'group'>
  kind: DictionaryKind
  version: string
  selected: boolean
}) {
  const { locale } = useLocale()
  const [open, setOpen] = useState(selected)
  useEffect(() => setOpen(selected), [selected])
  return <details className="reference-row panel" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
    <summary><span>{row.name}</span>{row.group && <span className="pill">{row.group}</span>}</summary>
    {open && <ReferenceDetail kind={kind} url={`/dqm-data/${version}/reference/${locale === 'en' ? 'en/' : ''}${kind}/${row.id}.json`} />}
  </details>
}

function ReferenceDetail({ kind, url }: { kind: DictionaryKind; url: string }) {
  const { t, locale, href } = useLocale()
  const { result, retry } = useStaticData<{ entry: Reference; monsters: { id: number; number: number; name: string; english: string }[]; talents?: { id: number; name: string; points: number }[] }>(url)
  if (!result) return <div className="reference-detail" role="status">{t('読み込み中…', 'Loading…')}</div>
  if (result.error) return <div className="reference-detail" role="status">
    <p>{t('詳細を読み込めませんでした。', 'Could not load the details.')}</p>
    <Button variant="secondary" onClick={retry}>{t('再試行', 'Try again')}</Button>
  </div>
  const { entry: row, monsters } = result.data
  const duplicateEffect = kind !== 'items' && sameEffectDescription(row.name, row.description)
  return <div className="reference-detail">
    {(kind === 'skills' || kind === 'traits' || kind === 'items') && <>
      {!duplicateEffect && <>
        <h3 className="reference-effect-title">{kind === 'items' ? t('説明', 'Description') : t('効果', 'Effect')}</h3>
        <p className={kind === 'items' ? 'reference-item-description' : undefined}>{row.description ?? t('説明は登録されていません。', 'No description is recorded.')}</p>
      </>}
      {row.descriptionSource && <p className="reference-effect-source">
        {row.descriptionName && <span>{t('出典での名称：', 'Name in source: ')}{row.descriptionName} · </span>}
        <a className="text-link" href={row.descriptionSource}>{t('出典：', 'Source: ')}{row.descriptionSourceName ?? 'GameWith'} <ArrowUpRight size={13} /></a>
      </p>}
    </>}
    {kind === 'items' && <dl className="compact-data">
      <div><dt>{t('買値', 'Buy price')}</dt><dd>{row.buy == null ? '—' : `${row.buy.toLocaleString(numberLocale(locale))} G`}</dd></div>
      <div><dt>{t('売値', 'Sell price')}</dt><dd>{row.sell == null ? '—' : `${row.sell.toLocaleString(numberLocale(locale))} G`}</dd></div>
      {row.bonuses?.map(({ name, value }) => <div key={name}><dt>{name}</dt><dd>{value > 0 ? '+' : ''}{value}</dd></div>)}
    </dl>}
    {kind === 'skills' && <dl className="compact-data">
      <div><dt>{t('消費MP', 'MP cost')}</dt><dd>{row.mp ?? '—'}</dd></div>
      <div><dt>{t('威力', 'Power')}</dt><dd>{row.damage || '—'}</dd></div>
      <div><dt>{t('成功率', 'Success rate')}</dt><dd>{row.chance || '—'}</dd></div>
    </dl>}
    {(kind === 'skills' || kind === 'traits') && <>
      <h3>{t('習得できるスキル', 'Talents that teach this')}</h3>
      {result.data.talents?.length ? <ul className="data-list">
        {result.data.talents.map(({ id, name, points }) => <li key={`${id}-${points}`}>
          <a href={href(`/reference/talents?id=${id}`)}>{name}</a>
          <span className="talent-unlock-meta"><span className="data-list-number">{points}</span> SP</span>
        </li>)}
      </ul> : <p>{t('この特技を習得するスキルは登録されていません。', 'No talent that teaches this is recorded.')}</p>}
    </>}
    {kind === 'talents' && <>
      <TalentUnlocks skills={row.skills} traits={row.traits} />
      {row.unlockSource && <p>
        {row.unlockSourceName && <span>{t('出典での名称：', 'Name in source: ')}{row.unlockSourceName} · </span>}
        <a className="text-link" href={row.unlockSource}>{t('習得データの出典', 'Source for unlock data')} <ArrowUpRight size={13} /></a>
      </p>}
    </>}
    {kind !== 'skills' && <>
      <h3 className={kind === 'items' ? 'reference-drop-title' : undefined}>{kind === 'locations' ? t('出現モンスター', 'Monsters found here') : kind === 'items' ? t('ドロップするモンスター', 'Monsters that drop this') : t('所持モンスター', 'Monsters with this')}</h3>
      {monsters.length ? <div className="reference-monsters">{monsters.map((monster) =>
        <a className="pill" key={monster.id} href={href(`/monsters/${numberLabel(monster.number)}`)}>{monsterName(monster, locale)}<ArrowUpRight size={13} /></a>,
      )}</div> : <p>{t('関連モンスターの登録データはありません。', 'No related monsters are recorded.')}</p>}
    </>}
  </div>
}

function TalentUnlocks(talent: Pick<Reference, 'skills' | 'traits'>) {
  const { t, locale, href } = useLocale()
  const unlocks = orderedTalentUnlocks(talent)

  return <>
    <h3>{t('習得する特技・特性', 'Skills and traits learned')}</h3>
    {unlocks.length ? <ul className="data-list">
      {unlocks.map(({ id, name, points, kind }, index) => <li key={`${kind}-${id}-${points}-${index}`}>
        <a href={href(`/reference/${kind}?id=${id}`)}>{name}</a>
        <span className="talent-unlock-meta">
          {dictionaryLabel(kind, locale)} · <span className="data-list-number">{points}</span> SP
        </span>
      </li>)}
    </ul> : <p>{t('習得データは登録されていません。', 'No unlock data is recorded.')}</p>}
  </>
}
