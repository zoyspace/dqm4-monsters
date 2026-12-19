import { useLocale } from '../use-locale'
import { dictionaryLabel } from '../locale'
import { sameEffectDescription } from '../model'
import type { Profile, TalentUnlock } from '../model'

type Effect = { description: string | null }
type UnlockEffect = TalentUnlock & Effect & { kind: 'skills' | 'traits' }

function EffectDescription({ name, description }: Effect & { name: string }) {
  const { t } = useLocale()
  if (sameEffectDescription(name, description)) return null
  return <p>{description ?? t('効果の説明は登録されていません。', 'No effect description is recorded.')}</p>
}

export function MonsterTalents({ talents }: {
  talents: (Profile['talents'][number] & { unlocks: UnlockEffect[] })[]
}) {
  const { t, locale, href } = useLocale()
  if (!talents.length) return <p>{t('スキルの登録データはありません。', 'No talents are recorded.')}</p>

  return <div className="monster-talents">
    {talents.map(({ id, name, primary, unlocks }) => <details key={id} className="monster-talent">
      <summary>{name}{primary && <span className="pill">{t('初期スキル', 'Starting talent')}</span>}</summary>
      {unlocks.length ? <ul className="data-list monster-effect-list">
        {unlocks.map(({ id, name, kind, points, description }, index) =>
          <li key={`${kind}-${id}-${points}-${index}`}>
            <div className="monster-effect-heading">
              <a href={href(`/reference/${kind}?id=${id}`)}>{name}</a>
              <span className="talent-unlock-meta">{dictionaryLabel(kind, locale)} · <span className="data-list-number">{points}</span> SP</span>
            </div>
            <EffectDescription name={name} description={description} />
          </li>,
        )}
      </ul> : <p>{t('習得データは登録されていません。', 'No unlock data is recorded.')}</p>}
      <a className="text-link monster-talent-link" href={href(`/reference/talents#skill-${id}`)}>{t('スキル詳細', 'Talent details')}</a>
    </details>)}
  </div>
}

export function MonsterTraits({ traits, size }: {
  traits: (Profile['traits'][number] & Effect)[]
  size: number
}) {
  const { t, href } = useLocale()
  const entries = traits.filter((trait) => trait.size === size).sort((a, b) => a.level - b.level)
  if (!entries.length) return <p>{t('特性の登録データはありません。', 'No traits are recorded.')}</p>

  return <ul className="data-list monster-effect-list">
    {entries.map(({ id, name, level, description }) => <li key={id}>
      <div className="monster-effect-heading">
        <a className="monster-trait-name" href={href(`/reference/traits?id=${id}`)}>{name}</a>
        <span className="trait-level">Lv. <span className="data-list-number">{level}</span></span>
      </div>
      <EffectDescription name={name} description={description} />
    </li>)}
  </ul>
}
