import { dictionaryLabel, enGameTitle, localeForPath, referenceGroup } from '../../src/locale'
import { defineHandler, defineHead } from 'void'
import { gameTitle, pageSeo } from '../../src/seo'
import type { InferProps } from 'void'
import { references } from '../../server/catalog'
import { staticData } from '../../server/static-data'
import { dictionaryLabels, searchKey } from '../../src/model'
import type { DictionaryKind } from '../../src/model'

export const loader = defineHandler(async (c) => {
  const kind = c.req.param('kind') as DictionaryKind
  if (!Object.hasOwn(dictionaryLabels, kind)) {
    c.status(404)
    return { kind: null, entries: [], version: '', id: null }
  }
  const locale = localeForPath(c.req.path)
  const entries = (await references(kind))
    .map(({ id, name, group, description, descriptionName, unlockSourceName }) => {
      const english = staticData.english[kind][id]
      const displayGroup = referenceGroup(kind, group, locale)
      return {
        id, name: locale === 'en' ? english?.name ?? name : name,
        group: displayGroup,
        search: [name, english?.name, descriptionName, unlockSourceName, group, displayGroup, locale === 'en' ? english?.description : description]
          .flatMap((value) => value ? [searchKey(value)] : []),
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name, locale))
  return {
    kind, entries, version: staticData.version,
    id: Number(c.req.query('id')) || null,
  }
})

const referenceDescriptions: Record<DictionaryKind, string> = {
  talents: '各スキルで習得する特技・特性と、必要なスキルポイントを調べられます。',
  skills: '特技の効果、消費MP、威力、習得できるスキルを調べられます。',
  traits: '特性の効果と、その特性を持つモンスターや習得できるスキルを調べられます。',
  locations: '各エリアに出現するモンスターや出現条件を調べられます。',
  items: 'アイテムの効果、買値・売値、ドロップするモンスターを調べられます。',
}

export const head = defineHead<InferProps<typeof loader>>((c, { kind }) => {
  const locale = localeForPath(c.req.path)
  if (locale === 'en') {
    if (!kind) return { title: 'Game data', htmlAttrs: { lang: locale } }
    const category = dictionaryLabel(kind, 'en')
    return pageSeo(`/reference/${kind}`, category,
      `Browse ${category.toLowerCase()} for ${enGameTitle}.`, 'en')
  }
  if (!kind) return { title: 'データ集' }
  return pageSeo(
    `/reference/${kind}`, `${dictionaryLabels[kind]}一覧`,
    `${gameTitle}の${referenceDescriptions[kind]}`,
  )
})

export function getPrerenderPaths() {
  return Object.keys(dictionaryLabels).map((kind) => ({ kind }))
}
