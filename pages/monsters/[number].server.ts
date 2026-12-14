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
  const [members, recipes] = await Promise.all([catalog(), allRecipes()])
  const lookup = new Map(members.map((member) => [member.id, member]))
  const incoming = recipes.filter((recipe) => recipe.result === monster.id)
  const uses = recipes.filter((recipe) => usesMonster(recipe, monster, lookup))
  const outgoing = uses.slice(0, 6)
  return {
    monster, incoming, outgoing, useCount: uses.length,
    talents: monster.profile?.talents.map((talent) => ({
      ...talent,
      unlocks: (staticData.talentUnlocks[talent.id] ?? []).map((unlock) => ({
        ...unlock,
        description: staticData.effects[unlock.kind][unlock.id] ?? null,
      })),
    })) ?? [],
    traits: monster.profile?.traits.map((trait) => ({
      ...trait,
      description: staticData.effects.traits[trait.id] ?? null,
    })) ?? [],
    statRatings: monster.profile?.stats.map((value, index) => statRating(value, staticData.statRatingCutoffs[index])) ?? [],
    members: recipeMonsters(members, [...incoming, ...outgoing]),
    back: catalogBack(c.req.query('from')),
  }
})

export const head = defineHead<InferProps<typeof loader>>((_c, { monster }) => {
  if (!monster || monster.number === null) return { title: 'モンスターが見つかりません' }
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
