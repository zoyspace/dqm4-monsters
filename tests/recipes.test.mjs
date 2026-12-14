import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { test } from 'node:test'
import { isFour, usesMonster } from '../src/model.ts'

// Check the actual shipped recipes without requiring a local development database.
const db = new DatabaseSync(':memory:')
const dir = new URL('../db/migrations/', import.meta.url)
for (const file of readdirSync(dir).filter((file) => file.endsWith('.sql')).sort()) {
  db.exec(readFileSync(new URL(file, dir), 'utf8'))
}
const monsters = db.prepare('SELECT id, number, name, family, rank FROM monsters').all()
const byId = new Map(monsters.map((monster) => [monster.id, monster]))
const byNumber = new Map(monsters.filter((monster) => monster.number !== null).map((m) => [m.number, m]))
const recipes = new Map(db.prepare('SELECT * FROM recipes').all().map((recipe) => [recipe.id, recipe]))
db.close()

test('系統配合：両親の系統とランクを照合し、順序を問わない', () => {
  const recipe = recipes.get(599)
  assert.equal(byId.get(recipe.result).name, 'タマゴロン')
  const slime = byNumber.get(1)
  const dragon = monsters.find((m) => m.number !== null && m.family === 2 && m.rank === 'G')
  assert.ok(dragon)
  assert.ok(usesMonster(recipe, slime, byId, dragon))
  assert.ok(usesMonster(recipe, dragon, byId, slime))
  assert.ok(!usesMonster(recipe, slime, byId, slime)) // One matching slot cannot count twice.
  assert.ok(!usesMonster(recipe, byNumber.get(17), byId, dragon)) // スライムベス is F, not G.
})

test('同種配合：同じモンスターが別々の枠に2体必要な場合も検索できる', () => {
  const recipe = recipes.get(28)
  const metal = byNumber.get(50)
  assert.equal(byId.get(recipe.result).name, 'メタルキング')
  assert.ok(!isFour(recipe))
  assert.ok(usesMonster(recipe, metal, byId, metal))
  assert.ok(!usesMonster(recipe, metal, byId, byNumber.get(1)))
  assert.equal(recipes.get(504).minimum, 5)
})

test('4体配合：竜神王の祖父母のどの2枠を選んでも候補になる', () => {
  const recipe = recipes.get(1)
  assert.equal(byId.get(recipe.result).name, '竜神王')
  assert.ok(isFour(recipe))
  const grandparents = [141, 133, 544, 568].map((number) => byNumber.get(number))
  for (const first of grandparents) {
    for (const second of grandparents) {
      assert.equal(usesMonster(recipe, first, byId, second), first !== second)
    }
  }
  assert.ok(!usesMonster(recipe, grandparents[0], byId, byNumber.get(1)))
})
