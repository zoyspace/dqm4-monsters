import { createHash } from 'node:crypto'
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { dictionaryLabels, numberLabel, orderedTalentUnlocks, sourceUrl, statCapValue, statNames, usesMonster } from '../src/model.ts'
import { localizedPath, statName, referenceGroup } from '../src/locale.ts'
import { resolveSiteOrigin } from './site-origin.ts'

const siteOrigin = resolveSiteOrigin()

const db = new DatabaseSync(':memory:')
const migrations = readdirSync('db/migrations').filter((file) => file.endsWith('.sql')).sort()
const revision = createHash('sha256')
revision.update(readFileSync(new URL(import.meta.url)))
revision.update(readFileSync('src/model.ts'))
revision.update(readFileSync('src/locale.ts'))
const englishSource = readFileSync('db/english-reference.json', 'utf8')
revision.update(englishSource)
const english = JSON.parse(englishSource)
for (const file of migrations) {
  const sql = readFileSync(`db/migrations/${file}`, 'utf8')
  db.exec(sql)
  revision.update(sql)
}

const version = revision.digest('hex').slice(0, 16)
const root = 'public/dqm-data'
rmSync(root, { recursive: true, force: true })
function write(path, data) {
  const file = `${root}/${version}/${path}.json`
  mkdirSync(file.slice(0, file.lastIndexOf('/')), { recursive: true })
  writeFileSync(file, JSON.stringify(data))
}

const monsters = db.prepare('SELECT id, number, name, english, family, rank, slug FROM monsters').all()
const lookup = new Map(monsters.map((monster) => [monster.id, monster]))
const monsterProfiles = new Map(db.prepare('SELECT id, profile FROM monsters').all()
  .map(({ id, profile }) => [id, typeof profile === 'string' ? JSON.parse(profile) : profile]))
const referenceEntries = db.prepare('SELECT kind, id, data FROM reference_entries').all()
  .map(({ kind, id, data }) => ({ kind, id, entry: JSON.parse(data) }))
const referenceIds = new Map()
for (const { kind, id } of referenceEntries) {
  if (!referenceIds.has(kind)) referenceIds.set(kind, new Set())
  referenceIds.get(kind).add(id)
}
const validationErrors = []
const numbers = new Set()
for (const monster of monsters) {
  if (monster.number !== null) {
    if (numbers.has(monster.number)) validationErrors.push(`duplicate monster number ${monster.number}`)
    numbers.add(monster.number)
    const profile = monsterProfiles.get(monster.id)
    if (!profile || !Array.isArray(profile.stats) || profile.stats.length !== statNames.length) {
      validationErrors.push(`invalid stat profile for monster ${monster.number}`)
    } else if (profile.stats.some((value) => !Number.isFinite(value) || value <= 0)) {
      validationErrors.push(`invalid stat value for monster ${monster.number}`)
    }
    for (const [field, kind] of [['traits', 'traits'], ['talents', 'talents'], ['locations', 'locations'], ['drops', 'items']]) {
      for (const reference of profile?.[field] ?? []) {
        if (!referenceIds.get(kind)?.has(reference.id)) validationErrors.push(`missing ${kind} reference ${reference.id} on monster ${monster.number}`)
      }
    }
  }
}
for (const { kind, id, entry } of referenceEntries) {
  if (!english[kind]?.[id]?.name) validationErrors.push(`missing English name for ${kind}:${id}`)
  if (entry.id !== id || !entry.name) validationErrors.push(`invalid reference entry ${kind}:${id}`)
  if (kind === 'talents') {
    for (const [unlockKind, unlocks] of [['skills', entry.skills ?? []], ['traits', entry.traits ?? []]]) {
      for (const unlock of unlocks) {
        if (!referenceIds.get(unlockKind)?.has(unlock.id)) validationErrors.push(`missing ${unlockKind} reference ${unlock.id} in talent ${id}`)
        if (!Number.isInteger(unlock.points) || unlock.points < 0) validationErrors.push(`invalid SP in talent ${id}`)
      }
    }
  }
}
if (validationErrors.length) throw new Error(`Data integrity check failed\n${validationErrors.join('\n')}`)
const missingDescriptions = referenceEntries.filter(({ kind, entry }) =>
  (kind === 'skills' || kind === 'traits') && !entry.description,
)
if (missingDescriptions.length) console.warn(`Data review: ${missingDescriptions.length} skill/trait descriptions are not registered.`)
const effects = { skills: {}, traits: {} }
const enName = (kind, id, fallback) => english[kind]?.[id]?.name ?? fallback
const enUnlocks = (kind, entries) => entries?.map((entry) => ({ ...entry, name: enName(kind, entry.id, entry.name) }))
const talentUnlocks = {}
const unlockTalents = new Map()
for (const { kind, id, entry } of referenceEntries) {
  if (kind === 'talents') {
    const seenUnlocks = new Set()
    for (const [unlockKind, unlocks] of [['skills', entry.skills ?? []], ['traits', entry.traits ?? []]]) {
      for (const unlock of unlocks) {
        const key = `${unlockKind}:${unlock.id}`
        const unlockKey = `${key}:${unlock.points}`
        if (seenUnlocks.has(unlockKey)) continue
        seenUnlocks.add(unlockKey)
        if (!unlockTalents.has(key)) unlockTalents.set(key, [])
        unlockTalents.get(key).push({ id, name: entry.name, points: unlock.points })
      }
    }
  }
}
for (const { kind, id, entry } of referenceEntries) {
  if ((kind === 'traits' || kind === 'skills') && entry.description) effects[kind][id] = entry.description
  if (kind === 'talents') talentUnlocks[id] = orderedTalentUnlocks(entry)
  const monsters = kind === 'skills' ? [] : (entry.monsters ?? []).flatMap((id) => {
    const monster = lookup.get(id)
    return monster?.number == null ? [] : [{ id, number: monster.number, name: monster.name, english: monster.english }]
  })
  const talents = kind === 'skills' || kind === 'traits'
    ? (unlockTalents.get(`${kind}:${id}`) ?? []).sort((a, b) => a.points - b.points || a.name.localeCompare(b.name, 'ja'))
    : undefined
  write(`reference/${kind}/${id}`, { entry, monsters, ...(talents ? { talents } : {}) })
  const enEntry = {
    ...entry,
    name: enName(kind, id, entry.name),
    description: english[kind]?.[id]?.description,
    descriptionName: undefined,
    descriptionSource: english[kind]?.[id]?.description ? `${sourceUrl}/data/csv/raw` : undefined,
    descriptionSourceName: 'MetalKid/Databases (English data)',
    group: referenceGroup(kind, entry.group, 'en'),
    mp: entry.mp === '変動' ? 'Variable' : entry.mp === '全消費' ? 'All MP' : entry.mp,
    bonuses: entry.bonuses?.map(({ name, value }) => ({
      name: statName(statNames.indexOf(name), 'en') ?? name, value,
    })),
    skills: enUnlocks('skills', entry.skills),
    traits: enUnlocks('traits', entry.traits),
  }
  write(`reference/en/${kind}/${id}`, { entry: enEntry, monsters, ...(talents ? { talents: enUnlocks('talents', talents) } : {}) })
}

