import { dictionaryLabels, families, statNames, type DictionaryKind, type Monster } from './model.ts'

export type Locale = 'ja' | 'en'
export const enGameTitle = 'Dragon Quest Monsters: The Withered World'

export const localeForPath = (pathname: string): Locale =>
  pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ja'

export function localizedPath(path: string, locale: Locale) {
  if (locale === 'en') return path === '/' ? '/en' : '/en' + path
  return path
}

export function alternatePath(url: Pick<URL, 'pathname' | 'search' | 'hash'>) {
  const { pathname, search, hash } = url
  const path = localeForPath(pathname) === 'en' ? pathname.slice(3) || '/' : localizedPath(pathname, 'en')
  return path + search + hash
}

const enFamilies = ['Slime', 'Dragon', 'Nature', 'Beast', 'Material', 'Demon', 'Undead', '???']
const enStatNames = ['HP', 'MP', 'Attack', 'Defence', 'Agility', 'Wisdom']
const enDictionaries: Record<DictionaryKind, string> = {
  talents: 'Talents', skills: 'Skills', traits: 'Traits', locations: 'Locations', items: 'Items',
}

export const familyLabel = (family: number, locale: Locale) =>
  locale === 'en' ? enFamilies[family - 1] : `${families[family - 1]}系`
export const statName = (index: number, locale: Locale) => (locale === 'en' ? enStatNames : statNames)[index]
export const dictionaryLabel = (kind: DictionaryKind, locale: Locale) => (locale === 'en' ? enDictionaries : dictionaryLabels)[kind]
export const monsterName = (monster: Pick<Monster, 'name' | 'english'>, locale: Locale) =>
  locale === 'en' ? monster.english || monster.name : monster.name
export const numberLocale = (locale: Locale) => locale === 'en' ? 'en-GB' : 'ja-JP'

const resistanceNames: Record<string, string> = {
  火: 'Fire', 水: 'Water', 風: 'Wind', 地: 'Earth', 爆発: 'Explosions', 氷結: 'Ice', 電撃: 'Electricity',
  光: 'Light', 闇: 'Dark', 弱体化: 'Debilitation', 幻惑: 'Bedazzlement', 封じ: 'Antimagic',
  MP吸収: 'MP Absorption', 混乱: 'Confusion', 眠り: 'Sleep', マヒ: 'Paralysis', 休み: 'Stun', 毒: 'Poison', 即死: 'Instant Death',
}
export const resistanceName = (name: string, locale: Locale) => locale === 'en' ? resistanceNames[name] ?? name : name

const itemGroups: Record<string, string> = {
  アクセサリー: 'Accessory', 戦闘: 'Battle', 重要: 'Key item', 素材: 'Material', その他: 'Other', 回復: 'Recovery',
}
export function referenceGroup(kind: DictionaryKind, group: string | undefined, locale: Locale) {
  if (!group || locale === 'ja') return group
  if (kind === 'skills') return resistanceName(group, locale)
  if (kind === 'items') return itemGroups[group]
  return undefined
}
