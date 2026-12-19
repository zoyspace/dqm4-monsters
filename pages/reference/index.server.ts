import { localeForPath } from '../../src/locale'
import { defineHead } from 'void'
import { gameTitle, pageSeoFor } from '../../src/seo'

export const head = defineHead((c) => pageSeoFor(
  '/reference', localeForPath(c.req.path),
  '攻略データ集',
  `${gameTitle}のスキル・特技・特性・アイテム・出現場所を調べられる攻略データ集です。`,
  'Game data', 'Browse talents, skills, traits, items, and locations in {game}.',
))
