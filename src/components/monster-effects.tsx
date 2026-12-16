import { dictionaryLabels, sameEffectDescription } from '../model'
import type { Profile, TalentUnlock } from '../model'

type Effect = { description: string | null }
type UnlockEffect = TalentUnlock & Effect & { kind: 'skills' | 'traits' }

function EffectDescription({ name, description }: Effect & { name: string }) {
  if (sameEffectDescription(name, description)) return null
  return <p>{description ?? '効果の説明は登録されていません。'}</p>
}

export function MonsterTalents({ talents }: {
  talents: (Profile['talents'][number] & { unlocks: UnlockEffect[] })[]
}) {
  if (!talents.length) return <p>スキルの登録データはありません。</p>

  return <div className="monster-talents">
    {talents.map(({ id, name, primary, unlocks }) => <details key={id} className="monster-talent">
      <summary>{name}{primary && <span className="pill">初期スキル</span>}</summary>
      {unlocks.length ? <ul className="data-list monster-effect-list">
        {unlocks.map(({ id, name, kind, points, description }, index) =>
          <li key={`${kind}-${id}-${points}-${index}`}>
            <div className="monster-effect-heading">
              <a href={`/reference/${kind}?id=${id}`}>{name}</a>
              <span className="talent-unlock-meta">{dictionaryLabels[kind]} · <span className="data-list-number">{points}</span> SP</span>
            </div>
            <EffectDescription name={name} description={description} />
          </li>,
        )}
      </ul> : <p>習得データは登録されていません。</p>}
      <a className="text-link monster-talent-link" href={`/reference/talents#skill-${id}`}>スキル詳細</a>
    </details>)}
  </div>
}

export function MonsterTraits({ traits, size }: {
  traits: (Profile['traits'][number] & Effect)[]
  size: number
}) {
  const entries = traits.filter((trait) => trait.size === size).sort((a, b) => a.level - b.level)
  if (!entries.length) return <p>特性の登録データはありません。</p>

  return <ul className="data-list monster-effect-list">
    {entries.map(({ id, name, level, description }) => <li key={id}>
      <div className="monster-effect-heading">
        <a className="monster-trait-name" href={`/reference/traits?id=${id}`}>{name}</a>
        <span className="trait-level">Lv. <span className="data-list-number">{level}</span></span>
      </div>
      <EffectDescription name={name} description={description} />
    </li>)}
  </ul>
}
