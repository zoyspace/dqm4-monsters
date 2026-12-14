import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, FlaskConical, MapPin, Shield, Sparkles } from 'lucide-react'
import type { InferProps } from 'void'
import { ButtonLink } from '../../src/components/button'
import { MonsterTalents, MonsterTraits } from '../../src/components/monster-effects'
import { MonsterFamily, MonsterIcon } from '../../src/components/monsters'
import { StatStars } from '../../src/components/stat-stars'
import { RecipeCard } from '../../src/components/recipe-card'
import { catalogBack, isFour, numberLabel, statCapValue, statNames } from '../../src/model'
import type { loader } from './[number].server'

export default function MonsterDetail(props: InferProps<typeof loader>) {
  const [originalCatalog, setOriginalCatalog] = useState(props.back ?? '/monsters')
  useEffect(() => {
    setOriginalCatalog(catalogBack(new URLSearchParams(location.search).get('from')))
  }, [props.monster?.id, props.back])
  if (!props.monster) return <div className="empty panel"><h1>モンスターが見つかりません</h1><a className="text-link" href="/monsters">図鑑に戻る</a></div>
  const { monster, members, incoming, outgoing, useCount, statRatings, talents, traits } = props
  const lookup = new Map(members.map((member) => [member.id, member]))
  const profile = monster.profile
  return <>
    <a className="back-link" href={originalCatalog}><ArrowLeft size={16} /> 図鑑に戻る</a>
    <header className="detail-hero panel">
      <MonsterIcon monster={monster} size={80} eager />
      <div>
        <div className="monster-no">NO. {numberLabel(monster.number!)}</div>
        <h1>{monster.name}</h1>
        <div className="monster-meta"><MonsterFamily family={monster.family} /><span className={`rank rank-${monster.rank}`}>{monster.rank}</span></div>
      </div>
      <ButtonLink href={`/synthesis?target=${monster.id}`}><FlaskConical size={17} /> 配合検索</ButtonLink>
    </header>
    <nav className="detail-nav" aria-label="このページの項目">
      <a href="#stats">能力・耐性</a><a href="#traits">スキル・特性</a><a href="#recipes">配合</a><a href="#locations">入手方法</a>
    </nav>
    <div className="detail-columns">
      <section id="stats" className="detail-section panel">
        <h2><Shield size={21} /> 能力上限</h2>
        {profile?.stats.length ? <>
          <p className="stat-rating-note">星は図鑑全体での相対評価です。</p>
          <dl className="ability-grid">
            {profile.stats.map((value, index) => <div key={statNames[index]}>
              <dt>{statNames[index]}</dt>
              <dd>
                {statCapValue(value)?.toLocaleString('ja-JP') ?? '—'}
                <StatStars rating={statRatings[index] ?? null} />
              </dd>
            </div>)}
          </dl>
        </> : <p>能力値の登録データはありません。</p>}
        <h3>基礎耐性</h3>
        {profile?.resistances.length ? <dl className="resistance-grid">{profile.resistances.map(({ name, value }) =>
          <div key={name}><dt>{name}</dt><dd className={value < 0 ? 'weak' : value > 0 ? 'strong' : ''}>{value > 0 ? '+' : ''}{value}</dd></div>,
        )}</dl> : <p>耐性の登録データはありません。</p>}
      </section>
      <section id="traits" className="detail-section panel">
        <h2><Sparkles size={21} /> スキル・特性</h2>
        <h3>スキル</h3>
        <MonsterTalents talents={talents} />
        {[1, 2].map((size) => <div key={size}>
          <h3>{size === 1 ? 'Sサイズ特性' : 'Lサイズ追加特性'}</h3>
          <MonsterTraits traits={traits} size={size} />
        </div>)}
      </section>
    </div>
    <section id="recipes" className="detail-block">
      <div className="section-heading"><h2>このモンスターの作り方</h2><span>{incoming.length} 件</span></div>
      {incoming.length ? <div className="recipe-grid">{[...incoming].sort((a, b) => Number(isFour(a)) - Number(isFour(b))).map((recipe) =>
        <RecipeCard key={recipe.id} recipe={recipe} lookup={lookup} />,
      )}</div> : <div className="empty panel">配合レシピの登録データはありません。</div>}
    </section>
    <section className="detail-block">
      <div className="section-heading"><h2>このモンスターを使う配合</h2>
        {useCount > 0 && <a className="text-link" href={`/synthesis?mode=stock&first=${monster.id}`}>全 {useCount} 件 <ArrowRight size={16} /></a>}
      </div>
      {outgoing.length ? <div className="recipe-grid">{outgoing.map((recipe) =>
        <RecipeCard key={recipe.id} recipe={recipe} lookup={lookup} />,
      )}</div> : <div className="empty panel">配合先の登録データはありません。</div>}
    </section>
    <section id="locations" className="detail-section panel detail-block">
      <h2><MapPin size={21} /> 出現場所・ドロップ</h2>
      <h3>出現場所</h3>
      {profile?.locations.length ? <ul className="data-list">{profile.locations.map(({ id, name, boss, encounters = [] }) => {
        const times = new Set(encounters.map((entry) => entry.time))
        return <li key={id}>
          <a href={`/reference/locations?id=${id}`}>{name}</a>
          <span className="inline-flex shrink-0 gap-1">
            {times.has('day') && <span className="pill">昼</span>}
            {times.has('night') && <span className="pill">夜</span>}
            {boss && <span className="pill pill-amber">ボス</span>}
          </span>
        </li>
      })}</ul> : <p>出現場所の登録データはありません。</p>}
      <h3>ドロップアイテム</h3>
      {profile?.drops.length ? <ul className="data-list">{profile.drops.map(({ id, name, rate, rare }) =>
        <li key={`${id}-${rare}`}><a href={`/reference/items?id=${id}`}>{name}</a><span>{rare ? 'レア ' : ''}{rate !== null ? `${rate}%` : ''}</span></li>,
      )}</ul> : <p>ドロップ情報の登録データはありません。</p>}
    </section>
  </>
}
