import { defineHandler, defineHead } from 'void'
import { gameTitle, pageSeo } from '../src/seo'
import { staticData } from '../server/static-data'
import { catalog } from '../server/catalog'

export const loader = defineHandler(async (c) => ({
  monsters: (await catalog()).filter((monster) => monster.number !== null),
  version: staticData.version,
  available: staticData.available,
  initial: {
    mode: c.req.query('mode') === 'stock' ? 'stock' as const : 'target' as const,
    target: Number(c.req.query('target')) || null,
    first: Number(c.req.query('first')) || null,
    second: Number(c.req.query('second')) || null,
    kind: c.req.query('kind') === 'four' ? 'four' as const
      : c.req.query('kind') === 'normal' ? 'normal' as const : 'all' as const,
  },
}))

export const head = defineHead(() => pageSeo(
  '/synthesis', '配合検索・レシピ一覧',
  `${gameTitle}の配合レシピを、作りたいモンスターや手持ちの素材から検索。通常配合と4体配合を絞り込めます。`,
))
