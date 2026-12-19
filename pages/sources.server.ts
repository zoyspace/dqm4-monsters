import { localeForPath } from '../src/locale'
import { defineHead } from 'void'
import { pageSeoFor } from '../src/seo'
export const head = defineHead((c) => pageSeoFor(
  '/sources', localeForPath(c.req.path), 'データ出典・更新履歴',
  'DQMモンスター図鑑のモンスター情報、配合レシピ、特技・特性の参照元と更新履歴を確認できます。',
  'Data sources and updates', 'Sources and updates for monster profiles, synthesis recipes, skills, and traits in {game}.',
))
