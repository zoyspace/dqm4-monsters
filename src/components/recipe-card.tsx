import { useLocale } from '../use-locale'
import { ArrowDown, ArrowRight, Plus } from 'lucide-react'
import type { Monster, Recipe } from '../model'
import { monsterName } from '../locale'
import { isFour } from '../model'
import { MonsterBadge, monsterHref } from './monsters'

function Ingredient({ id, lookup }: { id: number | null; lookup: Map<number, Monster> }) {
  const { t, locale } = useLocale()
  const monster = id === null ? undefined : lookup.get(id)
  if (!monster) return <span className="ingredient">{t('未収録', 'Not recorded')}</span>
  const details = <><MonsterBadge monster={monster} /> <span>{monsterName(monster, locale)}</span></>
  return monster.number === null
    ? <span className="ingredient generic">{details}</span>
    : <a className="ingredient" href={monsterHref(monster, '', locale)}>{details}</a>
}

export function RecipeCard({ recipe, lookup }: { recipe: Recipe; lookup: Map<number, Monster> }) {
  const { t } = useLocale()
  const four = isFour(recipe)
  const ingredient = (id: number | null) => <Ingredient id={id} lookup={lookup} />
  return <article className="recipe-card panel">
    <div className="recipe-heading"><span className={`pill ${four ? 'pill-amber' : ''}`}>{four ? t('4体配合', 'Four-monster recipe') : t('通常配合', 'Standard recipe')}</span>
      {recipe.minimum > 0 && <span className="requirement">{t(`＋値の合計 ${recipe.minimum} 以上`, `Combined + value of at least ${recipe.minimum}`)}</span>}
    </div>
    {four ? <div className="recipe-four">
      <div className="recipe-groups">
        {[[recipe.grand1a, recipe.grand1b], [recipe.grand2a, recipe.grand2b]].map(([first, second], index) =>
          <div className="recipe-group" key={index}>
            <div className="recipe-pair">{ingredient(first)}<Plus size={15} aria-label={t('と', 'and')} />{ingredient(second)}</div>
            <ArrowDown size={16} aria-hidden="true" />
            <strong>{t('親', 'Parent')} {index === 0 ? 'A' : 'B'} <span>{t('（この組を配合した子）', '(offspring of this pair)')}</span></strong>
          </div>,
        )}
      </div>
      <ArrowDown size={19} aria-hidden="true" />
      <div className="recipe-result">{ingredient(recipe.result)}</div>
    </div> : <div className="recipe-basic">
      <div className="recipe-pair">{ingredient(recipe.parent1)}<Plus size={17} aria-label={t('と', 'and')} />{ingredient(recipe.parent2)}</div>
      <ArrowRight className="recipe-direction" size={21} aria-hidden="true" />
      <div className="recipe-result">{ingredient(recipe.result)}</div>
    </div>}
  </article>
}
