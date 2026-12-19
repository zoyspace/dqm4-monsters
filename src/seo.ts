import { enGameTitle, localizedPath, type Locale } from './locale'

declare const __DQM_SITE_ORIGIN__: string

export const siteOrigin = __DQM_SITE_ORIGIN__
export const gameTitle = 'ドラゴンクエストモンスターズ４'

export function pageSeo(path: string, title: string, description: string, locale: Locale = 'ja') {
  return {
    title,
    ...(locale === 'en' ? { titleTemplate: '%s | DQM Monster Field Guide' } : {}),
    htmlAttrs: { lang: locale },
    meta: [{ name: 'description', content: description }],
    link: [
      { rel: 'canonical', href: new URL(localizedPath(path, locale), siteOrigin).href },
      ...(['ja', 'en'] as const).map((lang) => ({
        rel: 'alternate', hreflang: lang, href: new URL(localizedPath(path, lang), siteOrigin).href,
      })),
      { rel: 'alternate', hreflang: 'x-default', href: new URL(path, siteOrigin).href },
    ],
  }
}

export function pageSeoFor(path: string, locale: Locale, jaTitle: string, jaDescription: string, enTitle: string, enDescription: string) {
  return locale === 'en'
    ? pageSeo(path, enTitle, enDescription.replace('{game}', enGameTitle), 'en')
    : pageSeo(path, jaTitle, jaDescription)
}
