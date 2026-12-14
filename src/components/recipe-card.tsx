import { ArrowDown, ArrowRight, Plus } from 'lucide-react'
import type { Monster, Recipe } from '../model'
import { isFour } from '../model'
import { MonsterBadge, monsterHref } from './monsters'

function Ingredient({ id, lookup }: { id: number | null; lookup: Map<number, Monster> }) {
  const monster = id === null ? undefined : lookup.get(id)
  if (!monster) return <span className="ingredient">未収録</span>
  const details = <><MonsterBadge monster={monster} /> <span>{monster.name}</span></>
  return monster.number === null
    ? <span className="ingredient generic">{details}</span>
    : <a className="ingredient" href={monsterHref(monster)}>{details}</a>
}

export function RecipeCard({ recipe, lookup }: { recipe: Recipe; lookup: Map<number, Monster> }) {
  const four = isFour(recipe)
  const ingredient = (id: number | null) => <Ingredient id={id} lookup={lookup} />
  return <article className="recipe-card panel">
    <div className="recipe-heading"><span className={`pill ${four ? 'pill-amber' : ''}`}>{four ? '4体配合' : '通常配合'}</span>
      {recipe.minimum > 0 && <span className="requirement">＋値の合計 {recipe.minimum} 以上</span>}
    </div>
    {four ? <div className="recipe-four">
      <div className="recipe-groups">
        {[[recipe.grand1a, recipe.grand1b], [recipe.grand2a, recipe.grand2b]].map(([first, second], index) =>
          <div className="recipe-group" key={index}>
            <div className="recipe-pair">{ingredient(first)}<Plus size={15} aria-label="と" />{ingredient(second)}</div>
            <ArrowDown size={16} aria-hidden="true" />
            <strong>親 {index === 0 ? 'A' : 'B'} <span>（この組を配合した子）</span></strong>
          </div>,
        )}
      </div>
      <ArrowDown size={19} aria-hidden="true" />
      <div className="recipe-result">{ingredient(recipe.result)}</div>
    </div> : <div className="recipe-basic">
      <div className="recipe-pair">{ingredient(recipe.parent1)}<Plus size={17} aria-label="と" />{ingredient(recipe.parent2)}</div>
      <ArrowRight className="recipe-direction" size={21} aria-hidden="true" />
      <div className="recipe-result">{ingredient(recipe.result)}</div>
    </div>}
  </article>
}
