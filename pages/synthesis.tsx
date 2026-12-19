import { monsterName } from '../src/locale'
import { replacePageUrl, useLocale } from '../src/use-locale'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ArrowLeft, FlaskConical, Search, X } from 'lucide-react'
import type { InferProps } from 'void'
import type { Monster, Recipe } from '../src/model'
import { isFour, monsterSearchIndex, numberLabel, searchMonsters, usesMonster } from '../src/model'
import { Button } from '../src/components/button'
import { MonsterIcon } from '../src/components/monsters'
import { RecipeCard } from '../src/components/recipe-card'
import { useStaticData } from '../src/use-static-data'
import type { loader } from './synthesis.server'

function MonsterPicker({ label, index, selected, onChange }: {
  label: string; index: ReturnType<typeof monsterSearchIndex>; selected: Monster | undefined; onChange: (value: number | null) => void
}) {
  const { t, locale } = useLocale()
  const id = useId()
  const listId = `${id}-options`
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const value = open ? query : selected ? monsterName(selected, locale) : ''
  const choices = useMemo(() => searchMonsters(index, value).slice(0, 10), [index, value])
  const current = open ? choices[active] : undefined

  // Keep DOM focus on the input and scroll only the popup, not the page.
  useEffect(() => {
    const popup = list.current
    const option = popup?.children[active]
    if (!popup || !(option instanceof HTMLElement)) return
    const bottom = option.offsetTop + option.offsetHeight
    if (option.offsetTop < popup.scrollTop) popup.scrollTop = option.offsetTop
    else if (bottom > popup.scrollTop + popup.clientHeight) popup.scrollTop = bottom - popup.clientHeight
  }, [active, current])

  function show(text: string, position = 0) {
    setQuery(text)
    setActive(position)
    setOpen(true)
  }
  function choose(monster: Monster) {
    onChange(monster.id)
    setOpen(false)
  }

  return <div className="picker">
    <label className="field-label" htmlFor={id}>{label}</label>
    <div className="search-field">
      <Search size={19} />
      <input id={id} ref={input} autoComplete="off" placeholder={t('名前・図鑑番号で検索', 'Search by name or number')} maxLength={80}
        role="combobox" aria-autocomplete="list" aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={current ? `${listId}-${current.id}` : undefined}
        value={value} onFocus={() => show(value)} onBlur={() => setOpen(false)}
        onClick={() => { if (!open) show(value) }}
        onChange={(e) => show(e.target.value)}
        onKeyDown={(e) => {
          // WebKit may clear isComposing before the IME confirmation keydown.
          if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault()
            const count = choices.length
            const step = e.key === 'ArrowDown' ? 1 : -1
            if (!open) show(value, step === 1 || !count ? 0 : count - 1)
            else if (count) setActive((n) => (n + step + count) % count)
          } else if (e.key === 'Escape' && open) {
            e.preventDefault()
            setOpen(false)
          } else if (e.key === 'Enter' && current) {
            e.preventDefault()
            choose(current)
          }
        }} />
      {selected && <button type="button" className="icon-button" aria-label={t(`${label}をクリア`, `Clear ${label.toLowerCase()}`)}
        onClick={() => { onChange(null); input.current?.focus(); show('') }}><X size={17} /></button>}
    </div>
    {open && <div className="picker-results" ref={list} id={listId} role="listbox" aria-label={label}>
      {choices.length ? choices.map((monster) =>
        <button type="button" key={monster.id} id={`${listId}-${monster.id}`} role="option" tabIndex={-1}
          aria-selected={current?.id === monster.id} onMouseDown={(event) => event.preventDefault()}
          onClick={() => choose(monster)}>
          <span className="picker-choice"><MonsterIcon monster={monster} size={26} /><span>{monsterName(monster, locale)}</span></span>
          <small>No. {numberLabel(monster.number!)}</small>
        </button>,
      ) : <div className="picker-empty" role="option" aria-disabled="true">{t('一致するモンスターが見つかりません。', 'No matching monsters found.')}</div>}
    </div>}
  </div>
}

