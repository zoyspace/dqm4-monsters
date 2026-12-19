import { dictionaryLabel } from '../../src/locale'
import type { DictionaryKind } from '../../src/model'
import { useLocale } from '../../src/use-locale'
import { ArrowRight } from 'lucide-react'
import { dictionaryLabels } from '../../src/model'

export default function ReferenceIndex() {
  const { t, locale, href } = useLocale()
  return <section className="detail-section panel detail-block">
    <h1>{t('データ集', 'Game data')}</h1>
    <ul className="data-list">{Object.keys(dictionaryLabels).map((key) =>
      <li key={key}><a href={href(`/reference/${key}`)}>{dictionaryLabel(key as DictionaryKind, locale)} <ArrowRight size={14} /></a></li>,
    )}</ul>
  </section>
}
