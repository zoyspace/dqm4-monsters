import { ArrowRight } from 'lucide-react'
import { dictionaryLabels } from '../../src/model'

export default function ReferenceIndex() {
  return <section className="detail-section panel detail-block">
    <h1>データ集</h1>
    <ul className="data-list">{Object.entries(dictionaryLabels).map(([key, value]) =>
      <li key={key}><a href={`/reference/${key}`}>{value} <ArrowRight size={14} /></a></li>,
    )}</ul>
  </section>
}
