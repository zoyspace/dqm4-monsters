import { ArrowRight, BookOpen, FlaskConical, Search } from 'lucide-react'
import type { InferProps } from 'void'
import { Button } from '../src/components/button'
import { MonsterCard } from '../src/components/monsters'
import type { loader } from './index.server'

export default function Home({ featured, stats }: InferProps<typeof loader>) {
  return <>
    <section className="hero">
      <div className="hero-artwork" aria-hidden="true">
        <img src="/cover.webp" alt="" fetchPriority="high" />
      </div>
      <div className="hero-content">
        <p className="hero-game">ドラゴンクエストモンスターズ４</p>
        <h1>モンスター図鑑<span>と</span><br />配合検索</h1>
        <p className="hero-description">枯れ木の国のビアンカ・フローラ<br className="mobile-break" /><span className="hero-separator"> · </span> モンスター・配合データベース</p>
        <form action="/monsters" className="hero-search" role="search">
          <Search size={19} aria-hidden="true" />
          <input name="q" maxLength={80} placeholder="モンスター名で検索" aria-label="モンスター名で検索" />
          <Button type="submit">検索 <ArrowRight size={16} /></Button>
        </form>
      </div>
    </section>

    <dl className="stats-strip panel">
      {stats.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value.toLocaleString('ja-JP')}</dd></div>)}
    </dl>

    <section className="tools-section" aria-label="図鑑と配合検索">
      <a href="/monsters" className="tool-card panel">
        <span className="tool-icon violet"><BookOpen size={25} strokeWidth={1.7} /></span>
        <span className="tool-copy"><strong>モンスター図鑑</strong><span>系統・ランクで絞り込み、能力値や耐性を確認</span></span>
        <ArrowRight className="tool-arrow" size={20} />
      </a>
      <a href="/synthesis" className="tool-card panel">
        <span className="tool-icon amber"><FlaskConical size={25} strokeWidth={1.7} /></span>
        <span className="tool-copy"><strong>配合検索</strong><span>作りたいモンスターや手持ちから配合を探す</span></span>
        <ArrowRight className="tool-arrow" size={20} />
      </a>
    </section>

    <section className="featured-section">
      <div className="section-heading">
        <h2>注目のモンスター</h2>
        <a href="/monsters" className="text-link">図鑑をすべて見る <ArrowRight size={16} /></a>
      </div>
      <div className="monster-grid">{featured.map((m) => <MonsterCard key={m.id} monster={m} eager />)}</div>
    </section>
  </>
}
