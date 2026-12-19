import type { DictionaryKind, TalentUnlock } from '../src/model'

type EffectKind = 'skills' | 'traits'

declare const __DQM_STATIC_DATA__: {
  version: string
  english: Record<DictionaryKind, Partial<Record<number, { name: string; description?: string }>>>
  effects: Record<EffectKind, Partial<Record<number, string>>>
  talentUnlocks: Partial<Record<number, (TalentUnlock & { kind: EffectKind })[]>>
  statRatingCutoffs: number[][]
  available: { target: number[]; stock: number[] }
}

export const staticData = __DQM_STATIC_DATA__
