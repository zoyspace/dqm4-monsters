import { localeForPath } from '../../src/locale'
import { defineHandler, defineHead } from 'void'
import { gameTitle, pageSeoFor } from '../../src/seo'
import { catalogWithStatCaps } from '../../server/catalog'
import { staticData } from '../../server/static-data'
import { readCatalogFilters } from '../../src/catalog-filters'

export const loader = defineHandler(async (c) => ({
  monsters: await catalogWithStatCaps(),
  statRatingCutoffs: staticData.statRatingCutoffs,
  initial: readCatalogFilters(new URL(c.req.url).searchParams),
}))

export const head = defineHead((c) => pageSeoFor(
  '/monsters', localeForPath(c.req.path), 'モンスター一覧・能力上限比較',
  `${gameTitle}のモンスターを名前・図鑑番号・系統・ランクで検索し、HPや攻撃力などの能力上限で並べ替えられます。`,
  'Monsters and maximum stats', 'Search monsters in {game} by name, number, family, or rank and compare their maximum stats.',
))
