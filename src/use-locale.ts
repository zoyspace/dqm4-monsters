import { useRouter } from '@void/react'
import { localeForPath, localizedPath } from './locale'

export const urlChangedEvent = 'dqm:url-changed'

export function replacePageUrl(url: string) {
  history.replaceState(history.state, '', url)
  window.dispatchEvent(new Event(urlChangedEvent))
}

export function useLocale() {
  const locale = localeForPath(useRouter().path)
  return {
    locale,
    t: (ja: string, en: string) => locale === 'en' ? en : ja,
    href: (path: string) => localizedPath(path, locale),
  }
}
