import { monsterName, type Locale } from './locale'
import { families, ranks, statNames } from './model'
import type { Monster } from './model'

export const catalogSortOptions = {
  'number-asc': '図鑑番号の昇順',
  'number-desc': '図鑑番号の降順',
  'name-asc': '名前の昇順',
  'name-desc': '名前の降順',
  'rank-desc': 'ランクが高い順',
  'rank-asc': 'ランクが低い順',
  family: '系統順',
} as const

const statKeys = ['hp', 'mp', 'attack', 'defense', 'agility', 'wisdom'] as const
type StatSort = `${typeof statKeys[number]}-${'desc' | 'asc'}`
type BasicSort = keyof typeof catalogSortOptions
type CatalogSort = BasicSort | StatSort
type CatalogMonster = Monster & { statCaps: (number | null)[] | null }

export const statSortOptions = statKeys.flatMap((key, index) => ([
  { value: `${key}-desc` as const, name: statNames[index], label: `${statNames[index]}が高い順`, index, direction: -1 },
  { value: `${key}-asc` as const, name: statNames[index], label: `${statNames[index]}が低い順`, index, direction: 1 },
]))

export function statSortOption(sort: string) {
  return statSortOptions.find((option) => option.value === sort)
}

const defaultSort: CatalogSort = 'number-asc'

export function readCatalogFilters(params: URLSearchParams) {
  const family = Number(params.get('family'))
  const rank = params.get('rank') ?? ''
  const sort = params.get('sort') ?? ''
  return {
    q: (params.get('q') ?? '').slice(0, 80),
    family: Number.isInteger(family) && family >= 1 && family <= families.length ? family : 0,
    rank: ranks.includes(rank) ? rank : '',
    sort: Object.hasOwn(catalogSortOptions, sort) ? sort as BasicSort : statSortOption(sort)?.value ?? defaultSort,
    page: Math.max(1, Number.parseInt(params.get('page') ?? '', 10) || 1),
  }
}

export function catalogParams({ q, family, rank, sort, page }: ReturnType<typeof readCatalogFilters>) {
  const params = new URLSearchParams()
  if (q) params.set('q', q)
  if (family) params.set('family', String(family))
  if (rank) params.set('rank', rank)
  if (sort !== defaultSort) params.set('sort', sort)
  if (page > 1) params.set('page', String(page))
  return params
}

const nameOrder = { ja: new Intl.Collator('ja'), en: new Intl.Collator('en') }
const byNumber = (a: Monster, b: Monster) => (a.number ?? 0) - (b.number ?? 0)
const byName = (a: Monster, b: Monster, locale: Locale) => nameOrder[locale].compare(monsterName(a, locale), monsterName(b, locale))
const byRank = (a: Monster, b: Monster) => ranks.indexOf(a.rank) - ranks.indexOf(b.rank)

const comparators: Record<BasicSort, (a: Monster, b: Monster, locale: Locale) => number> = {
  'number-asc': byNumber,
  'number-desc': (a, b) => byNumber(b, a),
  'name-asc': byName,
  'name-desc': (a, b, locale) => byName(b, a, locale),
  'rank-asc': byRank,
  'rank-desc': (a, b) => byRank(b, a),
  family: (a, b) => a.family - b.family,
}

export function sortCatalog(monsters: CatalogMonster[], sort: CatalogSort, locale: Locale = 'ja') {
  const stat = statSortOption(sort)
  const compare = stat ? (a: CatalogMonster, b: CatalogMonster) => {
    const first = a.statCaps?.[stat.index]
    const second = b.statCaps?.[stat.index]
    if (first == null || second == null) return Number(first == null) - Number(second == null)
    return (first - second) * stat.direction
  } : comparators[sort as BasicSort]

  return [...monsters].sort((a, b) => compare(a, b, locale) || byNumber(a, b))
}
