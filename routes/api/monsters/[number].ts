import { defineHandler } from 'void'
import { monsterDetail } from '../../../server/catalog'
export const GET = defineHandler(async (c) => {
  const monster = await monsterDetail(c.req.param('number'))
  return monster ? c.json(monster) : c.json({ error: 'モンスターが見つかりません' }, 404)
})
