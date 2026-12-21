import { enGameTitle, numberLocale } from '../src/locale'
import { useLocale } from '../src/use-locale'
import { ArrowRight, BookOpen, FlaskConical, Search } from 'lucide-react'
import type { InferProps } from 'void'
import { Button } from '../src/components/button'
import { MonsterCard } from '../src/components/monsters'
import type { loader } from './index.server'

export default function Home({ featured, stats }: InferProps<typeof loader>) {
  const { t, locale, href } = useLocale()
  return <>
    <section className="hero">
      <div className="hero-artwork" aria-hidden="true">
        <img src="/cover.webp" alt="" fetchPriority="high" />
      </div>
      <div className="hero-content">
        <p className="hero-game">{t('ドラゴンクエストモンスターズ４', enGameTitle)}</p>
        <h1>{t('モンスター図鑑', 'Monster field guide')}<span>{t('と', ' &')}</span><br />{t('配合検索', 'Synthesis search')}</h1>
        <p className="hero-description"> {locale === 'en' ? 'An unofficial guide to monsters, stats, and synthesis recipes.' : <>
          枯れ木の国のビアンカ・フローラ<br className="mobile-break" /><span className="hero-separator"> · </span> モンスター・配合データベース
        </>}</p>
        <form action={href('/monsters')} className="hero-search" role="search">
          <Search size={19} aria-hidden="true" />
          <input name="q" maxLength={80} placeholder={t('モンスター名で検索', 'Search by monster name')} aria-label={t('モンスター名で検索', 'Search by monster name')} />
          <Button type="submit">{t('検索', 'Search')} <ArrowRight size={16} /></Button>
        </form>
      </div>
    </section>

    <dl className="stats-strip panel">
      {stats.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value.toLocaleString(numberLocale(locale))}</dd></div>)}
    </dl>

    <section className="tools-section" aria-label={t('図鑑と配合検索', 'Field guide and synthesis')}>
      <a href={href('/monsters')} className="tool-card panel">
        <span className="tool-icon violet"><BookOpen size={25} strokeWidth={1.7} /></span>
        <span className="tool-copy"><strong>{t('モンスター図鑑', 'Monster field guide')}</strong><span>{t('系統・ランクで絞り込み、能力値や耐性を確認', 'Filter by family and rank to compare stats and resistances')}</span></span>
        <ArrowRight className="tool-arrow" size={20} />
      </a>
      <a href={href('/synthesis')} className="tool-card panel">
        <span className="tool-icon amber"><FlaskConical size={25} strokeWidth={1.7} /></span>
        <span className="tool-copy"><strong>{t('配合検索', 'Synthesis search')}</strong><span>{t('作りたいモンスターや手持ちから配合を探す', 'Find recipes by target monster or monsters you already have')}</span></span>
        <ArrowRight className="tool-arrow" size={20} />
      </a>
    </section>

    <section className="featured-section">
      <div className="section-heading">
        <h2>{t('注目のモンスター', 'Featured monsters')}</h2>
        <a href={href('/monsters')} className="text-link">{t('図鑑をすべて見る', 'Browse all monsters')} <ArrowRight size={16} /></a>
      </div>
      <div className="monster-grid">{featured.map((m, index) => <MonsterCard key={m.id} monster={m} eager={index < 4} />)}</div>
    </section>
  </>
}
