import { index, integer, primaryKey, sqliteTable, text, uniqueIndex } from 'void/schema-d1'
import type { DictionaryKind, Profile, Reference } from '../src/model'

export const monsters = sqliteTable('monsters', {
  id: integer().primaryKey(),
  number: integer(),
  name: text().notNull(),
  english: text().notNull(),
  family: integer().notNull(),
  rank: text().notNull(),
  slug: text().notNull(),
  profile: text({ mode: 'json' }).$type<Profile>(),
}, (table) => [uniqueIndex('monster_number').on(table.number)])

export const recipes = sqliteTable('recipes', {
  id: integer().primaryKey(),
  result: integer().notNull().references(() => monsters.id),
  parent1: integer().references(() => monsters.id),
  parent2: integer().references(() => monsters.id),
  grand1a: integer().references(() => monsters.id),
  grand1b: integer().references(() => monsters.id),
  grand2a: integer().references(() => monsters.id),
  grand2b: integer().references(() => monsters.id),
  minimum: integer().notNull(),
}, (table) => [index('recipe_result').on(table.result)])

export const entries = sqliteTable('reference_entries', {
  kind: text().$type<DictionaryKind>().notNull(),
  id: integer().notNull(),
  data: text({ mode: 'json' }).$type<Reference>().notNull(),
}, (table) => [primaryKey({ columns: [table.kind, table.id] })])
