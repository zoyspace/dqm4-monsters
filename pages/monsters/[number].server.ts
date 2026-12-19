import { enGameTitle, localeForPath, monsterName } from '../../src/locale'
import type { DictionaryKind } from '../../src/model'
import { defineHandler, defineHead } from 'void'
import { gameTitle, pageSeo } from '../../src/seo'
import type { InferProps } from 'void'
import { allRecipes, catalog, monsterDetail, recipeMonsters } from '../../server/catalog'
import { staticData } from '../../server/static-data'
import { catalogBack, numberLabel, statRating, usesMonster } from '../../src/model'

export const loader = defineHandler(async (c) => {
  const monster = await monsterDetail(c.req.param('number'))
  if (!monster) {
    c.status(404)
    return { monster: null }
  }
  const isEnglish = localeForPath(c.req.path) === 'en'
  const localize = <T extends { id: number; name: string },>(kind: DictionaryKind, value: T): T =>
    isEnglish ? { ...value, name: staticData.english[kind][value.id]?.name ?? value.name } : value
  const description = (kind: 'traits' | 'skills', id: number) =>
    (isEnglish ? staticData.english[kind][id]?.description : staticData.effects[kind][id]) ?? null
  const [members, recipes] = await Promise.all([catalog(), allRecipes()])
  const lookup = new Map(members.map((member) => [member.id, member]))
  const incoming = recipes.filter((recipe) => recipe.result === monster.id)
  const uses = recipes.filter((recipe) => usesMonster(recipe, monster, lookup))
  const outgoing = uses.slice(0, 6)
  return {
    monster: isEnglish && monster.profile ? {
      ...monster,
      profile: {
        ...monster.profile,
        locations: monster.profile.locations.map((location) => localize('locations', location)),
        drops: monster.profile.drops.map((drop) => localize('items', drop)),
      },
    } : monster, incoming, outgoing, useCount: uses.length,
    talents: monster.profile?.talents.map((talent) => ({
      ...localize('talents', talent),
      unlocks: (staticData.talentUnlocks[talent.id] ?? []).map((unlock) => ({
        ...localize(unlock.kind, unlock),
        description: description(unlock.kind, unlock.id),
      })),
    })) ?? [],
    traits: monster.profile?.traits.map((trait) => ({
      ...localize('traits', trait),
      description: description('traits', trait.id),
    })) ?? [],
    statRatings: monster.profile?.stats.map((value, index) => statRating(value, staticData.statRatingCutoffs[index])) ?? [],
    members: recipeMonsters(members, [...incoming, ...outgoing]),
    back: catalogBack(c.req.query('from')),
  }
})

export const head = defineHead<InferProps<typeof loader>>((c, { monster }) => {
  const locale = localeForPath(c.req.path)
  if (!monster || monster.number === null) return {
    title: locale === 'en' ? 'Monster not found' : 'モンスターが見つかりません',
    htmlAttrs: { lang: locale },
  }
  if (locale === 'en') {
    const name = monsterName(monster, locale)
    return pageSeo(`/monsters/${numberLabel(monster.number)}`, `${name} – Synthesis and stats`,
      `See ${name}'s maximum stats, resistances, traits, recipes, and locations in ${enGameTitle}.`, 'en')
  }
  return pageSeo(
    `/monsters/${numberLabel(monster.number)}`,
    `${monster.name}の配合・能力上限`,
    `${gameTitle}の「${monster.name}」の能力上限、耐性、特性、配合レシピ、入手方法を確認できます。`,
  )
})

export async function getPrerenderPaths() {
  const list = await catalog()
  return list.flatMap((monster) => monster.number === null ? [] : [{ number: numberLabel(monster.number) }])
}