export default function Synthesis({ monsters, version, available, initial }: InferProps<typeof loader>) {
  const { t, locale, href } = useLocale()
  const [state, setState] = useState(initial)
  const [limit, setLimit] = useState(15)
  const index = useMemo(() => monsterSearchIndex(monsters), [monsters])
  const byId = useMemo(() => new Map(monsters.map((m) => [m.id, m])), [monsters])
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    setState({
      mode: params.get('mode') === 'stock' ? 'stock' : 'target',
      target: Number(params.get('target')) || null,
      first: Number(params.get('first')) || null,
      second: Number(params.get('second')) || null,
      kind: params.get('kind') === 'four' ? 'four' : params.get('kind') === 'normal' ? 'normal' : 'all',
    })
  }, [])

  function update(patch: Partial<typeof initial>) {
    const next = { ...state, ...patch }
    const params = new URLSearchParams()
    if (next.mode === 'stock') {
      params.set('mode', 'stock')
      if (next.first) params.set('first', String(next.first))
      if (next.second) params.set('second', String(next.second))
    } else if (next.target) params.set('target', String(next.target))
    if (next.kind !== 'all') params.set('kind', next.kind)
    replacePageUrl(href('/synthesis') + (params.size ? '?' + params.toString() : ''))
    setLimit(15)
    setState(next)
  }

  const target = state.target === null ? undefined : byId.get(state.target)
  const first = state.first === null ? undefined : byId.get(state.first)
  const second = state.second === null ? undefined : byId.get(state.second)
  const selection = state.mode === 'target' ? target : first
  const hasRecipes = selection && available[state.mode].includes(selection.id)
  const url = hasRecipes ? `/dqm-data/${version}/recipes/${state.mode}/${selection.id}.json` : null
  const { result, retry } = useStaticData<{ recipes: Recipe[]; monsters: Monster[] }>(url)
  const members = result?.data?.monsters
  const lookup = useMemo(() => new Map(members?.map((monster) => [monster.id, monster])), [members])
  const found = (result?.data?.recipes ?? []).filter((recipe) => {
    if (state.kind !== 'all' && (state.kind === 'four') !== isFour(recipe)) return false
    return state.mode === 'target' || (first !== undefined && usesMonster(recipe, first, lookup, second))
  }).sort((a, b) => Number(isFour(a)) - Number(isFour(b)))
  const emptyMessage = state.mode === 'target' && target
    ? state.kind === 'all'
      ? t(`「${target.name}」の配合レシピは参照元データに登録されていません。`, `No synthesis recipe for ${monsterName(target, locale)} is recorded in the source data.`)
      : t(`「${target.name}」に、選択中の配合種類の候補はありません。「すべて」に切り替えて確認してください。`, `No recipes of this type were found for ${monsterName(target, locale)}. Try All.`)
    : second
      ? t('選択した2体を使う配合候補はありません。モンスターや配合種類を変えてください。', 'No recipe uses both selected monsters. Try different monsters or a different recipe type.')
      : t('選択したモンスターを使う配合候補はありません。配合種類を「すべて」にして確認してください。', 'No recipes use this monster with the selected filters. Try All recipe types.')

  return <>
    <a className="back-link" href={href('/')}><ArrowLeft size={16} /> {t('ホーム', 'Home')}</a>
    <div className="page-title"><span className="tool-icon amber"><FlaskConical size={27} /></span><div>
      <h1>{t('配合検索', 'Synthesis search')}</h1><p>{t('モンスターの作り方や、手持ちを使った配合を調べる', 'Find how to synthesise a monster or what you can make with monsters you have')}</p>
    </div></div>
    <section className="panel synthesis-panel" aria-label={t('配合の条件', 'Synthesis filters')}>
      <div className="segmented" aria-label={t('検索方法', 'Search mode')}>
        <button aria-pressed={state.mode === 'target'} onClick={() => update({ mode: 'target' })}>{t('作りたいモンスターから', 'By target monster')}</button>
        <button aria-pressed={state.mode === 'stock'} onClick={() => update({ mode: 'stock' })}>{t('手持ちから', 'By monsters you own')}</button>
      </div>
      <div className="synthesis-fields">
        {state.mode === 'target'
          ? <MonsterPicker key="target" label={t('作りたいモンスター', 'Target monster')} index={index} selected={target} onChange={(id) => update({ target: id })} />
          : <>
            <MonsterPicker key="first" label={t('手持ちのモンスター', 'Monster you own')} index={index} selected={first} onChange={(id) => update({ first: id })} />
            <MonsterPicker key="second" label={t('配合に使うもう1体（任意）', 'Second monster (optional)')} index={index} selected={second} onChange={(id) => update({ second: id })} />
          </>}
      </div>
      <div className="kind-filter" aria-label={t('配合の種類', 'Recipe type')}>
        {([['all', t('すべて', 'All')], ['normal', t('通常配合', 'Standard')], ['four', t('4体配合', 'Four-monster')]] as const).map(([kind, label]) =>
          <button key={kind} aria-pressed={state.kind === kind} onClick={() => update({ kind })}>{label}</button>,
        )}
      </div>
    </section>
    <div className="section-heading detail-block" aria-live="polite"><h2>{t('配合候補', 'Synthesis recipes')}</h2>{selection && (!url || result?.data) && <span>{t(`${found.length} 件`, `${found.length} results`)}</span>}</div>
    {!selection ? <div className="empty panel">{t('検索するモンスターを選択してください。', 'Choose a monster to search for recipes.')}</div>
      : url && !result ? <div className="empty panel" role="status">{t('配合候補を読み込み中…', 'Loading recipes…')}</div>
      : result?.error ? <div className="empty panel" role="status">
        <p>{t('配合候補を読み込めませんでした。', 'Could not load recipes.')}</p>
        <Button variant="secondary" onClick={retry}>{t('再試行', 'Try again')}</Button>
      </div>
      : !found.length ? <div className="empty panel"><strong>{emptyMessage}</strong></div>
      : <><div className="recipe-grid">
        {found.slice(0, limit).map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} lookup={lookup} />)}
      </div>{found.length > limit && <div className="pagination"><Button variant="secondary" onClick={() => setLimit(limit + 15)}>{t('さらに表示', 'Show more')}</Button></div>}</>}
  </>
}
