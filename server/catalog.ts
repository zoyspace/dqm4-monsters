import { db, asc, eq, isNotNull, sql } from 'void/db'
import { monsters, recipes, entries } from '../db/schema'
import { statCapValue } from '../src/model'
import type { DictionaryKind, Monster, Recipe } from '../src/model'
import { cached } from './cache'

const catalogColumns = {
  id: monsters.id,
  number: monsters.number,
  name: monsters.name,
  english: monsters.english,
  family: monsters.family,
  rank: monsters.rank,
  slug: monsters.slug,
}

export function catalog() {
  return cached('catalog', () => db.select(catalogColumns).from(monsters).orderBy(asc(monsters.number)))
}

export function catalogWithStatCaps() {
  return cached('catalog:stat-caps:v2', async () => {
    const rows = await db.select({
      ...catalogColumns,
      caps: sql<string | null>`json_extract(${monsters.profile}, '$.stats')`,
    }).from(monsters).where(isNotNull(monsters.number)).orderBy(asc(monsters.number))

    return rows.map(({ caps, ...monster }) => ({
      ...monster,
      statCaps: caps === null ? null : (JSON.parse(caps) as (number | null)[]).map(statCapValue),
    }))
  })
}

export async function monsterDetail(raw: string | undefined) {
  if (!raw || !/^\d{1,3}$/.test(raw)) return null
  const number = Number(raw)
  return cached(`monster:v2:${number}`, async () => {
    const [row] = await db.select().from(monsters).where(eq(monsters.number, number)).limit(1)
    return row ?? null
  })
}

export function allRecipes() {
  return cached('recipes', () => db.select().from(recipes).orderBy(asc(recipes.id)))
}

export function references(kind: DictionaryKind) {
  return cached(`reference:${kind}`, async () => {
    const rows = await db.select({ entry: entries.data }).from(entries).where(eq(entries.kind, kind))
    return rows.map(({ entry }) => entry)
  })
}

export function recipeMonsters(catalog: Monster[], recipes: Recipe[]) {
  const ids = new Set(recipes.flatMap((row) => [row.result, row.parent1, row.parent2, row.grand1a, row.grand1b, row.grand2a, row.grand2b]))
  return catalog.filter((monster) => ids.has(monster.id))
}