const recipes = db.prepare('SELECT * FROM recipes ORDER BY id').all()
for (const recipe of recipes) {
  for (const id of [recipe.result, recipe.parent1, recipe.parent2, recipe.grand1a, recipe.grand1b, recipe.grand2a, recipe.grand2b]) {
    if (id !== null && !lookup.has(id)) validationErrors.push(`missing monster ${id} in recipe ${recipe.id}`)
  }
}
if (validationErrors.length) throw new Error(`Data integrity check failed\n${validationErrors.join('\n')}`)
function writeRecipes(mode, id, recipes) {
  if (!recipes.length) return
  const ids = new Set(recipes.flatMap((row) => [row.result, row.parent1, row.parent2, row.grand1a, row.grand1b, row.grand2a, row.grand2b]))
  const monsters = [...ids].flatMap((id) => lookup.has(id) ? [lookup.get(id)] : [])
  write(`recipes/${mode}/${id}`, { recipes, monsters })
}

const targets = new Map()
for (const recipe of recipes) {
  if (!targets.has(recipe.result)) targets.set(recipe.result, [])
  targets.get(recipe.result).push(recipe)
}
const available = { target: [], stock: [] }
for (const monster of monsters.filter((monster) => monster.number !== null)) {
  const target = targets.get(monster.id) ?? []
  const stock = recipes.filter((recipe) => usesMonster(recipe, monster, lookup))
  for (const [mode, matches] of [['target', target], ['stock', stock]]) {
    if (!matches.length) continue
    available[mode].push(monster.id)
    writeRecipes(mode, monster.id, matches)
  }
}

const profiles = db.prepare("SELECT json_extract(profile, '$.stats') AS stats FROM monsters WHERE number IS NOT NULL")
  .all().map(({ stats }) => JSON.parse(stats ?? 'null'))
const statRatingCutoffs = statNames.map((_, index) => {
  const values = profiles.map((stats) => statCapValue(stats?.[index]))
    .filter((value) => value !== null)
    .sort((a, b) => a - b)
  return values.length ? [0.2, 0.4, 0.6, 0.8].map((percentile) => values[Math.ceil(values.length * percentile) - 1]) : []
})

mkdirSync('.void', { recursive: true })
writeFileSync('.void/dqm-data.json', JSON.stringify({ version, available, statRatingCutoffs, effects, talentUnlocks, english }))
const paths = [
  '/', '/monsters', '/synthesis', '/reference', '/sources',
  ...Object.keys(dictionaryLabels).map((kind) => `/reference/${kind}`),
  ...[...numbers].sort((a, b) => a - b).map((number) => `/monsters/${numberLabel(number)}`),
]
const urls = paths.flatMap((path) => {
  const ja = new URL(path, siteOrigin).href
  const en = new URL(localizedPath(path, 'en'), siteOrigin).href
  const alternates = `<xhtml:link rel="alternate" hreflang="ja" href="${ja}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${ja}"/>`
  return [ja, en].map((url) => `  <url><loc>${url}</loc>${alternates}</url>`)
})
writeFileSync('public/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...urls,
  '</urlset>',
  '',
].join('\n'))
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`)
db.close()
