import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react'
import type { InferProps } from 'void'
import { Button } from '../../src/components/button'
import { FamilyIcon, MonsterCard } from '../../src/components/monsters'
import { families, monsterSearchIndex, ranks, searchMonsters, statRating } from '../../src/model'
import { catalogParams, catalogSortOptions, readCatalogFilters, sortCatalog, statSortOption, statSortOptions } from '../../src/catalog-filters'
import type { loader } from './index.server'

const pageSize = 24
const defaultFilters = readCatalogFilters(new URLSearchParams())

export default function Catalog({ monsters, statRatingCutoffs, initial }: InferProps<typeof loader>) {
  const [filter, setFilter] = useState(initial)
  useEffect(() => {
    setFilter(readCatalogFilters(new URLSearchParams(location.search)))
  }, [])
  const index = useMemo(() => monsterSearchIndex(sortCatalog(monsters, filter.sort)), [monsters, filter.sort])
  const found = searchMonsters(index, filter.q).filter((m) =>
    (!filter.family || m.family === filter.family) && (!filter.rank || m.rank === filter.rank))
  const count = Math.max(1, Math.ceil(found.length / pageSize))
  const page = Math.min(filter.page, count)
  const params = catalogParams({ ...filter, page })
  const stat = statSortOption(filter.sort)
  const active = Boolean(filter.q || filter.rank || filter.family || filter.sort !== defaultFilters.sort)

  function update(patch: Partial<typeof initial>) {
    const next = { ...filter, page: 1, ...patch }
    const query = catalogParams(next)
    history.replaceState(history.state, '', query.size ? '?' + query.toString() : '/monsters')
    setFilter(next)
  }

  function changePage(next: number) {
    update({ page: next })
    document.getElementById('catalog-results')?.scrollIntoView({ block: 'start' })
  }

  return <>
    <a className="back-link" href="/"><ArrowLeft size={16} /> ホーム</a>
    <div className="page-title"><span className="tool-icon violet"><BookOpen size={26} /></span><div>
      <h1>モンスター図鑑</h1><p>名前・図鑑番号・系統・ランクからモンスターを探す</p>
    </div></div>
    <section className="filter-panel panel" aria-label="検索条件">
      <label className="search-field"><Search size={19} /><input maxLength={80} placeholder="モンスター名・図鑑番号" aria-label="モンスター名・図鑑番号" value={filter.q} onChange={(e) => update({ q: e.target.value })} /></label>
      <label className="select-field"><span>ランク</span><select aria-label="ランク" value={filter.rank} onChange={(e) => update({ rank: e.target.value })}>
        <option value="">すべて</option>{ranks.map((rank) => <option key={rank}>{rank}</option>)}
      </select></label>
      <label className="select-field"><span>表示順</span><select value={filter.sort}
        onChange={(event) => update({ sort: event.target.value as typeof filter.sort })}>
        <optgroup label="基本">
          {Object.entries(catalogSortOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </optgroup>
        <optgroup label="能力上限">
          {statSortOptions.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
        </optgroup>
      </select></label>
      {active && <Button variant="ghost" onClick={() => update(defaultFilters)}><X size={15} /> クリア</Button>}
      <div className="family-filter" role="group" aria-label="系統">
        <button type="button" aria-pressed={!filter.family} onClick={() => update({ family: 0 })}>全系統</button>
        {families.map((family, index) =>
          <button key={family} type="button" aria-pressed={filter.family === index + 1} onClick={() => update({ family: index + 1 })}>
            <FamilyIcon family={index + 1} />{family}系
          </button>,
        )}
      </div>
    </section>
    <div className="results-heading" id="catalog-results" aria-live="polite"><SlidersHorizontal size={17} /> <strong>{found.length}</strong> 件のモンスター</div>
    {found.length ? <>
      <div className="monster-grid">{found.slice((page - 1) * pageSize, page * pageSize).map((monster, index) =>
        <MonsterCard key={monster.id} monster={monster} from={params.toString()} eager={index < 4}
          stat={stat && {
            name: stat.name,
            value: monster.statCaps?.[stat.index] ?? null,
            rating: statRating(monster.statCaps?.[stat.index], statRatingCutoffs[stat.index]),
          }} />
      )}</div>
      {count > 1 && <nav className="pagination" aria-label="結果ページ">
        <Button variant="secondary" disabled={page === 1} onClick={() => changePage(page - 1)}><ChevronLeft size={17} /> 前へ</Button>
        <span>{page} / {count}</span>
        <Button variant="secondary" disabled={page === count} onClick={() => changePage(page + 1)}>次へ <ChevronRight size={17} /></Button>
      </nav>}
    </> : <div className="empty panel">検索条件に一致するモンスターが見つかりません。</div>}
  </>
}
