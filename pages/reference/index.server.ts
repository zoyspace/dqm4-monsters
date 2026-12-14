import { defineHead } from 'void'
import { gameTitle, pageSeo } from '../../src/seo'

export const head = defineHead(() => pageSeo(
  '/reference',
  '攻略データ集',
  `${gameTitle}のスキル・特技・特性・アイテム・出現場所を調べられる攻略データ集です。`,
))
