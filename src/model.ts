export const sourceRevision = 'af467cec1a378f7fc77cd2914d6e4c83cbcd7a6d'
export const sourceUrl = 'https://github.com/MetalKid/Databases/tree/' + sourceRevision + '/DragonQuestMonsters4'
export const spriteSourceUrl = sourceUrl + '/images'
export const statNames = ['HP', 'MP', '攻撃力', '守備力', 'すばやさ', 'かしこさ']

export function statCapValue(value: number | null | undefined) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : null
}

export function statRating(value: number | null | undefined, cutoffs: number[] | undefined) {
  const cap = statCapValue(value)
  if (cap === null || !cutoffs?.length) return null
  return 1 + cutoffs.filter((cutoff) => cap > cutoff).length
}

export const families = ['スライム', 'ドラゴン', '自然', '魔獣', '物質', '悪魔', 'ゾンビ', '？？？']
export const ranks = ['G', 'F', 'E', 'D', 'C', 'B', 'A', 'S', 'X']
export const numberLabel = (number: number) => String(number).padStart(3, '0')

export function sameEffectDescription(name: string, description: string | null | undefined) {
  if (!description?.trim()) return false
  const normalize = (value: string) => value.normalize('NFKC').replace(/プラス/g, '+').replace(/\s+/g, '').toLowerCase()
  return normalize(name) === normalize(description)
}

export interface Monster {
  id: number
  number: number | null
  name: string
  english: string
  family: number
  rank: string
  slug: string
}

export interface Encounter {
  id: number
  time: 'day' | 'night'
  environment: string
  boss: boolean
  main: boolean
  x: number
  y: number
  chance: number
  slot: number
}

export interface Profile {
  stats: number[]
  traits: { name: string; id: number; size: number; level: number }[]
  talents: { name: string; id: number; primary: boolean }[]
  locations: { name: string; id: number; boss: boolean; encounters: Encounter[] }[]
  drops: { name: string; id: number; rate: number | null; rare: boolean }[]
  resistances: { name: string; value: number }[]
}

export interface Recipe {
  id: number
  result: number
  parent1: number | null
  parent2: number | null
  grand1a: number | null
  grand1b: number | null
  grand2a: number | null
  grand2b: number | null
  minimum: number
}

export type DictionaryKind = 'talents' | 'skills' | 'traits' | 'locations' | 'items'

export interface TalentUnlock {
  id: number
  name: string
  points: number
}

export function orderedTalentUnlocks({ skills = [], traits = [] }: Pick<Reference, 'skills' | 'traits'>) {
  return [
    ...skills.map((entry) => ({ ...entry, kind: 'skills' as const })),
    ...traits.map((entry) => ({ ...entry, kind: 'traits' as const })),
  ].sort((a, b) => a.points - b.points)
}

export interface Reference {
  id: number
  name: string
  group?: string
  description?: string
  descriptionName?: string
  descriptionSource?: string
  descriptionSourceName?: string
  mp?: string | number | null
  damage?: string
  chance?: string
  buy?: number | null
  sell?: number | null
  bonuses?: { name: string; value: number }[]
  skills?: TalentUnlock[]
  traits?: TalentUnlock[]
  unlockSource?: string
  unlockSourceName?: string
  monsters?: number[]
}

export const dictionaryLabels: Record<DictionaryKind, string> = {
  talents: 'スキル', skills: '特技', traits: '特性', locations: '出現場所', items: 'アイテム',
}

export function searchKey(value: string) {
  return value.normalize('NFKC').toLowerCase().replace(/[ぁ-ゖ]/g, (letter) =>
    String.fromCharCode(letter.charCodeAt(0) + 0x60),
  ).trim()
}

export function monsterSearchIndex<T extends Monster>(monsters: T[]) {
  return monsters.map((monster) => ({
    monster, name: searchKey(monster.name), english: searchKey(monster.english),
  }))
}

export function searchMonsters<T extends Monster>(index: ReturnType<typeof monsterSearchIndex<T>>, query: string) {
  const key = searchKey(query)
  const number = /^\d+$/.test(key) ? Number(key) : null
  return index.filter((entry) => entry.name.includes(key) || entry.english.includes(key) ||
    (number !== null && entry.monster.number === number)).map((entry) => entry.monster)
}

export function isFour(recipe: Recipe) {
  return recipe.grand1a !== null
}

export function usesMonster(recipe: Recipe, monster: Monster, lookup: Map<number, Monster>, second?: Monster) {
  const fits = (id: number | null, candidate: Monster) => {
    const rule = id === null ? undefined : lookup.get(id)
    return rule?.id === candidate.id ||
      (rule?.number === null && rule.family === candidate.family && (rule.rank === 'Any' || rule.rank === candidate.rank))
  }
  const ingredients = isFour(recipe)
    ? [recipe.grand1a, recipe.grand1b, recipe.grand2a, recipe.grand2b]
    : [recipe.parent1, recipe.parent2]
  return ingredients.some((ingredient, index) => fits(ingredient, monster) &&
    (!second || ingredients.some((other, otherIndex) => index !== otherIndex && fits(other, second))))
}

export function catalogBack(query?: string | null) {
  const from = new URLSearchParams(query ?? '')
  for (const key of [...from.keys()]) {
    if (!['q', 'family', 'rank', 'sort', 'page'].includes(key)) from.delete(key)
  }
  return '/monsters' + (from.size ? '?' + from.toString() : '')
}
