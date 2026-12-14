import { useEffect, useState } from 'react'

type Result<T> = { url: string; data: T; error: false } | { url: string; data: null; error: true }

export function useStaticData<T>(url: string | null) {
  const [result, setResult] = useState<Result<T> | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!url) return
    const controller = new AbortController()
    async function load(path: string) {
      try {
        const response = await fetch(path, { signal: controller.signal })
        if (!response.ok) throw new Error(String(response.status))
        const data = await response.json() as T
        if (!controller.signal.aborted) setResult({ url: path, data, error: false })
      } catch {
        if (!controller.signal.aborted) setResult({ url: path, data: null, error: true })
      }
    }
    void load(url)
    return () => controller.abort()
  }, [url, attempt])

  return {
    result: result?.url === url ? result : null,
    retry: () => { setResult(null); setAttempt((value) => value + 1) },
  }
}
