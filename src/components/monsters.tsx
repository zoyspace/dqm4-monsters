import { familyLabel, localizedPath, monsterName, numberLocale, type Locale } from '../locale'
import { useLocale } from '../use-locale'
import { ArrowUpRight, Swords } from 'lucide-react'
import type { Monster } from '../model'
import { StatStars } from './stat-stars'
import { numberLabel } from '../model'

const familyArtwork = ['slime', 'dragon', 'nature', 'beast', 'material', 'demon', 'zombie', 'unknown']

export function FamilyIcon({ family, className = '' }: { family: number; className?: string }) {
  const artwork = familyArtwork[family - 1]
  return <span className={`family-icon family-${family} ${className}`} aria-hidden="true">
    {artwork ? <img src={`/images/families/${artwork}.svg`} alt="" width={24} height={24} /> : <Swords strokeWidth={1.65} />}
  </span>
}

export function MonsterFamily({ family }: { family: number }) {
  const { locale } = useLocale()
  return <span className="monster-family"><FamilyIcon family={family} />{familyLabel(family, locale)}</span>
}

export function MonsterIcon({ monster, size = 48, eager = false }: { monster: Monster; size?: number; eager?: boolean }) {
  return <span className="monster-icon-frame" style={{ width: size, height: size }} aria-hidden="true">
    <img src={`/images/monster-thumbs/${monster.slug.toLowerCase()}.webp`} alt=""
      width={size} height={size} loading={eager ? 'eager' : 'lazy'} decoding="async"
      className="monster-icon-image" />
  </span>
}

export function MonsterBadge({ monster, size = 26 }: { monster: Monster; size?: number }) {
  return monster.number === null
    ? <FamilyIcon family={monster.family} />
    : <MonsterIcon monster={monster} size={size} />
}

export const monsterHref = (monster: Monster, from = '', locale: Locale = 'ja') =>
  localizedPath(`/monsters/${numberLabel(monster.number!)}${from ? `?from=${encodeURIComponent(from)}` : ''}`, locale)

export function MonsterCard({ monster, from, eager, stat }: {
  monster: Monster
  from?: string
  eager?: boolean
  stat?: { name: string; value: number | null; rating: number | null }
}) {
  const { t, locale } = useLocale()
  return <a className="monster-card panel" href={monsterHref(monster, from, locale)}>
    <div className="monster-card-top">
      <MonsterIcon monster={monster} size={52} eager={eager} />
      <ArrowUpRight className="monster-arrow" size={17} />
    </div>
    <div className="monster-no">NO. {numberLabel(monster.number!)}</div>
    <h3>{monsterName(monster, locale)}</h3>
    <div className="monster-meta">
      <MonsterFamily family={monster.family} />
      <span className={`rank rank-${monster.rank}`} aria-label={t(`ランク ${monster.rank}`, `Rank ${monster.rank}`)}>{monster.rank}</span>
    </div>
    {stat && <dl className="monster-card-stat">
      <dt>{stat.name}</dt>
      <dd>
        {stat.value?.toLocaleString(numberLocale(locale)) ?? '—'}
        <StatStars rating={stat.rating} />
      </dd>
    </dl>}
  </a>
}
