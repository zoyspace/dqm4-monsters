import { enGameTitle, localeForPath } from '../src/locale'
import { defineHandler, defineHead } from 'void'
import { gameTitle, pageSeo } from '../src/seo'
import { allRecipes, catalog } from '../server/catalog'
import { families, isFour } from '../src/model'

export const loader = defineHandler(async (c) => {
  const english = localeForPath(c.req.path) === 'en'
  const [monsters, recipes] = await Promise.all([catalog(), allRecipes()])
  const featured = [572, 521, 142, 230, 551, 379, 167, 371, 441, 255, 300, 64, 68, 50, 565].flatMap((number) => monsters.filter((m) => m.number === number))
  return {
    featured,
    stats: [
      { value: monsters.filter((m) => m.number !== null).length, label: english ? 'Monsters' : 'モンスター' },
      { value: recipes.length, label: english ? 'Synthesis recipes' : '配合レシピ' },
      { value: recipes.filter(isFour).length, label: english ? 'Four-monster recipes' : '4体配合' },
      { value: families.length, label: english ? 'Families' : '系統' },
    ],
  }
})

export const head = defineHead((c) => ({
  ...(localeForPath(c.req.path) === 'en'
    ? pageSeo('/', `${enGameTitle} Monster Field Guide and Synthesis`, 'An unofficial guide to monster stats, traits, locations, and synthesis recipes.', 'en')
    : pageSeo('/', `${gameTitle} モンスター図鑑・配合検索`,
      '枯れ木の国のビアンカ・フローラの非公式攻略図鑑。モンスターの能力上限・耐性を比較し、配合レシピや特技・特性を調べられます。')),
  titleTemplate: '',
}))
