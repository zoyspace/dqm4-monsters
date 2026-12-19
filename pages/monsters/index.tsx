import { familyLabel, statName } from '../../src/locale'
import { replacePageUrl, useLocale } from '../../src/use-locale'
import { useEffect, useMemo, useState, type MouseEvent } from 'react'
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react'
import type { InferProps } from 'void'
import { Button } from '../../src/components/button'
import { FamilyIcon, MonsterCard } from '../../src/components/monsters'
import { families, monsterSearchIndex, ranks, searchMonsters, statRating } from '../../src/model'
import { catalogParams, catalogSortOptions, readCatalogFilters, sortCatalog, statSortOption, statSortOptions } from '../../src/catalog-filters'
import type { loader } from './index.server'

const pageSize = 24
const englishSortLabels: Record<keyof typeof catalogSortOptions, string> = {
  'number-asc': 'Number (ascending)', 'number-desc': 'Number (descending)',
  'name-asc': 'Name (A–Z)', 'name-desc': 'Name (Z–A)',
  'rank-desc': 'Rank (highest first)', 'rank-asc': 'Rank (lowest first)', family: 'Family',
}
const defaultFilters = readCatalogFilters(new URLSearchParams())

export default function Catalog({ monsters, statRatingCutoffs, initial }: InferProps<typeof loader>) {
  const { t, locale, href } = useLocale()
  const [filter, setFilter] = useState(initial)
  useEffect(() => {
    setFilter(readCatalogFilters(new URLSearchParams(location.search)))
  }, [])
  const index = useMemo(() => monsterSearchIndex(sortCatalog(monsters, filter.sort, locale)), [monsters, filter.sort, locale])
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
    replacePageUrl(href('/monsters') + (query.size ? '?' + query.toString() : ''))
    setFilter(next)
  }

  function changePage(next: number) {
    update({ page: next })
    document.getElementById('catalog-results')?.scrollIntoView({ block: 'start' })
  }

  function clear(patch: Partial<typeof initial>, event: MouseEvent<HTMLButtonElement>) {
    // Keep a keyboard focus position without opening a native select or text keyboard on touch devices.
    event.currentTarget.parentElement?.focus({ preventScroll: true })
    update(patch)
  }

  function clearButton(label: string, patch: Partial<typeof initial>) {
    return <button type="button" className="filter-clear" aria-label={label} title={label}
      onClick={(event) => clear(patch, event)}><X size={17} aria-hidden="true" /></button>
  }

  return <>
    <a className="back-link" href={href('/')}><ArrowLeft size={16} /> {t('ホーム', 'Home')}</a>
    <div className="page-title"><span className="tool-icon violet"><BookOpen size={26} /></span><div>
      <h1>{t('モンスター図鑑', 'Monster field guide')}</h1><p>{t('名前・図鑑番号・系統・ランクからモンスターを探す', 'Find monsters by name, number, family, or rank')}</p>
    </div></div>
    <section className="filter-panel panel" aria-label={t('検索条件', 'Search filters')} tabIndex={-1}>
      <div className="search-field" tabIndex={-1}>
        <label><Search size={19} /><input maxLength={80} placeholder={t('モンスター名・図鑑番号', 'Monster name or number')}
          aria-label={t('モンスター名・図鑑番号', 'Monster name or number')} value={filter.q} onChange={(e) => update({ q: e.target.value })} /></label>
        {filter.q && clearButton(t('モンスター名・図鑑番号をクリア', 'Clear monster name or number'), { q: defaultFilters.q })}
      </div>
      <div className="select-field" tabIndex={-1}>
        <label><span>{t('ランク', 'Rank')}</span><select value={filter.rank} onChange={(e) => update({ rank: e.target.value })}>
          <option value="">{t('すべて', 'All')}</option>{ranks.map((value) => <option key={value}>{value}</option>)}
        </select></label>
        {filter.rank && clearButton(t('ランクをクリア', 'Clear rank'), { rank: defaultFilters.rank })}
      </div>
      <div className="select-field" tabIndex={-1}>
        <label><span>{t('表示順', 'Sort by')}</span><select value={filter.sort}
          onChange={(event) => update({ sort: event.target.value as typeof filter.sort })}>
          <optgroup label={t('基本', 'Basic')}>
            {Object.entries(catalogSortOptions).map(([value, label]) => <option key={value} value={value}>{t(label, englishSortLabels[value as keyof typeof catalogSortOptions])}</option>)}
          </optgroup>
          <optgroup label={t('能力上限', 'Maximum stats')}>
            {statSortOptions.map(({ value, label, index, direction }) => <option key={value} value={value}>{t(label, `${statName(index, 'en')} (${direction < 0 ? 'highest' : 'lowest'} first)`)}</option>)}
          </optgroup>
        </select></label>
        {filter.sort !== defaultFilters.sort && clearButton(t('表示順をクリア', 'Clear sort order'), { sort: defaultFilters.sort })}
      </div>
      <div className="family-filter" role="group" aria-label={t('系統', 'Family')}>
        <span className="family-option">
          <button type="button" aria-pressed={!filter.family} onClick={() => update({ family: 0 })}>{t('全系統', 'All families')}</button>
        </span>
        {families.map((family, index) =>
          <span key={family} className="family-option" tabIndex={-1}>
            <button type="button" aria-pressed={filter.family === index + 1} onClick={() => update({ family: index + 1 })}>
              <FamilyIcon family={index + 1} />{familyLabel(index + 1, locale)}
            </button>
            {filter.family === index + 1 && clearButton(t('系統をクリア', 'Clear family'), { family: defaultFilters.family })}
          </span>,
        )}
      </div>
      {active && <Button variant="ghost" onClick={(event) => clear(defaultFilters, event)}>
        <X size={16} aria-hidden="true" /> {t('すべてクリア', 'Clear all')}
      </Button>}
    </section>
    <div className="results-heading" id="catalog-results" aria-live="polite"><SlidersHorizontal size={17} /> <strong>{found.length}</strong>{t(' 件のモンスター', ' monsters found')}</div>
    {found.length ? <>
      <div className="monster-grid">{found.slice((page - 1) * pageSize, page * pageSize).map((monster, index) =>
        <MonsterCard key={monster.id} monster={monster} from={params.toString()} eager={index < 4}
          stat={stat && {
            name: statName(stat.index, locale),
            value: monster.statCaps?.[stat.index] ?? null,
            rating: statRating(monster.statCaps?.[stat.index], statRatingCutoffs[stat.index]),
          }} />
      )}</div>
      {count > 1 && <nav className="pagination" aria-label={t('結果ページ', 'Result pages')}>
        <Button variant="secondary" disabled={page === 1} onClick={() => changePage(page - 1)}><ChevronLeft size={17} />{t(' 前へ', ' Previous')}</Button>
        <span>{page} / {count}</span>
        <Button variant="secondary" disabled={page === count} onClick={() => changePage(page + 1)}>{t('次へ ', 'Next ')}<ChevronRight size={17} /></Button>
      </nav>}
    </> : <div className="empty panel">{t('検索条件に一致するモンスターが見つかりません。', 'No monsters match these filters.')}</div>}
  </>
}
