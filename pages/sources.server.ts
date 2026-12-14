import { defineHead } from 'void'
import { pageSeo } from '../src/seo'
export const head = defineHead(() => pageSeo(
  '/sources', 'データ出典・更新履歴',
  'DQMモンスター図鑑のモンスター情報、配合レシピ、特技・特性の参照元と更新履歴を確認できます。',
))
