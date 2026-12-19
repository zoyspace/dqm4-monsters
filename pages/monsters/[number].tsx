import { monsterName, numberLocale, resistanceName, statName } from '../../src/locale'
import { useLocale } from '../../src/use-locale'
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
  const { t, locale, href } = useLocale()
  const [originalCatalog, setOriginalCatalog] = useState(props.back ?? '/monsters')
  useEffect(() => {
    setOriginalCatalog(catalogBack(new URLSearchParams(location.search).get('from')))
  }, [props.monster?.id, props.back])
  if (!props.monster) return <div className="empty panel"><h1>{t('モンスターが見つかりません', 'Monster not found')}</h1><a className="text-link" href={href('/monsters')}>{t('図鑑に戻る', 'Back to monsters')}</a></div>
  const { monster, members, incoming, outgoing, useCount, statRatings, talents, traits } = props
  const lookup = new Map(members.map((member) => [member.id, member]))
  const profile = monster.profile
  return <>
    <a className="back-link" href={href(originalCatalog)}><ArrowLeft size={16} /> {t('図鑑に戻る', 'Back to monsters')}</a>
    <header className="detail-hero panel">
      <MonsterIcon monster={monster} size={80} eager />
      <div>
        <div className="monster-no">NO. {numberLabel(monster.number!)}</div>
        <h1>{monsterName(monster, locale)}</h1>
        <div className="monster-meta"><MonsterFamily family={monster.family} /><span className={`rank rank-${monster.rank}`}>{monster.rank}</span></div>
      </div>
      <ButtonLink href={href(`/synthesis?target=${monster.id}`)}><FlaskConical size={17} /> {t('配合検索', 'Synthesis search')}</ButtonLink>
    </header>
    <nav className="detail-nav" aria-label={t('このページの項目', 'On this page')}>
      <a href="#stats">{t('能力・耐性', 'Stats and resistances')}</a><a href="#traits">{t('スキル・特性', 'Talents and traits')}</a><a href="#recipes">{t('配合', 'Synthesis')}</a><a href="#locations">{t('入手方法', 'How to obtain')}</a>
    </nav>
    <div className="detail-columns">
      <section id="stats" className="detail-section panel">
        <h2><Shield size={21} /> {t('能力上限', 'Maximum stats')}</h2>
        {profile?.stats.length ? <>
          <p className="stat-rating-note">{t('星は図鑑全体での相対評価です。', 'Stars show how each stat compares with other monsters in the guide.')}</p>
          <dl className="ability-grid">
            {profile.stats.map((value, index) => <div key={statNames[index]}>
              <dt>{statName(index, locale)}</dt>
              <dd>
                {statCapValue(value)?.toLocaleString(numberLocale(locale)) ?? '—'}
                <StatStars rating={statRatings[index] ?? null} />
              </dd>
            </div>)}
          </dl>
        </> : <p>{t('能力値の登録データはありません。', 'No stats are recorded.')}</p>}
        <h3>{t('基礎耐性', 'Base resistances')}</h3>
        {profile?.resistances.length ? <dl className="resistance-grid">{profile.resistances.map(({ name, value }) =>
          <div key={name}><dt>{resistanceName(name, locale)}</dt><dd className={value < 0 ? 'weak' : value > 0 ? 'strong' : ''}>{value > 0 ? '+' : ''}{value}</dd></div>,
        )}</dl> : <p>{t('耐性の登録データはありません。', 'No resistance data is recorded.')}</p>}
      </section>
      <section id="traits" className="detail-section panel">
        <h2><Sparkles size={21} /> {t('スキル・特性', 'Talents and traits')}</h2>
        <h3>{t('スキル', 'Talents')}</h3>
        <MonsterTalents talents={talents} />
        {[1, 2].map((size) => <div key={size}>
          <h3>{size === 1 ? t('Sサイズ特性', 'Small-size traits') : t('Lサイズ追加特性', 'Additional large-size traits')}</h3>
          <MonsterTraits traits={traits} size={size} />
        </div>)}
      </section>
    </div>
    <section id="recipes" className="detail-block">
      <div className="section-heading"><h2>{t('このモンスターの作り方', 'How to synthesise this monster')}</h2><span>{t(`${incoming.length} 件`, `${incoming.length} recipes`)}</span></div>
      {incoming.length ? <div className="recipe-grid">{[...incoming].sort((a, b) => Number(isFour(a)) - Number(isFour(b))).map((recipe) =>
        <RecipeCard key={recipe.id} recipe={recipe} lookup={lookup} />,
      )}</div> : <div className="empty panel">{t('配合レシピの登録データはありません。', 'No synthesis recipes are recorded.')}</div>}
    </section>
    <section className="detail-block">
      <div className="section-heading"><h2>{t('このモンスターを使う配合', 'Recipes that use this monster')}</h2>
        {useCount > 0 && <a className="text-link" href={href(`/synthesis?mode=stock&first=${monster.id}`)}>{t(`全 ${useCount} 件`, `View all ${useCount}`)} <ArrowRight size={16} /></a>}
      </div>
      {outgoing.length ? <div className="recipe-grid">{outgoing.map((recipe) =>
        <RecipeCard key={recipe.id} recipe={recipe} lookup={lookup} />,
      )}</div> : <div className="empty panel">{t('配合先の登録データはありません。', 'No recipes using this monster are recorded.')}</div>}
    </section>
    <section id="locations" className="detail-section panel detail-block">
      <h2><MapPin size={21} /> {t('出現場所・ドロップ', 'Locations and drops')}</h2>
      <h3>{t('出現場所', 'Locations')}</h3>
      {profile?.locations.length ? <ul className="data-list">{profile.locations.map(({ id, name, boss, encounters = [] }) => {
        const times = new Set(encounters.map((entry) => entry.time))
        return <li key={id}>
          <a href={href(`/reference/locations?id=${id}`)}>{name}</a>
          <span className="inline-flex shrink-0 gap-1">
            {times.has('day') && <span className="pill">{t('昼', 'Day')}</span>}
            {times.has('night') && <span className="pill">{t('夜', 'Night')}</span>}
            {boss && <span className="pill pill-amber">{t('ボス', 'Boss')}</span>}
          </span>
        </li>
      })}</ul> : <p>{t('出現場所の登録データはありません。', 'No encounter data is recorded.')}</p>}
      <h3>{t('ドロップアイテム', 'Item drops')}</h3>
      {profile?.drops.length ? <ul className="data-list">{profile.drops.map(({ id, name, rate, rare }) =>
        <li key={`${id}-${rare}`}><a href={href(`/reference/items?id=${id}`)}>{name}</a><span>{rare ? t('レア ', 'Rare ') : ''}{rate !== null ? `${rate}%` : ''}</span></li>,
      )}</ul> : <p>{t('ドロップ情報の登録データはありません。', 'No item drops are recorded.')}</p>}
    </section>
  </>
}
