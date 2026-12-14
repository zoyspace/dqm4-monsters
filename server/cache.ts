import { kv } from 'void/kv'
import { staticData } from './static-data'

export async function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  const versionedKey = `dqm:v1:${staticData.version}:${key}`
  const hit = await kv.get<T>(versionedKey).catch(() => null)
  if (hit !== null) return hit
  const result = await load()
  if (result !== null) await kv.put(versionedKey, result, { ttl: 3600 }).catch(() => undefined)
  return result
}
