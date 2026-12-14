import { defineHandler, defineHead } from 'void'
import { gameTitle, pageSeo } from '../src/seo'
import { allRecipes, catalog } from '../server/catalog'
import { families, isFour } from '../src/model'

export const loader = defineHandler(async () => {
  const [monsters, recipes] = await Promise.all([catalog(), allRecipes()])
  const featured = [1, 383, 94, 360].flatMap((number) => monsters.filter((m) => m.number === number))
  return {
    featured,
    stats: [
      { value: monsters.filter((m) => m.number !== null).length, label: 'モンスター' },
      { value: recipes.length, label: '配合レシピ' },
      { value: recipes.filter(isFour).length, label: '4体配合' },
      { value: families.length, label: '系統' },
    ],
  }
})

export const head = defineHead(() => ({
  ...pageSeo('/', `${gameTitle} モンスター図鑑・配合検索`,
    '枯れ木の国のビアンカ・フローラの非公式攻略図鑑。モンスターの能力上限・耐性を比較し、配合レシピや特技・特性を調べられます。'),
  titleTemplate: '',
}))
