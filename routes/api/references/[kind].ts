import { defineHandler } from 'void'
import { references } from '../../../server/catalog'
import { dictionaryLabels } from '../../../src/model'
import type { DictionaryKind } from '../../../src/model'
export const GET = defineHandler(async (c) => {
  const kind = c.req.param('kind') as DictionaryKind
  if (!Object.hasOwn(dictionaryLabels, kind)) return c.json({ error: '分類が見つかりません' }, 404)
  return c.json(await references(kind))
})
